import { Link } from "react-router-dom";

export default function Logo({ tone = "dark", className = "" }) {
  const light = tone === "light";

  return (
    <Link
      to="/"
      aria-label="Ubuntu Residence home"
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
    >
      <img
        src="/ubuntu-residence-logo.png"
        alt=""
        className="h-[68px] w-[68px] object-contain"
        style={{ filter: light ? "none" : "brightness(0)" }}
      />
    </Link>
  );
}
