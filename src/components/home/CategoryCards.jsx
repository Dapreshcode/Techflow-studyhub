"use client";
import Link from "next/link";
import { motion } from "framer-motion";


export default function CategoryCards({categories}) {
  return (
    <section className="w-full py-20 px-6 lg:px-20 bg-gradient-to-br from-[#041221] via-[#031C30] to-[#020B16]">

      {/* SECTION TITLE */}
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 text-center animate-fade-up">
        Explore Categories
      </h2>

      {/* CATEGORY GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat, index) => {
          const topicCount = 3;  // Replace later if you have real data

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 1.3,
                delay: index * 0.25,
                type: "spring",
                stiffness: 70,
                damping: 15
              }}
            >
             <Link
  href={`/topics/${cat.slug}`}
  className="
    group relative p-6 rounded-2xl cursor-pointer
    bg-white/10 backdrop-blur-xl
    border border-white/20 
    shadow-2xl shadow-black/30
    transition transform duration-300
    hover:-translate-y-2 hover:bg-white/20
    hover:border-emerald-400/40 hover:shadow-emerald-500/20
    backdrop-blur-md
    flex flex-col h-full
  "
>

                {/* Floating Glow */}
                <div
                  className="
                    absolute inset-0 rounded-2xl 
                    bg-gradient-to-br from-blue-400/10 to-cyan-300/10 
                    opacity-0 group-hover:opacity-100 
                    blur-xl transition
                  "
                ></div>

                {/* Icon */}
                <div className="relative text-white text-3xl mb-4 opacity-90">
                  {cat.icon}
                </div>

                {/* Title */}
                <h3 className="relative text-xl font-semibold text-white mb-2">
                  {cat.title}
                </h3>

                {/* Description */}
                <p className="relative text-sm text-gray-300 leading-snug mb-8">
                  {cat.description}
                </p>

                {/* Topic Count */}
                <div className="absolute bottom-4 right-4 z-20">
                  <div className="text-xs text-emerald-300/90 bg-white/10 px-3 py-1 rounded-full font-medium">
                    {topicCount} {topicCount === 1 ? "Topic" : "Topics"}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
