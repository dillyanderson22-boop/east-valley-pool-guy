import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Check, Phone, Star } from 'lucide-react'
import { RevealSection } from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'About | East Valley Pool Guy — Fountain Hills, AZ',
  description:
    'East Valley Pool Guy is the friendly local pool service for Fountain Hills, Phoenix, and the East Valley. Family-feeling, owner-run, same-week response.',
}

const values = [
  { t: 'We pick up the phone', d: 'Sounds basic. It isn’t. If you can’t reach us, we’re not doing our job.' },
  { t: 'Written quotes, every time', d: 'You see the number before we start. No mystery line items, no “oh, that turned out to be more.”' },
  { t: 'Same crew, every visit', d: 'You get to know us. We get to know your pool. That’s how things actually get clean.' },
  { t: 'We say no when we should', d: 'Sometimes the right answer is “you don’t need this.” We’ll tell you.' },
]

export default function About() {
  return (
    <>
      <section className="relative pool-backdrop overflow-hidden pt-24 md:pt-32 pb-14 md:pb-20 px-5 md:px-8 lg:px-12">
        <div className="relative max-w-[1400px] mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--color-border)] rounded-full text-xs uppercase tracking-[0.18em] text-[var(--color-muted)] mb-8 md:mb-10">
            About East Valley Pool Guy
          </div>
          <h1 className="display text-[clamp(40px,8vw,140px)] leading-[1.02] md:leading-[0.95] tracking-tight max-w-5xl">
            One guy.<br />
            <span className="text-[var(--color-accent)]">Your pool.</span><br />
            Done right.
          </h1>
        </div>
      </section>

      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-10 md:gap-16 lg:gap-20">
          <div data-reveal className="md:col-span-5 md:sticky md:top-32 self-start">
            <div className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-4">
              The short version
            </div>
            <h2 className="display text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight">
              Local. Reliable. <span className="text-[var(--color-accent)]">Easy to talk to.</span>
            </h2>
            <p className="mt-5 text-base text-[var(--color-muted)] leading-relaxed max-w-sm">
              Based in Fountain Hills. Servicing pools all over the East Valley.
            </p>
          </div>
          <div className="md:col-span-7 space-y-5 text-base md:text-lg leading-relaxed text-[var(--color-muted)]">
            <p data-reveal>
              East Valley Pool Guy is a small, owner-run pool service based in Fountain Hills, Arizona. We do one thing: keep East Valley pools clean, balanced, and ready to swim, week after week.
            </p>
            <p data-reveal>
              We started this because we kept hearing the same story from neighbors: &ldquo;My pool guy stopped showing up.&rdquo; &ldquo;I can never get them on the phone.&rdquo; &ldquo;The bill jumped and I don&apos;t know why.&rdquo;
            </p>
            <p data-reveal>
              So we built the opposite of that. We answer our phone. We write everything down. We show up when we say we will. Our route is small on purpose, because that&apos;s the only way to actually do this right.
            </p>
            <p data-reveal>
              If you&apos;ve been burned before, we&apos;d like the chance to fix that.
            </p>
            <div data-reveal className="pt-6 inline-flex items-center gap-3 px-5 py-3.5 bg-[var(--color-soft)] rounded-full text-sm border border-[var(--color-border)]">
              <Star size={15} strokeWidth={2.2} className="text-[var(--color-sun)] fill-[var(--color-sun)]" />
              <span className="text-[var(--color-foreground)] font-medium">&ldquo;Just did an amazing job on my community pool and received a good deal.&rdquo;</span>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* VALUES */}
      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12 bg-[var(--color-soft)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-5">
                How we work
              </div>
              <h2 data-reveal className="display text-[clamp(30px,5vw,64px)] leading-[1.05] md:leading-[1] tracking-tight max-w-3xl">
                Four <span className="text-[var(--color-accent)]">rules.</span>
              </h2>
            </div>
            <p data-reveal className="text-[var(--color-muted)] max-w-md leading-relaxed">
              These aren&apos;t marketing — they&apos;re the rules that make every East Valley Pool Guy job run the same way, every time.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
            {values.map((v, i) => (
              <div key={v.t} data-reveal className="bg-white rounded-2xl border border-[var(--color-border)] p-7 md:p-9">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)] tabular mb-4">0{i + 1}</div>
                <h3 className="display text-xl md:text-2xl mb-3 text-[var(--color-foreground)]">{v.t}</h3>
                <p className="text-[var(--color-muted)] leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Trust */}
      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-5">
              Real business
            </div>
            <h2 data-reveal className="display text-[clamp(28px,4.5vw,56px)] leading-[1.05] md:leading-[1] tracking-tight">
              Insured. <span className="text-[var(--color-accent)]">Local.</span> Accountable.
            </h2>
          </div>
          <div className="md:col-span-7 grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {[
              'Fully insured for residential pool service',
              'Based in Fountain Hills, AZ',
              'Free written quotes on every job',
              'Same-week start on most routes',
              'Owner-operated, no call center',
              '4.2★ Google rating',
            ].map((line) => (
              <div key={line} data-reveal className="flex items-start gap-3">
                <Check size={18} strokeWidth={2.2} className="mt-1 text-[var(--color-accent)] flex-shrink-0" />
                <p className="text-[var(--color-foreground)] leading-snug">{line}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* CTA */}
      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto text-center">
          <h2 data-reveal className="display text-[clamp(34px,6vw,88px)] leading-[1.02] md:leading-[0.98] tracking-tight max-w-4xl mx-auto mb-8 md:mb-12">
            Want a <span className="text-[var(--color-accent)]">clear pool</span> this week?
          </h2>
          <div data-reveal className="inline-flex flex-wrap gap-3 md:gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-7 py-4 bg-[var(--color-accent)] text-white text-sm md:text-base font-semibold rounded-full hover:bg-[var(--color-accent-deep)] transition-colors duration-500 shadow-lg shadow-[var(--color-accent)]/25"
            >
              Get a quote
              <ArrowRight size={16} strokeWidth={2.2} />
            </Link>
            <a
              href="tel:+14808812682"
              className="inline-flex items-center gap-2 px-7 py-4 border border-[var(--color-border)] text-[var(--color-foreground)] text-sm md:text-base font-medium rounded-full hover:bg-white transition-all duration-500"
            >
              <Phone size={16} strokeWidth={2.2} />
              (480) 881-2682
            </a>
          </div>
        </div>
      </RevealSection>
    </>
  )
}
