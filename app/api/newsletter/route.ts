import { NextRequest, NextResponse } from 'next/server';
import { isValidEmail } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === 'string' ? body.email.trim() : '';

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        subscribedAt: new Date().toISOString(),
        email,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 });
  }
}
