export default function TextBlock({ block }) {
  return (
    <p className="font-serif text-[18px] leading-9 text-neutral-300/95">
      {block.content}
    </p>
  );
}