"use client";

import { createContext, useContext, useState } from "react";

const ArticleContext = createContext(null);

export function ArticleProvider({ children }) {
  const [toc, setToc] = useState([]);
  const [articleId, setArticleId] = useState(null);
  const [summaryRefreshKey, setSummaryRefreshKey] = useState(0);
  const [studyMode, setStudyMode] = useState("study");

  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);

  function refreshSummaries() {
    setSummaryRefreshKey((prev) => prev + 1);
  }

  const isReadingMode = studyMode === "reading";
  const isPracticeMode = studyMode === "practice";

  return (
    <ArticleContext.Provider
      value={{
        toc,
        setToc,
        articleId,
        setArticleId,
        summaryRefreshKey,
        refreshSummaries,
        studyMode,
        setStudyMode,
        isReadingMode,
        isPracticeMode,
        leftSidebarOpen,
        setLeftSidebarOpen,
        rightSidebarOpen,
        setRightSidebarOpen,
      }}
    >
      {children}
    </ArticleContext.Provider>
  );
}

export function useArticle() {
  const context = useContext(ArticleContext);

  if (!context) {
    throw new Error("useArticle must be used within ArticleProvider");
  }

  return context;
}