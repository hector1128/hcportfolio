"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Props = { text?: string; design?: string; speed?: number };

export default function Typewriter({ text = "", design = "", speed = 40 }: Props) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let i = 0;
    setCount(0);
    const id = setInterval(() => {
      setCount(++i);
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [reduced, text, speed]);

  return (
    <p className={design}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{reduced ? text : text.slice(0, count)}</span>
      {!reduced && count < text.length && <span aria-hidden className="animate-blink text-brand">|</span>}
    </p>
  );
}
