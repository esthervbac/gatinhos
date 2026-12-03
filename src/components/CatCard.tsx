import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Cat } from "@/data/cats";

interface CatCardProps {
  cat: Cat;
  onSelect: (catName: string) => void;
}

export function CatCard({ cat, onSelect }: CatCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-64 w-full bg-stone-100">
        <Image
          src={cat.image}
          alt={`Foto de ${cat.name}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-stone-800">
          {cat.gender} • {cat.age}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-stone-900">{cat.name}</h3>
        <p className="mt-1 text-xs font-medium text-amber-700">
          {cat.temperament}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
          {cat.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-stone-600">
          {cat.vaccinated && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" /> Vacinado
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
            {cat.castrated ? "Castrado" : "Castração garantida"}
          </span>
        </div>

        <a
          href="#contato"
          onClick={() => onSelect(cat.name)}
          className="mt-6 block w-full rounded-xl bg-amber-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Quero adotar {cat.name}
        </a>
      </div>
    </article>
  );
}
