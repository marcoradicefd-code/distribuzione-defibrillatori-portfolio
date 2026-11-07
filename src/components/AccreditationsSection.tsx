import Image from "next/image";

const cards = [
  {
    name: "Distribuzione Defibrillatori",
    logo: "/logo_negative.png",
    logoFilter: "",
    text:
      "16 anni di esperienza nella progettazione di reti di cardioprotezione. Oltre 500 strutture seguite in Italia.",
  },
  {
    name: "IRComunità",
    logo: "/logo_IRComunita.png",
    logoFilter: "",
    text:
      "Centro di formazione accreditato per corsi BLSD certificati riconosciuti a livello internazionale.",
  },
  {
    name: "TiFormo",
    logo: "/logo_TiFormo.png",
    logoFilter: "",
    text:
      "Il nostro centro di formazione: corsi BLSD, primo soccorso, antincendio, RSPP. Per aziende, PA e privati.",
  },
];

export default function AccreditationsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="eyebrow text-[#6B0020] mb-4">Accreditamenti</p>
        <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-4 max-w-3xl">
          Una rete di competenze certificate.
        </h2>
        <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.6] mb-12 max-w-[760px]">
          Lavoriamo con i partner istituzionali del soccorso e della formazione cardiologica
          in Italia.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div
              key={c.name}
              className="bg-bianco-sezione border border-[#E5E5E5] p-8 md:p-10 flex flex-col"
              style={{ borderRadius: "2px" }}
            >
              <div className="h-14 mb-6 flex items-center">
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={180}
                  height={56}
                  className="object-contain max-h-full"
                  style={{ width: "auto", height: "auto", maxHeight: "56px" }}
                  unoptimized
                />
              </div>
              <h3 className="font-barlow font-semibold text-[18px] md:text-[20px] text-[#1D1D1F] mb-3 leading-tight">
                {c.name}
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
