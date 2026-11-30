import { useEffect } from "react";

const SITE_NAME = "Ubuntu Stays";
const DEFAULT_TITLE = "Handpicked stays across Africa";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `${title || DEFAULT_TITLE} · ${SITE_NAME}`;
  }, [title]);
}
