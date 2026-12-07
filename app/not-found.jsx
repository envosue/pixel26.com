import Link from 'next/link';
import Nav from './components/Nav';

// 404 (option C "Fell off the chart", owner 2026-12-07). Same 1240px content width as the home page.
// The ascending pixel bars are the brand motif; the orange top pixel drops off the chart.
const BARS = [1, 2, 3, 4, 4];
const btnPrimary =
  'inline-block font-sans font-extrabold text-[20px] leading-[24px] text-navy-deep bg-orange px-8 py-4 rounded-[32px] no-underline transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#FF8A2A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-light';

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col font-sans bg-navy text-white overflow-hidden">
      <title>Page not found | Pixel26</title>
      <div className="absolute inset-0 pointer-events-none opacity-[.03] bg-[url('/web-assets/pixel26-pattern-tile.svg')] bg-[length:200px]" />
      <Nav />

      <main className="relative flex-1 flex items-center px-[clamp(20px,5vw,40px)] pt-32 pb-16">
        <div className="relative w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-end">
          <div className="relative z-[2] max-w-[640px]">
            <p className="font-mono text-[12.8px] leading-4 tracking-[.16em] uppercase text-teal-light m-0 mb-6">404 · Page not found</p>
            <h1 className="font-display font-bold text-[clamp(48.83px,8vw,95.37px)] leading-none tracking-[-.03em] text-white m-0 mb-6">
              This page fell <span className="text-teal">off the chart</span>.
            </h1>
            <p className="text-[20px] leading-8 text-white/[.76] m-0 mb-10 max-w-[34ch]">
              Your growth didn&apos;t, though. Head back to the homepage, or let&apos;s find what you were looking for together.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/" className={btnPrimary}>Back to the homepage</Link>
              <Link href="/contact" className="font-bold text-white underline decoration-teal underline-offset-4 hover:decoration-white">
                Book a free Growth Audit
              </Link>
            </div>
          </div>

          {/* Ascending bars; the last bar's orange top pixel falls off. Decorative only. */}
          <div aria-hidden="true" className="flex items-end gap-4 justify-self-start lg:justify-self-end opacity-40 lg:opacity-100">
            {BARS.map((count, b) => (
              <div key={b} className="relative flex flex-col-reverse gap-2 w-10 lg:w-14">
                {Array.from({ length: count }).map((_, i) => (
                  <i
                    key={i}
                    className={'block aspect-square rounded-lg origin-bottom ' + (b < 2 ? 'bg-teal-dark' : 'bg-teal')}
                    style={{ animation: `p26pixel .6s cubic-bezier(.22,.61,.36,1) ${(b * 0.1 + i * 0.05).toFixed(2)}s both` }}
                  />
                ))}
                {b === BARS.length - 1 && (
                  <>
                    <span className="block aspect-square rounded-lg border-2 border-dashed border-teal-light/50" />
                    <span
                      className="absolute left-0 bottom-full w-full aspect-square rounded-lg bg-orange"
                      style={{ animation: 'p26fall 1.4s cubic-bezier(.55,0,.85,.35) 1.1s forwards' }}
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
