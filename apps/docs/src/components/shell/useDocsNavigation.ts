"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { validPages } from "../navigation";
import { pathFor } from "../../content/routes";

/** Upgrade old #page and #page/section URLs to their canonical routes. */
export function useDocsNavigation(page: string) {
  const router = useRouter();
  useEffect(() => {
    let frame = 0;
    function update() {
      const hash = location.hash.slice(1);
      if (!hash) return;
      const [id, section] = hash.split("/");
      // Real in-page anchors take precedence over legacy page identifiers.
      if (!section && document.getElementById(hash)) {
        frame = requestAnimationFrame(() =>
          document.getElementById(hash)?.scrollIntoView({ block: "start" }),
        );
        return;
      }
      if (validPages.has(id)) {
        const target = pathFor(id, section);
        if (location.pathname + location.hash !== target)
          router.replace(target);
      }
    }
    update();
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", update);
    };
  }, [page, router]);
}
