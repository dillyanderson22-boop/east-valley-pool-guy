import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone, Star, ShieldCheck, Clock, MapPin, Droplets, Wrench, Bath, Sparkles, Calendar, Sun } from 'lucide-react'
import { RevealSection } from '@/components/RevealSection'
import { Counter } from '@/components/Counter'

const services = [
  { icon: Droplets, title: 'Weekly Pool Service', desc: 'Clean, balanced, ready every week — no more guessing about chlorine.', href: '/services#weekly' },
  { icon: Sparkles, title: 'One-Time Cleans', desc: 'Hosting a party? Coming back from vacation? Get the pool right today.', href: '/services#one-time' },
  { icon: Wrench, title: 'Equipment Repair', desc: 'Pumps, filters, salt cells — diagnosed properly, fixed once.', href: '/services#repair' },
  { icon: Bath, title: 'Green Pool Recovery', desc: 'Bring algae-choked water back to clear in a single visit.', href: '/services#green' },
  { icon: Calendar, title: 'Vacation Watch', desc: 'Out of town? We keep an eye on your pool while you’re gone.', href: '/services#vacation' },
  { icon: Sun, title: 'Filter Cleaning', desc: 'Cartridge, DE, and sand filters — properly taken apart and washed.', href: '/services#filter' },
]

