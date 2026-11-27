"use client";

import { useEffect, useRef } from "react";

// Native disclosures keep the menu usable before hydration and without JavaScript.
export function MenuDismiss() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const header = marker.current?.closest("header");
    if (!header) return;

    function closeOutside(event: Event) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      // A touch on the next mobile summary must keep its position until click.
      // The native details group then closes the previous section.
      if (target.closest(".nav-mobile") && header?.contains(target)) return;
      header?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(details => {
        if (!details.contains(target)) details.open = false;
      });
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !(event.target instanceof Element)) return;
      const details = event.target.closest<HTMLDetailsElement>("details[open]");
      if (!details || !header?.contains(details)) return;
      details.open = false;
      details.querySelector("summary")?.focus();
      event.preventDefault();
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    header.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      header.removeEventListener("keydown", closeOnEscape);
    };
  }, []);
  return <span hidden ref={marker} />;
}
