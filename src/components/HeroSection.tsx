import { ONG_INFO } from "@/data/cats";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="scroll-mt-20 bg-linear-to-b from-amber-50 to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
          Adoção Responsável
        </span>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
          Dê um lar cheio de carinho para um gatinho resgatado
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-600">
          {ONG_INFO.tagline} Conheça nossos resgatados prontos para fazer parte
          da sua família.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#gatinhos"
            className="rounded-full bg-amber-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
          >
            Ver Gatinhos para Adoção
          </a>
          <a
            href="#doacoes"
            className="rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            Apoiar com Doação
          </a>
        </div>
      </div>
    </section>
  );
}
