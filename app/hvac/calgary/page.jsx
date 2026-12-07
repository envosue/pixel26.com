import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';

/* ── SEO metadata ───────────────────────────────────────────────────────── */
export const metadata = {
  title: 'HVAC Marketing Agency Calgary | Web Design, SEO & Google Ads',
  description:
    'Pixel26 helps Calgary HVAC companies fill their schedule year-round. Premium websites built to convert, local SEO that ranks for "furnace repair Calgary", and Google Ads that pay for themselves. 5-week delivery guarantee.',
  keywords:
    'HVAC marketing Calgary, HVAC SEO Calgary, HVAC website design Calgary, Google Ads HVAC Calgary, digital marketing HVAC Calgary, HVAC contractor marketing Calgary, furnace repair SEO Calgary, AC installation Calgary',
  openGraph: {
    title: 'HVAC Marketing Agency Calgary | Pixel26',
    description:
      'Premium websites, local SEO, and Google Ads built specifically for Calgary HVAC companies. Book a free discovery call.',
    url: 'https://pixel26.com/hvac/calgary',
    type: 'website',
  },
  alternates: { canonical: 'https://pixel26.com/hvac/calgary' },
};

/* ── JSON-LD schema ─────────────────────────────────────────────────────── */
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'HVAC Digital Marketing — Calgary',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Pixel26',
    url: 'https://pixel26.com',
    address: { '@type': 'PostalAddress', addressRegion: 'AB', addressCountry: 'CA' },
  },
  areaServed: { '@type': 'City', name: 'Calgary', containedInPlace: { '@type': 'Province', name: 'Alberta' } },
  description:
    'Web design, local SEO, and Google Ads management for HVAC companies in Calgary, Alberta.',
  serviceType: ['Web Design', 'Search Engine Optimisation', 'Google Ads Management'],
};

/* ── Design tokens (match site-wide system) ─────────────────────────────── */
const SEC  = 'py-[clamp(70px,9vw,128px)] px-[clamp(20px,5vw,40px)]';
const WRAP = 'max-w-[1240px] mx-auto';
const LABEL = 'font-mono text-[13px] tracking-[.2em] uppercase text-teal-dark mb-[18px]';
const H2   = 'font-display font-bold text-[clamp(34px,4.6vw,60px)] leading-[1.05] tracking-[-.025em] text-navy m-0';
const btnPrimary = 'inline-block font-sans font-extrabold text-[20px] leading-[24px] text-navy-deep bg-orange px-[34px] py-4 rounded-[34px] no-underline transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#FF8A2A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-light';
const btnGhost   = 'inline-block font-sans font-semibold text-[16px] text-navy bg-transparent px-8 py-4 rounded-[34px] no-underline border-[1.5px] border-navy/25 hover:border-navy/50 transition-colors';

/* ── Data ───────────────────────────────────────────────────────────────── */

const PAINS = [
  {
    icon: '📉',
    title: 'Your ad spend keeps rising — but your leads don\'t',
    desc: 'Calgary HVAC is one of the most competitive Google Ads markets in Western Canada. If your website doesn\'t convert the clicks you\'re buying, you\'re paying twice: once for the click, once for the missed job.',
  },
  {
    icon: '📵',
    title: 'You go quiet between peak seasons',
    desc: 'Calgary\'s shoulder months — spring and fall — are when HVAC companies either build pipeline or scramble. SEO that ranks for "furnace tune-up Calgary" and "AC maintenance Calgary" fills the gaps paid ads can\'t.',
  },
  {
    icon: '🏠',
    title: 'Your competitors look more credible online',
    desc: 'When a homeowner in Mahogany or Evanston searches for an HVAC company, they\'re comparing three websites before they call anyone. If yours looks like it was built in 2010, you\'re losing jobs before the phone rings.',
  },
];

