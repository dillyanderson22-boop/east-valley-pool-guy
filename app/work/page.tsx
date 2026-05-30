import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Phone } from 'lucide-react'
import { RevealSection } from '@/components/RevealSection'

export const metadata: Metadata = {
  title: 'Gallery | East Valley Pool Guy — Recent Pool Service Projects',
  description:
    'Recent pool service, cleaning, and repair work by East Valley Pool Guy across Fountain Hills, Phoenix, and the East Valley.',
}

type Project = {
  src: string
  title: string
  type: string
  location: string
  detail: string
  span?: string
}

const projects: Project[] = [
  {
    src: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=1400&q=85',
    title: 'Weekly Route Pool',
    type: 'Weekly Service',
    location: 'Fountain Hills, AZ',
    detail: 'Same crystal-clear water, week after week.',
    span: 'col-span-2 md:col-span-8 md:row-span-2 aspect-[16/12] md:aspect-auto',
  },
  {
    src: 'https://images.unsplash.com/photo-1591389703635-e15a07b842d7?w=1400&q=85',
    title: 'Green Pool Recovery',
    type: 'Recovery',
    location: 'Phoenix, AZ',
    detail: 'Algae bloom cleared in a single visit.',
    span: 'col-span-2 md:col-span-4 aspect-[4/3] md:aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1400&q=85',
    title: 'Equipment Overhaul',
    type: 'Repair',
    location: 'Scottsdale, AZ',
    detail: 'Pump motor and filter rebuild on-site.',
    span: 'md:col-span-4 aspect-[4/3] md:aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1582610116397-edb318620f90?w=1400&q=85',
    title: 'Vacation Watch',
    type: 'Vacation',
    location: 'Mesa, AZ',
    detail: 'Two weeks away — came home to clear water.',
    span: 'md:col-span-4 aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1591389703635-e15a07b842d7?w=1400&q=85',
    title: 'Resort-Style Pool',
    type: 'Weekly Service',
    location: 'Gilbert, AZ',
    detail: 'Large pool, full service every week.',
    span: 'md:col-span-8 aspect-[16/9]',
  },
  {
    src: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=1400&q=85',
    title: 'Community Pool Clean',
    type: 'One-Time',
    location: 'Tempe, AZ',
    detail: 'HOA called us in last-minute — done by Friday.',
    span: 'md:col-span-4 aspect-[4/3] md:aspect-[4/5]',
  },
]

export default function Work() {
  return (
    <>
      <section className="relative pool-backdrop overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16 px-5 md:px-8 lg:px-12">
        <div className="relative max-w-[1400px] mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--color-border)] rounded-full text-xs uppercase tracking-[0.18em] text-[var(--color-muted)] mb-8 md:mb-10">
            Recent work · East Valley
          </div>
          <h1 className="display text-[clamp(46px,10vw,180px)] leading-[1.02] md:leading-[0.92] tracking-tight">
            Real pools.<br /><span className="text-[var(--color-accent)]">Real clean.</span>
          </h1>
          <p className="mt-6 md:mt-10 max-w-2xl text-base md:text-lg lg:text-xl text-[var(--color-muted)] leading-relaxed">
            A selection of recent work — weekly routes, one-time cleans, and equipment fixes across the East Valley.
          </p>
        </div>
      </section>

      <RevealSection className="py-12 md:py-20 lg:py-28 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-12 gap-2 md:gap-3 lg:gap-4">
          {projects.map((p, i) => (
            <article
              key={i}
              data-reveal
              className={`group relative overflow-hidden rounded-2xl bg-[var(--color-accent-deep)] ${p.span}`}
            >
              <Image
                src={p.src}
                alt={`${p.title} — ${p.location}`}
                fill
                className="object-cover object-center transition-transform duration-[1.4s] ease-[var(--ease-out-quint)] group-hover:scale-[1.05]"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-foreground)] via-[var(--color-foreground)]/40 to-transparent opacity-95 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 p-4 md:p-6 lg:p-8 flex flex-col justify-end text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] mb-2 font-semibold">
                  <span className="text-[var(--color-sun)]">{p.type}</span>
                  <span className="opacity-40">·</span>
                  <span className="opacity-80">{p.location}</span>
                </div>
                <h3 className="display text-lg md:text-xl lg:text-2xl tracking-tight leading-tight mb-2">{p.title}</h3>
                <p className="text-xs md:text-sm text-white/85 leading-snug max-w-md">{p.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </RevealSection>

      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-deep)] p-8 md:p-14 text-center">
            <h2 data-reveal className="display text-white text-[clamp(32px,6vw,80px)] leading-[1.02] md:leading-[0.98] tracking-tight mb-6 md:mb-10 max-w-3xl mx-auto">
              Want yours <span className="text-[var(--color-sun)]">on the list?</span>
            </h2>
            <div data-reveal className="inline-flex flex-wrap gap-3 md:gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-7 py-4 bg-white text-[var(--color-foreground)] text-sm md:text-base font-semibold rounded-full hover:bg-[var(--color-sun)] transition-colors duration-500"
              >
                Get a quote <ArrowRight size={16} strokeWidth={2.2} />
              </Link>
              <a
                href="tel:+14808812682"
                className="inline-flex items-center gap-2 px-7 py-4 border border-white/40 text-white text-sm md:text-base font-medium rounded-full hover:bg-white/10 transition-all duration-500"
              >
                <Phone size={16} strokeWidth={2.2} />
                (480) 881-2682
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  )
}
