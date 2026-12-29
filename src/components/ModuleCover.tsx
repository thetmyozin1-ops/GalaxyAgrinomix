import { useState } from 'react';
import { Sprout } from 'lucide-react';
import type { ModuleItem } from '../core/types';

interface ModuleCoverProps {
  mod: ModuleItem;
  className?: string;
}

export function ModuleCover({ mod, className = 'aspect-[4/3]' }: ModuleCoverProps) {
  const [imgError, setImgError] = useState(false);

  // Module 5 uses a bespoke scientific SVG diagrammatic botanical chemistry composition
  if (mod.code === 'MOD-05' || (!mod.coverImage && mod.simulatorTag === 'tank-mix')) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#143326] ${className}`}>
        <svg
          viewBox="0 0 640 480"
          className="h-full w-full"
          role="img"
          aria-label="Molecular Mode of Action Classification Diagram"
        >
          <defs>
            <pattern id="moaGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#245B44" strokeWidth="1" strokeOpacity="0.45" />
            </pattern>
          </defs>
          <rect width="640" height="480" fill="#143326" />
          <rect width="640" height="480" fill="url(#moaGrid)" />

          {/* Concentric rotation rings */}
          <circle cx="320" cy="240" r="168" fill="none" stroke="#C29638" strokeWidth="1.5" strokeDasharray="6 8" strokeOpacity="0.65" />
          <circle cx="320" cy="240" r="112" fill="none" stroke="#E7F0EC" strokeWidth="1.2" strokeOpacity="0.3" />

          {/* Hexagonal chemistry nodes */}
          <g transform="translate(320,240)">
            {/* Center hexagon */}
            <polygon points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27" fill="#1B4634" stroke="#EAD8AC" strokeWidth="2.5" />
            <text x="0" y="-4" textAnchor="middle" fill="#FCF8EE" fontSize="18" fontFamily="IBM Plex Mono, monospace" fontWeight="600">MoA</text>
            <text x="0" y="18" textAnchor="middle" fill="#EAD8AC" fontSize="12" fontFamily="IBM Plex Mono, monospace">ROTATION</text>

            {/* Connecting bonds */}
            <line x1="0" y1="-54" x2="0" y2="-118" stroke="#C29638" strokeWidth="2" />
            <line x1="47" y1="27" x2="112" y2="64" stroke="#EAD8AC" strokeWidth="2" />
            <line x1="-47" y1="27" x2="-112" y2="64" stroke="#EAD8AC" strokeWidth="2" />

            {/* IRAC Node */}
            <g transform="translate(0,-148)">
              <rect x="-56" y="-26" width="112" height="52" rx="6" fill="#0C2118" stroke="#C29638" strokeWidth="2" />
              <text x="0" y="-4" textAnchor="middle" fill="#C29638" fontSize="15" fontFamily="IBM Plex Mono, monospace" fontWeight="600">IRAC</text>
              <text x="0" y="14" textAnchor="middle" fill="#E7F0EC" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">3A · 4A · 28</text>
            </g>

            {/* FRAC Node */}
            <g transform="translate(136,80)">
              <rect x="-56" y="-26" width="112" height="52" rx="6" fill="#0C2118" stroke="#2F7558" strokeWidth="2" />
              <text x="0" y="-4" textAnchor="middle" fill="#A9D9C2" fontSize="15" fontFamily="IBM Plex Mono, monospace" fontWeight="600">FRAC</text>
              <text x="0" y="14" textAnchor="middle" fill="#E7F0EC" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">3 · 11 · M03</text>
            </g>

            {/* HRAC Node */}
            <g transform="translate(-136,80)">
              <rect x="-56" y="-26" width="112" height="52" rx="6" fill="#0C2118" stroke="#EAD8AC" strokeWidth="2" />
              <text x="0" y="-4" textAnchor="middle" fill="#EAD8AC" fontSize="15" fontFamily="IBM Plex Mono, monospace" fontWeight="600">HRAC</text>
              <text x="0" y="14" textAnchor="middle" fill="#E7F0EC" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">9 · 15 · 2</text>
            </g>
          </g>

          {/* Formulation footer ribbon */}
          <text x="320" y="440" textAnchor="middle" fill="#EAD8AC" fontSize="12" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
            WP  →  WG  →  SC  →  SL  →  EC
          </text>
        </svg>
      </div>
    );
  }

  if (!mod.coverImage || imgError) {
    return (
      <div className={`flex w-full flex-col items-center justify-center bg-[#E7F0EC] text-[#143326] ${className}`}>
        <Sprout className="mb-2 h-8 w-8 opacity-60" strokeWidth={1.5} />
        <span className="font-mono text-xs tracking-wide opacity-75">{mod.code}</span>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#E7F0EC] ${className}`}>
      <img
        src={mod.coverImage}
        alt={mod.title.en}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}
