import React from "react";
import { Composition } from "remotion";
import { RemotionVideo } from "@/components/remotion-video";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RemotionVIdeo"
        component={RemotionVideo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ text: 'Any Default Name' }}
      />
    </>
  )
}