const SERVICES = [
  {
    num: '01',
    title: 'A website that wins jobs — not just looks good',
    desc: 'We build custom 6–8 page HVAC websites with conversion copywriting written for Calgary homeowners, fast load times, online quote requests, and schema markup that tells Google exactly what you do and where you do it.',
    tag: 'Web Design',
  },
  {
    num: '02',
    title: 'Local SEO built around Calgary search intent',
    desc: 'We target the searches that matter: "furnace repair Calgary NW", "emergency HVAC Calgary", "AC installation Calgary SE". Technical SEO, Google Business Profile optimisation, and content that ranks — then keeps ranking.',
    tag: 'Local SEO',
  },
  {
    num: '03',
    title: 'Google Ads that survive Calgary\'s competitive CPC',
    desc: 'In a competitive market, every wasted click hurts. We build tightly structured campaigns with ad copy that speaks to urgency, negative keywords that kill waste, and conversion tracking tied to actual jobs booked.',
    tag: 'Google Ads',
  },
];

const PROCESS = [
  { num: '01', title: 'Discovery call', desc: 'We learn your service area, peak seasons, average job value, and what\'s actually broken with your current online presence.' },
  { num: '02', title: 'Build & launch', desc: 'Website live in 5 weeks. Local SEO and Google Ads campaigns configured and running by the end of Month 1.' },
  { num: '03', title: 'Rank & convert', desc: 'SEO compounds every month. We target new keywords, build citations, and optimise your Google Business Profile — showing up where Calgary homeowners are searching.' },
  { num: '04', title: 'Report in plain English', desc: 'Monthly dashboard showing rankings, traffic, leads, and booked calls. No vanity metrics — just the numbers tied to jobs in your schedule.' },
];

const FAQ = [
  {
    q: 'Do you work exclusively with HVAC companies?',
    a: 'We\'ve niched our marketing system specifically for HVAC and mechanical contractors. Every piece of copy, every SEO keyword cluster, and every ad structure we build is informed by the HVAC industry — not adapted from a generic template.',
  },
  {
    q: 'How long before I see results from SEO?',
    a: 'Local SEO in Calgary typically shows measurable ranking movement within 60–90 days, with significant traffic gains by Month 4–6. Competitive keywords like "furnace repair Calgary" take longer than neighbourhood-specific terms like "HVAC NW Calgary" — we sequence your content strategy to win the fast ones first.',
  },
  {
    q: 'What if I already have a website?',
    a: 'We start with what you have. The free Growth Audit shows whether your site needs a fix or a rebuild, and we never force a rebuild.',
  },
  {
    q: 'Can you handle both residential and commercial HVAC?',
    a: 'Yes. We build separate service pages and keyword strategies for residential (homeowners searching for emergency repair) and commercial (property managers, strata, building owners). The search intent, copy, and landing pages are completely different — and we build both.',
  },
  {
    q: 'What\'s your guarantee for Calgary?',
    a: 'Two, both in writing. Our 90-Day Payback Guarantee: if the follow-up system doesn\'t pay for itself in 90 days, we keep working free until it does. And a new website goes live in 5 weeks, or we keep working free until it ships.',
  },
];

