"use client";

import { useEffect, useRef, useState } from "react";

type CopyEmailProps = {
  email: string;
  /** Shown next to the address at rest. */
  copyLabel: string;
  /** Replaces it for a moment after a successful copy. */
  copiedLabel: string;
};

/**
 * The address, as a click-to-copy button.
 *
 * It sits beside the Gmail link rather than behind it: a visitor who writes
 * mail in Outlook, Thunderbird or a phone client needs the string itself, not
 * somebody else's compose window. Copying is also the one contact affordance
 * that cannot dead-end — there is no handler to be missing.
 *
 * The clipboard API is unavailable outside a secure context and can be denied
 * outright. Both cases fail quietly, because the address is written on screen
 * and can always be selected by hand.
 */
export function CopyEmail({ email, copyLabel, copiedLabel }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2400);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group mt-3 flex items-center gap-3 text-left"
    >
      <span className="font-mono text-[11px] tracking-wider text-ash transition-colors duration-300 group-hover:text-parchment">
        {email}
      </span>
      <span
        className={`font-mono text-[10px] tracking-[0.18em] uppercase transition-colors duration-300 ${
          copied ? "text-parchment" : "text-steel group-hover:text-ash"
        }`}
        // The label is the button's own text, so a screen reader announces the
        // change on its own; a live region here would say it twice.
      >
        {copied ? copiedLabel : copyLabel}
      </span>
    </button>
  );
}
