import { interpolate, spring, useCurrentFrame, useVideoConfig, AbsoluteFill } from 'remotion';

const Particle = ({ delay, x, y }: { delay: number; x: number; y: number }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 20], [0, 0.4], { extrapolateLeft: 'clamp' });
  const moveY = interpolate(frame, [delay, delay + 100], [0, -40]);

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: 3,
        height: 3,
        backgroundColor: '#38ADA9',
        borderRadius: '50%',
        opacity,
        transform: `translateY(${moveY}px)`,
        boxShadow: '0 0 12px #38ADA9',
      }}
    />
  );
};

export const LogoAnimation = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 12,
    },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(entrance, [0, 1], [0.6, 1]);
  
  const glow = interpolate(
    Math.sin(frame / 10),
    [-1, 1],
    [0.4, 0.8]
  );

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' }}>
      <AbsoluteFill>
        {[...Array(40)].map((_, i) => (
          <Particle 
            key={i} 
            delay={i * 2} 
            x={5 + Math.random() * 90} 
            y={5 + Math.random() * 90} 
          />
        ))}
      </AbsoluteFill>
      
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          filter: `drop-shadow(0 0 ${25 * glow}px rgba(56, 173, 169, 0.5))`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <img
          src="/sainpse_logo_white.png"
          style={{
            height: 480,
            width: 480,
            objectFit: 'contain',
          }}
          alt="Sainpse Logo"
        />
      </div>
    </AbsoluteFill>
  );
};
