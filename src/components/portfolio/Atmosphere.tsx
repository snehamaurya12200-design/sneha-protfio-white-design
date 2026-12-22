/**
 * Luminous fluid liquid atmosphere with floating 3D glass objects,
 * prismatic caustic ripples, specular sparkle stars, and optical refraction
 * that enhances the liquid glass effect across all sections.
 */
export function Atmosphere() {
  return (
    <div
      className="atmosphere pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* ======================================================== */}
      {/* 1. PRIMARY AMBIENT FLUID LIGHT POOLS (Soft Chromatic Base) */}
      {/* ======================================================== */}
      {/* Primary Cyan-Sky Liquid Fluid Light Pool */}
      <div className="absolute -left-20 -top-20 h-[24rem] w-[24rem] rounded-full bg-gradient-to-br from-sky-300/40 via-cyan-200/30 to-transparent blur-2xl sm:-left-28 sm:-top-28 sm:h-[46rem] sm:w-[46rem] sm:blur-3xl sm:animate-[liquid-drift_22s_ease-in-out_infinite_alternate]" />

      {/* Floating Lavender-Violet Specular Caustic */}
      <div className="absolute -right-16 top-[15%] h-[22rem] w-[22rem] rounded-full bg-gradient-to-bl from-indigo-200/35 via-purple-100/25 to-transparent blur-2xl sm:-right-24 sm:h-[42rem] sm:w-[42rem] sm:blur-3xl sm:animate-[liquid-drift_26s_ease-in-out_infinite_alternate-reverse]" />

      {/* Midpage Fluid Shimmer - Luminous Ice & Pearl Light */}
      <div className="absolute left-[4%] top-[48%] h-[26rem] w-[26rem] rounded-full bg-gradient-to-tr from-cyan-200/35 via-blue-100/25 to-transparent blur-2xl sm:left-[12%] sm:h-[50rem] sm:w-[50rem] sm:blur-3xl sm:animate-[liquid-drift_28s_ease-in-out_infinite_alternate]" />

      {/* Warm Golden Pearl Prismatic Accent */}
      <div className="absolute left-[35%] top-[25%] h-[16rem] w-[16rem] rounded-full bg-gradient-to-r from-amber-100/25 via-rose-100/15 to-transparent blur-2xl sm:left-[45%] sm:h-[26rem] sm:w-[26rem] sm:blur-3xl" />

      {/* Emerald-Teal Deep Water Caustic Pool */}
      <div className="absolute -right-16 bottom-[8%] h-[22rem] w-[22rem] rounded-full bg-gradient-to-tl from-teal-200/30 via-sky-100/25 to-transparent blur-2xl sm:-right-20 sm:h-[44rem] sm:w-[44rem] sm:blur-3xl sm:animate-[liquid-drift_24s_ease-in-out_infinite_alternate-reverse]" />

      {/* Fine perspective surface grid + soft cyan caustic wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-100/35 via-sky-50/15 to-transparent opacity-90" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.07)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_18%,black_40%,transparent_95%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_0.9px,transparent_0.9px)] [background-size:36px_36px] opacity-20" />

      {/* ======================================================== */}
      {/* 2. TRANSLUCENT LIQUID CAUSTIC WAVE RIBBONS (Flow Lines)   */}
      {/* ======================================================== */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40 mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="caustic-wave-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="caustic-wave-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          d="M-50,220 C280,140 520,380 840,240 C1160,100 1340,320 1500,260"
          fill="none"
          stroke="url(#caustic-wave-1)"
          strokeWidth="1.75"
          strokeDasharray="8 6"
          className="opacity-75"
        />
        <path
          d="M-40,580 C320,480 600,720 980,560 C1240,460 1380,640 1520,590"
          fill="none"
          stroke="url(#caustic-wave-2)"
          strokeWidth="1.5"
          className="opacity-60"
        />
      </svg>

      {/* ======================================================== */}
      {/* 3. 3D FLOATING LIQUID GLASS OBJECTS                      */}
      {/* ======================================================== */}

      {/* Object 1: Large Liquid Glass Orb with Specular Crescent (Top Right) */}
      <div
        className="absolute right-[6%] top-[12%] hidden sm:block animate-[float-slow_18s_ease-in-out_infinite]"
        style={{ width: "230px", height: "230px" }}
      >
        <div className="relative h-full w-full rounded-full border border-white/60 bg-gradient-to-br from-white/40 via-sky-100/20 to-sky-300/20 p-2 shadow-[0_24px_50px_-12px_rgba(56,189,248,0.22),inset_0_3px_5px_rgba(255,255,255,0.95),inset_0_-4px_10px_rgba(56,189,248,0.2)] backdrop-blur-xs">
          {/* Internal light refraction sphere */}
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.85)_0%,rgba(224,242,254,0.35)_28%,rgba(186,230,253,0.1)_60%,rgba(147,197,253,0.25)_100%)]">
            {/* Specular Glint Highlight */}
            <div className="absolute left-9 top-8 h-3.5 w-6 -rotate-30 rounded-full bg-white/90 blur-[0.4px] shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
            <div className="absolute left-14 top-6 h-2 w-2 rounded-full bg-white/95" />
            {/* Bottom specular rim reflection */}
            <div className="absolute bottom-5 right-9 h-1.5 w-12 rotate-25 rounded-full bg-sky-200/50 blur-[0.5px]" />
          </div>
        </div>
      </div>

      {/* Object 2: Frosted Glass Torus / Gyro Ring (Mid-Upper Left) */}
      <div
        className="absolute left-[4%] top-[24%] hidden md:block animate-[spin-slow_65s_linear_infinite]"
        style={{ width: "220px", height: "220px" }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full drop-shadow-[0_12px_24px_rgba(99,102,241,0.12)]"
        >
          <defs>
            <linearGradient id="ring-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.5" />
              <stop offset="70%" stopColor="#818cf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="ring-gradient-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {/* Outer Ring */}
          <circle
            cx="100"
            cy="100"
            r="82"
            fill="url(#ring-gradient-2)"
            stroke="url(#ring-gradient-1)"
            strokeWidth="8"
            strokeDasharray="420 40"
            strokeLinecap="round"
          />
          {/* Inner accent ring */}
          <circle
            cx="100"
            cy="100"
            r="64"
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          {/* Light bead */}
          <circle cx="100" cy="18" r="4.5" fill="#ffffff" filter="drop-shadow(0 0 4px #38bdf8)" />
        </svg>
      </div>

      {/* Object 3: Floating Prismatic Glass Diamond Facet (Mid Left / Work Section) */}
      <div
        className="absolute left-[8%] top-[55%] hidden lg:block animate-[float-medium_20s_ease-in-out_infinite]"
        style={{ width: "110px", height: "110px" }}
      >
        <div className="relative h-full w-full rotate-45 rounded-3xl border border-white/60 bg-gradient-to-br from-white/35 via-sky-100/15 to-indigo-200/25 p-1.5 shadow-[0_16px_36px_-8px_rgba(99,102,241,0.16),inset_0_2px_4px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(99,102,241,0.15)] backdrop-blur-xs">
          <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-tl from-white/40 to-transparent">
            {/* Center prismatic core */}
            <div className="h-5 w-5 rounded-md bg-white/75 shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
          </div>
        </div>
      </div>

      {/* Object 4: Floating Glass Orb / Droplet (Mid Right / Skills Section) */}
      <div
        className="absolute right-[5%] top-[58%] hidden sm:block animate-[float-reverse_16s_ease-in-out_infinite]"
        style={{ width: "140px", height: "140px" }}
      >
        <div className="relative h-full w-full rounded-full border border-white/60 bg-gradient-to-br from-white/45 via-teal-100/20 to-sky-200/30 p-1.5 shadow-[0_18px_40px_-10px_rgba(45,212,191,0.2),inset_0_2.5px_4px_rgba(255,255,255,0.95),inset_0_-3px_8px_rgba(45,212,191,0.2)]">
          <div className="relative h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.85)_0%,rgba(204,251,241,0.3)_30%,rgba(186,230,253,0.1)_60%,rgba(94,234,212,0.25)_100%)]">
            <div className="absolute left-6 top-5 h-2.5 w-4 -rotate-30 rounded-full bg-white/95 blur-[0.3px]" />
          </div>
        </div>
      </div>

      {/* Object 5: Floating Frosted Glass Capsule / Pill (Lower Right / Journey Section) */}
      <div
        className="absolute right-[12%] top-[78%] hidden md:block animate-[float-medium_24s_ease-in-out_infinite]"
        style={{ width: "200px", height: "64px" }}
      >
        <div className="relative h-full w-full -rotate-12 rounded-full border border-white/60 bg-gradient-to-r from-white/35 via-sky-100/20 to-indigo-200/25 p-1 shadow-[0_16px_36px_-8px_rgba(56,189,248,0.18),inset_0_2px_4px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(129,140,248,0.15)]">
          <div className="flex h-full w-full items-center justify-between px-5 rounded-full bg-white/10">
            <div className="h-2 w-2 rounded-full bg-white/80 shadow-[0_0_6px_rgba(255,255,255,0.9)]" />
            <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            <div className="h-2 w-2 rounded-full bg-sky-300/80" />
          </div>
        </div>
      </div>

      {/* Object 6: Small Liquid Dewdrop Pair (Bottom Left / Footer) */}
      <div
        className="absolute bottom-[10%] left-[6%] hidden sm:block animate-[float-slow_21s_ease-in-out_infinite]"
        style={{ width: "90px", height: "90px" }}
      >
        <div className="relative h-full w-full rounded-full border border-white/55 bg-gradient-to-br from-white/45 via-blue-100/20 to-sky-200/25 shadow-[0_12px_28px_-6px_rgba(56,189,248,0.16),inset_0_2px_3px_rgba(255,255,255,0.9)]">
          <div className="absolute left-4 top-3.5 h-2 w-3 -rotate-25 rounded-full bg-white/90" />
        </div>
        {/* Companion baby droplet */}
        <div className="absolute -right-4 -top-3 h-7 w-7 rounded-full border border-white/50 bg-white/35 shadow-[0_4px_12px_rgba(56,189,248,0.12),inset_0_1px_2px_rgba(255,255,255,0.9)]" />
      </div>

      {/* Object 7: Floating Frosted Glass Octagon Prism (Mid Right / Near Skills) */}
      <div
        className="absolute right-[4%] top-[34%] hidden xl:block animate-[float-medium_22s_ease-in-out_infinite]"
        style={{ width: "125px", height: "125px" }}
      >
        <div className="relative h-full w-full rotate-12 rounded-[2rem] border border-white/70 bg-gradient-to-br from-white/40 via-purple-100/20 to-indigo-200/30 p-2 shadow-[0_20px_45px_-10px_rgba(168,85,247,0.18),inset_0_2.5px_4px_rgba(255,255,255,0.95),inset_0_-3px_6px_rgba(168,85,247,0.15)] backdrop-blur-xs">
          <div className="flex h-full w-full items-center justify-center rounded-[1.5rem] border border-white/40 bg-white/10">
            <div className="h-6 w-6 rounded-lg bg-white/60 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </div>
        </div>
      </div>

      {/* Object 8: Floating Glass Curved Teardrop (Lower Mid / Near Experience) */}
      <div
        className="absolute left-[3%] top-[68%] hidden lg:block animate-[float-slow_19s_ease-in-out_infinite]"
        style={{ width: "105px", height: "105px" }}
      >
        <div className="relative h-full w-full rounded-tr-[3.5rem] rounded-bl-[3.5rem] rounded-tl-xl rounded-br-xl border border-white/65 bg-gradient-to-tl from-white/40 via-amber-100/15 to-rose-200/25 p-2 shadow-[0_18px_36px_-8px_rgba(244,63,94,0.15),inset_0_2px_4px_rgba(255,255,255,0.95)]">
          <div className="h-full w-full rounded-tr-[2.8rem] rounded-bl-[2.8rem] bg-gradient-to-br from-white/30 to-transparent flex items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-white/80" />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3B. SUBTLE FIGMA-STYLE CANVAS RULER & MARGIN GUIDES      */}
      {/* ======================================================== */}
      <div className="absolute top-24 left-6 hidden 2xl:flex flex-col gap-1 text-[10px] font-mono text-slate-400/40 select-none">
        <span>X: 0048</span>
        <span>Y: 0120</span>
        <span className="text-[9px] text-sky-500/40">GRID: 8PT</span>
      </div>
      <div className="absolute top-24 right-6 hidden 2xl:flex flex-col items-end gap-1 text-[10px] font-mono text-slate-400/40 select-none">
        <span>W: 1440</span>
        <span>H: AUTO</span>
        <span className="text-[9px] text-indigo-500/40">AUTO-LAYOUT</span>
      </div>

      {/* ======================================================== */}
      {/* 4. PRISMATIC 4-POINT SPARKLE STARS (Optical Glints)      */}
      {/* ======================================================== */}

      {/* Sparkle 1: Top Left near Hero */}
      <div
        className="absolute left-[3%] top-[12%] opacity-60 sm:left-[7%] sm:top-[14%] sm:opacity-100 animate-[twinkle_4.2s_ease-in-out_infinite]"
        style={{ animationDelay: "0s" }}
      >
        <SparkleStar size={20} color="#38bdf8" />
      </div>

      {/* Sparkle 2: Upper Right near Orb */}
      <div
        className="absolute right-[6%] top-[9%] opacity-60 sm:right-[22%] sm:top-[10%] sm:opacity-100 animate-[twinkle_5.1s_ease-in-out_infinite]"
        style={{ animationDelay: "1.4s" }}
      >
        <SparkleStar size={18} color="#818cf8" />
      </div>

      {/* Sparkle 3: Mid Left near Projects */}
      <div
        className="hidden sm:block absolute left-[18%] top-[38%] animate-[twinkle_4.8s_ease-in-out_infinite]"
        style={{ animationDelay: "2.6s" }}
      >
        <SparkleStar size={18} color="#0284c7" />
      </div>

      {/* Sparkle 4: Mid Right near Skills & Tools */}
      <div
        className="hidden sm:block absolute right-[14%] top-[46%] animate-[twinkle_5.5s_ease-in-out_infinite]"
        style={{ animationDelay: "0.8s" }}
      >
        <SparkleStar size={26} color="#38bdf8" />
      </div>

      {/* Sparkle 5: Lower Left near Journey */}
      <div
        className="hidden sm:block absolute left-[12%] top-[72%] animate-[twinkle_4.4s_ease-in-out_infinite]"
        style={{ animationDelay: "2.1s" }}
      >
        <SparkleStar size={22} color="#818cf8" />
      </div>

      {/* Sparkle 6: Bottom Right near Contact */}
      <div
        className="absolute right-[4%] top-[90%] opacity-60 sm:right-[8%] sm:top-[88%] sm:opacity-100 animate-[twinkle_5s_ease-in-out_infinite]"
        style={{ animationDelay: "3.2s" }}
      >
        <SparkleStar size={18} color="#2dd4bf" />
      </div>
    </div>
  );
}

/**
 * Minimalist 4-point geometric sparkle star SVG
 */
function SparkleStar({ size, color }: { size: number; color: string }) {
  const gradId = `sparkle-grad-${color.replace(/[^a-zA-Z0-9]/g, "")}-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor={color} stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <path
        d="M12 0 C12 6.627 6.627 12 0 12 C6.627 12 12 17.373 12 24 C12 17.373 17.373 12 24 12 C17.373 12 12 6.627 12 0 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
