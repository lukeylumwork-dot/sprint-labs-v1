import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { BOX, BUILD, MOMENTUM } from "./shapes";

const loadPlayer = () => import("./HeadlinePlayer");
const HeadlinePlayer = lazy(loadPlayer);

// The finished headline. It is what the animation ends on, and all that shows if motion is off.
function Still({ waiting = false }: { waiting?: boolean }) {
  return (
    <svg viewBox={`0 0 ${BOX.width} ${BOX.height}`} className={waiting ? "hm-wait" : undefined}>
      {BUILD.map((l) => (
        <path key={l.path} d={l.path} fill="var(--t)" />
      ))}
      {MOMENTUM.map((d) => (
        <path key={d} d={d} fill="var(--a)" />
      ))}
    </svg>
  );
}

export function Headline() {
  const [phase, setPhase] = useState<"wait" | "play" | "done">("wait");
  const art = useRef<HTMLSpanElement>(null);
  const done = useCallback(() => setPhase("done"), []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    let live = true;
    // On a slow connection home.css shows the finished headline first. Leave it be if so.
    const tooLate = () => {
      const still = art.current?.querySelector(".hm-wait");
      return !still || getComputedStyle(still).visibility === "visible";
    };
    loadPlayer().then(
      () => live && (tooLate() ? done() : setPhase("play")),
      () => live && done(),
    );
    return () => {
      live = false;
    };
  }, [done]);
  return (
    <h1 className="hm-h1">
      <span className="hm-sr">BUILD momentum.</span>
      <span ref={art} className="hm-art" aria-hidden="true">
        {phase === "play" ? (
          <Suspense fallback={<Still waiting />}>
            <HeadlinePlayer onDone={done} />
          </Suspense>
        ) : (
          <Still waiting={phase === "wait"} />
        )}
      </span>
    </h1>
  );
}
