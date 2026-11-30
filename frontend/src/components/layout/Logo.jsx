import { Link } from "react-router-dom";

export default function Logo({ tone = "dark", className = "" }) {
  const light = tone === "light";
  const ink = light ? "#f9f7f2" : "#2d2d2d";

  return (
    <Link
      to="/"
      aria-label="Ubuntu Residence home"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <svg
        width="34"
        height="37"
        viewBox="0 0 36 38"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 35V19.5C3 11.492 9.492 5 17.5 5S32 11.492 32 19.5V35"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="17.5" cy="21" r="5.5" fill="#c5a059" />
        <path
          d="M8.5 35V24M26.5 35V24"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="leading-none">
        <span
          className="font-display block text-[19px] font-bold uppercase leading-none tracking-[0.02em]"
          style={{ color: ink }}
        >
          Ubuntu
        </span>
        <span
          className="font-button mt-1 block text-[8px] font-bold uppercase tracking-[0.28em]"
          style={{ color: ink, opacity: 0.6 }}
        >
          Residence
        </span>
      </span>
    </Link>
  );
}
