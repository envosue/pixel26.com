'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import Nav from './components/Nav';
import Footer from './components/Footer';

const SEC = 'py-[clamp(70px,9vw,128px)] px-[clamp(20px,5vw,40px)]';
const WRAP = 'max-w-[1240px] mx-auto';
const LABEL = 'font-mono text-[13px] tracking-[.2em] uppercase text-teal-dark mb-[18px]';
const H2 = 'font-display font-bold text-[clamp(34px,4.6vw,60px)] leading-[1.05] tracking-[-.025em] text-navy m-0';
const btnPrimary = 'inline-block font-sans font-extrabold text-[20px] leading-[24px] text-navy-deep bg-orange px-[34px] py-4 rounded-[34px] no-underline transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#FF8A2A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-light';
const btnGhost = 'inline-block font-sans font-semibold text-[17px] text-white bg-transparent px-8 py-4 rounded-[34px] no-underline border-[1.5px] border-teal-light/40 hover:bg-white/[.08] hover:border-teal-light/60 transition-colors';

function buildPixels() {
  const out = [];
  const rnd = (x) => { const v = Math.sin(x * 127.1) * 43758.5453; return v - Math.floor(v); };
  for (let i = 0; i < 34; i++) {
    const left = rnd(i + 1) * 100, top = rnd(i + 7) * 100, size = 6 + rnd(i + 13) * 16;
    const orange = rnd(i + 3) > 0.86, teal = rnd(i + 5) > 0.5;
    const color = orange ? 'rgba(240,120,16,.55)' : (teal ? 'rgba(23,168,190,.40)' : 'rgba(135,196,216,.28)');
    const dur = 5 + rnd(i + 21) * 7, delay = rnd(i + 31) * 6;
    out.push({ left, top, size, color, dur, delay });
  }
  return out;
}

const SERVICES = [
  { num: '01', title: 'Get found', desc: 'A fast website that turns visits into bookings, local SEO, and Google and Meta ads that bring in the right people.' },
  { num: '02', title: 'Get booked', desc: 'Every lead gets an answer in minutes, missed calls get a text back, and reminders cut no-shows. Set up and run for you.' },
  { num: '03', title: 'Get them back', desc: 'Past customers get a friendly invite to book again, happy ones leave Google reviews, and referrals have a simple path.' },
];

const PROCESS = [
  { num: '01', title: 'Free Growth Audit', desc: 'A 20-minute call. We look at how you get found, booked and brought back, and what to fix first.' },
  { num: '02', title: 'Set up', desc: 'We build what your business needs: the site, the ads, the follow-up. You approve every message before it goes out.' },
  { num: '03', title: 'Run', desc: 'We run it every week: new leads answered, past customers invited back, reviews asked for.' },
  { num: '04', title: 'Report', desc: 'A plain-English monthly report: what we did, what it brought in, and what is next.' },
];

const FAQ = [
  { q: 'Who do you work with?', a: 'Local businesses that run on appointments: med spas, dental clinics, home services like HVAC, and others where a booked visit is the sale.' },
  { q: 'How much does it cost?', a: 'It depends on what your business needs. After the free Growth Audit we send a written quote with a clear scope, before any work starts.' },
  { q: 'What do you guarantee?', a: 'Our 90-Day Payback Guarantee: if the follow-up system doesn\'t pay for itself in 90 days, we keep working free until it does. New websites go live in 5 weeks or we keep working free until they ship.' },
  { q: 'What if I already have a website?', a: 'We start with what you have. The Growth Audit shows whether it needs a fix or a rebuild, and we never force a rebuild.' },
  { q: 'What does reporting look like?', a: 'A monthly review in plain English: what we did, what it moved, and what is next. Just the numbers tied to your bookings.' },
];

