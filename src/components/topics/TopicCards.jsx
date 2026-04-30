"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function TopicCards({ topics, categorySlug }) {
  if (!topics.length) {
    return (
      <p className="text-gray-400">
        No topics available yet.
      </p>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {topics.map((topic, index) => (
        <motion.div
          key={topic.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Link
            href={`/topics/${categorySlug}/${topic.slug}`}
            className="block p-6 rounded-xl bg-white/10 backdrop-blur border border-white/20 hover:border-emerald-400 transition"
          >
            <h3 className="text-lg font-semibold text-white mb-2">
              {topic.title}
            </h3>
            <p className="text-sm text-gray-300">
              {topic.description}
            </p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
