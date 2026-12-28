"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const homeSections = ["home", "good", "finder", "schemes", "checklist"] as const;
export type HomeSection = (typeof homeSections)[number];

/** Which part of the home page is on screen. Idea pages count as "good" (ideas). */
export function useSection(): HomeSection {
  const path = usePathname();
  const [section, setSection] = useState<HomeSection>("home");
  const onIdea = path.includes("/ideas/");

  useEffect(() => {
    if (onIdea) return;
    const update = () => {
      const line = window.innerHeight * 0.4;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = homeSections.filter((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= line;
      });
      setSection(atEnd ? "checklist" : (passed.at(-1) ?? "home"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onIdea]);

  return onIdea ? "good" : section;
}
