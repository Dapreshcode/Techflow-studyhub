import React from 'react'
import { motion } from "framer-motion";




// Dynamic color helper
const getTagColor = (country, level, deadline) => {
  const colors = {
    Masters: "bg-blue-100 text-blue-700",
    Undergraduate: "bg-green-100 text-green-700",
  };

  // Deadline urgency: If deadline is within 30 days = Red
  const today = new Date();
  const deadlineDate = new Date(deadline);
  const diffDays = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));

  const deadlineColor =
    diffDays <= 30 ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700";

  return {
    levelColor: colors[level] || "bg-gray-200 text-gray-700",
    deadlineColor,
  };
};

// Country → Flag mapping
const flags = {
  Germany: "🇩🇪",
  Nigeria: "🇳🇬",
  "United Kingdom": "🇬🇧",
  USA: "🇺🇸",
  Canada: "🇨🇦",
};






const ScholarshipUpdate = ({ title, data = [], type = "scholarship" }) => {
  return (
      <section className="pb-16 px-4 md:px-10 ">
      <h2 className="text-3xl font-semibold mb-6 text-center">{title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, index) => {
          const { levelColor, deadlineColor } = getTagColor(
            item.country,
            item.level,
            item.deadline
          );

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              //transition={{ duration: 0.4, delay: index * 0.15 }}
              whileHover={{ scale: 1.03 }}

                 // 🔥 continuous zoom animation
            animate={{ scale: [1.04, 1.02, 1.04] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}

              className="bg-white/70 backdrop-blur-lg border border-white/30 rounded-xl p-5 shadow-lg hover:shadow-2xl transition-shadow relative"
            >
              {/* Color bar */}
              <div className="h-2 w-full rounded-xl mb-4 bg-gradient-to-r from-green-500 to-blue-600"></div>

              {/* Title */}
              <h3 className="font-medium text-lg mb-2">{item.title}</h3>

              {/* Tags */}
              <div className="flex justify-between mt-3 text-sm">
                <span className={`${levelColor} px-3 py-1 rounded-full text-xs`}>
                  {flags[item.country]} {item.country}
                </span>

                <span
                  className={`${deadlineColor} px-3 py-1 rounded-full text-xs`}
                >
                  Deadline: {item.deadline}
                </span>
              </div>

              {/* Sponsor + Level */}
              <p className="mt-4 text-sm text-gray-700">
                Sponsor: <span className="font-semibold">{item.sponsor}</span>
              </p>
              <p className="text-sm text-gray-700">
                Level: <span className="font-semibold">{item.level}</span>
              </p>

              {/* 🔵 View Details Button */}
              <motion.a
                href={item.link}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="block text-center mt-5 bg-blue-600 text-white py-2 rounded-lg shadow-md hover:bg-blue-700"
              >
                View Details →
              </motion.a>
            </motion.div>
          );
        })}
      </div>
    </section>
  )
}

export default ScholarshipUpdate;
