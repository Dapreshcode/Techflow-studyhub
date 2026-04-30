"use client";

import { useEffect, useState } from "react";
import { useArticle } from "@/context/ArticleContext";

export default function StudyRightSideBar({ mobile = false }) {
  const { toc } = useArticle();
  const [activeId, setActiveId] = useState(null);

 useEffect(() => {
  if (!toc?.length) return;

  const observer = new IntersectionObserver(
    entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]) {
        setActiveId(visible[0].target.getAttribute("data-block-id"));
      }
    },
    {
      threshold: [0.5, 0.7, 1],
      rootMargin: "-30% 0px -10% 0px",
    }
  );

  toc.forEach(item => {
    const el = document.querySelector(`[data-block-id="${item.id}"]`);
    if (el) observer.observe(el);
  });

  return () => observer.disconnect();
}, [toc]);



  if (!toc?.length) return null;
  return (
 <aside
  className={`
    ${mobile ? "block w-full" : "hidden xl:block w-[300px]"}
    shrink-0
    border-l border-white/10
    bg-black/30
    backdrop-blur-xl
    ${mobile ? "border-l-0 bg-transparent" : ""}
  `}
>
   {/* soft background texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,158,11,0.18),transparent_35%),radial-gradient(circle_at_90%_30%,rgba(120,53,15,0.18),transparent_40%)]" />
      <div
  className={`
    space-y-8 px-4 py-6
    ${mobile ? "h-auto overflow-visible p-0" : "sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto"}
  `}
>

        {/* A. Smart Table of Contents */}
       <section className="rounded-2xl border border-amber-600 bg-[#140d07]/45 p-4 backdrop-blur-md">
          <h3 className="text-sm font-semibold text-neutral-300 mb-3">
            Contents
          </h3>

          <ul className="space-y-2 text-sm">
            {toc?.map(item => (
              <li key={item.id}>
                <button
                  onClick={() =>
                    document
                      .querySelector(`[data-block-id="${item.id}"]`)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className={`w-full text-left transition ${
                    activeId === item.id
                      ? "text-blue-400 font-medium"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* B. Learning Progress */}
        <section>
          <h3 className="text-sm font-semibold text-neutral-300 mb-3">
            Learning Progress
          </h3>

          <div className="space-y-2 text-sm text-neutral-400 border border-amber-600 rounded-lg bg-[#120c06]/55 p-4 backdrop-blur-md">
            <div>Completed: 35%</div>
            <div className="text-yellow-400">Weak sections: 1</div>
            <div className="text-green-400">Resume available</div>
          </div>
        </section>

        {/* C. Jump Actions */}
        <section className="border border-amber-600 rounded-lg bg-[#120c06]/55 p-4 backdrop-blur-md">
          <h3 className="text-sm font-semibold text-neutral-300 mb-3">
            Jump
          </h3>

          <div className="space-y-2 text-sm">
            <button className="w-full text-left text-neutral-400 hover:text-neutral-200">
              → Last read
            </button>
            <button className="w-full text-left text-neutral-400 hover:text-neutral-200">
              → Revision marks
            </button>
          </div>
        </section>

        {/* D. Peer Discussion */}
        <section className="border border-amber-600 rounded-lg bg-[#120c06]/55 p-4 backdrop-blur-md">
          <h3 className="text-sm font-semibold text-neutral-300 mb-3">
            Discussion
          </h3>

          <div className="space-y-3 text-sm text-neutral-400">
            <p className="text-xs text-neutral-500">
              Discuss this article with other learners.
            </p>

            <button className="w-full rounded-lg border border-neutral-700 px-3 py-2 text-left hover:bg-neutral-800">
              View discussions (12)
            </button>

            <button className="w-full rounded-lg bg-blue-600/90 px-3 py-2 text-white hover:bg-blue-600">
              Ask a question
            </button>
          </div>
        </section>

      </div>
    </aside>
  );
}
