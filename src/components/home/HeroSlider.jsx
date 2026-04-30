
"use client";
import React, { useEffect, useRef, useState } from "react";

/**
 * HeroSlider.jsx
 * - Option A text animation (fade-up + slide-up)
 * - Smooth fade transitions, Ken-Burns zoom on images
 * - Arrow buttons, dots, keyboard left/right, touch swipe
 *
 * Usage: <HeroSlider />
 *
 * NOTE: Put your hero images in public/ (paths referenced below).
 */

const slides = [
  {
    img: "/hero1.jpg",
    title: "Powering Innovation in Engineering & Tech",
    subtitle:
      "Learn. Explore. Create. Dive into real-world engineering concepts with hands-on examples you can understand.",
  },
  {
    img: "/hero2.jpg",
    title: "Master Electrical Engineering",
    subtitle:
      "From beginner tutorials to advanced guides — study at your own pace and build strong foundational knowledge.",
  },
  {
    img: "/hero3.jpg",
    title: "Learn the Tech Skills Needed for the Future",
    subtitle:
      "Join thousands of learners gaining practical skills for school, projects, and real engineering work.",
  },
];

export default function HeroSlider() {
  // state
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true); // drives fade in/out + text animation
  const sliderRef = useRef(null);

  // config (tweak these to make slower/faster)
  const AUTO_SLIDE_MS = 7000; // time each slide stays visible
  const FADE_MS = 600; // fade out/in duration (ms)
  const IMAGE_ZOOM = 1.08; // final scale for ken-burns
  const TOUCH_THRESHOLD = 40; // px required to consider swipe

  const autoTimerRef = useRef(null);
  const touchStartX = useRef(null);
  const touchDeltaX = useRef(0);

  // helpers to move slides with fade-out -> setIndex -> fade-in
  const goTo = (nextIndex) => {
    if (nextIndex === index) return;
    setVisible(false); // fade out
    // wait for fade out duration a bit less than FADE_MS to get smoothness
    setTimeout(() => {
      setIndex(((nextIndex % slides.length) + slides.length) % slides.length);
      setVisible(true); // fade in
    }, FADE_MS - 80);
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  // auto slide setup
  useEffect(() => {
    // start visible on mount
    setVisible(true);

    const startAuto = () => {
      clearInterval(autoTimerRef.current);
      autoTimerRef.current = setInterval(() => {
        // trigger fade/advance
        setVisible(false);
        setTimeout(() => {
          setIndex((i) => (i + 1) % slides.length);
          setVisible(true);
        }, FADE_MS - 80);
      }, AUTO_SLIDE_MS);
    };

    startAuto();
    return () => clearInterval(autoTimerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // reset auto timer when user manually interacts (so it doesn't jump immediately)
  const resetAuto = () => {
    clearInterval(autoTimerRef.current);
    autoTimerRef.current = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % slides.length);
        setVisible(true);
      }, FADE_MS - 80);
    }, AUTO_SLIDE_MS);
  };

  // keyboard left/right
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        prev();
        resetAuto();
      } else if (e.key === "ArrowRight") {
        next();
        resetAuto();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // touch handlers for mobile swipe
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const onTouchStart = (e) => {
      touchStartX.current = e.touches[0].clientX;
      touchDeltaX.current = 0;
    };

    const onTouchMove = (e) => {
      if (!touchStartX.current) return;
      touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    };

    const onTouchEnd = () => {
      const dx = touchDeltaX.current;
      if (Math.abs(dx) > TOUCH_THRESHOLD) {
        if (dx > 0) {
          prev();
        } else {
          next();
        }
        resetAuto();
      }
      touchStartX.current = null;
      touchDeltaX.current = 0;
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div
      ref={sliderRef}
      className="relative w-full h-[85vh] overflow-hidden select-none bg-gradient-to-br from-[#041221] via-[#031C30] to-[#020B16]"
      aria-roledescription="carousel"
      aria-label="Homepage hero"
    >
      {/* Slides */}
      {slides.map((s, i) => {
        const isActive = i === index;

        return (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out
              ${isActive && visible ? "opacity-100" : "opacity-0"}`}
            aria-hidden={!isActive}
            style={{
              // ensure layering; active slide on top
              zIndex: isActive ? 10 : 1,
            }}
          >
            {/* background image with ken-burns effect */}
            <div
              className="absolute inset-0 bg-center bg-cover transform transition-transform duration-10000 ease-linear"
              style={{
                backgroundImage: `url(${s.img})`,
                // subtle slow zoom: when visible -> scaled, when not -> normal
                transform: isActive && visible ? `scale(${IMAGE_ZOOM})` : "scale(1)",
                willChange: "transform",
                filter: "brightness(0.45)",
              }}
            />

            {/* gradient glass overlay (soft) */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 via-blue-900/20 to-emerald-700/15 backdrop-blur-[1px]" />

            {/* centered glassy card / text area */}
            <div className="absolute inset-0 flex items-center justify-start px-6 lg:px-20">
              <div
                className={`max-w-3xl text-left transform transition-all duration-700
                  ${visible && isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
                `}
                aria-hidden={!isActive}
              >
                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-lg">
                  {s.title}
                </h1>

                <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl">
                  {s.subtitle}
                </p>

                <div
                  className={`mt-8 flex gap-4 transition-opacity duration-500
                    ${visible && isActive ? "opacity-100" : "opacity-0"}`}
                >
                  <a
                    href="#articles"
                    className="inline-block px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg"
                    onClick={() => resetAuto()}
                  >
                    Explore Articles
                  </a>

                  <a
                    href="#videos"
                    className="inline-block px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold backdrop-blur-md border border-white/20"
                    onClick={() => resetAuto()}
                  >
                    Watch Videos
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Left/Right Arrows */}
      <button
        aria-label="Previous slide"
        onClick={() => {
          prev();
          resetAuto();
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md shadow"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <button
        aria-label="Next slide"
        onClick={() => {
          next();
          resetAuto();
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md shadow"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => {
              goTo(i);
              resetAuto();
            }}
            className={`w-3 h-3 rounded-full transition-transform duration-300
              ${i === index ? "bg-emerald-500 scale-125" : "bg-white/40"}
            `}
          />
        ))}
      </div>
    </div>
  );
}
