import { NextResponse } from 'next/server';

// POST /api/audit — receives a free Growth Audit request from /audit.
//
// Per SERVICES.md section 5: "the owner approves the first 10 audits before
// any go out." This route only queues the request for manual review — it
// must never auto-generate or auto-send an audit.
//
// Right now this validates the payload and logs it server-side (same
// interim state as /api/contact). To actually deliver the lead, drop in
// ONE of the following where indicated below:
//   • GHL:      POST to the Pixel26 (Account 0) Contacts API, tag
//               "audit request - pixel26.com" (needs GHL_PRIVATE_TOKEN env var)
//   • Email:    nodemailer (SMTP) or Resend / Postmark / SendGrid SDK
//   • Slack:    POST to an incoming webhook
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const {
    business_name, owner_name, website_url, email, phone,
    // Google Ads campaign attribution
    gclid, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
  } = data || {};
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email || '').trim());

  // ── Spam-bot guards (server-side; never trust the client alone) ──
  // 1) Honeypot field must be empty.
  // 2) Submission must not be implausibly fast.
  if (String(data.company_url || '').trim() !== '' || Number(data.elapsed) < 2500) {
    // Pretend success so bots don't probe for the rejection.
    return NextResponse.json({ ok: true });
  }

  if (!String(business_name || '').trim() || !String(owner_name || '').trim() || !emailOk || !String(phone || '').trim()) {
    return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 422 });
  }

  // Build attribution object — only include keys that were actually sent
  const attribution = Object.fromEntries(
    Object.entries({ gclid, utm_source, utm_medium, utm_campaign, utm_term, utm_content })
      .filter(([, v]) => v != null && String(v).trim() !== '')
  );

  console.log('[audit] new Growth Audit request:', {
    business_name, owner_name, email, phone,
    website_url: website_url || '',
    attribution,
    is_paid: !!gclid,
    at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
