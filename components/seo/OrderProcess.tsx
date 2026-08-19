export default function OrderProcess({
  steps,
}: {
  steps: { title: string; description: string }[];
}) {
  return (
    <section className="py-14 md:py-20 border-t border-[#E7E7E7] bg-[#FFFFFF]">
      <div className="container-xl">
        <p className="eyebrow mb-3">How to Order</p>
        <h2 className="font-display text-2xl sm:text-3xl mb-10">The Process</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.title}>
              <span className="font-mono text-sm text-[#C9A86A]">{`0${i + 1}`}</span>
              <h3 className="font-display text-lg mt-3">{step.title}</h3>
              <p className="text-sm text-[#6B6B6B] mt-2 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
