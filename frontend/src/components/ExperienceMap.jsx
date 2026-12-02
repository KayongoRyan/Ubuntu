export default function ExperienceMap({ className = "" }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 640 640"
        role="img"
        aria-label="Illustrated map of Musanze, Volcanoes National Park, the Twin Lakes and Lake Kivu"
        className="h-auto w-full"
        style={{ fontFamily: "'Open Sans', ui-sans-serif, sans-serif" }}
      >
        <rect width="640" height="640" fill="#f2ecdf" />
        <rect
          x="14"
          y="14"
          width="612"
          height="612"
          fill="none"
          stroke="#cfc4ae"
          strokeWidth="1"
        />

        <g fill="none" stroke="#ddd3c0" strokeWidth="1">
          <path d="M36 150c58-52 126-70 194-46s94 86 168 92 131-38 206-18" />
          <path d="M20 216c60-46 126-58 186-34s82 72 150 82 120-24 192-6" />
          <path d="M30 486c48-34 96-38 144-16s74 54 132 58 122-22 184-4" />
          <path d="M60 556c52-28 104-28 150-8s78 42 138 40 112-24 164-10" />
        </g>

        <path
          d="M344 60c64-22 172-10 230 48 34 34 26 126-24 168-54 46-148 26-200-16s-76-164-6-200Z"
          fill="#e6e8db"
          stroke="#b8bda9"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />

        <g stroke="#7b7f63" strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <path d="M378 168l30-44 30 44H378Z" />
          <path d="M442 196l26-38 26 38H442Z" />
          <path d="M326 204l22-32 22 32H326Z" />
        </g>
        <g fill="#7b7f63" fontSize="8" letterSpacing="1.2">
          <text x="394" y="158">4,507 M</text>
          <text x="454" y="186">3,711 M</text>
        </g>

        <path
          d="M34 470c44-40 104-38 164-8s112 44 144 96 8 92-62 80-142-52-202-94-76-42-44-74Z"
          fill="#c6d1c4"
          stroke="#a6b2a3"
          strokeWidth="1.2"
        />
        <path
          d="M456 306c19-14 44-7 49 13s-12 39-31 33-32-32-18-46Z"
          fill="#c6d1c4"
          stroke="#a6b2a3"
          strokeWidth="1.2"
        />
        <path
          d="M506 356c17-11 38-4 40 13s-13 30-28 25-25-27-12-38Z"
          fill="#c6d1c4"
          stroke="#a6b2a3"
          strokeWidth="1.2"
        />

        <g
          fill="none"
          stroke="#b58a63"
          strokeWidth="1.8"
          strokeDasharray="5 6"
          strokeLinecap="round"
        >
          <path d="M306 356c34-56 58-84 96-126" />
          <path d="M306 356c-38 40-78 72-112 112" />
          <path d="M306 356c58 12 108 8 154-34" />
          <path d="M306 356c-10-80 0-142 28-212" />
          <path d="M306 356c-24 44-44 92-52 152" />
        </g>

        <g>
          <circle cx="306" cy="356" r="13" fill="#f2ecdf" />
          <circle cx="306" cy="356" r="9" fill="#8b4513" />
          <circle cx="306" cy="356" r="3" fill="#f2ecdf" />
          <path
            d="M306 369l7 16-7-4-7 4 7-16Z"
            fill="#8b4513"
          />
        </g>

        <g fill="#8b4513" fontSize="10" fontWeight="600" letterSpacing="1.8">
          <text x="326" y="352">UBUNTU</text>
          <text x="326" y="364">RESIDENCE</text>
        </g>

        <g fill="#4f4d3d" fontSize="10" letterSpacing="1.8">
          <circle cx="252" cy="386" r="4" fill="#4f4d3d" />
          <text x="262" y="390">MUSANZE</text>
          <circle cx="424" cy="220" r="4" fill="#4f4d3d" />
          <text x="434" y="224">KINIGI</text>
          <circle cx="178" cy="330" r="4" fill="#4f4d3d" />
          <text x="188" y="334">RWANDA</text>
        </g>

        <g fill="#6f6a56" fontSize="9" letterSpacing="1.6">
          <text x="352" y="92">VOLCANOES NATIONAL PARK</text>
          <text x="96" y="540">LAKE KIVU</text>
          <text x="486" y="300">TWIN LAKES</text>
          <text x="486" y="536">TO KIGALI</text>
        </g>
        <path
          d="M536 520h44m-10-6 10 6-10 6"
          fill="none"
          stroke="#8b4513"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g transform="translate(78 88)">
          <circle r="22" fill="none" stroke="#b8ad97" strokeWidth="1" />
          <path
            d="M0-14 5 4 0 1-5 4 0-14Z"
            fill="#8b4513"
            stroke="none"
          />
          <text
            x="0"
            y="-28"
            textAnchor="middle"
            fill="#6f6a56"
            fontSize="9"
            letterSpacing="1.4"
          >
            N
          </text>
        </g>

        <g transform="translate(500 586)">
          <path d="M0 0h58" stroke="#6f6a56" strokeWidth="1.2" />
          <path d="M0-4v8M29-3v6M58-4v8" stroke="#6f6a56" strokeWidth="1.2" />
          <text
            x="0"
            y="16"
            fill="#6f6a56"
            fontSize="8"
            letterSpacing="1.2"
          >
            0
          </text>
          <text
            x="29"
            y="16"
            fill="#6f6a56"
            fontSize="8"
            letterSpacing="1.2"
          >
            5
          </text>
          <text
            x="58"
            y="16"
            fill="#6f6a56"
            fontSize="8"
            letterSpacing="1.2"
            textAnchor="end"
          >
            10 KM
          </text>
        </g>
      </svg>
    </div>
  );
}
