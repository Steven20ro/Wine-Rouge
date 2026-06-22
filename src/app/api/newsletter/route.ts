import { NextRequest, NextResponse } from 'next/server';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Corps de requête invalide (JSON attendu).' },
      { status: 400 }
    );
  }

  const { email } = (body ?? {}) as { email?: string };

  // Validation
  if (!email || typeof email !== 'string') {
    return NextResponse.json(
      { success: false, error: 'L\'adresse email est requise.' },
      { status: 400 }
    );
  }

  const trimmed = email.trim().toLowerCase();

  if (!EMAIL_REGEX.test(trimmed)) {
    return NextResponse.json(
      { success: false, error: 'L\'adresse email n\'est pas valide.' },
      { status: 422 }
    );
  }

  // En production : sauvegarder en base de données (Postgres, Supabase, Resend, etc.)
  // Ex: await db.newsletter.create({ data: { email: trimmed, subscribedAt: new Date() } });
  console.log('[newsletter] Nouvelle inscription :', trimmed);

  return NextResponse.json(
    {
      success: true,
      message: 'Inscription confirmée. Bienvenue dans la communauté Wine Rouge.',
    },
    { status: 201 }
  );
}
