import { useEffect, useRef } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { BuildMomentum, DURATION, FPS } from "./BuildMomentum";
import { BOX } from "./shapes";

const WIDTH = 1144;

export default function HeadlinePlayer({ onDone }: { onDone: () => void }) {
  const ref = useRef<PlayerRef>(null);
  useEffect(() => {
    const player = ref.current;
    player?.addEventListener("ended", onDone);
    player?.addEventListener("error", onDone);
    return () => {
      player?.removeEventListener("ended", onDone);
      player?.removeEventListener("error", onDone);
    };
  }, [onDone]);
  return (
    <Player
      ref={ref}
      component={BuildMomentum}
      durationInFrames={DURATION}
      fps={FPS}
      compositionWidth={WIDTH}
      compositionHeight={Math.round((WIDTH * BOX.height) / BOX.width)}
      style={{ width: "100%", height: "100%" }}
      autoPlay
      overflowVisible
      initiallyMuted
      numberOfSharedAudioTags={0}
      moveToBeginningWhenEnded={false}
      clickToPlay={false}
      doubleClickToFullscreen={false}
      spaceKeyToPlayOrPause={false}
    />
  );
}
