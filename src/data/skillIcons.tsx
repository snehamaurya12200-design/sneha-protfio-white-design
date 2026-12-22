import React from "react";

export function BrandLogo({ name }: { name: string }) {
  switch (name) {
    case "figma":
      return (
        <svg viewBox="0 0 38 57" width={22} height={22} fill="none" aria-label="Figma" className="shrink-0 drop-shadow-[0_1px_3px_rgba(26,188,254,0.3)]">
          <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
          <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
        </svg>
      );

    case "uiux":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="UI/UX Design" className="shrink-0 drop-shadow-[0_1px_3px_rgba(168,85,247,0.35)]">
          <defs>
            <linearGradient id="uiux-canvas-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id="uiux-pen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>
          {/* Layered UI Artboard */}
          <rect x="2" y="3" width="15" height="18" rx="3" fill="url(#uiux-canvas-grad)" />
          {/* Interface Card Elements inside artboard */}
          <rect x="4.5" y="5.5" width="10" height="3" rx="1" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="4.5" y="10" width="5.5" height="2" rx="0.75" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="4.5" y="13.5" width="7.5" height="2" rx="0.75" fill="#FFFFFF" fillOpacity="0.7" />
          <circle cx="12.5" cy="11" r="1.5" fill="#06B6D4" />
          {/* Vector Pen / Design Cursor */}
          <path
            d="M19.8 11.2l-4.5 4.5-.8 3.8a.5.5 0 0 0 .6.6l3.8-.8 4.5-4.5a1.5 1.5 0 0 0-2.1-2.1l-1.5-1.5z"
            fill="url(#uiux-pen-grad)"
          />
          <circle cx="19.5" cy="14.5" r="1" fill="#FFFFFF" />
        </svg>
      );

    case "productdesign":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Product Design" className="shrink-0 drop-shadow-[0_1px_3px_rgba(59,130,246,0.35)]">
          <defs>
            <linearGradient id="pd-cube-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <linearGradient id="pd-cube-left" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
            <linearGradient id="pd-cube-right" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          {/* Isometric 3D Modular Product Block */}
          <path d="M12 2l8 4.6v7.8L12 19l-8-4.6V6.6L12 2z" fill="none" />
          <path d="M12 2l8 4.6-8 4.6-8-4.6L12 2z" fill="url(#pd-cube-top)" />
          <path d="M4 6.6l8 4.6v7.8l-8-4.6V6.6z" fill="url(#pd-cube-left)" />
          <path d="M12 11.2l8-4.6v7.8l-8 4.6v-7.8z" fill="url(#pd-cube-right)" />
          {/* Specular Design Geometry Highlights */}
          <circle cx="12" cy="7" r="1.5" fill="#FFFFFF" fillOpacity="0.9" />
          <path d="M16 11.5l2 1.2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case "userflows":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="User Flows" className="shrink-0 drop-shadow-[0_1px_3px_rgba(20,184,166,0.35)]">
          {/* Flow Connectors */}
          <path d="M6 7h6a3 3 0 0 1 3 3v2a3 3 0 0 0 3 3h1" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 7v8a3 3 0 0 0 3 3h3" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
          {/* Step 1: Coral Start Node */}
          <rect x="2" y="4" width="6" height="6" rx="2" fill="#EF4444" />
          <circle cx="5" cy="7" r="1.2" fill="#FFFFFF" />
          {/* Step 2: Amber Decision Diamond */}
          <rect x="15" y="12" width="6" height="6" rx="2" fill="#F59E0B" />
          <circle cx="18" cy="15" r="1.2" fill="#FFFFFF" />
          {/* Step 3: Emerald Goal Node */}
          <rect x="11" y="15" width="6" height="6" rx="2" fill="#10B981" />
          <circle cx="14" cy="18" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case "accessibility":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Accessibility" className="shrink-0 drop-shadow-[0_1px_3px_rgba(37,99,235,0.35)]">
          <defs>
            <linearGradient id="a11y-circle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10" fill="url(#a11y-circle-grad)" />
          {/* Universal Accessibility Figure */}
          <circle cx="12" cy="7" r="2" fill="#FFFFFF" />
          <path
            d="M6 10.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5a1 1 0 0 1-1 1h-2v3.5l1.5 3a1 1 0 0 1-1.8.9L12.5 16h-1l-1.7 3.4a1 1 0 0 1-1.8-.9l1.5-3V12H7.5a1 1 0 0 1-1-1v-.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "googlegemini":
      return (
        <svg viewBox="0 0 24 24" width={23} height={23} fill="none" aria-label="Google Gemini" className="shrink-0 drop-shadow-[0_1px_4px_rgba(124,92,252,0.45)]">
          <defs>
            <linearGradient id="gemini-brand-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4E87F8" />
              <stop offset="35%" stopColor="#7C5CFC" />
              <stop offset="70%" stopColor="#D858A8" />
              <stop offset="100%" stopColor="#F4B400" />
            </linearGradient>
          </defs>
          <path
            d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"
            fill="url(#gemini-brand-grad)"
          />
        </svg>
      );

    case "promptengineering":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Prompt Engineering" className="shrink-0 drop-shadow-[0_1px_4px_rgba(245,158,11,0.35)]">
          <defs>
            <linearGradient id="pe-badge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
            <linearGradient id="pe-spark-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Prompt Terminal Badge */}
          <rect width="24" height="24" rx="5" fill="url(#pe-badge-grad)" />
          {/* Terminal Prompt symbols */}
          <path d="M5 8l4 3.5L5 15" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="11" y1="15" x2="14" y2="15" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
          {/* Radiant Multi-color Prompt Sparkle Star */}
          <path
            d="M18.5 4.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"
            fill="url(#pe-spark-grad)"
          />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="HTML5" className="shrink-0 drop-shadow-[0_1px_3px_rgba(227,79,38,0.35)]">
          <path d="M2.5 1.5h19l-1.73 19.5L12 23.5l-7.77-2.5L2.5 1.5z" fill="#E34F26" />
          <path d="M12 21.5l6.38-2.05L19.8 3.25H12V21.5z" fill="#EF652A" />
          <path d="M12 8.7h4.1l-.29 3.25H12v2.85h3.6l-.37 4.1-3.23.9V21.5l5.8-1.6.7-7.7.2-2.3.2-2.5H12V8.7zm0-4.1h7.8l.2-2.2H12v2.2z" fill="#FFFFFF" />
          <path d="M12 8.7H7.9l.2 2.2h3.9V8.7zm0 6.1H8.4l.2 2.2 3.4.9V21.5l-5.8-1.6-.4-4.5-.3-3.2-.2-2.5H12v2.85zm0-8.3H4.2l.2 2.2H12V6.5z" fill="#EBEBEB" />
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="CSS3" className="shrink-0 drop-shadow-[0_1px_3px_rgba(21,114,182,0.35)]">
          <path d="M2.5 1.5h19l-1.73 19.5L12 23.5l-7.77-2.5L2.5 1.5z" fill="#1572B6" />
          <path d="M12 21.5l6.38-2.05L19.8 3.25H12V21.5z" fill="#33A9DC" />
          <path d="M12 11.2h3.85l-.36 4-3.49.95V18.1l5.48-1.5.7-7.85H12v2.45zm0-4.8h7.85l.2-2.3H12V6.4z" fill="#FFFFFF" />
          <path d="M12 11.2H7.95l.2 2.45h3.85V11.2zm0 4.95H8.35l.2 2.45 3.45.95v-2.35l-3.25-.9-.2-2.45H12v2.3zm0-8.65H4.15l.2 2.3H12V7.5z" fill="#EBEBEB" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="JavaScript" className="shrink-0 drop-shadow-[0_1px_3px_rgba(247,223,30,0.4)]">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path d="M6.5 17.5c.3.5.7.9 1.4.9.7 0 1.2-.3 1.2-1v-5.6h1.7v5.6c0 1.9-1.1 2.8-2.8 2.8-1.4 0-2.3-.7-2.7-1.6l1.2-1.1zm8.2.1c.4.3.9.5 1.5.5.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.6-.3c-1.3-.6-2.1-1.3-2.1-2.7 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2 .4 2.5 1.3l-1.2.9c-.3-.5-.7-.7-1.3-.7-.6 0-1 .3-1 .7 0 .5.3.7 1.1 1l.6.3c1.5.6 2.3 1.4 2.3 2.8 0 1.6-1.3 2.6-3 2.6-1.5 0-2.5-.6-3-1.6l1.4-.9z" fill="#000000" />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="TypeScript" className="shrink-0 drop-shadow-[0_1px_3px_rgba(49,120,198,0.4)]">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M11.5 8.5H5.5V10.2H7.6V18H9.4V10.2H11.5V8.5zm4.8 4.7c1.3.5 1.9 1.1 1.9 2.2 0 1.6-1.3 2.7-3.4 2.7-1.3 0-2.4-.4-3.1-1.1l.9-1.4c.6.5 1.4.8 2.2.8.9 0 1.5-.4 1.5-1 0-.6-.4-.9-1.3-1.3l-.9-.4c-1.4-.6-2.2-1.3-2.2-2.5 0-1.5 1.2-2.5 3.1-2.5 1.2 0 2.1.3 2.8.8l-.8 1.4c-.5-.4-1.2-.6-2-.6-.9 0-1.4.4-1.4 1 0 .5.4.8 1.1 1.1l1.6.8z" fill="#FFFFFF" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="-11.5 -10.23 23 20.46" width={24} height={24} aria-label="React" className="shrink-0 drop-shadow-[0_1px_4px_rgba(0,216,255,0.45)]">
          <circle cx="0" cy="0" r="2.1" fill="#00D8FF" />
          <g stroke="#00D8FF" strokeWidth="1.15" fill="none">
            <ellipse rx="10.8" ry="4.2" />
            <ellipse rx="10.8" ry="4.2" transform="rotate(60)" />
            <ellipse rx="10.8" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" width={24} height={24} fill="none" aria-label="Tailwind CSS" className="shrink-0 drop-shadow-[0_1px_3px_rgba(56,189,248,0.4)]">
          <path
            d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.57.89 2.29 1.62C13.67 10.62 15.03 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.57-.89-2.29-1.62C16.34 6.18 14.98 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.57.89 2.29 1.62C7.67 17.81 9.03 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.57-.89-2.29-1.62C10.34 13.38 8.98 12 6 12z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Vercel" className="shrink-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
          <defs>
            <linearGradient id="vercel-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <path d="M12 2L23 21H1L12 2z" fill="#171717" />
          <path d="M12 2L23 21H1L12 2z" stroke="url(#vercel-rim-grad)" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Git" className="shrink-0 drop-shadow-[0_1px_3px_rgba(240,80,50,0.4)]">
          <path
            d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"
            fill="#F05032"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="GitHub" className="shrink-0 drop-shadow-[0_1px_3px_rgba(88,86,214,0.35)]">
          <defs>
            <linearGradient id="gh-brand-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="12" fill="url(#gh-brand-grad)" />
          <path
            d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.63c-2.65.58-3.21-1.28-3.21-1.28-.43-1.1-1.06-1.4-1.06-1.4-.86-.6.07-.58.07-.58.96.07 1.46.98 1.46.98.85 1.46 2.23 1.04 2.77.8.09-.62.33-1.04.6-1.28-2.12-.24-4.35-1.06-4.35-4.72 0-1.04.37-1.9 1-2.56-.1-.24-.43-1.22.1-2.54 0 0 .8-.26 2.64.98a9.2 9.2 0 0 1 4.8 0c1.83-1.24 2.63-.98 2.63-.98.53 1.32.2 2.3.1 2.54.63.66 1 1.52 1 2.56 0 3.67-2.24 4.47-4.37 4.71.34.3.65.88.65 1.77v2.63c0 .26.18.56.66.46A9.5 9.5 0 0 0 12 2.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Python" className="shrink-0 drop-shadow-[0_1px_3px_rgba(55,118,171,0.35)]">
          <path
            d="M11.91 1C6.27 1 6.64 3.44 6.64 3.44l.01 2.53h5.36v.76H4.43S1 6.34 1 12c0 5.65 3 5.43 3 5.43h1.79v-2.55s-.1-3.06 3.03-3.06h5.21s2.91.05 2.91-2.83V3.88s.43-2.88-5.03-2.88zm-2.9 1.76a.91.91 0 1 1 0 1.82.91.91 0 0 1 0-1.82z"
            fill="#3776AB"
          />
          <path
            d="M12.09 23c5.64 0 5.27-2.44 5.27-2.44l-.01-2.53H12v-.76h7.57S23 17.66 23 12c0-5.65-3-5.43-3-5.43h-1.79v2.55s.1 3.06-3.03 3.06H9.97s-2.91-.05-2.91 2.83v5.11s-.43 2.88 5.03 2.88zm2.9-1.76a.91.91 0 1 1 0-1.82.91.91 0 0 1 0 1.82z"
            fill="#FFD438"
          />
        </svg>
      );

    case "c":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="C" className="shrink-0 drop-shadow-[0_1px_3px_rgba(0,89,156,0.35)]">
          <rect width="24" height="24" rx="4" fill="#00599C" />
          <path
            d="M15.5 8.2c-.4-.4-.9-.7-1.5-.9-.6-.2-1.3-.3-2-.3-1.1 0-2.1.3-2.9.9-.8.6-1.5 1.5-1.9 2.5-.4 1-.6 2.2-.6 3.5s.2 2.4.6 3.5c.4 1 1 1.9 1.9 2.5.8.6 1.8.9 2.9.9.8 0 1.5-.1 2.1-.4.6-.3 1.1-.6 1.5-1.1l1.7 1.4c-.7.8-1.5 1.3-2.3 1.7-.9.4-1.9.6-3 .6-1.6 0-3-.4-4.2-1.3-1.2-.9-2.1-2.1-2.7-3.6C4.4 15.6 4.1 13.9 4.1 12s.3-3.6.9-5.1c.6-1.5 1.5-2.7 2.7-3.6 1.2-.9 2.6-1.3 4.2-1.3 1.1 0 2.1.2 3 .6.9.4 1.7 1 2.3 1.7L15.5 8.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "cplusplus":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="C++" className="shrink-0 drop-shadow-[0_1px_3px_rgba(0,68,130,0.35)]">
          <rect width="24" height="24" rx="4" fill="#004482" />
          <path
            d="M12.5 7.5c-.3-.3-.7-.5-1.2-.7-.5-.2-1.1-.2-1.7-.2-.9 0-1.7.2-2.3.7-.6.5-1.2 1.2-1.5 2-.3.8-.5 1.8-.5 2.8s.2 2 .5 2.8c.3.8.8 1.5 1.5 2 .6.5 1.4.7 2.3.7.6 0 1.2-.1 1.7-.3.5-.2.9-.5 1.2-.8l1.3 1.2c-.6.6-1.2 1-1.9 1.3-.7.3-1.5.5-2.4.5-1.3 0-2.4-.3-3.4-1-1-.7-1.7-1.7-2.1-2.9-.5-1.2-.7-2.6-.7-4.1s.2-2.9.7-4.1c.5-1.2 1.2-2.2 2.1-2.9 1-.7 2.1-1 3.4-1 .9 0 1.7.2 2.4.5.7.3 1.3.7 1.9 1.3L12.5 7.5z"
            fill="#FFFFFF"
          />
          <path d="M16 11h-1v-1h-1v1h-1v1h1v1h1v-1h1v-1zm4.5 0h-1v-1h-1v1h-1v1h1v1h1v-1h1v-1z" fill="#00D8FF" />
        </svg>
      );

    case "openjdk":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Java" className="shrink-0 drop-shadow-[0_1px_3px_rgba(231,111,0,0.35)]">
          <path d="M8.85 18.25c2.4.15 4.9-.1 7.2-.6.75-.15 1.45-.4 1.45-.85 0-.4-.7-.65-1.3-.75-2.4-.4-5-.4-7.4-.1-1.1.15-2.2.4-2.2.9 0 .5 1.1.75 2.25.85v.55z" fill="#E76F00" />
          <path d="M7.7 20.35c2.95.1 5.95-.05 8.9-.6.75-.15 1.35-.45 1.35-.85 0-.4-.65-.65-1.25-.75-2.8-.45-5.7-.4-8.5.05-1.15.2-2.2.5-2.2.95 0 .5 1.05.8 2.2.9l-.5.3z" fill="#E76F00" />
          <path d="M12.9 8.2c.8 1 1.2 2 .9 3.2-.4 1.7-1.8 2.8-3.4 3.7.6-.8 1-1.8.9-2.7-.2-1.3-1.1-2.3-1.8-3.3-.9-1.2-1.4-2.6-1.1-4.1.3 1.3 1.1 2.3 2.1 3.2 1.2 1 2.4-.1 2.4 0z" fill="#00D8FF" />
          <path d="M16.5 11.2c.4 1.1.1 2.4-.6 3.4.6-.6 1.1-1.4 1.1-2.2 0-1.1-.6-2.1-1.2-3.1-.7-1.1-1.1-2.3-.9-3.6.1 1.2.6 2.1 1.6 3.1.8.8 1.3 1.5 1 2.4z" fill="#5382A1" />
          <path d="M16 16.1c2.1-.5 3.5-1.5 3.5-2.7 0-.7-.5-1.3-1.3-1.7.3.4.4.8.4 1.2 0 1.1-1.4 1.9-3.2 2.3l.6.9z" fill="#E76F00" />
        </svg>
      );

    case "mysql":
    case "sql":
      return (
        <svg viewBox="0 0 24 24" width={23} height={23} fill="none" aria-label="SQL Database" className="shrink-0 drop-shadow-[0_1px_3px_rgba(0,117,143,0.35)]">
          <defs>
            <linearGradient id="sql-cyl-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00758F" />
              <stop offset="50%" stopColor="#00A2C7" />
              <stop offset="100%" stopColor="#005B6E" />
            </linearGradient>
            <linearGradient id="sql-accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F29111" />
              <stop offset="100%" stopColor="#FF7A00" />
            </linearGradient>
          </defs>
          {/* Top Cylinder Disc */}
          <ellipse cx="12" cy="5" rx="8" ry="3" fill="#00A2C7" />
          <ellipse cx="12" cy="5" rx="7" ry="2" fill="#38BDF8" fillOpacity="0.4" />
          {/* Middle Tier */}
          <path d="M4 5v5c0 1.66 3.58 3 8 3s8-1.34 8-3V5" fill="none" stroke="url(#sql-cyl-grad)" strokeWidth="2.5" />
          <path d="M4 10v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" fill="none" stroke="url(#sql-cyl-grad)" strokeWidth="2.5" />
          {/* Database Query Spark */}
          <path d="M18 13.5l1.5 1.5 3-3" stroke="url(#sql-accent-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="11.5" r="1.2" fill="#F29111" />
          <circle cx="9" cy="16.5" r="1.2" fill="#F29111" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Next.js" className="shrink-0">
          <circle cx="12" cy="12" r="11" fill="#000000" />
          <path d="M7 6v12M17 18L10 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 24 24" width={23} height={23} fill="none" aria-label="PHP" className="shrink-0 drop-shadow-[0_1px_3px_rgba(79,91,147,0.35)]">
          <ellipse cx="12" cy="12" rx="11" ry="7.5" fill="#777BB4" />
          <ellipse cx="12" cy="12" rx="9.8" ry="6.5" fill="#4F5B93" />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7"
            fontWeight="bold"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-0.5px"
          >
            php
          </text>
        </svg>
      );

    case "csharp":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="C#" className="shrink-0 drop-shadow-[0_1px_3px_rgba(155,73,147,0.35)]">
          <defs>
            <linearGradient id="csharp-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A259FF" />
              <stop offset="100%" stopColor="#68217A" />
            </linearGradient>
          </defs>
          <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" fill="url(#csharp-grad)" />
          <path
            d="M11 8.5c-.8 0-1.5.3-2 .8-.6.6-.9 1.5-.9 2.7s.3 2.1.9 2.7c.5.5 1.2.8 2 .8.5 0 1-.1 1.4-.3.4-.2.8-.5 1.1-.9l1.1 1c-.5.6-1.1 1-1.7 1.3-.6.3-1.3.4-2.1.4-1.3 0-2.3-.4-3.1-1.3-.8-.9-1.2-2.1-1.2-3.7s.4-2.8 1.2-3.7c.8-.9 1.8-1.3 3.1-1.3.8 0 1.5.1 2.1.4.6.3 1.2.7 1.7 1.3l-1.1 1.1c-.3-.4-.7-.7-1.1-.9-.4-.2-.9-.3-1.4-.3z"
            fill="#FFFFFF"
          />
          <path
            d="M16 10.5v-2h1.2v2h1.3v1.1h-1.3v1.8h1.3v1.1h-1.3v2H16v-2h-1.8v2H13v-2h-1v-1.1h1v-1.8h-1v-1.1h1v-2h1.2v2H16zm-1.8 1.1H13v1.8h1.2v-1.8zm1.8 0h-1.8v1.8H16v-1.8z"
            fill="#00D8FF"
          />
        </svg>
      );

    case "r":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="R Language" className="shrink-0 drop-shadow-[0_1px_3px_rgba(39,109,195,0.35)]">
          <ellipse cx="12" cy="12" rx="10.5" ry="8" fill="#B3B5B8" fillOpacity="0.3" stroke="#8D9094" strokeWidth="1.2" />
          <ellipse cx="13.5" cy="11.5" rx="6.5" ry="5.5" fill="#FFFFFF" fillOpacity="0.9" />
          <path
            d="M8.5 7.5h5.2c1.8 0 3.1.5 3.8 1.4.7.9 1 2 1 3.2 0 1.5-.5 2.6-1.4 3.4-.6.5-1.5.8-2.6.9l4.5 4.6h-3.4l-4.1-4.2h-1.2v4.2H8.5V7.5zm3.1 4.5h2.2c.8 0 1.4-.2 1.8-.6.4-.4.6-.9.6-1.6 0-.7-.2-1.2-.6-1.6-.4-.4-1-.6-1.8-.6h-2.2v4.4z"
            fill="#276DC3"
          />
        </svg>
      );

    case "dsa":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Data Structures & Algorithms" className="shrink-0 drop-shadow-[0_1px_3px_rgba(8,145,178,0.35)]">
          {/* Tree connection edges */}
          <path d="M12 6L6.5 13M12 6L17.5 13M6.5 13L4 19M6.5 13L9.5 19M17.5 13L15 19M17.5 13L20 19" stroke="#06B6D4" strokeWidth="1.6" strokeLinecap="round" />
          {/* Root node */}
          <circle cx="12" cy="5" r="3.2" fill="#6366F1" />
          <circle cx="12" cy="5" r="1.3" fill="#FFFFFF" />
          {/* Level 1 nodes */}
          <circle cx="6.5" cy="13" r="2.6" fill="#0EA5E9" />
          <circle cx="6.5" cy="13" r="1" fill="#FFFFFF" />
          <circle cx="17.5" cy="13" r="2.6" fill="#10B981" />
          <circle cx="17.5" cy="13" r="1" fill="#FFFFFF" />
          {/* Level 2 leaf nodes */}
          <circle cx="4" cy="19" r="2" fill="#F59E0B" />
          <circle cx="9.5" cy="19" r="2" fill="#8B5CF6" />
          <circle cx="15" cy="19" r="2" fill="#EC4899" />
          <circle cx="20" cy="19" r="2" fill="#06B6D4" />
        </svg>
      );

    case "dbms":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Database Management Systems" className="shrink-0 drop-shadow-[0_1px_3px_rgba(5,150,105,0.35)]">
          <defs>
            <linearGradient id="dbms-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          {/* Primary Database Cylinder */}
          <ellipse cx="10" cy="5" rx="7" ry="2.5" fill="url(#dbms-grad)" />
          <path d="M3 5v4c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5V5" fill="none" stroke="#059669" strokeWidth="1.8" />
          <path d="M3 9v4c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5V9" fill="none" stroke="#059669" strokeWidth="1.8" />
          <path d="M3 13v4c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-4" fill="none" stroke="#059669" strokeWidth="1.8" />
          {/* Relational Table / Schema Grid on right */}
          <rect x="14" y="11" width="8" height="9" rx="1.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
          <line x1="14" y1="14" x2="22" y2="14" stroke="#0284C7" strokeWidth="1.2" />
          <line x1="18" y1="14" x2="18" y2="20" stroke="#0284C7" strokeWidth="1" strokeDasharray="1 1" />
          {/* Entity relation join arrow */}
          <path d="M12 11h2.5" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "contextengineering":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Context Engineering" className="shrink-0 drop-shadow-[0_1px_3px_rgba(168,85,247,0.35)]">
          <defs>
            <linearGradient id="ce-frame-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          {/* Multimodal Context Token Window Frame */}
          <rect x="2" y="3" width="20" height="18" rx="3.5" stroke="url(#ce-frame-grad)" strokeWidth="1.8" fill="#F8FAFC" fillOpacity="0.4" />
          {/* System Prompt Token Layer */}
          <rect x="4.5" y="5.5" width="15" height="3" rx="1.2" fill="#8B5CF6" fillOpacity="0.85" />
          {/* Memory / Few-shot Token Slots */}
          <rect x="4.5" y="10" width="7" height="2.5" rx="1" fill="#EC4899" fillOpacity="0.85" />
          <rect x="12.5" y="10" width="7" height="2.5" rx="1" fill="#3B82F6" fillOpacity="0.85" />
          {/* Attention Vector Connections */}
          <path d="M8 12.5v3M16 12.5v3" stroke="#A855F7" strokeWidth="1.2" strokeDasharray="1.5 1.5" />
          {/* Output / Reasoning Token */}
          <rect x="4.5" y="15.5" width="15" height="3" rx="1.2" fill="#10B981" />
          <circle cx="17" cy="17" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case "netlify":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Netlify" className="shrink-0 drop-shadow-[0_1px_3px_rgba(0,199,183,0.35)]">
          {/* Netlify Turquoise Diamond / Multi-polygon facets */}
          <path d="M16.5 1.5L6.5 9.5l3.5 3 7.5-6.5-1-4.5z" fill="#00C7B7" />
          <path d="M6.5 9.5l-5 4 4.5 4 5-3.5-4.5-4.5z" fill="#05BDC4" />
          <path d="M17.5 6L10 12.5l3.5 3.5 7.5-3-3.5-7z" fill="#24C1B8" />
          <path d="M6 17.5l5.5 5 9.5-8-7.5-1-7.5 4z" fill="#00C7B7" />
          <path d="M1 13.5l5 4 5.5-4-5-3.5-5.5 3.5z" fill="#029688" />
        </svg>
      );

    case "lovable":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Lovable" className="shrink-0 drop-shadow-[0_1px_3px_rgba(236,72,153,0.35)]">
          <defs>
            <linearGradient id="lovable-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF5E62" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path
            d="M12 21.1C11.7 21.1 11.4 21 11.1 20.8C6.6 17.5 3 13.9 3 9.4C3 6.2 5.4 3.6 8.5 3.6C10.1 3.6 11.5 4.4 12 5.4C12.5 4.4 13.9 3.6 15.5 3.6C18.6 3.6 21 6.2 21 9.4C21 13.9 17.4 17.5 12.9 20.8C12.6 21 12.3 21.1 12 21.1Z"
            fill="url(#lovable-grad)"
          />
          <circle cx="8.8" cy="8.6" r="1.3" fill="#FFFFFF" fillOpacity="0.45" />
        </svg>
      );

    case "canva":
      return (
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-label="Canva" className="shrink-0 drop-shadow-[0_1px_3px_rgba(0,196,204,0.38)]">
          <defs>
            <linearGradient id="canva-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="60%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill="url(#canva-grad)" />
          <path
            d="M15.4 14.3c-.6.8-1.7 1.4-2.9 1.4-2.1 0-3.6-1.5-3.6-3.7s1.5-3.7 3.6-3.7c1.2 0 2.2.5 2.8 1.3l-1.5 1.1c-.4-.5-.8-.7-1.4-.7-1.1 0-1.8.8-1.8 2s.7 2 1.8 2c.6 0 1.1-.3 1.5-.8l1.5 1.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    default:
      return null;
  }
}
