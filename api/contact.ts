import type { VercelRequest, VercelResponse } from '@vercel/node';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = (req.body ?? {}) as ContactPayload;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : 'Portfolio Inquiry';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Name, email, and message are required.' });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }

  if (message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Message exceeds 5000 character limit.' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'rohankumar.ac.in@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${name}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error('Resend API error:', errText);
        return res.status(502).json({ ok: false, error: 'Failed to deliver email via provider.' });
      }

      return res.status(200).json({
        ok: true,
        delivered: true,
        message: 'Message delivered! Rohan will get back to you soon.',
      });
    } catch (err) {
      console.error('Contact handler error:', err);
      return res.status(500).json({ ok: false, error: 'Internal server error.' });
    }
  }

  // Fallback acknowledgement when RESEND_API_KEY is not configured yet
  console.info('Contact submission received (no RESEND_API_KEY configured):', {
    name,
    email,
    subject,
  });

  return res.status(200).json({
    ok: true,
    delivered: false,
    message: 'Message validated and logged! Add RESEND_API_KEY in Vercel env vars for direct email delivery.',
  });
}
