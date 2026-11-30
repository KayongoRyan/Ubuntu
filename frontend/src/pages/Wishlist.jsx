import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import StayCard from "../components/StayCard.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { stays } from "../data/stays.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

export default function Wishlist() {
  useDocumentTitle("Your wishlist");
  const { ids } = useWishlist();
  const savedStays = stays.filter((stay) => ids.includes(stay.id));

  return (
    <>
      <PageHeader
        eyebrow="Saved for later"
        title="Your wishlist"
        description="The places you couldn't quite leave behind. Saved in this browser, ready when you are."
      />

      <section className="py-12 sm:py-16">
        <div className="container-page">
          {savedStays.length > 0 ? (
            <>
              <p className="text-sm text-forest/45">
                {savedStays.length}{" "}
                {savedStays.length === 1 ? "saved stay" : "saved stays"}
              </p>
              <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {savedStays.map((stay, index) => (
                  <Reveal key={stay.id} delay={(index % 3) * 70}>
                    <StayCard stay={stay} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-[1.6rem] border border-dashed border-forest/15 bg-sand/40 px-6 py-20 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-cream text-clay">
                <Heart size={22} />
              </span>
              <h2 className="mt-5 font-display text-3xl">
                Nothing saved yet
              </h2>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-forest/55">
                Tap the heart on any stay to keep it here. Your list stays in
                this browser, no account needed.
              </p>
              <Link to="/stays" className="btn btn-primary mt-7">
                Browse the collection
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
