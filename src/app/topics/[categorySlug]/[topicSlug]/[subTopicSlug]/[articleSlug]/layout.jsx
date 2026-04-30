import StudyLayout from "@/components/study/StudyLayout";
import { ArticleProvider } from "@/context/ArticleContext";

export default function ArticleLayout({ children }) {
  return (
    <ArticleProvider>
      <StudyLayout>
        {children}
      </StudyLayout>
    </ArticleProvider>
  );
}
