import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { name, email, message, recaptchaToken } = await request.json();

    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const internalSecret = process.env.GOOGLE_SCRIPT_INTERNAL_SECRET;

    if (!googleScriptUrl || !internalSecret) {
      return NextResponse.json(
        { error: 'Contact service is not configured' },
        { status: 500 }
      );
    }

    // 1. Verify reCAPTCHA
    const recaptchaResponse = await fetch(
      `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`,
      { method: 'POST' }
    );
    const recaptchaData = await recaptchaResponse.json();

    if (!recaptchaData.success || recaptchaData.score < 0.5) {
      return NextResponse.json(
        { error: 'Failed spam verification' },
        { status: 400 }
      );
    }

    // 2. Forward to Google Apps Script
    const scriptResponse = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, message, internalSecret }),
    });

    if (!scriptResponse.ok) {
      const errorText = await scriptResponse.text();
      console.error(`Script error status: ${scriptResponse.status}`);
      console.error(`Script error body: ${errorText}`);
      throw new Error(`Google Script Error: ${scriptResponse.status}`);
    }

    const resultData = await scriptResponse.json();
    
    if (resultData.result !== 'success') {
      console.error('Script internal error:', resultData);
      return NextResponse.json(
        { error: resultData.error || 'Google Script Internal Error' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact error:', error);
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
