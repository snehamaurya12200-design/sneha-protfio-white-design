import type { ReactNode } from "react";

/** Shared page container: one content width and one horizontal rhythm for every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8 ${className}`}>{children}</div>;
}

export function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  action,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 sm:gap-y-4">
      <div className="min-w-0 max-w-2xl">
        <p className="eyebrow inline-flex items-center gap-2 text-[0.6875rem] font-bold tracking-[0.12em] text-[#0369a1] sm:text-xs">
          <span aria-hidden className="h-[1.5px] w-5 rounded-full bg-[#0284c7]" />
          <span>{eyebrow}</span>
        </p>
        <h2
          id={`${id}-title`}
          className="mt-2 text-[1.6rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#0c2340] sm:mt-2.5 sm:text-4xl md:text-[2.65rem]"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-2 max-w-xl text-[0.875rem] leading-relaxed text-[#2c4565] sm:mt-3 sm:text-[1.025rem]">
            {intro}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function Chip({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.75rem] font-semibold leading-none transition-colors ${
        strong
          ? "bg-gradient-to-r from-[#0c2340] to-[#075985] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_10px_-2px_rgba(12,35,64,0.3)]"
          : "border border-sky-400/45 bg-sky-200/65 text-[#082f49] shadow-2xs hover:bg-sky-200/95"
      }`}
    >
      {children}
    </span>
  );
}