export default function Home() {
  return (
    <>
      {/* HERO — light, friendly, image-anchored */}
      <section className="relative w-full overflow-hidden pool-backdrop">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 pt-28 md:pt-36 lg:pt-40 pb-16 md:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: copy */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--color-border)] rounded-full text-xs uppercase tracking-[0.18em] text-[var(--color-muted)] mb-6 md:mb-8">
                <Star size={13} strokeWidth={2.2} className="text-[var(--color-sun)] fill-[var(--color-sun)]" />
                <span>Fountain Hills · Phoenix · East Valley</span>
              </div>

              <h1 className="display text-[clamp(40px,7.5vw,108px)] leading-[1.02] md:leading-[0.97] tracking-tight text-[var(--color-foreground)]">
                Your pool. <br />
                <span className="text-[var(--color-accent)]">Crystal clear.</span><br />
                Every week.
              </h1>

              <p className="mt-6 md:mt-8 max-w-xl text-base md:text-lg lg:text-xl text-[var(--color-muted)] leading-relaxed">
                Friendly weekly pool service, one-time cleans, and equipment repair across Fountain Hills, Phoenix, and the East Valley. No surprises, no missed weeks, no mystery charges.
              </p>

              <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3 md:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 px-6 md:px-7 py-3.5 md:py-4 bg-[var(--color-accent)] text-white text-sm md:text-base font-semibold rounded-full hover:bg-[var(--color-accent-deep)] transition-colors duration-500 ease-[var(--ease-out-quint)] shadow-lg shadow-[var(--color-accent)]/25"
                >
                  Get a free quote
                  <ArrowRight size={18} strokeWidth={2.2} className="group-hover:translate-x-1 transition-transform duration-500" />
                </Link>
                <a
                  href="tel:+14808812682"
                  className="inline-flex items-center gap-2 px-5 md:px-6 py-3.5 md:py-4 border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-foreground)] text-sm md:text-base font-medium rounded-full transition-all duration-500 bg-white"
                >
                  <Phone size={16} strokeWidth={2.2} />
                  (480) 881-2682
                </a>
              </div>

              {/* Trust pills */}
              <div className="mt-10 md:mt-14 flex flex-wrap gap-x-6 gap-y-3 text-xs md:text-sm text-[var(--color-muted)]">
                <span className="inline-flex items-center gap-2"><ShieldCheck size={15} strokeWidth={2} className="text-[var(--color-accent)]" /> Insured</span>
                <span className="inline-flex items-center gap-2"><Star size={15} strokeWidth={2} className="text-[var(--color-sun)] fill-[var(--color-sun)]" /> 4.2★ rated</span>
                <span className="inline-flex items-center gap-2"><Clock size={15} strokeWidth={2} className="text-[var(--color-accent)]" /> Same-week start</span>
                <span className="inline-flex items-center gap-2"><MapPin size={15} strokeWidth={2} className="text-[var(--color-accent)]" /> Local crew</span>
              </div>
            </div>

            {/* Right: pool photo card */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden bg-[var(--color-accent-deep)] shadow-2xl shadow-[var(--color-accent)]/15">
                <Image
                  src="https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=1200&q=85"
                  alt="A pool kept clean weekly by East Valley Pool Guy"
                  fill
                  priority
                  quality={88}
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-foreground)]/40 via-transparent to-transparent" />
                {/* Floating badge */}
                <div className="absolute bottom-5 left-5 right-5 md:bottom-6 md:left-6 md:right-6 bg-white rounded-2xl p-4 md:p-5 shadow-xl flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)] mb-1">Next available</div>
                    <div className="display text-lg md:text-xl text-[var(--color-foreground)]">This week</div>
                  </div>
                  <a href="tel:+14808812682" className="flex-shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center hover:bg-[var(--color-accent-deep)] transition-colors">
                    <Phone size={18} strokeWidth={2.2} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12 bg-[var(--color-soft)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-5">
                What we do
              </div>
              <h2 data-reveal className="display text-[clamp(32px,5.5vw,68px)] leading-[1.05] md:leading-[1] tracking-tight max-w-3xl">
                Pool care, <span className="text-[var(--color-accent)]">done right.</span>
              </h2>
            </div>
            <p data-reveal className="text-base md:text-lg text-[var(--color-muted)] max-w-md leading-relaxed">
              Six service types. One reliable crew. We answer our phone and we show up when we say we will.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {services.map((s, i) => (
              <Link
                key={s.title}
                href={s.href}
                data-reveal
                className="group bg-white p-7 md:p-8 rounded-2xl border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:shadow-xl hover:shadow-[var(--color-accent)]/10 hover:-translate-y-1 transition-all duration-500 ease-[var(--ease-out-quint)]"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-soft)] group-hover:bg-[var(--color-accent)]/15 flex items-center justify-center transition-colors duration-500">
                    <s.icon size={22} strokeWidth={2} className="text-[var(--color-accent)]" />
                  </div>
                  <span className="text-xs text-[var(--color-muted)] tabular">0{i + 1}</span>
                </div>
                <h3 className="display text-xl md:text-2xl mb-2 text-[var(--color-foreground)] group-hover:text-[var(--color-accent)] transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm md:text-base text-[var(--color-muted)] leading-relaxed mb-5">{s.desc}</p>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold opacity-70 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight size={13} strokeWidth={2.2} className="group-hover:translate-x-1 transition-transform duration-500" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* WHY US */}
      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-7">
            <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-5">
              Why us
            </div>
            <h2 data-reveal className="display text-[clamp(30px,5vw,64px)] leading-[1.05] md:leading-[1] tracking-tight mb-8 md:mb-10">
              A pool guy who actually <span className="text-[var(--color-accent)]">picks up.</span>
            </h2>
            <div data-reveal className="space-y-5 text-base md:text-lg leading-relaxed text-[var(--color-muted)] max-w-2xl">
              <p>
                Most pool services treat customers like route numbers. We don&apos;t. When you call, you talk to the same person who&apos;ll be at your pool. When something needs fixing, you get told what it is, what it costs, and how long it&apos;ll take — before we start.
              </p>
              <p>
                That&apos;s it. That&apos;s the whole pitch. Show up, do good work, leave the place better than we found it.
              </p>
            </div>

            <div data-reveal className="mt-8 md:mt-10 inline-flex items-center gap-3 px-5 py-3 bg-[var(--color-soft)] rounded-full text-sm">
              <Star size={15} strokeWidth={2.2} className="text-[var(--color-sun)] fill-[var(--color-sun)]" />
              <span className="text-[var(--color-foreground)] font-medium">&ldquo;Just did an amazing job on my community pool and received a good deal.&rdquo;</span>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-4 md:gap-5">
            <Stat number={4.2} suffix="★" label="Google rated" decimals />
            <Stat number={100} suffix="%" label="Same-week response" />
            <Stat number={6} label="Service types" />
            <Stat number={8} label="Cities covered" />
          </div>
        </div>
      </RevealSection>

      {/* SERVICE AREA BAND */}
      <RevealSection className="py-12 md:py-20 px-5 md:px-8 lg:px-12 bg-[var(--color-soft)] border-y border-[var(--color-border)]">
        <div className="max-w-[1400px] mx-auto text-center">
          <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-5">
            Where we work
          </div>
          <p data-reveal className="display text-[clamp(22px,3.6vw,40px)] leading-snug text-[var(--color-foreground)] max-w-5xl mx-auto tracking-tight">
            Fountain Hills · Phoenix · Scottsdale · Mesa · Gilbert · Chandler · Tempe · Apache Junction
          </p>
        </div>
      </RevealSection>

      {/* FINAL CTA */}
      <RevealSection className="py-16 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-deep)] p-8 md:p-14 lg:p-20">
            {/* Soft pattern accent */}
            <div aria-hidden className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 0px, transparent 40%), radial-gradient(circle at 80% 80%, white 0px, transparent 40%)' }} />

            <div className="relative max-w-3xl">
              <h2 data-reveal className="display text-white text-[clamp(34px,6.5vw,88px)] leading-[1.02] md:leading-[0.98] tracking-tight mb-6 md:mb-8">
                Ready for clear water <span className="text-[var(--color-sun)]">all summer?</span>
              </h2>
              <p data-reveal className="text-lg md:text-xl text-white/85 mb-8 md:mb-10 max-w-xl leading-relaxed">
                Tell us about your pool — we&apos;ll come look, give you a real price in writing, and have you on the schedule this week.
              </p>
              <div data-reveal className="flex flex-wrap gap-3 md:gap-4">
                <a
                  href="tel:+14808812682"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-white text-[var(--color-foreground)] text-sm md:text-base font-semibold rounded-full hover:bg-[var(--color-sun)] transition-colors duration-500 shadow-lg"
                >
                  <Phone size={18} strokeWidth={2.2} />
                  (480) 881-2682
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 border border-white/40 text-white text-sm md:text-base font-medium rounded-full hover:bg-white/10 hover:border-white transition-all duration-500"
                >
                  Quote me online
                  <ArrowRight size={16} strokeWidth={2.2} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  )
}

function Stat({
  number,
  suffix = '',
  label,
  decimals = false,
}: {
  number: number
  suffix?: string
  label: string
  decimals?: boolean
}) {
  return (
    <div data-reveal className="bg-white rounded-2xl border border-[var(--color-border)] p-5 md:p-6">
      <div className="display text-[var(--color-accent)] text-3xl md:text-4xl lg:text-5xl tracking-tight mb-2">
        {decimals ? (
          <span className="tabular">{number}{suffix}</span>
        ) : (
          <Counter target={number} suffix={suffix} />
        )}
      </div>
      <div className="text-xs md:text-sm text-[var(--color-muted)] leading-snug">{label}</div>
    </div>
  )
}
