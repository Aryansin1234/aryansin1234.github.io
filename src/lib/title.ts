import { useEffect } from "react";

export const SITE_TITLE = "Aryan Singh — Agentic AI & Cloud Engineer";

/* Sets the tab title for a page and puts the default back when it unmounts */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Aryan Singh` : SITE_TITLE;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [title]);
}
