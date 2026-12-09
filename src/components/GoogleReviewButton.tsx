"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

const CENTERED_PANEL_STYLE: React.CSSProperties = {
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
};

export default function GoogleReviewButton({ mode, className, style, children }: Props) {
  const [open, setOpen] = useState(false);
  const [panelStyle, setPanelStyle] = useState<React.CSSProperties>(CENTERED_PANEL_STYLE);
  const triggerRef   = useRef<HTMLButtonElement>(null);
  const panelRef      = useRef<HTMLDivElement>(null);
  const firstLinkRef  = useRef<HTMLAnchorElement>(null);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const updatePosition = () => {
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    if (!trigger || !panel) return;

    const triggerRect = trigger.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    const margin = 12;
    const edgePadding = 16;

    const spaceBelow = window.innerHeight - triggerRect.bottom - margin;
    const spaceAbove = triggerRect.top - margin;

    if (spaceBelow >= panelRect.height + edgePadding || spaceAbove >= panelRect.height + edgePadding) {
      const left = Math.min(
        Math.max(triggerRect.left + triggerRect.width / 2 - panelRect.width / 2, edgePadding),
        window.innerWidth - panelRect.width - edgePadding,
      );
      const top = spaceBelow >= panelRect.height + edgePadding
        ? triggerRect.bottom + margin
        : triggerRect.top - margin - panelRect.height;
      setPanelStyle({ top: `${top}px`, left: `${left}px`, transform: "none" });
    } else {
      setPanelStyle(CENTERED_PANEL_STYLE);
    }
  };

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open]);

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
    const handleReposition = () => updatePosition();

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handlePointer);
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handlePointer);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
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
          className="fixed z-[999] w-[min(20rem,calc(100vw-2rem))] rounded-2xl overflow-hidden"
          style={{
            background: "#0d0d0d",
            border: "1px solid rgba(201,168,76,0.25)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
            ...panelStyle,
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
