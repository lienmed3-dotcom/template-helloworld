import { Composition } from "remotion";
import { GamePromo } from "./GamePromo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="GamePromo"
      component={GamePromo}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
