"use client";

import { useStableVisuals } from "@/hooks/useStableVisuals";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SubTopicCards({  categorySlug, topicSlug, subtopics,  }) {
  if (!subtopics || subtopics.length === 0) {
    return (
      <p className="text-gray-400">
        No subtopics available for this topic.
      </p>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {subtopics.map((sub, index) => (
        <motion.div
          key={sub.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
        >
          <Link
            href={`/topics/${categorySlug}/${topicSlug}/${sub.slug}`}
            className="
              block p-6 rounded-xl
              bg-white/10 backdrop-blur-md
              border border-white/20
              hover:bg-white/20
              transition
            "
          >
            <h3 className="text-lg font-semibold text-white">
              {sub.title}
            </h3>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
