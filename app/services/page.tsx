import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Check, Droplets, Sparkles, Wrench, Bath, Calendar, Sun } from 'lucide-react'
import { RevealSection } from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Services | East Valley Pool Guy — Weekly Service, Repair, More',
  description:
    'Weekly pool service, one-time cleans, equipment repair, green pool recovery, vacation watch, and filter cleaning. Fountain Hills, Phoenix & East Valley.',
}

const services = [
  {
    id: 'weekly',
    n: 'A',
    icon: Droplets,
    title: 'Weekly Pool Service',
    tag: 'Chlorine or salt · every week, same day',
    blurb:
      'A real weekly visit. We brush, net, empty baskets, balance chemistry, backwash the filter when needed, and check the system end-to-end before we leave. Same crew every week — we get to know your pool.',
    includes: [
      'Brushing walls and steps',
      'Netting surface and bottom',
      'Skimmer and pump basket cleanout',
      'Six-level chemistry test and balance',
      'Filter pressure check + backwash',
      'Equipment scan every visit',
      'Salt pool service included',
      'Photo report after every visit',
    ],
  },
  {
    id: 'one-time',
    n: 'B',
    icon: Sparkles,
    title: 'One-Time Cleans',
    tag: 'Party prep · post-vacation · pre-listing',
    blurb:
      'Need the pool right by Saturday? Just got back from a trip and the water&apos;s gone yellow? Selling the house and want it shining for showings? One-time clean. Done in a day.',
    includes: [
      'Full chemistry balance',
      'Heavy vacuum and brushing',
      'Skimmer and filter cleanout',
      'Pop-up head + return adjustment',
      'Decking blow-off',
      'Clear results in a single visit',
    ],
  },
  {
    id: 'repair',
    n: 'C',
    icon: Wrench,
    title: 'Equipment Repair',
    tag: 'Pumps · filters · salt cells · plumbing',
    blurb:
      'When something stops working, we diagnose it first, quote it second, fix it once. We carry the common parts and partner with Pentair, Hayward, and Jandy directly.',
    includes: [
      'Pump motor and seal replacement',
      'Filter overhaul (cartridge, DE, sand)',
      'Salt cell diagnostics and swap',
      'Plumbing leak detection',
      'Multiport valve rebuilds',
      'Automation reprogramming',
    ],
  },
  {
    id: 'green',
    n: 'D',
    icon: Bath,
    title: 'Green Pool Recovery',
    tag: 'Algae · cloudy · neglected',
    blurb:
      'Algae bloom? Pool gone green or yellow? We&apos;ll shock it, clear it, and get the chemistry back in line. Most green pools come back to clear in one visit.',
    includes: [
      'Heavy chlorine shock',
      'Full chemistry rebalance',
      'Filter clean and rerun',
      'Manual vacuum to waste',
      'Algaecide treatment',
      'Follow-up visit included',
    ],
  },
  {
    id: 'vacation',
    n: 'E',
    icon: Calendar,
    title: 'Vacation Watch',
    tag: 'Out of town · keep it perfect',
    blurb:
      'Heading on a long trip? We&apos;ll keep your chemistry right, empty the baskets, check the equipment, and send you a photo every visit. You come home to clear water.',
    includes: [
      'Custom visit schedule (weekly or more)',
      'Photo report each visit',
      'Equipment inspection',
      'Chemistry held perfectly',
      'Emergency-only contact if something needs you',
    ],
  },
  {
    id: 'filter',
    n: 'F',
    icon: Sun,
    title: 'Filter Cleaning',
    tag: 'Cartridge · DE · sand',
    blurb:
      'Filters get caked up. We take yours apart, hose it down, soak cartridges if needed, replace damaged grids, and reassemble properly. Pressure drops, circulation jumps.',
    includes: [
      'Cartridge deep-clean',
      'DE grid replacement and re-charge',
      'Sand media swap',
      'O-ring and gasket inspection',
      'Pressure test on reassembly',
    ],
  },
]

