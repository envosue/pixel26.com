import Nav from '../components/Nav';
import Footer from '../components/Footer';
import AuditForm from '../components/AuditForm';

export const metadata = {
  title: 'Free Growth Audit',
  description:
    'Most local service businesses lose customers in one of five places. Tell us about your business and Pixel26 will show you exactly where, free, no cost and no catch.',
};

const STAGES = [
  { num: '01', name: 'Found', desc: 'Do people searching nearby actually find you — in the map pack, in ads, in search?' },
  { num: '02', name: 'Chosen', desc: 'Once they find you, do your reviews and your site make them pick you over the next result?' },
  { num: '03', name: 'Booked', desc: 'How many clicks does it take to actually book — and does anyone answer fast?' },
  { num: '04', name: 'Back', desc: 'When a customer goes quiet, is anything bringing them back in the door?' },
  { num: '05', name: 'Referred', desc: 'Are happy customers ever actually asked to send you the next one?' },
];

export default function Audit() {
  return (
    <div className="font-sans bg-white text-ink overflow-x-hidden">
      <Nav />

      {/* HEADER */}
      <section
        className="relative pt-[clamp(140px,15vw,196px)] pb-[clamp(56px,7vw,90px)] px-[clamp(20px,5vw,40px)] overflow-hidden"
        style={{
          background:
            'radial-gradient(900px 540px at 50% 0%, rgba(23,168,190,.22), transparent 60%), linear-gradient(180deg,#083344 0%,#062430 100%)',
        }}
      >
        <div className="absolute inset-0 bg-[url('/web-assets/pixel26-pattern-tile.svg')] bg-[length:200px] opacity-[.06]" />
        <div className="relative max-w-[1240px] mx-auto">
          <div className="font-mono text-[13px] tracking-[.24em] uppercase text-teal-light mb-6">
            Free Growth Audit · No cost, no catch
          </div>
          <h1 className="font-display font-bold text-[clamp(36px,5.6vw,68px)] leading-[1.04] tracking-[-.03em] text-white m-0 mb-[22px] max-w-[880px]">
            Where are you{' '}
            <span className="text-teal inline-block leading-none whitespace-nowrap border-b-[.09em] border-orange pb-[.05em]">
              losing customers
            </span>
            ?
          </h1>
          <p className="text-[clamp(18px,2vw,22px)] leading-[1.6] text-white/[.72] max-w-[640px] m-0">
            Most local service businesses lose them in one of five places. Tell us a bit about your business and
            we&apos;ll show you exactly where — free, no cost, no catch.
          </p>
        </div>
      </section>

      {/* FIVE STAGES */}
      <section className="bg-cloud pt-[clamp(48px,6vw,80px)] pb-[clamp(48px,6vw,80px)] px-[clamp(20px,5vw,40px)]">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-5">
            {STAGES.map((s) => (
              <div key={s.num} className="bg-white rounded-[18px] border border-line p-6">
                <div className="font-mono text-[13px] text-teal-dark mb-3">{s.num}</div>
                <div className="font-display font-semibold text-[19px] text-navy mb-2">{s.name}</div>
                <p className="text-[14.5px] leading-[1.55] text-ink-soft m-0">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="bg-white pt-[clamp(16px,3vw,32px)] pb-[clamp(70px,9vw,120px)] px-[clamp(20px,5vw,40px)]">
        <div className="max-w-[680px] mx-auto">
          <div className="rounded-[24px] border-[1.5px] border-line shadow-[0_24px_64px_rgba(8,51,68,.08)] p-[clamp(24px,4vw,44px)]">
            <h2 className="font-display font-bold text-[clamp(22px,2.6vw,28px)] text-navy mt-0 mb-2">
              Get your free Growth Audit
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-ink-soft mb-7 mt-0">
              A real person on the Pixel26 team looks at your business across all five stages and tells you what
              to fix first — no price, no obligation.
            </p>
            <AuditForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
