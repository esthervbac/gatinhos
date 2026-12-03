import { MOCK_CATS } from "@/data/cats";
import { CatCard } from "./CatCard";

interface CatsSectionProps {
  onSelectCat: (catName: string) => void;
}

export function CatsSection({ onSelectCat }: CatsSectionProps) {
  return (
    <section id="gatinhos" className="scroll-mt-20 bg-amber-50/40 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-amber-600">
            Adoção
          </span>
          <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            Conheça nossos gatinhos
          </h2>
          <p className="mt-3 text-stone-600">
            Clique em um gatinho para demonstrar interesse e agendar uma visita.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_CATS.map((cat) => (
            <CatCard key={cat.id} cat={cat} onSelect={onSelectCat} />
          ))}
        </div>
      </div>
    </section>
  );
}
