"use client";

import { useEffect, useRef, useState } from "react";
import { GOOGLE_REVIEW_LINKS } from "@/constants/branches";

type Mode = "reviews" | "leave";

const BRANCH_LIST: { key: keyof typeof GOOGLE_REVIEW_LINKS; name: string; area: string }[] = [
  { key: "motorcity", name: "MotorCity",             area: "Dubai" },
  { key: "alquoz",    name: "Al Quoz",               area: "Dubai" },
  { key: "mirdif",    name: "Mirdif",                area: "Dubai" },
  { key: "sharjah",   name: "Sharjah (Central Mall)", area: "Sharjah" },
];

type Props = {
  mode: Mode;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

export default function GoogleReviewButton({ mode, className, style, children }: Props) {
  const [open, setOpen] = useState(false);
  const triggerRef   = useRef<HTMLButtonElement>(null);
  const panelRef      = useRef<HTMLDivElement>(null);
  const firstLinkRef  = useRef<HTMLAnchorElement>(null);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const handlePointer = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      setOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handlePointer);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handlePointer);
    };
  }, [open]);

  return (
    <div className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={className}
        style={style}>
        {children}
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Choose your branch"
          className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-[999] sm:absolute sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:translate-y-0 sm:top-full sm:mt-3 sm:w-80 rounded-2xl overflow-hidden"
          style={{
            background: "#0d0d0d",
            border: "1px solid rgba(201,168,76,0.25)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
          }}>
          <p className="px-5 pt-4 pb-2 text-[11px] tracking-[0.15em] uppercase"
            style={{ color: "rgba(201,168,76,0.7)" }}>
            Choose your branch
          </p>
          <div className="px-2 pb-2 flex flex-col">
            {BRANCH_LIST.map((b, i) => (
              <a
                key={b.key}
                ref={i === 0 ? firstLinkRef : undefined}
                href={mode === "reviews" ? GOOGLE_REVIEW_LINKS[b.key].viewReviews : GOOGLE_REVIEW_LINKS[b.key].leaveReview}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-sm no-underline transition-colors hover:bg-white/5"
                style={{ color: "#fff" }}>
                <span className="font-semibold">{b.name}</span>
                <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.35)" }}>{b.area}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
