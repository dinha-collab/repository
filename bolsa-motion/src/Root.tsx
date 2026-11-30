import { Composition, Folder } from "remotion";
import { Launch } from "./Launch";
import { FPS, TOTAL_FRAMES } from "./config";

const FORMATOS = [
  { id: "Bolsa-9x16", width: 1080, height: 1920 },
  { id: "Bolsa-1x1", width: 1080, height: 1080 },
  { id: "Bolsa-16x9", width: 1920, height: 1080 },
];

export const RemotionRoot: React.FC = () => (
  <Folder name="Lancamento-Bolsa">
    {FORMATOS.map((f) => (
      <Composition key={f.id} id={f.id} component={Launch} durationInFrames={TOTAL_FRAMES} fps={FPS} width={f.width} height={f.height} />
    ))}
  </Folder>
);
