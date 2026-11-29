"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 55;
const DELETE_MS = 24;
const HOLD_MS = 1800;
const GAP_MS = 380;

interface TypewriterProps {
  phrases: string[];
  className?: string;
}

/**
 * Types a list of phrases out one character at a time, holds, deletes, repeats.
 * The first phrase is rendered on the server so the line never starts empty;
 * prefers-reduced-motion keeps that first phrase static.
 */
export default function Typewriter({ phrases, className = "" }: TypewriterProps) {
  const [text, setText] = useState(phrases[0] ?? "");

  useEffect(() => {
    const list = phrases.filter(Boolean);
    if (list.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let position = list[0].length;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const phrase = list[index];

      if (deleting) {
        position = Math.max(0, position - 1);
        setText(phrase.slice(0, position));
        if (position === 0) {
          deleting = false;
          index = (index + 1) % list.length;
          timer = window.setTimeout(tick, GAP_MS);
          return;
        }
        timer = window.setTimeout(tick, DELETE_MS);
        return;
      }

      position = Math.min(phrase.length, position + 1);
      setText(phrase.slice(0, position));
      if (position === phrase.length) {
        deleting = true;
        timer = window.setTimeout(tick, HOLD_MS);
        return;
      }
      timer = window.setTimeout(tick, TYPE_MS);
    };

    timer = window.setTimeout(tick, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  return (
    <span className={className} aria-label={phrases.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="type-caret" />
    </span>
  );
}
