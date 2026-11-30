import { useCallback, useRef, useState } from "react";

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export const useSound = () => {
  const [enabled, setEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioContextConstructor =
        window.AudioContext ||
        (window as AudioWindow).webkitAudioContext;
      if (AudioContextConstructor) {
        audioCtxRef.current = new AudioContextConstructor();
      }
    }
    return audioCtxRef.current;
  }, []);

  const play = useCallback(() => {
    const ctx = getContext();
    if (!ctx) return;
    if (ctx.state === "suspended") void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.value = 0.05;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  }, [getContext]);

  const toggle = () => setEnabled((current) => !current);

  return { enabled, toggle, play };
};
