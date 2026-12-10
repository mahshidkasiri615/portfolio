import {contactLimits} from './contact-message';
import {contactEmail} from './contact-links';

const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const bodyLimit = 16384;

export async function sendContactMessage(request: Request) {
  const respond = (status: number) => Response.json({ok: status === 200}, {status});

  if (request.headers.get('sec-fetch-site') === 'cross-site') return respond(403);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return respond(415);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) return respond(503);

  let payload: Record<string, unknown>;
  try {
    let remaining = bodyLimit;
    const body = request.body?.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          remaining -= chunk.byteLength;
          if (remaining < 0) throw new RangeError();
          controller.enqueue(chunk);
        },
      }),
    );
    const data: unknown = await new Response(body).json();
    if (!data || typeof data !== 'object' || Array.isArray(data)) return respond(400);
    payload = data as Record<string, unknown>;
  } catch (error) {
    return respond(error instanceof RangeError ? 413 : 400);
  }

  const field = (key: string) => (typeof payload[key] === 'string' ? payload[key].trim() : '');
  const name = field('name');
  const email = field('email');
  const message = field('message');
  const id = field('id');
  if (field('website')) return respond(400);
  if (
    !name ||
    name.length > contactLimits.name ||
    !emailPattern.test(email) ||
    email.length > contactLimits.email ||
    !message ||
    message.length > contactLimits.message ||
    !/^[a-f0-9-]{36}$/.test(id)
  )
    return respond(400);

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `portfolio-contact/${id}`,
      },
      body: JSON.stringify({
        from,
        to: [contactEmail],
        reply_to: email,
        subject: 'New message from your portfolio',
        text: `${name}\n${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (result.ok) return respond(200);
    if (result.status === 429) return respond(429);
  } catch {
    return respond(502);
  }

  return respond(502);
}
