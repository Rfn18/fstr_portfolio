"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import type { RefObject } from "react";

type ThemeSection = {
  ref: RefObject<HTMLElement | null>;
  theme: "light" | "dark";
};

export function useScrollTheme(sections: ThemeSection[], triggerPoint = 0.5) {
  const lastActive = useRef<"light" | "dark" | null>(null);

  useEffect(() => {
    const compute = () => {
      const root = document.documentElement;
      const line = window.innerHeight * triggerPoint;
      let active: "light" | "dark" = "light";

      for (const { ref, theme } of sections) {
        const el = ref.current;
        if (!el) continue;
        const { top } = el.getBoundingClientRect();
        if (top <= line) active = theme;
      }

      if (active === lastActive.current) return;
      lastActive.current = active;

      if (root.dataset.theme !== active) root.dataset.theme = active;
    };

    compute();
    const handler = () => compute();
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("resize", handler);
      delete document.documentElement.dataset.theme;
    };
  }, [sections, triggerPoint]);

  useLenis(() => {
    const root = document.documentElement;
    const line = window.innerHeight * triggerPoint;
    let active: "light" | "dark" = "light";

    for (const { ref, theme } of sections) {
      const el = ref.current;
      if (!el) continue;
      const { top } = el.getBoundingClientRect();
      if (top <= line) active = theme;
    }

    if (active === lastActive.current) return;
    lastActive.current = active;

    if (root.dataset.theme !== active) root.dataset.theme = active;
  });
}
