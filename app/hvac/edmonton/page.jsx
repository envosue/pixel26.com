import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';

/* ── SEO metadata ───────────────────────────────────────────────────────── */
export const metadata = {
  title: 'HVAC Marketing Agency Edmonton | Web Design, SEO & Google Ads',
  description:
    'Pixel26 helps Edmonton HVAC companies rank on Google and win more jobs. Premium websites built for conversion, local SEO targeting Edmonton furnace and AC searches, and Google Ads that pay for themselves. 5-week delivery guarantee.',
  keywords:
    'HVAC marketing Edmonton, HVAC SEO Edmonton, HVAC website design Edmonton, Google Ads HVAC Edmonton, digital marketing HVAC Edmonton, furnace repair SEO Edmonton, AC installation Edmonton, HVAC contractor marketing Edmonton',
  openGraph: {
    title: 'HVAC Marketing Agency Edmonton | Pixel26',
    description:
      'Premium websites, local SEO, and Google Ads built specifically for Edmonton HVAC companies. Book a free discovery call.',
    url: 'https://pixel26.com/hvac/edmonton',
    type: 'website',
  },
  alternates: { canonical: 'https://pixel26.com/hvac/edmonton' },
};

/* ── JSON-LD schema ─────────────────────────────────────────────────────── */
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'HVAC Digital Marketing — Edmonton',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Pixel26',
    url: 'https://pixel26.com',
    address: { '@type': 'PostalAddress', addressRegion: 'AB', addressCountry: 'CA' },
  },
  areaServed: { '@type': 'City', name: 'Edmonton', containedInPlace: { '@type': 'Province', name: 'Alberta' } },
  description:
    'Web design, local SEO, and Google Ads management for HVAC companies in Edmonton, Alberta.',
  serviceType: ['Web Design', 'Search Engine Optimisation', 'Google Ads Management'],
};

/* ── Design tokens ──────────────────────────────────────────────────────── */
const SEC  = 'py-[clamp(70px,9vw,128px)] px-[clamp(20px,5vw,40px)]';
const WRAP = 'max-w-[1240px] mx-auto';
const LABEL = 'font-mono text-[13px] tracking-[.2em] uppercase text-teal-dark mb-[18px]';
const H2   = 'font-display font-bold text-[clamp(34px,4.6vw,60px)] leading-[1.05] tracking-[-.025em] text-navy m-0';
const btnPrimary = 'inline-block font-sans font-extrabold text-[20px] leading-[24px] text-navy-deep bg-orange px-[34px] py-4 rounded-[34px] no-underline transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#FF8A2A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-light';
const btnGhost   = 'inline-block font-sans font-semibold text-[16px] text-white bg-transparent px-8 py-4 rounded-[34px] no-underline border-[1.5px] border-white/30 hover:bg-white/[.08] transition-colors';

/* ── Data ───────────────────────────────────────────────────────────────── */

const PAINS = [
  {
    icon: '🌡️',
    title: 'You\'re missing the emergency call surge',
    desc: 'When Edmonton temperatures drop to –25°C and a furnace fails, homeowners pull out their phone and Google "emergency furnace repair Edmonton" in a panic. If you\'re not on page one, those jobs go to whoever is — regardless of who\'s actually better.',
  },
  {
    icon: '📊',
    title: 'Your Google Ads ROI is eroding every year',
    desc: 'Edmonton HVAC is one of the most competitive Google Ads markets in Alberta. CPC costs are rising year over year. Without a website that converts the clicks you\'re buying — fast load, clear quote form, mobile-first — you\'re funding your competitors\' growth.',
  },
  {
    icon: '🔍',
    title: 'You\'re invisible during the slow months',
    desc: 'April–June and September–October are Edmonton\'s shoulder HVAC months. Companies with strong organic rankings keep the phone ringing with maintenance calls and system upgrades. Companies without SEO wait for the next cold snap.',
  },
];

