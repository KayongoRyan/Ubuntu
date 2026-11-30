import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <div className="container-page flex min-h-[65vh] flex-col items-center justify-center py-24 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-sand text-clay">
        <Compass size={26} />
      </span>
      <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-clay">
        404 · Off the map
      </p>
      <h1 className="mt-4 max-w-xl text-balance text-5xl leading-[1.03] sm:text-6xl">
        This page took a wrong turn.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-forest/55">
        The address may have changed, or the link was never quite right. Let's
        get you back to somewhere with a view.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} />
          Back home
        </Link>
        <Link to="/stays" className="btn btn-outline">
          Browse stays
        </Link>
      </div>
    </div>
  );
}
