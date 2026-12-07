import Script from 'next/script';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ObfuscatedContact from '../components/ObfuscatedContact';

export const metadata = {
  title: 'Book a Free Growth Audit',
  description:
    'Book a free 20-minute Growth Audit with Pixel26. We look at how you get found, booked and brought back, and what to fix first.',
};

const contactLink = 'text-[19px] text-navy no-underline font-semibold';

export default function Contact() {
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
            Free Growth Audit
          </div>
          <h1 className="font-display font-bold text-[clamp(40px,6.4vw,82px)] leading-[1.02] tracking-[-.03em] text-white m-0 mb-[22px]">
            Let&apos;s talk about{' '}
            <span className="text-teal inline-block leading-none whitespace-nowrap border-b-[.09em] border-orange pb-[.05em]">
              growth
            </span>
            .
          </h1>
          <p className="text-[clamp(18px,2vw,22px)] leading-[1.6] text-white/[.72] max-w-[600px] m-0">
            Pick a time that works for you. In 20 minutes we&apos;ll look at how you get
            found, booked and brought back, and tell you what to fix first.
          </p>
        </div>
      </section>

      {/* BODY */}
      <section className="bg-white pt-[clamp(56px,7vw,96px)] pb-[clamp(70px,9vw,120px)] px-[clamp(20px,5vw,40px)]">
        <div className="max-w-[1240px] mx-auto">

          {/* Contact strip */}
          <div className="flex flex-wrap gap-x-10 gap-y-4 mb-[clamp(40px,5vw,60px)]">
            <div>
              <div className="font-mono text-[12px] tracking-[.14em] uppercase text-teal-dark mb-1.5">
                Email
              </div>
              <ObfuscatedContact kind="email" className={contactLink} />
            </div>
            <div>
              <div className="font-mono text-[12px] tracking-[.14em] uppercase text-teal-dark mb-1.5">
                Phone
              </div>
              <ObfuscatedContact kind="phone" className={contactLink} />
            </div>
            <div>
              <div className="font-mono text-[12px] tracking-[.14em] uppercase text-teal-dark mb-1.5">
                Hours
              </div>
              <div className="text-[19px] text-navy font-semibold">Mon–Fri · 9am–6pm</div>
            </div>
          </div>

          {/* GHL booking widget: Growth Call (20 min), Pixel26 account. Bookings land in GHL and start the "Growth Call booked" workflow. */}
          <div className="w-full rounded-[24px] overflow-hidden border-[1.5px] border-line shadow-[0_24px_64px_rgba(8,51,68,.08)]">
            <iframe
              src="https://api.leadconnectorhq.com/widget/booking/Vpi7vilfnkJfmfqsPPAC"
              title="Book your free Growth Audit"
              id="Vpi7vilfnkJfmfqsPPAC_booking"
              scrolling="no"
              style={{ width: '100%', minWidth: '320px', height: '800px', border: 'none', overflow: 'hidden' }}
            />
          </div>
        </div>
      </section>

      <Footer />

      {/* GHL embed script: resizes the booking iframe to its content */}
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}
