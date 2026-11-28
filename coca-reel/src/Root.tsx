import {Composition} from 'remotion';
import {CocaReel, TOTAL_FRAMES} from './CocaReel';

export const Root: React.FC = () => (
  <Composition
    id="CocaReel"
    component={CocaReel}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
);
