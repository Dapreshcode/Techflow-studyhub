"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function StudyBanner() {
  const bannerRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // ✅ Mount gate (prevents hydration + ref errors)
  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ Safe useScroll binding (ONLY after mount)
  const { scrollYProgress } = useScroll(
    mounted
      ? {
          target: bannerRef,
          offset: ["start end", "end start"],
        }
      : {}
  );

  const yLayer1 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], [0, -40]);

  // Spotlight (Option E)
  const [spot, setSpot] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!bannerRef.current) return;
    const rect = bannerRef.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Counter Animation Numbers
  const statVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.2 + i * 0.2, duration: 0.8, ease: "easeOut" },
    }),
  };

  // ✅ Freeze random values ONCE (prevents hydration mismatch)
  const sparks = useMemo(
    () =>
      [...Array(12)].map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        duration: 4 + Math.random() * 3,
        delay: Math.random() * 2,
      })),
    []
  );

  const bubbles = useMemo(
    () =>
      [...Array(10)].map(() => ({
        size: 20 + Math.random() * 40,
        left: Math.random() * 100,
        bottom: 50 + Math.random() * 100,
        duration: 6 + Math.random() * 4,
      })),
    []
  );

  if (!mounted) return null;

  return (
    <section
      ref={bannerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full overflow-hidden select-none"
      style={{ marginTop: 0, background: "transparent" }}
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background: `radial-gradient(
            400px circle at ${spot.x}px ${spot.y}px,
            rgba(255,255,255,0.12),
            transparent 70%
          )`,
          transition: "background 0.1s ease",
        }}
      />

      {/* Background Video */}
      <motion.video
        style={{ y: yLayer1 }}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.15] z-0"
      >
        <source src="/study-video.mp4" type="video/mp4" />
      </motion.video>

      {/* Animated Gradient Border */}
      <div className="absolute inset-0 p-[2px] pointer-events-none z-30
        before:absolute before:inset-0
        before:bg-gradient-to-r before:from-purple-500 before:via-blue-500 before:to-purple-500
        before:bg-[length:200%_200%] before:animate-gradient-spin" />

      {/* Light Beam */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/20 to-white/5 pointer-events-none z-10"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ mixBlendMode: "overlay" }}
      />

      {/* Soft Fog */}
      <motion.div
        className="absolute inset-0 bg-[url('/fog.png')] bg-cover opacity-20 z-10"
        animate={{ x: ["0%", "15%", "0%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating Spark Particles */}
      {sparks.map((s, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 bg-white/70 rounded-full z-20"
          style={{ top: `${s.top}%`, left: `${s.left}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.3, 1, 0.3] }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
          }}
        />
      ))}

      {/* Floating Bubbles */}
      {bubbles.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/10 backdrop-blur-md z-10"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            bottom: `-${b.bottom}px`,
          }}
          animate={{
            y: [-20, -200],
            opacity: [0.2, 0.5, 0],
            scale: [0.9, 1.1],
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* MAIN CONTENT */}
      <motion.div
        style={{ y: yLayer2 }}
        className="relative z-30 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 py-16 px-6 md:py-24"
      >
        {/* TEXT */}
        <div className="flex-1 text-center md:text-left text-white">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold leading-tight mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            Study Smarter with{" "}
            <span className="text-yellow-300">Premium Learning Tools</span>
          </motion.h2>

          <TypeAnimation
            sequence={[
              "High-quality engineering notes ⚡", 1500,
              "Exam prep made simple 📘", 1500,
              "Topic breakdowns that make sense 🎯", 1500,
            ]}
            speed={45}
            repeat={Infinity}
            wrapper="span"
            className="block text-xl md:text-2xl font-semibold text-yellow-200 mb-4"
          />

          <p className="text-base md:text-lg opacity-90 mb-6">
            Access well-structured content designed to help you learn faster,
            understand deeply, and perform better.
          </p>

          <motion.button
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            className="relative bg-white text-indigo-700 font-bold py-3 px-8 rounded-full shadow-xl overflow-hidden"
          >
            Explore Study Materials
          </motion.button>
        </div>

        {/* Illustration */}
        <motion.img
          src="/your-illustration.png"
          alt="Study Illustration"
          className="w-52 md:w-80 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
      </motion.div>
    </section>
  );
}
