export default function MediaBlock({ block }) {
  if (block.mediaType === "image") {
    return (
      <figure>
        <img src={block.src} alt="" className="rounded-md" />
        {block.caption && (
          <figcaption className="text-sm text-neutral-400 mt-2">
            {block.caption}
          </figcaption>
        )}
      </figure>
    );
  }
  return null;
}
