import CountUp from "./CountUp";

const stats = [
  { value: 16, suffix: " anni", label: "di esperienza nel settore" },
  { value: 15000, suffix: "+", label: "strutture cardioprotette" },
  { value: 60, suffix: " anni", label: "di tecnologia" },
];

export default function ProofBar() {
  return (
    <section className="bg-[#0A0A0A] py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-barlow font-semibold text-white text-5xl md:text-[48px] leading-none">
              <CountUp end={stat.value} suffix={stat.suffix} separator="." />
            </p>
            <p className="font-barlow-condensed text-grigio-titanio-light text-[12px] tracking-[1px] uppercase mt-2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
