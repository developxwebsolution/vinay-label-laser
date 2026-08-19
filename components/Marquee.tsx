import { marqueeWords } from "@/data/site";

export default function Marquee() {
  const words = [...marqueeWords, ...marqueeWords];
  return (
    <section className="py-10 border-y border-[#E7E7E7] overflow-hidden bg-[#111111]">
      <div className="marquee-track">
        {[0, 1].map((set) => (
          <div key={set} className="flex items-center shrink-0">
            {words.map((word, i) => (
              <div key={`${set}-${i}`} className="flex items-center">
                <span className="font-display text-3xl sm:text-4xl text-[#F8F8F6] px-6 whitespace-nowrap">
                  {word}
                </span>
                <span className="text-[#C9A86A] text-2xl">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
