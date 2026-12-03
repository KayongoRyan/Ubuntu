function PlaceMarker({ x, y, label, highlighted = false }) {
  const color = highlighted ? "#d4c77c" : "#c8bd70";

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="4" fill={color} />
      <path d="M0 4v13" stroke={color} strokeWidth="1.5" />
      <text
        x="8"
        y="13"
        fill={highlighted ? color : "#f6f3f1"}
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.5"
      >
        {label}
      </text>
    </g>
  );
}

export default function MusanzeRegionalMap({ className = "" }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 640 640"
        role="img"
        aria-label="Illustrated, not-to-scale map of Musanze, Volcanoes National Park, Kinigi, the Twin Lakes, Lake Kivu and Kigali"
        className="h-auto w-full"
        style={{ fontFamily: "'Open Sans', ui-sans-serif, sans-serif" }}
      >
        <rect width="640" height="640" fill="#f6f3f1" />

        <g
          stroke="#f6f3f1"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="#303127"
        >
          <path d="m146 235 30-70 60-39 46 33-7 62-52 36-56 11z" />
          <path d="m236 126 71-35 52 26 8 61-43 38-49 5-7-62z" />
          <path d="m359 117 67-30 53 35 15 61-36 39-66-10-25-34 8-61z" />
          <path d="m107 294 39-59 21 33 56-11 44 48-23 58-61 28-52-32z" />
          <path d="m223 257 52-36 49-5 43-38 25 34-12 68-54 35-59-10-44-48z" />
          <path d="m392 212 66 10 39 48-29 58-60 23-28-71 12-68z" />
          <path d="m131 359 52 32 61-28 23-58 59 10 9 71-46 46-64 20-55-27-31-21z" />
          <path d="m326 315 54-35 28 71 60-23-16 58-44 45-61 5-58-4 46-46z" />
        </g>

        <g fill="#f6f3f1">
          <path d="M456 137c11-8 25-5 29 5s-4 20-16 19-23-16-13-24Z" />
          <path d="M479 167c9-6 19-3 21 5s-6 15-14 12-14-12-7-17Z" />
        </g>

        <g
          fill="none"
          stroke="#f6f3f1"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="m176 165 45 92" />
          <path d="m282 159-7 62 24 84" />
          <path d="m359 117 8 61 25 34" />
          <path d="m146 235 21 33 16 123" />
          <path d="m223 257 44 48 9 58" />
          <path d="m367 178 25 34-12 68 28 71" />
          <path d="m244 363 23-58 59 10 54-35" />
          <path d="m267 363 68 23-46 46" />
          <path d="m326 315 9 71 58 51" />
        </g>

        <PlaceMarker x={286} y={141} label="VOLCANOES NATIONAL PARK" />
        <PlaceMarker x={408} y={224} label="KINIGI" />
        <PlaceMarker x={284} y={295} label="MUSANZE" highlighted />
        <PlaceMarker x={326} y={341} label="UBUNTU RESIDENCE" highlighted />
        <PlaceMarker x={473} y={192} label="TWIN LAKES" />
        <PlaceMarker x={164} y={421} label="LAKE KIVU" />
        <PlaceMarker x={405} y={453} label="KIGALI" />
      </svg>
    </div>
  );
}
