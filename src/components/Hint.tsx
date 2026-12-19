"use client";

import { cloneElement, useCallback, useEffect, useId, useRef, useState, type ReactElement } from "react";

let warmUntil = 0;

/** Delayed pointer hints; immediate keyboard hints and handoff between controls. */
export default function Hint({ label, children, disabled = false }: {
  label: string;
  children: ReactElement<{ "aria-label"?: string; "aria-describedby"?: string }>;
  disabled?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const visible = open && !disabled;
  // VoiceOver repeats the button name if the tooltip also supplies it as a description.
  const describe = visible && label !== children.props["aria-label"];
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  const close = useCallback(() => {
    clear();
    if (open) warmUntil = Date.now() + 800;
    setOpen(false);
  }, [clear, open]);
  useEffect(() => clear, [clear]);
  useEffect(() => {
    if (disabled) return;
    // Escape also cancels a pending hover, even if focus is elsewhere.
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || (!open && timer.current === null)) return;
      setInstant(true);
      close();
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [close, disabled, open]);
  return (
    <span className="portfolio-hint-anchor"
      onPointerEnter={(event) => {
        if (disabled || event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        clear();
        if (open) return;
        const warm = Date.now() < warmUntil;
        setInstant(warm);
        timer.current = setTimeout(() => setOpen(true), warm ? 0 : 450);
      }}
      onPointerLeave={() => {
        clear();
        if (!open) return;
        // Warm the next hint before this one's hover bridge finishes closing.
        warmUntil = Date.now() + 800;
        timer.current = setTimeout(close, 140);
      }}
      onFocusCapture={(event) => {
        if (!disabled && event.target.matches(":focus-visible")) {
          clear(); setInstant(true); setOpen(true);
        }
      }}
      onBlurCapture={close}
      onClickCapture={close}
    >
      {describe ? cloneElement(children, { "aria-describedby": id }) : children}
      <span id={id} role="tooltip" className="portfolio-hint" data-open={visible} data-instant={instant} aria-hidden={!describe}>{label}</span>
    </span>
  );
}
