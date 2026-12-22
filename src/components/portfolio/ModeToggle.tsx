import { useCallback, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Sparkles, User } from "lucide-react";

export type AppMode = "portfolio" | "freelance";

interface ModeToggleProps {
  mode: AppMode;
  onSelect: (nextMode: AppMode) => void;
  layoutId?: string;
  compact?: boolean;
}

const OPTIONS: {
  id: AppMode;
  href: string;
  label: string;
  icon: typeof User;
}[] = [
  { id: "portfolio", href: "/", label: "Personal", icon: User },
  { id: "freelance", href: "/freelance", label: "Made by Sneha", icon: Sparkles },
];

export function ModeToggle({ mode, onSelect, compact = false }: ModeToggleProps) {
  const isFreelance = mode === "freelance";
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<AppMode, HTMLAnchorElement | null>>({
    portfolio: null,
    freelance: null,
  });
  const [indicator, setIndicator] = useState<{ x: number; width: number; ready: boolean }>({
    x: 0,
    width: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const activeEl = itemRefs.current[mode];
    if (!activeEl || activeEl.offsetWidth === 0) return;
    setIndicator((prev) => {
      const nextX = activeEl.offsetLeft;
      const nextW = activeEl.offsetWidth;
      if (prev.ready && prev.x === nextX && prev.width === nextW) return prev;
      return { x: nextX, width: nextW, ready: true };
    });
  }, [mode]);

  useLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [measure]);

  const handleClick = (nextMode: AppMode, e: MouseEvent<HTMLAnchorElement>) => {
    // Allow standard modifier-key tab opening
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelect(nextMode);
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Portfolio mode"
      className={`relative inline-flex max-w-full items-center gap-0.5 rounded-full border p-[3px] backdrop-blur-xl transition-[background,border-color,box-shadow] duration-300 ${
        isFreelance
          ? "border-rose-200/75 bg-gradient-to-r from-sky-100/50 via-white/55 to-rose-100/65 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.9),0_6px_18px_-6px_rgba(225,29,72,0.16),0_2px_8px_-2px_rgba(45,65,95,0.08)]"
          : "border-sky-200/80 bg-gradient-to-r from-sky-100/70 via-white/50 to-indigo-100/60 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.92),0_6px_18px_-6px_rgba(14,116,144,0.16),0_2px_8px_-2px_rgba(45,65,95,0.08)]"
      }`}
    >
      {/* Smooth sliding liquid-glass active indicator */}
      {indicator.ready && (
        <span
          aria-hidden="true"
          style={{
            transform: `translateX(${indicator.x}px)`,
            width: `${indicator.width}px`,
          }}
          className={`pointer-events-none absolute inset-y-[3px] left-0 z-0 rounded-full border transition-[transform,width,background,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFreelance
              ? "border-rose-300/85 bg-gradient-to-b from-white/96 via-rose-50/92 to-pink-100/85 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_3px_10px_-2px_rgba(225,29,72,0.18)]"
              : "border-sky-300/85 bg-gradient-to-b from-white/96 via-sky-50/92 to-sky-100/88 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_3px_10px_-2px_rgba(14,116,144,0.22)]"
          }`}
        >
          <span className="absolute inset-x-3 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white to-transparent" />
        </span>
      )}

      {OPTIONS.map(({ id, href, label, icon: Icon }) => {
        const isActive = mode === id;
        const isPersonal = id === "portfolio";

        return (
          <a
            key={id}
            ref={(el) => {
              itemRefs.current[id] = el;
            }}
            href={href}
            aria-current={isActive ? "page" : undefined}
            onClick={(e) => handleClick(id, e)}
            className={`relative z-10 inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${
              isPersonal ? "focus-visible:ring-sky-400" : "focus-visible:ring-rose-400"
            } ${
              compact
                ? "min-h-[34px] gap-1.5 px-3 text-[11.5px]"
                : "h-8 gap-1.5 px-3 text-xs"
            } ${
              !indicator.ready && isActive
                ? isPersonal
                  ? "border border-sky-300/85 bg-gradient-to-b from-white/96 via-sky-50/92 to-sky-100/88 text-sky-950 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_3px_10px_-2px_rgba(14,116,144,0.22)]"
                  : "border border-rose-300/85 bg-gradient-to-b from-white/96 via-rose-50/92 to-pink-100/85 text-rose-950 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_3px_10px_-2px_rgba(225,29,72,0.18)]"
                : isActive
                  ? isPersonal
                    ? "text-sky-950"
                    : "text-rose-950"
                  : "text-foreground/65 hover:text-foreground"
            }`}
          >
            <Icon
              size={compact ? 12 : 13}
              aria-hidden="true"
              className={`shrink-0 transition-colors duration-200 ${
                isActive
                  ? isPersonal
                    ? "text-sky-600"
                    : "text-rose-500"
                  : "text-foreground/50"
              }`}
            />
            <span>{label}</span>
          </a>
        );
      })}
    </div>
  );
}
