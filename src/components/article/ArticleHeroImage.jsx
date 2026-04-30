import Image from "next/image";

export default function ArticleHeroImage({ src, alt }) {
  if (!src) return null;

  return (
    <div className="mb-10 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
      <Image
        src={src}
        alt={alt || "Article illustration"}
        width={1200}
        height={600}
        priority
        className="h-auto w-full object-cover"
      />
    </div>
  );
}
