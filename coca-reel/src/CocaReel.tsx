import {
  AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Poppins';

const {fontFamily} = loadFont('normal', {weights: ['800'], subsets: ['latin']});

const RED = '#E4002B';

type Clip = {src: string; frames: number; text: string};
const CLIPS: Clip[] = [
  {src: 'c1.mp4', frames: 105, text: 'Essa é a Coca-Cola'},
  {src: 'c2.mp4', frames: 75, text: 'pequena'},
  {src: 'c3.mp4', frames: 90, text: 'descabelada'},
  {src: 'c4.mp4', frames: 90, text: 'e cheia de opinião'},
  {src: 'c5.mp4', frames: 90, text: 'minha parceira de sofá'},
  {src: 'c6.mp4', frames: 90, text: 'zero açúcar, 100% fofura'},
  {src: 'c7.mp4', frames: 105, text: 'dose diária de amor'},
];
const END_FRAMES = 75;
export const TOTAL_FRAMES = CLIPS.reduce((a, c) => a + c.frames, 0) + END_FRAMES;

// Caption: words pop in one by one, red highlight box behind the last word.
const Caption: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  return (
    <div style={{
      position: 'absolute', left: 60, right: 60, top: 1180,
      display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 22px',
    }}>
      {words.map((w, i) => {
        const s = spring({frame: frame - 4 - i * 4, fps, config: {damping: 11, stiffness: 180}});
        const last = i === words.length - 1;
        return (
          <span key={i} style={{
            fontFamily, fontWeight: 800, fontSize: 92, lineHeight: 1.1,
            color: 'white', textTransform: 'uppercase', letterSpacing: -1,
            padding: last ? '4px 22px' : 0, borderRadius: 18,
            background: last ? RED : 'transparent',
            WebkitTextStroke: last ? undefined : '3px black',
            paintOrder: 'stroke fill',
            textShadow: '0 6px 24px rgba(0,0,0,.45)',
            transform: `scale(${s}) translateY(${(1 - s) * 40}px) rotate(${last ? -2 : 0}deg)`,
            opacity: s,
            display: 'inline-block',
          }}>{w}</span>
        );
      })}
    </div>
  );
};

// Each shot: punch-in zoom on the cut, slow drift, white flash at the start.
const Shot: React.FC<{clip: Clip; index: number}> = ({clip, index}) => {
  const frame = useCurrentFrame();
  const punch = interpolate(frame, [0, 8], [1.18, 1.06], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const drift = interpolate(frame, [8, clip.frames], [0, 0.05], {extrapolateLeft: 'clamp'});
  const flash = interpolate(frame, [0, 6], [index === 0 ? 0 : 0.85, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <AbsoluteFill style={{transform: `scale(${punch + drift}) rotate(${index % 2 ? 0.6 : -0.6}deg)`}}>
        <OffthreadVideo src={staticFile(clip.src)} volume={0.6} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.45) 100%)'}} />
      <Caption text={clip.text} />
      <AbsoluteFill style={{backgroundColor: 'white', opacity: flash}} />
    </AbsoluteFill>
  );
};

// Progress bar on top, like a story.
const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 70, left: 60, right: 60, height: 10, borderRadius: 5, background: 'rgba(255,255,255,.35)'}}>
      <div style={{width: `${(frame / TOTAL_FRAMES) * 100}%`, height: '100%', borderRadius: 5, background: 'white'}} />
    </div>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 12}});
  const s2 = spring({frame: frame - 12, fps, config: {damping: 14}});
  const bubbles = Array.from({length: 18}, (_, i) => i);
  return (
    <AbsoluteFill style={{backgroundColor: RED, justifyContent: 'center', alignItems: 'center'}}>
      {bubbles.map((i) => {
        const x = (i * 197) % 1080;
        const size = 14 + ((i * 37) % 40);
        const y = 1920 - ((frame * (4 + (i % 5)) + i * 140) % 2100);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', border: '3px solid rgba(255,255,255,.55)'}} />;
      })}
      <div style={{fontFamily, fontWeight: 800, color: 'white', fontSize: 150, letterSpacing: -4, transform: `scale(${s}) rotate(-4deg)`, textAlign: 'center', lineHeight: 1}}>
        Coca-Cola
      </div>
      <div style={{fontFamily, fontWeight: 800, color: 'white', fontSize: 58, marginTop: 40, opacity: s2, transform: `translateY(${(1 - s2) * 30}px)`, textTransform: 'uppercase'}}>
        servida todo dia, bem gelada
      </div>
    </AbsoluteFill>
  );
};

export const CocaReel: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      {CLIPS.map((clip, i) => {
        const seq = (
          <Sequence key={clip.src} from={from} durationInFrames={clip.frames}>
            <Shot clip={clip} index={i} />
          </Sequence>
        );
        from += clip.frames;
        return seq;
      })}
      <Sequence from={from} durationInFrames={END_FRAMES}>
        <EndCard />
      </Sequence>
      <Progress />
    </AbsoluteFill>
  );
};
