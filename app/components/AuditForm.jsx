'use client';
import { useEffect, useRef, useState } from 'react';
import { getStoredUTMs } from './UTMCapture';

const inputClass =
  'p26-field w-full bg-white border border-line rounded-[12px] px-4 py-3.5 text-[16px] text-navy placeholder:text-[#9BB6C0] transition-colors';
const labelClass = 'block font-mono text-[12px] tracking-[.1em] uppercase text-teal-dark mb-2';

export default function AuditForm() {
  const mountedAt = useRef(Date.now());
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          elapsed: Date.now() - mountedAt.current,
          ...getStoredUTMs(),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong — please try again.');
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-[24px] border-[1.5px] border-line bg-teal-50 p-[clamp(28px,4vw,44px)] text-center" style={{ backgroundColor: '#EAF6FA' }}>
        <div className="font-display font-bold text-[24px] text-navy mb-2">Request received.</div>
        <p className="text-[17px] leading-[1.6] text-ink-soft m-0 max-w-[480px] mx-auto">
          We&apos;ll personally put your free Growth Audit together — how you&apos;re found, chosen, booked, brought
          back and referred — and reach out by phone or email. No cost, no obligation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      {/* Honeypot — real visitors never see or fill this. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-5000px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="p26-formgrid mb-5">
        <div>
          <label className={labelClass} htmlFor="business_name">Business name</label>
          <input id="business_name" name="business_name" type="text" required className={inputClass} placeholder="e.g. Sunrise Med Spa" />
        </div>
        <div>
          <label className={labelClass} htmlFor="owner_name">Your name</label>
          <input id="owner_name" name="owner_name" type="text" required className={inputClass} placeholder="Owner or manager" />
        </div>
      </div>

      <div className="mb-5">
        <label className={labelClass} htmlFor="website_url">Website (if you have one)</label>
        <input id="website_url" name="website_url" type="text" className={inputClass} placeholder="yourbusiness.com" />
      </div>

      <div className="p26-formgrid mb-7">
        <div>
          <label className={labelClass} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="you@yourbusiness.com" />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="(555) 555-5555" />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full sm:w-auto font-sans font-extrabold text-[16px] text-navy-deep bg-orange px-8 py-4 rounded-[30px] transition-[transform,background-color] hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 hover:bg-[#FF8A2A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-light"
      >
        {status === 'sending' ? 'Sending…' : 'Request my free Growth Audit →'}
      </button>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-[15px] text-[#B91C1C]">{error}</p>
      )}

      <p className="mt-5 text-[14px] leading-[1.6] text-ink-soft max-w-[520px]">
        No price, no obligation, no auto-generated report — a real person on the Pixel26 team reviews every
        request and builds your audit by hand.
      </p>
    </form>
  );
}