const SERVICES = [
  {
    num: '01',
    title: 'A website built for Edmonton homeowners — not a template',
    desc: 'Custom HVAC websites with conversion copy written for Edmonton\'s climate and demographics, mobile-first design, online quote requests, Google Business Profile integration, and schema markup that tells Google exactly which neighbourhoods you serve.',
    tag: 'Web Design',
  },
  {
    num: '02',
    title: 'Local SEO that wins Edmonton\'s highest-intent searches',
    desc: 'We build ranking strategies around the searches that mean money: "furnace repair Edmonton NW", "emergency HVAC Edmonton", "boiler installation St. Albert", "heat pump install Sherwood Park". Technical foundations, content, and citation building — all targeting Edmonton.',
    tag: 'Local SEO',
  },
  {
    num: '03',
    title: 'Google Ads engineered for Edmonton\'s competitive market',
    desc: 'Tight campaign structures, HVAC-specific negative keywords (no "HVAC jobs" or "HVAC school"), ad copy that leads with urgency and response time, and conversion tracking wired to your booking system — so you know your exact cost per job booked.',
    tag: 'Google Ads',
  },
];

const PROCESS = [
  { num: '01', title: 'Discovery call', desc: 'We map your service area (Edmonton, St. Albert, Sherwood Park, Spruce Grove), peak seasons, ticket size, and where your current leads actually come from.' },
  { num: '02', title: 'Build & launch', desc: 'Your new website is live in 5 weeks. SEO groundwork and Google Ads campaigns running by the end of Month 1 — before the next heating season peak.' },
  { num: '03', title: 'Rank & convert', desc: 'Monthly content targeting Edmonton HVAC keywords. Google Business Profile posts. Citation building across the Edmonton metro. Steady ranking movement every month.' },
  { num: '04', title: 'Report in plain English', desc: 'A monthly dashboard showing exactly where you rank, how much traffic you\'re getting, and how many leads came from Pixel26\'s work — not vanity metrics, real booked jobs.' },
];

const FAQ = [
  {
    q: 'Do you understand Edmonton\'s HVAC market specifically?',
    a: 'Yes. Edmonton\'s HVAC market is materially different from Calgary\'s — longer heating season, harsher winters, a larger industrial and commercial HVAC segment tied to the oil patch, and different suburban growth corridors (Windermere vs. Heritage Valley vs. Glenridding). Our keyword strategy, content, and ad copy all reflect this.',
  },
  {
    q: 'Do you serve Edmonton\'s surrounding areas?',
    a: 'Absolutely. We build location-specific content for St. Albert, Sherwood Park, Spruce Grove, Leduc, and Fort Saskatchewan — so you rank in the searches from homeowners in those communities, not just Edmonton proper.',
  },
  {
    q: 'How quickly can I rank for "furnace repair Edmonton"?',
    a: '"Furnace repair Edmonton" is competitive and will take 4–8 months of consistent SEO to reach page one. Neighbourhood-specific searches like "furnace repair Edmonton south" or "HVAC Windermere" move faster — often 60–90 days. We build your keyword strategy to win quick wins first while the competitive terms compound.',
  },
  {
    q: 'What about commercial and industrial HVAC in Edmonton?',
    a: 'Edmonton\'s oil and gas sector drives significant commercial HVAC demand — facility managers, industrial sites, and large commercial properties all search differently than residential homeowners. If you serve commercial, we build a separate service page and keyword strategy for that segment.',
  },
  {
    q: 'What are your guarantees?',
    a: 'Two, both in writing. Our 90-Day Payback Guarantee: if the follow-up system doesn\'t pay for itself in 90 days, we keep working free until it does. And a new website goes live in 5 weeks, or we keep working free until it ships.',
  },
];

