export function SectionHeading({id, title}: {id: string; title: string}) {
  return (
    <div
      className="mb-[clamp(1.4rem,3vw,2.6rem)] grid grid-cols-1 items-end gap-8"
      data-reveal
      data-solo
    >
      <h2 id={id}>{title}</h2>
    </div>
  );
}
