"use client";
import { useEffect, useState } from "react";
import { validPages } from "../navigation";

export function useDocsNavigation() {
  const [page, setPage] = useState("introduction");
  useEffect(() => {
    function update() {
      const hash = location.hash.slice(1);
      const [id, section] = hash.split("/");
      if (validPages.has(id)) {
        setPage(id);
        if (!section) window.scrollTo({ top: 0, behavior: "instant" });
      } else if (!hash) {
        setPage("introduction");
        window.scrollTo({ top: 0, behavior: "instant" });
      } else if (!document.getElementById(hash)) {
        setPage("introduction");
      }
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    let frame = 0;
    const move = () => {
      const [id, section] = location.hash.slice(1).split("/");
      if (id === page && section) {
        frame = requestAnimationFrame(() =>
          document.getElementById(section)?.scrollIntoView({ block: "start" }),
        );
      }
    };
    move();
    window.addEventListener("hashchange", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", move);
    };
  }, [page]);
  return page;
}
