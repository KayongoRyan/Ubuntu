import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";

const badgeTones = {
  Published: "border-emerald-700/15 bg-emerald-700/[0.08] text-emerald-800",
  Confirmed: "border-emerald-700/15 bg-emerald-700/[0.08] text-emerald-800",
  Completed: "border-forest/12 bg-forest/[0.06] text-[#4b4b3c]",
  Draft: "border-amber-700/15 bg-amber-600/[0.09] text-amber-800",
  Pending: "border-amber-700/15 bg-amber-600/[0.09] text-amber-800",
  Paused: "border-amber-700/15 bg-amber-600/[0.09] text-amber-800",
  Cancelled: "border-rose-700/15 bg-rose-600/[0.08] text-rose-800",
};

export const inputClass =
  "w-full rounded-[10px] border border-[e0e0e0] bg-white px-3.5 py-2.5 text-[13px] text-forest placeholder:text-forest/35 transition focus:border-clay/40 focus:outline-none focus:ring-2 focus:ring-[c5a059]/25";

export const labelClass =
  "mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgb(45 45 45 / 0.6)]";

export function PageHeader({ eyebrow, title, description, actions, children }) {
  return (
    <div className="mb-7 flex flex-col gap-5 sm:mb-8 xl:flex-row xl:items-end xl:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[8b4513]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-[clamp(1.65rem,3vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[2d2d2d]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2.5 max-w-xl text-[13px] leading-6 text-[rgb(45 45 45 / 0.6)]">
            {description}
          </p>
        ) : null}
        {children}
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2.5">{actions}</div>
      ) : null}
    </div>
  );
}

export function Card({ children, className = "" }) {
  return (
    <section
      className={`min-w-0 rounded-[14px] border border-[e0e0e0] bg-white shadow-[0_1px_2px_rgba(34,35,27,0.03)] ${className}`}
    >
      {children}
    </section>
  );
}

export function CardHeader({ title, description, action, className = "" }) {
  return (
    <div
      className={`flex flex-col gap-3 border-b border-[e7e1d5] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 ${className}`}
    >
      <div>
        <h2 className="font-display text-[15px] font-bold tracking-[-0.01em] text-[2d2d2d]">
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-[11.5px] text-[rgb(45 45 45 / 0.55)]">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
        badgeTones[status] ?? badgeTones.Draft
      }`}
    >
      <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}

const avatarTones = [
  "bg-[#e8dfce] text-[#6b4a2b]",
  "bg-[#dfe5dc] text-[#425544]",
  "bg-[#e4dfe7] text-[#574861]",
  "bg-[#f0dfd8] text-[#7b4632]",
  "bg-[#dde4e5] text-[#3f5659]",
];

export function Avatar({ name = "", size = "md", className = "" }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const tone =
    avatarTones[
      Array.from(name).reduce((sum, character) => sum + character.charCodeAt(0), 0) %
        avatarTones.length
    ];
  const dimensions =
    size === "sm"
      ? "h-8 w-8 text-[10px]"
      : size === "lg"
        ? "h-12 w-12 text-[14px]"
        : "h-[38px] w-[38px] text-[11px]";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-[0.04em] ${tone} ${dimensions} ${className}`}
      aria-hidden="true"
    >
      {initials || "US"}
    </span>
  );
}

export function StatCard({ label, value, helper, trend, icon: Icon, tone = "" }) {
  return (
    <Card className="relative overflow-hidden p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgb(45 45 45 / 0.55)]">
            {label}
          </p>
          <p className="mt-2 font-display text-[26px] font-bold leading-none tracking-[-0.035em] text-[2d2d2d]">
            {value}
          </p>
        </div>
        {Icon ? (
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full ${
              tone || "bg-[#f1ede4] text-[rgb(45 45 45 / 0.6)]"
            }`}
          >
            <Icon size={16} strokeWidth={1.8} />
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px]">
        {trend ? (
          <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-700">
            <ArrowUpRight size={12} />
            {trend}
          </span>
        ) : null}
        {helper ? <span className="text-[rgb(45 45 45 / 0.45)]">{helper}</span> : null}
      </div>
    </Card>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      {Icon ? (
        <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1ede4] text-[rgb(45 45 45 / 0.55)]">
          <Icon size={20} strokeWidth={1.6} />
        </span>
      ) : null}
      <h3 className="font-display text-[16px] font-bold text-[2d2d2d]">
        {title}
      </h3>
      {description ? (
        <p className="mt-2 max-w-sm text-[12.5px] leading-5 text-[rgb(45 45 45 / 0.55)]">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-6 py-3.5">
      <span>
        <span className="block text-[13px] font-medium text-forest">
          {label}
        </span>
        {description ? (
          <span className="mt-0.5 block text-[11.5px] leading-5 text-[rgb(45 45 45 / 0.55)]">
            {description}
          </span>
        ) : null}
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer sr-only"
        />
        <span className="relative h-6 w-10 rounded-full bg-[d8d2c5] transition peer-checked:bg-forest peer-focus-visible:ring-2 peer-focus-visible:ring-[c5a059] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white" />
        <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-4" />
      </span>
    </label>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
}) {
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open]);

  if (!open) return null;

  const maxWidth =
    size === "lg"
      ? "max-w-3xl"
      : size === "sm"
        ? "max-w-md"
        : "max-w-xl";

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[2d2d2d]/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
        className={`flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[18px] bg-[f9f7f2] shadow-2xl sm:rounded-[16px] ${maxWidth}`}
      >
        <div className="flex items-start justify-between gap-5 border-b border-[e7e1d5] px-5 py-4 sm:px-6">
          <div>
            <h2
              id="admin-modal-title"
              className="font-display text-[17px] font-bold tracking-[-0.015em] text-[2d2d2d]"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-[12px] leading-5 text-[rgb(45 45 45 / 0.55)]">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[rgb(45 45 45 / 0.55)] transition hover:bg-[#ece7dd] hover:text-[2d2d2d]"
          >
            <X size={17} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6">{children}</div>

        {footer ? (
          <div className="flex flex-col-reverse gap-2 border-t border-[e7e1d5] bg-white/70 px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
