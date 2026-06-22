import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Corps de requête invalide (JSON attendu).' },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = body;

  // ── Validation ──
  const errors: string[] = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Le nom est requis (minimum 2 caractères).');
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push('Une adresse email valide est requise.');
  }

  if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
    errors.push('Le sujet est requis (minimum 3 caractères).');
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.push('Le message est requis (minimum 10 caractères).');
  }

  if (errors.length > 0) {
    return NextResponse.json(
      { success: false, errors },
      { status: 422 }
    );
  }

  // En production : envoyer un email via Resend / SendGrid / Nodemailer
  // Ex: await resend.emails.send({ from: 'contact@wine-rouge.fr', to: 'hello@wine-rouge.fr', subject, text: message });
  console.log('[contact] Nouveau message de :', email, '| Sujet :', subject);

  return NextResponse.json(
    {
      success: true,
      message: 'Votre message a bien été reçu. Notre équipe vous répondra sous 48 h.',
    },
    { status: 200 }
  );
}
