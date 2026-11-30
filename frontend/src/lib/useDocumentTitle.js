import { useEffect } from "react";

const SITE_NAME = "Ubuntu Residence";
const DEFAULT_TITLE = "Luxury 4BR Chalet in Musanze";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = !title
      ? `${DEFAULT_TITLE} · ${SITE_NAME}`
      : title.includes(SITE_NAME)
        ? title
        : `${title} · ${SITE_NAME}`;
  }, [title]);
}
