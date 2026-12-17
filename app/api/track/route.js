import { NextResponse } from 'next/server';

// POST /api/track — "opened" / "watch_started" / "watched_25" / "watched_50" /
// "watched_complete" events from a lead's personalized video page
// (app/video/[slug]). "booked" is not sent from here — the GHL calendar
// workflow already knows that.
//
// Right now this just logs server-side (same interim state as /api/contact
// and /api/audit). To make the tracking dashboard real, swap the console.log
// below for a write to that lead's GHL contact (tag `video:<event>` or a
// custom field), keyed by slug -> GHL contact ID. That map doesn't exist yet
// because the pilot batch (Skyler) and the GHL contacts for it aren't
// created yet — see agency/video-outreach/PLAN.md "Tracking dashboard".
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const { slug, event } = data || {};
  if (!String(slug || '').trim() || !String(event || '').trim()) {
    return NextResponse.json({ ok: false, error: 'Missing slug or event' }, { status: 422 });
  }

  console.log('[track]', { slug, event, at: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}
