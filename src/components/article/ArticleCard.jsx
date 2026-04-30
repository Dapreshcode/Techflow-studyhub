"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ArticleCard({
  articles,
  categorySlug,
  topicSlug,
  subtopicSlug,
}) {
  if (!articles?.length) {
    return <p className="text-gray-400">No articles available.</p>;
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article, index) => (
        <motion.div
          key={article.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Link
            href={`/topics/${categorySlug}/${topicSlug}/${subtopicSlug}/${article.slug}`}
            className="block p-6 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            <h3 className="text-lg font-semibold text-white">
              {article.title}
            </h3>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
