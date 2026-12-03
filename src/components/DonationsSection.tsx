"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Gift,
  HeartHandshake,
  Package,
  QrCode,
} from "lucide-react";
import { DONATION_INFO } from "@/data/cats";

interface DonationsSectionProps {
  onSelectDonation: (subject: string, message: string) => void;
}

export function DonationsSection({ onSelectDonation }: DonationsSectionProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyPix() {
    try {
      await navigator.clipboard.writeText(DONATION_INFO.pixKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      alert(
        "Não foi possível copiar automaticamente. Chave: " +
          DONATION_INFO.pixKey,
      );
    }
  }

  return (
    <section id="doacoes" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-amber-600">
            Apoie a Causa
          </span>
          <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            Como você pode ajudar
          </h2>
          <p className="mt-3 text-stone-600">
            Não pode adotar agora? Sua doação financeira ou de insumos mantém
            nossos resgatados alimentados, vacinados e castrados.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {DONATION_INFO.suggestedValues.map((item) => (
            <div
              key={item.amount}
              className="rounded-2xl border border-amber-100 bg-amber-50/40 p-6 text-center"
            >
              <span className="inline-block rounded-full bg-amber-100 px-4 py-1 text-lg font-extrabold text-amber-800">
                {item.amount}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-stone-700">
                {item.impact}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700">
                  <QrCode className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900">
                    Doação via Pix
                  </h3>
                  <p className="text-xs text-stone-500">
                    Qualquer valor faz diferença imediata
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2 text-sm text-stone-700">
                <p>
                  <strong>Favorecido:</strong> {DONATION_INFO.accountHolder}
                </p>
                <p>
                  <strong>Instituição:</strong> {DONATION_INFO.bankName}
                </p>
                <p>
                  <strong>Tipo de chave:</strong> {DONATION_INFO.pixKeyType}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3">
                <span className="truncate font-mono text-sm font-medium text-stone-800">
                  {DONATION_INFO.pixKey}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPix}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copiar chave
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="mt-6 flex items-center gap-2 text-xs text-stone-500">
              <HeartHandshake className="h-4 w-4 shrink-0 text-amber-600" />
              100% do valor arrecadado é revertido para custos veterinários e
              alimentação.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700">
                  <Package className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900">
                    Doação de Ração e Insumos
                  </h3>
                  <p className="text-xs text-stone-500">
                    Itens que mais precisamos no momento
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-stone-700">
                {DONATION_INFO.neededItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Gift className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contato"
              onClick={() =>
                onSelectDonation(
                  "Quero ser voluntário / doar",
                  "Olá! Gostaria de combinar a entrega de doações (ração/insumos) para a ONG.",
                )
              }
              className="mt-6 block w-full rounded-xl border border-amber-600 py-2.5 text-center text-sm font-semibold text-amber-700 transition hover:bg-amber-50"
            >
              Combinar entrega de doação
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
