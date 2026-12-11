"use client";

import { useEffect, useState } from "react";

export type TypingState = {
  /** Index of the word currently on screen */
  index: number;
  /** The visible part of that word */
  text: string;
  /** True while characters are being added or removed (caret stays solid) */
  busy: boolean;
};

const TYPE_MIN = 55;
const TYPE_JITTER = 65;
const ERASE = 32;
const HOLD_FIRST = 3400;
const HOLD = 1700;
const GAP = 420;

/** Types each word, holds it, erases it, moves to the next. Loops forever. */
export function useTyping(words: readonly string[], play: boolean, reduce: boolean | null): TypingState {
  const [state, setState] = useState<TypingState>({ index: 0, text: "", busy: false });

  useEffect(() => {
    if (!play) return;
    if (reduce) {
      setState({ index: 0, text: words[0], busy: false });
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    let n = 0;
    let phase: "type" | "hold" | "erase" = "type";

    const step = () => {
      const word = words[i];
      if (phase === "type") {
        n += 1;
        if (n >= word.length) {
          phase = "hold";
          setState({ index: i, text: word, busy: false });
          timer = setTimeout(step, i === 0 ? HOLD_FIRST : HOLD);
        } else {
          setState({ index: i, text: word.slice(0, n), busy: true });
          // A little hesitation after spaces and on random keys reads as a person typing
          const pause = word[n - 1] === " " ? 90 : 0;
          timer = setTimeout(step, TYPE_MIN + Math.random() * TYPE_JITTER + pause);
        }
      } else if (phase === "hold") {
        phase = "erase";
        step();
      } else {
        n -= 1;
        if (n <= 0) {
          i = (i + 1) % words.length;
          n = 0;
          phase = "type";
          setState({ index: i, text: "", busy: false });
          timer = setTimeout(step, GAP);
        } else {
          setState({ index: i, text: word.slice(0, n), busy: true });
          timer = setTimeout(step, ERASE);
        }
      }
    };

    // Let "We build" land first
    timer = setTimeout(step, 750);
    return () => clearTimeout(timer);
  }, [play, reduce, words]);

  return state;
}
