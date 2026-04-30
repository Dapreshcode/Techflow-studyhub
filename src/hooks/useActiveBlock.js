"use client";
import { useEffect, useState } from "react";

export function useActiveBlock() {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const blocks = document.querySelectorAll("[data-block-id]");
    if (!blocks.length) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.dataset.blockId);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0.1
      }
    );

    blocks.forEach(block => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return activeId;
}
