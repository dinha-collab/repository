import {AbsoluteFill, Audio, Sequence, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Quicksand';

const {fontFamily} = loadFont('normal', {weights: ['700'], subsets: ['latin']});

// Réplica do reels de referência: uma cena única (cachorra largada na manta),
// câmera se aproximando devagar do rosto, texto fixo centralizado do início ao fim.
export const PREGUICA_FRAMES = 225; // 7,5 s a 30 fps (original tem 6,5 s; estendido para caber a locução)

const textStyle: React.CSSProperties = {
  fontFamily, fontWeight: 700, fontSize: 56, lineHeight: 1.22,
  color: 'white', textAlign: 'center',
  WebkitTextStroke: '5px rgba(0,0,0,.85)', paintOrder: 'stroke fill',
  textShadow: '0 0 6px rgba(0,0,0,.5)',
};

export const Preguica: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  // aproximação lenta e contínua, como no original
  const zoom = interpolate(frame, [0, durationInFrames], [1.5, 1.68], {easing: Easing.inOut(Easing.sin)});
  const y = interpolate(frame, [0, durationInFrames], [-400, -360]);
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <AbsoluteFill style={{transform: `translateY(${y}px) scale(${zoom})`, transformOrigin: '50% 58%'}}>
        <OffthreadVideo src={staticFile('preguica.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      <Sequence from={9}>
        <Audio src={staticFile('locucao.wav')} />
      </Sequence>
      <div style={{position: 'absolute', left: 90, right: 90, top: 1190}}>
        <div style={textStyle}>
          Quando ouço:<br />
          “Trabalhei hoje igual uma cachorra !”
        </div>
        <div style={{...textStyle, marginTop: 62}}>
          Me pergunto:<br />
          Qual? Pq a daqui de casa se passa na preguiça 😂
        </div>
      </div>
    </AbsoluteFill>
  );
};
