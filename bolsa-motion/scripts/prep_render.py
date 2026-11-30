# /// script
# dependencies = ["pillow", "numpy", "scipy", "rawpy", "imageio"]
# ///
"""Recorta a bolsa (preta) do fundo claro e da mão, para a versão "render" em fundo branco.

uso: uv run scripts/prep_render.py <pasta com .jpg/.ARW> public/bolsa/render

Saída: PNGs com alfa, já alinhados:
- giro/000..006.png  (1400x1000, bolsa com 520 px de altura, base em y=800)
- tote-frente.png, tote-lado.png (1200x1600, base em y=1500)
"""
import sys, pathlib, numpy as np
from PIL import Image
from scipy import ndimage as nd

SRC, DST = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
GIRO = ["LEV06685", "LEV06687", "LEV06689", "LEV06691", "LEV06693", "LEV06696", "LEV06697"]
TOTE = {"tote-frente": "LEV06746", "tote-lado": "LEV06749"}

def load(stem):
    p = SRC / f"{stem}.jpg"
    if p.exists():
        return Image.open(p).convert("RGB")
    import rawpy
    with rawpy.imread(str(SRC / f"{stem}.ARW")) as r:
        return Image.fromarray(r.postprocess(use_camera_wb=True, half_size=True, output_bps=8))

def cutout(im, th, skin_cut, top_rule=False):
    im = im.copy(); im.thumbnail((2000, 2000))
    a = np.asarray(im).astype(np.float32) / 255
    L = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    sat = (a.max(-1) - a.min(-1)) / (a.max(-1) + 1e-4)
    core = L < th
    if skin_cut:  # tira a mão (pele) que segura as alças
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        skin = (r > g + 0.04) & (r > b + 0.06) & (L > 0.18)
        core &= ~nd.binary_dilation(skin, iterations=10)
    core = nd.binary_opening(core, iterations=2)
    lab, n = nd.label(core)
    sizes = nd.sum(core, lab, range(1, n + 1))
    keep = lab == (int(np.argmax(sizes)) + 1)  # só a peça maior (a bolsa)
    near = nd.binary_dilation(keep, iterations=40)
    cords = near & (sat > 0.45) & (L > 0.25)  # cordões neon
    m = nd.binary_closing(keep | cords, iterations=3)
    # buracos pequenos (logos prateados) viram bolsa; o vão entre as alças continua vazado
    holes = nd.binary_fill_holes(m) & ~m
    hl, hn = nd.label(holes)
    if hn:
        hs = nd.sum(holes, hl, range(1, hn + 1))
        m |= np.isin(hl, [i + 1 for i, s in enumerate(hs) if s < m.size * 0.005])
    if top_rule:
        # topo das alças (onde estava a mão): só fica o que é escuro (a alça)
        ys = np.where(m.any(1))[0]; top = ys[0] + int((ys[-1] - ys[0]) * 0.06)
        m[:top] &= L[:top] < th
        m = nd.binary_opening(m, iterations=1)
        lab2, n2 = nd.label(m); sz = nd.sum(m, lab2, range(1, n2 + 1))
        m = lab2 == (int(np.argmax(sz)) + 1)
    edge = nd.binary_dilation(m, iterations=3) & ~nd.binary_erosion(m, iterations=2)
    soft = np.clip((th + 0.2 - L) / 0.24, 0, 1)
    alpha = nd.gaussian_filter(np.where(edge, np.maximum(soft, cords), m).astype(np.float32), 0.8)
    out = Image.fromarray((np.dstack([a, alpha]) * 255).astype(np.uint8), "RGBA")
    return out.crop(out.getbbox())

def place(cut, canvas, height, base_y):
    k = height / cut.height
    cut = cut.resize((round(cut.width * k), round(cut.height * k)), Image.LANCZOS)
    c = Image.new("RGBA", canvas, (0, 0, 0, 0))
    c.alpha_composite(cut, ((canvas[0] - cut.width) // 2, base_y - cut.height))
    return c

(DST / "giro").mkdir(parents=True, exist_ok=True)
for i, stem in enumerate(GIRO):
    place(cutout(load(stem), 0.22, False), (1400, 1000), 520, 800).save(DST / "giro" / f"{i:03d}.png")
    print("giro", i, stem)
for name, stem in TOTE.items():
    place(cutout(load(stem), 0.30, True, True), (1200, 1600), 1400, 1500).save(DST / f"{name}.png")
    print(name, stem)
