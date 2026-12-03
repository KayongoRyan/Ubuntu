import { Heart, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext.jsx";
import { formatPrice, pluralize } from "../lib/format.js";

export default function StayCard({ stay }) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(stay.id);

  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-[1.6rem] bg-sand">
        <Link
          to={`/stays/${stay.slug}`}
          aria-label={`View ${stay.name}`}
          className="block"
        >
          <img
            src={stay.image}
            alt={stay.name}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>

        {stay.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur">
            {stay.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggle(stay.id)}
          aria-pressed={saved}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-forest backdrop-blur transition hover:scale-105 hover:bg-cream"
        >
          <Heart
            size={17}
            className={saved ? "fill-clay text-clay" : ""}
          />
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-pine/60">
            <MapPin size={12} className="shrink-0" />
            <span className="truncate">{stay.location}</span>
          </p>
          <Link
            to={`/stays/${stay.slug}`}
            className="mt-1.5 block font-display text-xl leading-snug text-forest transition hover:text-clay"
          >
            {stay.name}
          </Link>
          <p className="mt-1 text-[13px] text-forest/50">
            {stay.type} · {pluralize(stay.guests, "guest")} ·{" "}
            {pluralize(stay.bedrooms, "bedroom")}
          </p>
        </div>

        <div className="shrink-0 text-right">
          <p className="flex items-center justify-end gap-1 text-sm font-semibold">
            <Star size={13} className="fill-gold text-gold" />
            {stay.rating.toFixed(1)}
            {stay.reviews > 0 && (
              <span className="font-normal text-forest/40">
                ({stay.reviews})
              </span>
            )}
          </p>
          <p className="mt-2 whitespace-nowrap text-[13px] text-forest/50">
            <span className="font-semibold text-forest">
              {formatPrice(stay.price)}
            </span>{" "}
            / night
          </p>
        </div>
      </div>
    </article>
  );
}
