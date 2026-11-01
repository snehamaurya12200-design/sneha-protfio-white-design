import type { ReactNode } from "react";

/** Shared page container: one content width and one horizontal rhythm for every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>;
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
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 text-3xl md:text-[2.5rem]">
          {title}
        </h2>
        {intro && <p className="mt-3 text-lg text-muted-foreground">{intro}</p>}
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
          ? "bg-foreground text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_6px_rgba(20,30,50,0.2)]"
          : "glass-veil text-foreground/85 hover:bg-white/90"
      }`}
    >
      {children}
    </span>
  );
}
