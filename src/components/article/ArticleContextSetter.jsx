"use client";

import { useEffect } from "react";
import { useArticle } from "@/context/ArticleContext";

export default function ArticleContextSetter({ articleId }) {
  const { setArticleId } = useArticle();

  useEffect(() => {
    if (articleId) {
      setArticleId(articleId);
    }
  }, [articleId, setArticleId]);

  return null;
}