export default function Services() {
  return (
    <>
      <section className="relative pool-backdrop overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16 px-5 md:px-8 lg:px-12">
        <div className="relative max-w-[1400px] mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--color-border)] rounded-full text-xs uppercase tracking-[0.18em] text-[var(--color-muted)] mb-8 md:mb-10">
            Services · East Valley
          </div>
          <h1 className="display text-[clamp(40px,9vw,160px)] leading-[1.02] md:leading-[0.95] tracking-tight">
            Six ways <br /><span className="text-[var(--color-accent)]">to a clear pool.</span>
          </h1>
          <p className="mt-6 md:mt-10 max-w-2xl text-base md:text-lg lg:text-xl text-[var(--color-muted)] leading-relaxed">
            Weekly service, one-time cleans, equipment repair, and everything in between. Real ranges, honest quotes, friendly service.
          </p>
        </div>
      </section>

      {/* Anchor nav */}
      <RevealSection className="border-y border-[var(--color-border)] py-4 md:py-5 px-5 md:px-8 lg:px-12 bg-white sticky top-16 md:top-20 z-30 backdrop-blur-md bg-white/95">
        <div className="max-w-[1400px] mx-auto flex items-center gap-x-5 md:gap-x-7 text-[11px] md:text-xs uppercase tracking-[0.2em] font-semibold overflow-x-auto whitespace-nowrap -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hover:text-[var(--color-accent)] transition-colors flex-shrink-0 text-[var(--color-muted)]">
              <span className="text-[var(--color-sun)] mr-1.5 tabular">{s.n}</span>
              {s.title}
            </a>
          ))}
        </div>
      </RevealSection>

      {services.map((s, i) => (
        <RevealSection
          key={s.id}
          className={`py-14 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12 ${i % 2 === 0 ? '' : 'bg-[var(--color-soft)]'}`}
        >
          <section id={s.id} className="max-w-[1400px] mx-auto scroll-mt-32">
            <div className="grid md:grid-cols-12 gap-8 md:gap-12 lg:gap-20">
              <div className="md:col-span-5">
                <div data-reveal className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center">
                    <s.icon size={26} strokeWidth={2} className="text-[var(--color-accent)]" />
                  </div>
                  <span className="display text-3xl md:text-4xl text-[var(--color-sun)] tabular">{s.n}</span>
                </div>
                <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-muted)] font-semibold mb-3">
                  {s.tag}
                </div>
                <h2 data-reveal className="display text-[clamp(26px,4vw,52px)] leading-[1.05] md:leading-[1.02] tracking-tight mb-6">
                  {s.title}
                </h2>
                <p data-reveal className="text-base md:text-lg text-[var(--color-muted)] leading-relaxed">
                  {s.blurb}
                </p>
                <div data-reveal className="mt-8">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[var(--color-accent)] text-white text-sm font-semibold rounded-full hover:bg-[var(--color-accent-deep)] transition-colors duration-500 shadow-md shadow-[var(--color-accent)]/20"
                  >
                    Quote this service
                    <ArrowRight size={15} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>

              <div className="md:col-span-7">
                <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-5">
                  Included
                </div>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {s.includes.map((it) => (
                    <li key={it} data-reveal className="flex items-start gap-3 text-sm md:text-base leading-snug">
                      <Check size={16} strokeWidth={2.2} className="mt-1 text-[var(--color-accent)] flex-shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </RevealSection>
      ))}

      {/* CTA */}
      <RevealSection className="py-14 md:py-24 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-deep)] p-8 md:p-14 text-center">
            <h2 data-reveal className="display text-white text-[clamp(28px,5vw,64px)] leading-tight tracking-tight mb-6 md:mb-8 max-w-3xl mx-auto">
              Not sure what you need? <br className="md:hidden" /><span className="text-[var(--color-sun)]">Just call.</span>
            </h2>
            <div data-reveal className="inline-flex flex-wrap gap-3 md:gap-4 justify-center">
              <a
                href="tel:+14808812682"
                className="inline-flex items-center gap-3 px-7 py-4 bg-white text-[var(--color-foreground)] text-sm md:text-base font-semibold rounded-full hover:bg-[var(--color-sun)] transition-colors duration-500"
              >
                (480) 881-2682
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  )
}
