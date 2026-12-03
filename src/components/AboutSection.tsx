import { Heart, ShieldCheck, Home } from "lucide-react";
import { ONG_INFO } from "@/data/cats";

const PILLARS = [
  {
    icon: Heart,
    title: "Resgate e Acolhimento",
    description:
      "Retiramos filhotes e adultos das ruas oferecendo abrigo temporário, alimentação de qualidade e socialização.",
  },
  {
    icon: ShieldCheck,
    title: "Saúde em Primeiro Lugar",
    description:
      "Todos os animais passam por avaliação veterinária, vermifugação, vacinação e castração antes ou logo após a adoção.",
  },
  {
    icon: Home,
    title: "Adoção Responsável",
    description:
      "Orientamos sobre telagem de janelas e adaptação para garantir que cada adoção seja definitiva e segura.",
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-amber-600">
            Nossa Missão
          </span>
          <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            Sobre a {ONG_INFO.name}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            Somos uma organização independente dedicada ao resgate, tratamento
            veterinário, castração e adoção responsável de gatos em situação de
            rua ou abandono. Cada gatinho recebe cuidados individuais até
            encontrar uma família segura e amorosa.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-amber-100 bg-amber-50/50 p-6"
              >
                <Icon className="h-9 w-9 text-amber-600" />
                <h3 className="mt-4 text-lg font-bold text-stone-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