/* ── Page component ─────────────────────────────────────────────────────── */
export default function HVACCalgary() {
  return (
    <div className="font-sans bg-white text-ink overflow-x-hidden">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Nav />

      {/* ── HERO ── */}
      <section
        className="relative flex items-start overflow-hidden px-[clamp(20px,5vw,40px)]"
        style={{
          background:
            'radial-gradient(1100px 700px at 72% 18%, rgba(23,168,190,.20), transparent 60%), linear-gradient(180deg,#083344 0%,#062430 100%)',
        }}
      >
        {/* Subtle grid texture */}
        <div className="absolute inset-0 bg-[url('/web-assets/pixel26-pattern-tile.svg')] bg-[length:220px] opacity-[.04] pointer-events-none" />

        <div className={`relative z-[2] w-full pt-[clamp(130px,13vw,200px)] pb-[clamp(72px,9vw,140px)] ${WRAP}`}>
          {/* Breadcrumb / location pill */}
          <div className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[.18em] uppercase text-teal-light bg-teal-light/10 border border-teal-light/20 px-4 py-2 rounded-full mb-8">
            <span>📍</span> Calgary, Alberta
          </div>

          <h1 className="font-display font-bold text-[clamp(38px,5.5vw,74px)] leading-[1.03] tracking-[-.03em] text-white m-0 mb-6 max-w-[820px]">
            The HVAC marketing agency{' '}
            <span className="text-teal-light">Calgary contractors</span>{' '}
            actually trust.
          </h1>

          <p className="text-[clamp(17px,1.8vw,21px)] leading-[1.6] text-white/70 m-0 mb-10 max-w-[620px]">
            Premium websites, local SEO, and Google Ads built specifically for Calgary HVAC companies. Fill your schedule in shoulder months. Dominate the two peak seasons. Own your leads instead of renting them.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/contact" className={btnPrimary}>Book a free discovery call</Link>
          </div>

          {/* Trust bar */}
          <div className="mt-12 pt-8 border-t border-teal-light/[.14] flex flex-wrap gap-6 items-center">
            {['Website live in 5 weeks, in writing', '90-Day Payback Guarantee', 'Free 20-minute Growth Audit'].map((t) => (
              <span key={t} className="flex items-center gap-2 font-mono text-[12px] tracking-[.06em] text-teal-light/80">
                <span className="text-teal-light">✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className={'bg-cloud ' + SEC}>
        <div className={WRAP}>
          <div className="max-w-[640px] mb-[clamp(40px,5vw,64px)]">
            <div className={LABEL}>Sound familiar?</div>
            <h2 className={H2}>Three things holding Calgary HVAC companies back online.</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PAINS.map((p) => (
              <div key={p.title} className="bg-white border-[1.5px] border-line rounded-[22px] p-8">
                <div className="text-[32px] mb-5">{p.icon}</div>
                <h3 className="font-display font-bold text-[21px] text-navy mb-3 leading-[1.2]">{p.title}</h3>
                <p className="text-[16px] leading-[1.65] text-ink-soft m-0">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={'bg-white ' + SEC}>
        <div className={WRAP}>
          <div className="max-w-[680px] mb-[clamp(40px,5vw,64px)]">
            <div className={LABEL}>What we do for HVAC companies</div>
            <h2 className={H2}>
              Three services. Each built to <span className="text-teal">pay for itself</span> — fast.
            </h2>
            <p className="text-[18px] leading-[1.65] text-ink-soft mt-5 mb-0">
              We don't adapt a generic agency model to HVAC. Every page, keyword, and ad we write is grounded in how Calgary homeowners actually search for heating and cooling help.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <div key={svc.num} className="flex flex-col bg-cloud border-[1.5px] border-line rounded-[22px] p-8">
                <div className="font-mono font-semibold text-[15px] text-white w-[46px] h-[46px] rounded-[12px] flex items-center justify-center bg-teal mb-6">{svc.num}</div>
                <div className="font-mono text-[11px] tracking-[.18em] uppercase text-teal-dark mb-3">{svc.tag}</div>
                <h3 className="font-display font-bold text-[22px] text-navy mb-3 leading-[1.2]">{svc.title}</h3>
                <p className="text-[16px] leading-[1.65] text-ink-soft m-0 flex-1">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALGARY-SPECIFIC ANGLE ── */}
      <section className={'bg-cloud ' + SEC}>
        <div className={WRAP}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,6vw,80px)] items-center">
            {/* Text */}
            <div>
              <div className={LABEL}>Built for Calgary's HVAC market</div>
              <h2 className={H2 + ' mb-6'}>
                Calgary's climate is your <span className="text-teal">built-in marketing advantage</span> — if you're showing up.
              </h2>
              <p className="text-[17px] leading-[1.7] text-ink-soft mb-6">
                Calgary averages <strong>333 days of sunshine</strong> — but also sits at 1,045 metres elevation with winters that hit –30°C and Chinook cycles that swing 20°C in 24 hours. That thermal stress on HVAC equipment creates year-round urgency. Every temperature extreme is a search event.
              </p>
              <p className="text-[17px] leading-[1.7] text-ink-soft mb-8">
                Add Calgary's fastest-growing suburbs — Seton, Cornerstone, Belmont, Livingston — and you have a steady stream of new builds needing first-time installs, all searching for HVAC contractors online before they call anyone.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Furnace tune-up campaigns timed to Calgary\'s first cold snap',
                  'AC service content ready before May long weekend',
                  'New community targeting for NE/SE Calgary growth corridors',
                  'Emergency HVAC keywords for Chinook repair spikes',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="text-teal font-bold text-[18px] mt-0.5 shrink-0">✓</span>
                    <span className="text-[16px] text-ink-soft leading-[1.5]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats callout card */}
            <div className="bg-navy rounded-[24px] p-[clamp(24px,4vw,48px)]">
              <div className="font-mono text-[12.8px] tracking-[.2em] uppercase text-teal-light mb-6">What we set up for you</div>
              {[
                { label: 'Get found', val: 'Website, local SEO, Google and Meta ads' },
                { label: 'Get booked', val: 'Instant reply to every lead, missed-call text-back, reminders' },
                { label: 'Get them back', val: 'Past-customer invites, Google review asks, referrals' },
              ].map((row) => (
                <div key={row.label} className="py-4 border-b border-white/10 last:border-0">
                  <div className="font-display font-bold text-[20px] leading-[24px] text-orange mb-2">{row.label}</div>
                  <div className="text-[16px] leading-[24px] text-white/[.72]">{row.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className={'bg-white ' + SEC}>
        <div className={WRAP}>
          <div className="max-w-[680px] mb-[clamp(40px,5vw,64px)]">
            <div className={LABEL}>How it works</div>
            <h2 className={H2}>From discovery call to ranking on Google — a clear four-step path.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <div key={step.num} className="pt-[34px] pr-6 pb-[34px] border-t-2 border-line">
                <div className="font-mono text-[14px] font-semibold text-teal mb-[28px]">{step.num}</div>
                <h3 className="font-display font-bold text-[21px] text-navy m-0 mb-2.5">{step.title}</h3>
                <p className="text-[15px] leading-[1.6] text-ink-soft m-0">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={'bg-cloud ' + SEC}>
        <div className={WRAP}>
          <div className="max-w-[680px] mx-auto">
            <div className="text-center mb-[clamp(40px,5vw,60px)]">
              <div className={LABEL}>Common questions</div>
              <h2 className={H2}>Questions Calgary HVAC owners ask us.</h2>
            </div>
            <div className="flex flex-col divide-y divide-line">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="py-7">
                  <h3 className="font-display font-bold text-[19px] text-navy mb-3 leading-[1.3]">{q}</h3>
                  <p className="text-[16px] leading-[1.7] text-ink-soft m-0">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className={'relative overflow-hidden ' + SEC}
        style={{ background: 'linear-gradient(135deg,#0F6F7E 0%,#17A8BE 100%)' }}
      >
        <div className="absolute inset-0 bg-[url('/web-assets/pixel26-pattern-tile.svg')] bg-[length:200px] opacity-[.08]" />
        <div className={`relative ${WRAP} text-center`}>
          <div className="font-mono text-[13px] tracking-[.2em] uppercase text-white/60 mb-5">Ready to grow?</div>
          <h2 className="font-display font-bold text-[clamp(32px,4.5vw,58px)] leading-[1.06] tracking-[-.025em] text-white m-0 mb-6 max-w-[760px] mx-auto">
            Let's talk about filling your Calgary HVAC schedule — <span className="text-navy">year-round.</span>
          </h2>
          <p className="text-[18px] leading-[1.65] text-white/85 m-0 mb-10 max-w-[520px] mx-auto">
            Free 20-minute Growth Audit. We'll audit your current online presence and show you exactly where the opportunities are.
          </p>
          <Link href="/contact" className={btnPrimary + ' text-[18px] px-[44px] py-[18px]'}>
            Book your free audit →
          </Link>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link href="/hvac/edmonton" className="font-mono text-[13px] tracking-[.06em] text-white/50 hover:text-white/80 no-underline transition-colors">
              Looking for Edmonton? →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
