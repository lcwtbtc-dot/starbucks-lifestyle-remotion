import React from "react";
import { Composition } from "remotion";
import { StarbucksLifestyle } from "./StarbucksLifestyle";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="StarbucksLifestyle"
      component={StarbucksLifestyle}
      durationInFrames={361}
      fps={30}
      width={720}
      height={1280}
    />
  );
};
