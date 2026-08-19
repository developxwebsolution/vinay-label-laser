export default function Applications({
  title = "Applications",
  items,
}: {
  title?: string;
  items: string[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="py-14 md:py-20 border-t border-[#E7E7E7]">
      <div className="container-xl">
        <h2 className="font-display text-2xl sm:text-3xl mb-8">{title}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
          {items.map((item) => (
            <li key={item} className="text-sm text-[#262626] flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#C9A86A] shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
