"use client";
import React, { useMemo } from "react";
import { motion } from "framer-motion";

const TrendingArticles = () => {
  const posts = [
    {
      id: 1,
      title: "Why Power Factor Matters in Electrical Systems",
      category: "Power Systems",
      readTime: "4 min read",
      image: "/src/assets/trending1.jpg",
    },
    {
      id: 2,
      title: "Top 5 Engineering Innovations of 2025",
      category: "Technology",
      readTime: "3 min read",
      image: "/src/assets/trending4.jpg",
    },
    {
      id: 3,
      title: "How Inverters Convert DC to AC – Explained",
      category: "Electronics",
      readTime: "5 min read",
      image: "/src/assets/trending2.jpg",
    },
    {
      id: 4,
      title: "The Future of Smart Grids and Automation",
      category: "Energy Systems",
      readTime: "6 min read",
      image: "/src/assets/trending1.jpg",
    },
  ];

  // Generate bubbles ONCE
  const bubbles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        size: 8 + Math.random() * 18,
        left: Math.random() * 100,
        delay: Math.random() * 4,
        duration: 6 + Math.random() * 6,
      })),
    []
  );

  return (
    <section
      className="relative py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden border border-b-lime-600"
      id="Trendingpost"
    >
      {/* Floating bubbles */}
      {bubbles.map((b) => (
        <motion.div
          key={b.id}
          className="absolute bg-white/20 rounded-full backdrop-blur-md"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            bottom: "-40px",
          }}
          animate={{ y: ["0px", "-160px"], opacity: [0.4, 0.9, 0] }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-emerald-400 text-center mb-4">
          Trending Now
        </h2>
        <p className="text-gray-300 text-center mb-12">
          What engineers and students are reading this week
        </p>

        <motion.div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 1.3,
                delay: index * 0.25,
                type: "spring",
                stiffness: 70,
                damping: 15,
              }}
              className="group bg-white/10 rounded-2xl overflow-hidden border border-white/10 
                         hover:border-emerald-400/40 backdrop-blur-md transition-all"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2 text-white">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {post.category} • {post.readTime}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrendingArticles;
