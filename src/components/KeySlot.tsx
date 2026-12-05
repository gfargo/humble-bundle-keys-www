"use client";

import { useEffect, useState } from "react";
import { HERO_KEYS } from "@/data/sample";

const HIDDEN = "•";

/**
 * One line-height of the headline, holding a key from a sample library.
 * It loops: the key arrives masked, reveals group by group, holds, moves on.
 * Without script (or with reduced motion) it shows one revealed key.
 */
export function KeySlot({ still = false, card = false }: { still?: boolean; card?: boolean }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(17);

  useEffect(() => {
    if (still) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    let n = 0;
    const tick = () => {
      if (n === 0) {
        setIndex(i);
        setShown(0);
        n = 1;
        timer = setTimeout(tick, 900);
        return;
      }
      if (n <= 17) {
        setShown(n);
        n += 1;
        timer = setTimeout(tick, n % 6 === 0 ? 220 : 55);
        return;
      }
      // Hold the revealed key, then move to the next one.
      n = 0;
      i = (i + 1) % HERO_KEYS.length;
      timer = setTimeout(tick, 2600);
    };
    timer = setTimeout(tick, 1400);
    return () => clearTimeout(timer);
  }, [still]);

  const item = HERO_KEYS[index];
  const revealed = shown >= 17;

  const chars = item.key.split("").map((ch, k) => {
    const hide = ch !== "-" && k >= shown;
    return (
      <span key={k} className="key-char" data-hidden={hide}>
        {hide ? HIDDEN : ch}
      </span>
    );
  });

  if (card) {
    return (
      <div data-ui aria-hidden="true" className="hero-card bg-ink px-4 py-3 text-pale">
        <p className="text-[length:var(--step-small)] text-pale-muted">{item.title}</p>
        <p className="mt-1"><code className="term text-[1.125rem] tracking-[0.02em]">{chars}</code></p>
        <p className="mt-1 text-[length:var(--step-small)] text-pale-muted">
          key_status: {revealed ? "revealed" : "unrevealed"}
        </p>
      </div>
    );
  }

  return (
    <span className="key-slot" data-ui aria-hidden="true">
      <span className="key-slot__inner">
      <span className="key-slot__title">{item.title}</span>
      <code className="key-slot__key">{chars}</code>
      <span className="key-slot__status">{revealed ? "key_status: revealed" : "key_status: unrevealed"}</span>
      </span>
    </span>
  );
}
