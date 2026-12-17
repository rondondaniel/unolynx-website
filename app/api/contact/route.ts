import { NextRequest, NextResponse } from 'next/server';
import { isValidEmail, MAX_MESSAGE_LENGTH, MAX_NAME_LENGTH } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (
      !name ||
      name.length > MAX_NAME_LENGTH ||
      !isValidEmail(email) ||
      !message ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json(
        { ok: false, error: 'Please complete all required fields with a valid email.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        receivedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 });
  }
}
