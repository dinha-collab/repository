import { band } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

/** Faixa de prova social em movimento contínuo. */
export default function Band() {
  const items = [...band, ...band];
  return (
    <div className="band" aria-label="A Lev em números">
      <div className="band-track">
        {items.map((text, i) => (
          <span className="band-item" key={i} aria-hidden={i >= band.length}>
            {text}
            <Svg html={icons.gog} className="band-gog" />
          </span>
        ))}
      </div>
    </div>
  );
}
