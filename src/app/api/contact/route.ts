import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const { name, email, phone, catName, subject, message } =
      await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nome, e-mail e mensagem são obrigatórios." },
        { status: 400 },
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailAppPassword) {
      console.error(
        "Variáveis GMAIL_USER ou GMAIL_APP_PASSWORD não configuradas no .env.local",
      );
      return NextResponse.json(
        { error: "Serviço de e-mail não configurado no servidor." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const safeName = escapeHtml(String(name));
    const safeEmail = escapeHtml(String(email));
    const safePhone = phone ? escapeHtml(String(phone)) : "Não informado";
    const safeSubject = subject ? escapeHtml(String(subject)) : "Novo Contato";
    const safeCatName = catName ? escapeHtml(String(catName)) : "";
    const safeMessage = escapeHtml(String(message));

    await transporter.sendMail({
      from: `"Site ONG Bigodes do Bem" <${gmailUser}>`,
      to: gmailUser,
      replyTo: String(email),
      subject: `[Site ONG] ${safeSubject}${
        safeCatName ? ` - Interesse em: ${safeCatName}` : ""
      }`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px;">
          <h2 style="color: #d97706;">Nova mensagem recebida pelo site</h2>
          <p><strong>Nome:</strong> ${safeName}</p>
          <p><strong>E-mail:</strong> ${safeEmail}</p>
          <p><strong>Telefone / WhatsApp:</strong> ${safePhone}</p>
          <p><strong>Assunto:</strong> ${safeSubject}</p>
          ${
            safeCatName
              ? `<p><strong>Gatinho de interesse:</strong> ${safeCatName}</p>`
              : ""
          }
          <hr style="border: 0; border-top: 1px solid #eee; margin: 16px 0;" />
          <p><strong>Mensagem:</strong></p>
          <p style="white-space: pre-line; background: #fafaf9; padding: 12px; border-radius: 8px;">${safeMessage}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    return NextResponse.json(
      { error: "Não foi possível enviar a mensagem no momento." },
      { status: 500 },
    );
  }
}
