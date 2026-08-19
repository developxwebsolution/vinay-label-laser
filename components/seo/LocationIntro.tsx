export default function LocationIntro({
  paragraphs,
  note,
}: {
  paragraphs: string[];
  note?: string;
}) {
  return (
    <section className="pb-14 md:pb-20">
      <div className="container-xl">
        <div className="max-w-3xl space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[#262626] leading-relaxed">
              {p}
            </p>
          ))}
          {note && (
            <p className="text-sm text-[#6B6B6B] border-l-2 border-[#C9A86A] pl-4">
              {note}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
