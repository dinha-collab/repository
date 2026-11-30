import { Composition, Folder } from "remotion";
import { Clean } from "./Clean";
import { Launch } from "./Launch";
import { FPS, TOTAL_FRAMES } from "./config";

const FORMATOS = [
  { id: "9x16", width: 1080, height: 1920 },
  { id: "1x1", width: 1080, height: 1080 },
  { id: "16x9", width: 1920, height: 1080 },
];

export const RemotionRoot: React.FC = () => (
  <>
    {/* Versão principal: só a bolsa, estilo render, fundo branco, sem texto */}
    <Folder name="Render-Fundo-Branco">
      {FORMATOS.map((f) => (
        <Composition key={f.id} id={`Bolsa-${f.id}`} component={Clean} durationInFrames={TOTAL_FRAMES} fps={FPS} width={f.width} height={f.height} />
      ))}
    </Folder>
    {/* Versão alternativa com textos e grafismos */}
    <Folder name="Com-Texto">
      {FORMATOS.map((f) => (
        <Composition key={f.id} id={`Texto-${f.id}`} component={Launch} durationInFrames={TOTAL_FRAMES} fps={FPS} width={f.width} height={f.height} />
      ))}
    </Folder>
  </>
);
