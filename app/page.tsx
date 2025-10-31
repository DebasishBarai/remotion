'use client'

import { RemotionVideo } from "@/components/remotion-video";
import { Player } from "@remotion/player";
import { useState } from "react";

export default function Home() {

  const [name, setName] = useState('')
  return (
    <div className="flex flex-col h-screen w-screen bg-white items-center justify-center">
      <Player
        component={RemotionVideo}
        durationInFrames={600}
        fps={30}
        compositionWidth={800}
        compositionHeight={800}
        inputProps={{ name }}
        controls
        autoPlay
        loop
      />

      <input type="text" className="bg-black text-white text-2xl p-4 m-4" onChange={(e) => setName(e.target.value)} />
    </div>
  )
}
