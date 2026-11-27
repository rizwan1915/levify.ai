// Receives the "Book a strategy call" form.
// Delivery: set CONTACT_WEBHOOK_URL (e.g. a CRM, Zapier/Make or Slack webhook) to forward each request.
// Until it is set, the form tells visitors plainly that it isn't connected yet instead of pretending to succeed.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ message: "We couldn’t read the form. Please refresh the page and try again." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const service = String(body.service ?? "").trim().slice(0, 80);
  if (name.length < 2 || !EMAIL.test(email) || !service) {
    return Response.json({ message: "Some details are missing. Please check your name, email and service." }, { status: 422 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return Response.json(
      { message: "Online booking isn’t connected yet, so this request wasn’t sent." },
      { status: 503 },
    );
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, service, source: "levify-website", at: new Date().toISOString() }),
  }).catch(() => null);

  if (!res?.ok) {
    return Response.json({ message: "We couldn’t send your request just now. Please try again in a minute." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
