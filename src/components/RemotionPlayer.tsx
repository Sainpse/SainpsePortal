import { Player } from '@remotion/player';
import { LogoAnimation } from '../remotion/LogoAnimation';

export const RemotionHero = () => {
  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto overflow-hidden rounded-full">
      <Player
        component={LogoAnimation}
        durationInFrames={120}
        compositionWidth={1080}
        compositionHeight={1080}
        fps={30}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'transparent',
        }}
        loop
        autoPlay
      />
    </div>
  );
};
