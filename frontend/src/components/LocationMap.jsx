import { MapPin } from "lucide-react";

export default function LocationMap({ location, className = "h-64" }) {
  return (
    <div className={`relative overflow-hidden bg-[#f6f3f1] ${className}`}>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="800" height="320" fill="#f6f3f1" />
        <path
          d="M-20 260 C 90 220 170 268 270 238 S 450 188 560 222 S 720 280 840 226 L840 340 L-20 340 Z"
          fill="#dceae6"
        />
        <path
          d="M-20 292 C 100 262 200 302 320 274 S 520 232 640 266 S 760 302 840 274 L840 340 L-20 340 Z"
          fill="#b8d5cf"
          opacity="0.85"
        />
        <g stroke="#e5e1df" fill="none" strokeWidth="14" opacity="0.8">
          <path d="M-30 82 C 130 104 200 54 340 82 S 590 132 830 94" />
          <path d="M120 -20 C 150 80 118 160 176 236 S 238 306 260 350" />
        </g>
        <g stroke="#ffffff" fill="none" strokeWidth="3">
          <path d="M-30 82 C 130 104 200 54 340 82 S 590 132 830 94" />
          <path d="M120 -20 C 150 80 118 160 176 236 S 238 306 260 350" />
          <path d="M-20 178 C 120 168 260 200 430 174 S 690 138 830 172" />
          <path d="M550 -20 C 520 70 560 140 520 220 S 470 300 490 350" />
        </g>
        <g stroke="#cbd9d5" fill="none" strokeWidth="1.4" opacity="0.9">
          <ellipse cx="620" cy="60" rx="120" ry="46" />
          <ellipse cx="620" cy="60" rx="88" ry="32" />
          <ellipse cx="620" cy="60" rx="56" ry="19" />
          <ellipse cx="120" cy="250" rx="90" ry="34" />
          <ellipse cx="120" cy="250" rx="58" ry="20" />
          <ellipse cx="380" cy="130" rx="74" ry="28" />
        </g>
        <g fill="#e9e3df">
          <rect x="300" y="140" width="20" height="14" rx="2" />
          <rect x="330" y="154" width="14" height="12" rx="2" />
          <rect x="390" y="90" width="18" height="12" rx="2" />
          <rect x="470" y="120" width="14" height="10" rx="2" />
          <rect x="580" y="240" width="22" height="14" rx="2" />
          <rect x="230" y="90" width="12" height="10" rx="2" />
        </g>
      </svg>

      <div className="absolute inset-0 bg-gradient-to-t from-forest/10 via-transparent to-cream/20" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-clay/25 bg-clay/10" />
        <span className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-clay/30 bg-clay/15" />
        <span className="relative grid h-11 w-11 place-items-center rounded-full bg-clay text-cream shadow-lg shadow-clay/30">
          <MapPin size={18} />
        </span>
      </div>

      <span className="absolute right-3 top-3 rounded-full bg-cream/80 px-3 py-1.5 text-[10px] font-medium tracking-wide text-forest/55 backdrop-blur">
        Approximate location
      </span>
      <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-forest/60 backdrop-blur">
        {location}
      </span>
    </div>
  );
}
