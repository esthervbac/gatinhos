import { ContactForm } from "./ContactForm";
import { ContactInfo } from "./ContactInfo";
import { LocationMap } from "./LocationMap";

interface ContactSectionProps {
  selectedCat: string;
  prefilledContact: { subject: string; message: string } | null;
}

export function ContactSection({
  selectedCat,
  prefilledContact,
}: ContactSectionProps) {
  const formKey = `${selectedCat}-${prefilledContact?.subject ?? ""}`;

  return (
    <section id="contato" className="scroll-mt-20 bg-amber-50/40 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-amber-600">
            Fale Conosco
          </span>
          <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            Contato e Local para Visitas
          </h2>
          <p className="mt-3 text-stone-600">
            Envie uma mensagem diretamente para o nosso e-mail ou venha nos
            visitar.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col justify-between space-y-6">
            <ContactInfo />
            <LocationMap />
          </div>

          <ContactForm
            key={formKey}
            selectedCat={selectedCat}
            prefilledContact={prefilledContact}
          />
        </div>
      </div>
    </section>
  );
}
