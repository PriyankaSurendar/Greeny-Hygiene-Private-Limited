import { useState } from 'react';
import { PackageCheck } from 'lucide-react';

interface ProductImageProps {
  src: string | null;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ProductImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle = 'Greeny Hygiene Export Specification',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (src === null) {
    return (
      <div
        className="w-full h-full bg-[#EFF3EF] flex flex-col justify-between p-6 text-[#15201A] select-none"
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-xs font-mono text-[#46544C] border-b border-[#D5DDD7] pb-2">
          <span>OEM ENGINEERING SPEC</span>
          <span>40FT HQ CONSOLIDATED</span>
        </div>

        <svg
          viewBox="0 0 320 140"
          className="w-full h-32 my-2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Container outer wireframe */}
          <rect
            x="16"
            y="18"
            width="288"
            height="94"
            rx="4"
            stroke="#0F5132"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            fill="#FFFFFF"
          />
          {/* Palletized SKU modules */}
          <rect x="28" y="30" width="60" height="70" rx="2" fill="#E3ECE6" stroke="#0F5132" strokeWidth="1.2" />
          <rect x="96" y="30" width="60" height="70" rx="2" fill="#E3ECE6" stroke="#0F5132" strokeWidth="1.2" />
          <rect x="164" y="30" width="60" height="70" rx="2" fill="#E3ECE6" stroke="#0F5132" strokeWidth="1.2" />
          <rect x="232" y="30" width="60" height="70" rx="2" fill="#0F5132" fillOpacity="0.1" stroke="#0F5132" strokeWidth="1.2" />

          <text x="58" y="69" textAnchor="middle" fill="#0F5132" fontSize="10" fontFamily="monospace">
            SKU A
          </text>
          <text x="126" y="69" textAnchor="middle" fill="#0F5132" fontSize="10" fontFamily="monospace">
            SKU B
          </text>
          <text x="194" y="69" textAnchor="middle" fill="#0F5132" fontSize="10" fontFamily="monospace">
            SKU C
          </text>
          <text x="262" y="69" textAnchor="middle" fill="#0F5132" fontSize="10" fontFamily="monospace">
            OEM
          </text>

          <line x1="16" y1="126" x2="304" y2="126" stroke="#7E9185" strokeWidth="1" />
          <text x="160" y="136" textAnchor="middle" fill="#46544C" fontSize="9" fontFamily="monospace">
            CUSTOM ARTWORK · MULTI-LANGUAGE PACKAGING · SGS QC
          </text>
        </svg>

        <div className="flex items-center justify-between text-xs text-[#46544C] border-t border-[#D5DDD7] pt-2">
          <span>AQL 2.5 Inspected</span>
          <span className="font-mono">FOB / CIF / DDP</span>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-[#EDF1EE] flex flex-col items-center justify-center p-6 text-center text-[#15201A]"
        role="img"
        aria-label={alt}
      >
        <PackageCheck className="w-8 h-8 text-[#0F5132] mb-2" strokeWidth={1.5} />
        <div className="font-display font-semibold text-sm">{fallbackTitle}</div>
        <div className="text-xs text-[#46544C] mt-1">{fallbackSubtitle}</div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
