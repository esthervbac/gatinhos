import { ONG_INFO } from "@/data/cats";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white py-8 text-center text-sm text-stone-500">
      <p>
        © {ONG_INFO.name} — Todos os direitos reservados. Feito com carinho
        pelos gatinhos.
      </p>
    </footer>
  );
}
