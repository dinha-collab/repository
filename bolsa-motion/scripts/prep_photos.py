# /// script
# dependencies = ["rawpy", "imageio", "numpy", "pillow"]
# ///
"""Prepara as fotos da bolsa para o vídeo.

uso: uv run scripts/prep_photos.py <pasta com .ARW ou .jpg> public/bolsa

- revela os RAW (.ARW) da Sony
- giro/: alinha as fotos do 360° (mesmo centro e mesma altura da bolsa) em 1200x1800
- o resto: redimensiona para 1600 px no lado maior
"""
import sys, pathlib, numpy as np
from PIL import Image

SRC, DST = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
GIRO = ["LEV06685", "LEV06687", "LEV06689", "LEV06691", "LEV06693", "LEV06696", "LEV06697"]
OUTRAS = {
    "bolsa-frente": "LEV06746", "bolsa-lado": "LEV06749", "vista-de-cima": "LEV06738",
    "close-zeedog": "LEV06723", "close-levonn": "LEV06727", "close-cordao": "LEV06716",
    "close-forro": "LEV06705", "close-etiqueta": "LEV06712",
}

def load(stem):
    jpg = SRC / f"{stem}.jpg"
    if jpg.exists():
        return Image.open(jpg).convert("RGB")
    import rawpy
    with rawpy.imread(str(SRC / f"{stem}.ARW")) as r:
        return Image.fromarray(r.postprocess(use_camera_wb=True, half_size=True, output_bps=8))

def bag_box(im):
    g = im.convert("L"); w0 = g.width; g.thumbnail((400, 600)); a = np.asarray(g, float); s = w0 / a.shape[1]
    m = a < 70
    rows = np.where(m.sum(1) > a.shape[1] * 0.08)[0]
    cols = np.where(m[rows[0]:rows[-1]].sum(0) > len(rows) * 0.5)[0]
    return cols[0] * s, rows[0] * s, cols[-1] * s, rows[-1] * s

(DST / "giro").mkdir(parents=True, exist_ok=True)
OW, OH, BAG_H = 1200, 1800, 470  # bolsa com 470 px de altura, centrada em (600, 900)
for i, stem in enumerate(GIRO):
    im = load(stem); x0, y0, x1, y1 = bag_box(im)
    k = BAG_H / (y1 - y0); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    cw, ch = OW / k, OH / k
    # mantém o recorte dentro da foto (nunca preenche com preto)
    x0c = min(max(cx - cw / 2, 0), im.width - cw); y0c = min(max(cy - ch / 2, 0), im.height - ch)
    box = (x0c, y0c, x0c + cw, y0c + ch)
    im.crop(tuple(int(v) for v in box)).resize((OW, OH), Image.LANCZOS).save(DST / "giro" / f"{i:03d}.jpg", quality=90)
    print("giro", i, stem)
for name, stem in OUTRAS.items():
    im = load(stem); im.thumbnail((1600, 1600)); im.save(DST / f"{name}.jpg", quality=90); print(name, stem, im.size)