/* ── Page ───────────────────────────────────────────────────────────────── */
export default function HVACEdmonton() {
  return (
    <div className="font-sans bg-white text-ink overflow-x-hidden">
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
            'radial-gradient(1100px 700px at 28% 18%, rgba(23,168,190,.18), transparent 60%), linear-gradient(180deg,#062430 0%,#083344 100%)',
        }}
      >
        <div className="absolute inset-0 bg-[url('/web-assets/pixel26-pattern-tile.svg')] bg-[length:220px] opacity-[.04] pointer-events-none" />
        <div className={`relative z-[2] w-full pt-[clamp(130px,13vw,200px)] pb-[clamp(72px,9vw,140px)] ${WRAP}`}>
          <div className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[.18em] uppercase text-teal-light bg-teal-light/10 border border-teal-light/20 px-4 py-2 rounded-full mb-8">
            <span>📍</span> Edmonton, Alberta
          </div>

          <h1 className="font-display font-bold text-[clamp(38px,5.5vw,74px)] leading-[1.03] tracking-[-.03em] text-white m-0 mb-6 max-w-[820px]">
            When Edmonton homeowners search for HVAC help,{' '}
            <span className="text-teal-light">your company needs to be there.</span>
          </h1>

          <p className="text-[clamp(17px,1.8vw,21px)] leading-[1.6] text-white/70 m-0 mb-10 max-w-[620px]">
            Pixel26 builds premium websites, local SEO strategies, and Google Ads campaigns specifically for Edmonton HVAC companies. More jobs booked. Lower cost-per-lead. Year-round pipeline.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/contact" className={btnPrimary}>Book a free discovery call</Link>
          </div>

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
            <div className={LABEL}>What we hear from Edmonton HVAC owners</div>
            <h2 className={H2}>The three digital gaps that cost you jobs every month.</h2>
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
            <div className={LABEL}>What we do for Edmonton HVAC companies</div>
            <h2 className={H2}>Three services. <span className="text-teal">One team</span> accountable for results.</h2>
            <p className="text-[18px] leading-[1.65] text-ink-soft mt-5 mb-0">
              We don't repurpose generic digital marketing for HVAC. Every keyword, every ad, every service page is written with Edmonton homeowners — and Edmonton winters — in mind.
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

      {/* ── EDMONTON-SPECIFIC ANGLE ── */}
      <section className={'bg-cloud ' + SEC}>
        <div className={WRAP}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,6vw,80px)] items-center">
            <div>
              <div className={LABEL}>Built for Edmonton's unique market</div>
              <h2 className={H2 + ' mb-6'}>
                Edmonton's HVAC market is larger — and more complex —{' '}
                <span className="text-teal">than most agencies understand.</span>
              </h2>
              <p className="text-[17px] leading-[1.7] text-ink-soft mb-6">
                Edmonton is Canada's northernmost major city. With winters that start in October and can run into April, the heating season is 6–7 months long. That's not a peak — that's the baseline. And when –30°C hits, homeowners aren't browsing: they're calling the first HVAC company they can find on Google.
              </p>
              <p className="text-[17px] leading-[1.7] text-ink-soft mb-8">
                Edmonton also has a significant industrial HVAC segment tied to the oil and gas sector — commercial facilities, processing plants, and large office buildings all require specialised services that residential-only agencies don't understand. We do.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Suburb targeting: Windermere, Glenridding, Heritage Valley, Laurel',
                  'Satellite city pages: St. Albert, Sherwood Park, Spruce Grove, Leduc',
                  'Commercial HVAC service pages for oil patch and industrial clients',
                  'Emergency furnace content timed to Edmonton\'s cold weather alerts',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="text-teal font-bold text-[18px] mt-0.5 shrink-0">✓</span>
                    <span className="text-[16px] text-ink-soft leading-[1.5]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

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
            <h2 className={H2}>From first call to ranking for Edmonton HVAC searches.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step) => (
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
              <h2 className={H2}>What Edmonton HVAC owners ask us.</h2>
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
          <div className="font-mono text-[13px] tracking-[.2em] uppercase text-white/60 mb-5">Ready to grow in Edmonton?</div>
          <h2 className="font-display font-bold text-[clamp(32px,4.5vw,58px)] leading-[1.06] tracking-[-.025em] text-white m-0 mb-6 max-w-[760px] mx-auto">
            Let's get your Edmonton HVAC company on page one —{' '}
            <span className="text-navy">before the next cold snap.</span>
          </h2>
          <p className="text-[18px] leading-[1.65] text-white/85 m-0 mb-10 max-w-[520px] mx-auto">
            Free 20-minute Growth Audit. We'll review your current online presence and show you exactly where Edmonton homeowners aren't finding you.
          </p>
          <Link href="/contact" className={btnPrimary + ' text-[18px] px-[44px] py-[18px]'}>
            Book your free audit →
          </Link>
          <div className="mt-8">
            <Link href="/hvac/calgary" className="font-mono text-[13px] tracking-[.06em] text-white/50 hover:text-white/80 no-underline transition-colors">
              Looking for Calgary? →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
