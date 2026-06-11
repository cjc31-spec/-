import React from "react";
import { Composition } from "remotion";
import { News } from "./News";
import { FPS, HEIGHT, WIDTH } from "./theme";
import { TOTAL_FRAMES } from "./data";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="News"
      component={News}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
