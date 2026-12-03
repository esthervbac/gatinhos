"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface ContactFormProps {
  selectedCat: string;
  prefilledContact: { subject: string; message: string } | null;
}

export function ContactForm({
  selectedCat,
  prefilledContact,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(
    prefilledContact?.subject ?? "Quero adotar um gatinho",
  );
  const [catName, setCatName] = useState(selectedCat);
  const [message, setMessage] = useState(() => {
    if (prefilledContact) return prefilledContact.message;
    if (selectedCat) {
      return `Olá! Gostaria de saber mais informações sobre a adoção do(a) ${selectedCat} e agendar uma visita.`;
    }
    return "";
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          catName,
          subject,
          message,
        }),
      });

      if (!response.ok) throw new Error("Erro no envio");

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCatName("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="text-lg font-bold text-stone-900">Envie uma mensagem</h3>

      <div>
        <label className="block text-sm font-medium text-stone-700">
          Seu Nome *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Maria Silva"
          className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-amber-600"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-stone-700">
            Seu E-mail *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@email.com"
            className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-amber-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            WhatsApp / Telefone
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(21) 99999-9999"
            className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-amber-600"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-stone-700">
            Assunto
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-amber-600"
          >
            <option value="Quero adotar um gatinho">
              Quero adotar um gatinho
            </option>
            <option value="Agendar visita">Agendar visita</option>
            <option value="Quero ser voluntário / doar">
              Quero ser voluntário / doar
            </option>
            <option value="Outro assunto">Outro assunto</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            Gatinho de interesse (opcional)
          </label>
          <input
            type="text"
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            placeholder="Ex: Mingau"
            className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-amber-600"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-stone-700">
          Mensagem *
        </label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Conte um pouco sobre você, se mora em casa ou apartamento telado..."
          className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-amber-600"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-600 py-3 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === "loading" ? "Enviando..." : "Enviar Mensagem"}
      </button>

      {status === "success" && (
        <p className="rounded-lg bg-emerald-50 p-3 text-center text-sm font-medium text-emerald-700">
          Mensagem enviada com sucesso! Em breve responderemos no seu e-mail.
        </p>
      )}

      {status === "error" && (
        <p className="rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-700">
          Erro ao enviar mensagem. Verifique sua conexão ou tente novamente.
        </p>
      )}
    </form>
  );
}
