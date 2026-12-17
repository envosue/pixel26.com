import { notFound } from 'next/navigation';
import Script from 'next/script';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import VideoTracker from './VideoTracker';
import leads from '../leads.json';

export function generateStaticParams() {
  return leads.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }) {
  const lead = leads.find((l) => l.slug === params.slug);
  return { title: lead ? `A quick look at ${lead.business_name}` : 'Free Growth Audit' };
}

export default function LeadVideo({ params }) {
  const lead = leads.find((l) => l.slug === params.slug);
  if (!lead) notFound();

  return (
    <div className="font-sans bg-white text-ink overflow-x-hidden">
      <Nav />
      <VideoTracker slug={lead.slug} />

      {/* HEADER */}
      <section
        className="relative pt-[clamp(140px,15vw,196px)] pb-[clamp(40px,5vw,64px)] px-[clamp(20px,5vw,40px)] overflow-hidden"
        style={{
          background:
            'radial-gradient(900px 540px at 50% 0%, rgba(23,168,190,.22), transparent 60%), linear-gradient(180deg,#083344 0%,#062430 100%)',
        }}
      >
        <div className="absolute inset-0 bg-[url('/web-assets/pixel26-pattern-tile.svg')] bg-[length:200px] opacity-[.06]" />
        <div className="relative max-w-[900px] mx-auto text-center">
          <div className="font-mono text-[13px] tracking-[.24em] uppercase text-teal-light mb-6">
            A personal walkthrough for {lead.business_name}
          </div>
          <h1 className="font-display font-bold text-[clamp(30px,4.6vw,52px)] leading-[1.08] tracking-[-.03em] text-white m-0">
            Where {lead.business_name} is{' '}
            <span className="text-teal inline-block border-b-[.09em] border-orange pb-[.05em]">losing customers</span>
          </h1>
        </div>
      </section>

      {/* VIDEO */}
      <section className="bg-cloud py-[clamp(32px,5vw,56px)] px-[clamp(20px,5vw,40px)]">
        <div className="max-w-[900px] mx-auto">
          <div className="rounded-[20px] overflow-hidden border border-line shadow-[0_24px_64px_rgba(8,51,68,.1)] bg-navy aspect-video flex items-center justify-center">
            {lead.youtube_id ? (
              <iframe
                id="lead-video"
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${lead.youtube_id}?enablejsapi=1&rel=0`}
                title={`Growth walkthrough for ${lead.business_name}`}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            ) : (
              <p className="text-white/70 font-sans text-[15px] px-8 text-center">
                Your video is being put together — this link will have it shortly.
              </p>
            )}
          </div>

          {lead.hook && (
            <p className="mt-6 text-[16px] leading-[1.6] text-ink-soft max-w-[720px] mx-auto text-center">
              {lead.hook}
            </p>
          )}
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="bg-white pt-[clamp(8px,2vw,16px)] pb-[clamp(70px,9vw,120px)] px-[clamp(20px,5vw,40px)]">
        <div className="max-w-[680px] mx-auto text-center">
          <h2 className="font-display font-bold text-[clamp(22px,2.6vw,28px)] text-navy mt-0 mb-2">
            Want to talk through it?
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-ink-soft mb-7 mt-0">
            Free 20-minute call, no price, no obligation — just what we'd fix first and why.
          </p>
          <div className="rounded-[24px] border-[1.5px] border-line overflow-hidden">
            <iframe
              src="https://api.leadconnectorhq.com/widget/booking/Vpi7vilfnkJfmfqsPPAC"
              style={{ width: '100%', border: 'none', minHeight: '750px' }}
              scrolling="no"
              id={`lead-booking-${lead.slug}`}
            />
          </div>
        </div>
      </section>

      <Footer />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}