export default function Home() {
  const pixels = useMemo(buildPixels, []);

  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div className="font-sans bg-navy-deep text-ink overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Nav />

      {/* ── HERO ── */}
      <section
        id="top"
        className="relative flex items-start overflow-hidden px-[clamp(20px,5vw,40px)]"
        style={{ background: 'radial-gradient(1100px 700px at 72% 18%, rgba(23,168,190,.20), transparent 60%), linear-gradient(180deg,#083344 0%,#062430 100%)' }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {pixels.map((p, i) => (
            <div key={i} style={{ position: 'absolute', left: p.left.toFixed(2) + '%', top: p.top.toFixed(2) + '%', width: p.size.toFixed(1) + 'px', height: p.size.toFixed(1) + 'px', borderRadius: (p.size * 0.28).toFixed(1) + 'px', background: p.color, animation: `p26float ${p.dur.toFixed(1)}s ease-in-out ${p.delay.toFixed(1)}s infinite` }} />
          ))}
        </div>
        <div className={'relative z-[2] w-full pt-[clamp(100px,11vw,180px)] pb-[clamp(64px,9vw,140px)] ' + WRAP}>
          <div className="p26-hsplit">
            <div>
              <div data-reveal className="font-mono text-[13px] tracking-[.26em] uppercase text-teal-light mb-[26px]">For local appointment businesses</div>
              <h1 data-reveal className="font-display font-bold text-[clamp(42px,5.6vw,82px)] leading-[1.04] tracking-[-.03em] text-white m-0 mb-[26px]">
                Get found. Get booked.<br />Get them <span className="text-teal inline-block leading-none whitespace-nowrap border-b-[.09em] border-orange pb-[.05em]">back</span>.
              </h1>
              <p data-reveal className="text-[clamp(17px,1.7vw,21px)] leading-[1.6] text-white/[.72] max-w-[520px] m-0 mb-10">Websites, ads and follow-up for businesses that run on bookings. One team that brings new customers in, answers every lead fast and invites past customers back.</p>
              <div data-reveal className="flex flex-wrap gap-4">
                <Link href="/contact" className={btnPrimary}>Book a free Growth Audit</Link>
                <a href="#services" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }} className={btnGhost}>How it works</a>
              </div>
            </div>
            <div data-reveal className="relative">
              <div className="bg-white/[.04] border border-teal-light/20 rounded-[24px] p-8 backdrop-blur-[8px] shadow-[0_32px_80px_rgba(4,22,30,.5)]">
                <div className="font-mono text-[12.8px] tracking-[.14em] uppercase text-teal-light mb-4">The growth system</div>
                {SERVICES.map((svc) => (
                  <div key={svc.num} className="flex gap-4 py-4 border-t border-white/10">
                    <span className="font-mono text-[16px] font-semibold text-orange leading-[24px]">{svc.num}</span>
                    <div>
                      <div className="font-display font-bold text-[20px] leading-[24px] text-white mb-2">{svc.title}</div>
                      <div className="text-[16px] leading-[24px] text-white/[.72]">{svc.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className={'bg-cloud ' + SEC}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-[clamp(40px,5vw,64px)]">
            <div data-reveal className={LABEL}>What we do</div>
            <h2 data-reveal className={H2}>One system, <span className="text-teal-dark">one team</span> accountable for the bookings.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <div key={svc.num} data-reveal className="flex flex-col bg-white border-[1.5px] border-line rounded-[22px] p-8 transition-[transform,box-shadow,border-color] duration-[250ms] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(8,51,68,.12)] hover:border-teal-light">
                <div className="font-mono font-semibold text-[15px] text-white w-[46px] h-[46px] rounded-[12px] flex items-center justify-center bg-teal">{svc.num}</div>
                <h3 className="font-display font-bold text-[27px] text-navy mt-6 mb-2.5">{svc.title}</h3>
                <p className="text-[17px] leading-[1.6] text-ink-soft m-0 mb-[22px]">{svc.desc}</p>
                <Link href="/contact" className="mt-auto font-mono text-[12.8px] tracking-[.08em] text-teal-dark font-semibold no-underline">Book a free Growth Audit →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className={'bg-white ' + SEC}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-[clamp(40px,5vw,64px)]">
            <div data-reveal className={LABEL}>How we work</div>
            <h2 data-reveal className={H2}>From first call to a full calendar.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step) => (
              <div key={step.num} data-reveal className="pt-[34px] pr-7 pb-[34px] border-t-2 border-line">
                <div className="font-mono text-[14px] font-semibold text-teal mb-[30px]">{step.num}</div>
                <h3 className="font-display font-bold text-[23px] text-navy m-0 mb-2.5">{step.title}</h3>
                <p className="text-[16px] leading-[1.6] text-ink-soft m-0">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className={'bg-cloud ' + SEC}>
        <div className="max-w-[880px] mx-auto">
          <div className="text-center mb-[clamp(40px,5vw,56px)]">
            <div data-reveal className={LABEL}>Questions</div>
            <h2 data-reveal className="font-display font-bold text-[clamp(34px,4.6vw,56px)] leading-[1.05] tracking-[-.025em] text-navy m-0">Good to know.</h2>
          </div>
          <div className="flex flex-col">
            {FAQ.map((item) => (
              <div key={item.q} data-reveal className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3.5 py-[30px] px-1 border-t-[1.5px] border-line">
                <span className="font-mono font-semibold text-[16px] text-teal leading-[1.3]">Q.</span>
                <h3 className="font-display font-semibold text-[21px] text-navy m-0 leading-[1.3]">{item.q}</h3>
                <span className="font-mono font-semibold text-[16px] text-muted leading-[1.6]">A.</span>
                <p className="text-[17px] leading-[1.65] text-ink-soft m-0">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative bg-[linear-gradient(135deg,#0F6F7E_0%,#17A8BE_100%)] py-[clamp(64px,8vw,118px)] px-[clamp(20px,5vw,40px)] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/web-assets/pixel26-pattern-tile.svg')] bg-[length:200px] opacity-[.08]" />
        <div data-reveal className="relative max-w-[880px] mx-auto text-center">
          <h2 className="font-display font-bold text-[clamp(36px,5.4vw,68px)] leading-[1.04] tracking-[-.025em] text-white m-0 mb-[22px]">Ready for a fuller calendar?</h2>
          <p className="text-[clamp(18px,2vw,22px)] leading-[1.6] text-white/[.88] max-w-[560px] mx-auto mb-10">Book your free 20-minute Growth Audit. We&apos;ll look at how you get found, booked and brought back, and what to fix first.</p>
          <Link href="/contact" className="inline-block font-sans font-extrabold text-[20px] leading-[24px] text-navy-deep bg-orange px-10 py-[18px] rounded-[34px] no-underline transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#FF8A2A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-light">Book a free Growth Audit →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
