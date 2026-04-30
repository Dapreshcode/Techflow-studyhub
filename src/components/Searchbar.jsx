// src/components/SearchBar.jsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { articleContent } from "../data/articleContent";

function flattenArticles(content) {
  const results = [];
  Object.keys(content).forEach(categoryKey => {
    const cat = content[categoryKey];
    const topics = cat.topics || {};
    Object.keys(topics).forEach(topicKey => {
      const topic = topics[topicKey];
      const subtopics = topic.subtopics || {};
      Object.keys(subtopics).forEach(subKey => {
        const sub = subtopics[subKey];
        const articles = sub.articles || [];
        articles.forEach(a => {
          results.push({
            categoryId: categoryKey,
            topicId: topicKey,
            subtopicId: subKey,
            articleId: a.id,
            title: a.title,
            summary: a.summary || "",
          });
        });
      });
    });
  });
  return results;
}

export default function SearchBar() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const all = useMemo(() => flattenArticles(articleContent), []);
  const suggestions = useMemo(() => {
    if (!q.trim()) return [];
    const qq = q.toLowerCase();
    return all.filter(a => a.title.toLowerCase().includes(qq) || a.summary.toLowerCase().includes(qq)).slice(0,6);
  }, [q, all]);

  return (
    <div className="relative">
      <input
        value={q}
        onChange={e => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(()=>setOpen(false), 150)}
        placeholder="Search articles..."
        className="px-3 py-2 rounded border w-56"
      />
      {open && suggestions.length > 0 && (
        <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 border rounded shadow z-50">
          {suggestions.map(s => (
            <div
              key={s.articleId}
              onMouseDown={() => {
                navigate(`/topics/${s.categoryId}/${s.topicId}/${s.subtopicId}/${s.articleId}`);
                setQ("");
                setOpen(false);
              }}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
            >
              <div className="font-semibold text-sm">{s.title}</div>
              <div className="text-xs text-gray-600 dark:text-gray-300">{s.summary.slice(0,80)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
