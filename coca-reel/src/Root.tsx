import {Composition} from 'remotion';
import {CocaReel, TOTAL_FRAMES} from './CocaReel';
import {Preguica, PREGUICA_FRAMES} from './Preguica';

export const Root: React.FC = () => (
  <>
    <Composition id="CocaReel" component={CocaReel} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Preguica" component={Preguica} durationInFrames={PREGUICA_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
