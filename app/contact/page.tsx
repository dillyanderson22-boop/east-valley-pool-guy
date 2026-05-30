import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { RevealSection } from '@/components/RevealSection'
import { ContactForm } from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact | East Valley Pool Guy — (480) 881-2682',
  description:
    'Call, text, or email East Valley Pool Guy for weekly pool service, one-time cleans, or equipment repair. Serving Fountain Hills, Phoenix & East Valley.',
}

export default function Contact() {
  return (
    <>
      <section className="relative pool-backdrop overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16 px-5 md:px-8 lg:px-12">
        <div className="relative max-w-[1400px] mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--color-border)] rounded-full text-xs uppercase tracking-[0.18em] text-[var(--color-muted)] mb-8 md:mb-10">
            Contact · East Valley
          </div>
          <h1 className="display text-[clamp(46px,9vw,160px)] leading-[1.02] md:leading-[0.95] tracking-tight">
            Let&apos;s get<br /><span className="text-[var(--color-accent)]">your pool clear.</span>
          </h1>
          <p className="mt-6 md:mt-10 max-w-2xl text-base md:text-lg lg:text-xl text-[var(--color-muted)] leading-relaxed">
            Call, text, or email — same-day response on weekdays. We&apos;ll come look, give you a real number in writing, and have you on the schedule this week.
          </p>
        </div>
      </section>

      <RevealSection className="py-14 md:py-24 lg:py-32 px-5 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <div data-reveal className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-5">
              Direct line
            </div>
            <a
              data-reveal
              href="tel:+14808812682"
              className="block display text-4xl md:text-5xl lg:text-6xl tracking-tight hover:text-[var(--color-accent)] transition-colors"
            >
              (480) 881-2682
            </a>

            <div className="mt-10 md:mt-14 space-y-8">
              <InfoRow Icon={Mail} label="Email">
                <a
                  href="mailto:hello@eastvalleypoolguy.com"
                  className="text-lg md:text-xl hover:text-[var(--color-accent)] transition-colors break-all"
                >
                  hello@eastvalleypoolguy.com
                </a>
              </InfoRow>

              <InfoRow Icon={MapPin} label="Where we work">
                <p className="text-lg md:text-xl leading-snug">
                  Fountain Hills · Phoenix · Scottsdale · Mesa · Gilbert · Chandler · Tempe · Apache Junction
                </p>
              </InfoRow>

              <InfoRow Icon={Clock} label="Response">
                <div className="text-lg md:text-xl leading-relaxed">
                  Same-day callback policy on weekdays.<br />
                  <span className="text-[var(--color-muted)] text-base">Continual phone, text &amp; email.</span>
                </div>
              </InfoRow>
            </div>
          </div>

          <div data-reveal className="lg:col-span-7">
            <div className="bg-[var(--color-soft)] border border-[var(--color-border)] p-6 md:p-10 lg:p-12 rounded-3xl">
              <div className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-4">
                Quote request
              </div>
              <h2 className="display text-2xl md:text-3xl lg:text-4xl tracking-tight mb-8 md:mb-10 max-w-md leading-tight">
                Tell us about your pool.
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  )
}

function InfoRow({
  Icon, label, children,
}: { Icon: any; label: string; children: React.ReactNode }) {
  return (
    <div data-reveal>
      <div className="flex items-center gap-2.5 text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-muted)] font-semibold mb-3">
        <Icon size={14} strokeWidth={2} className="text-[var(--color-accent)]" />
        {label}
      </div>
      {children}
    </div>
  )
}
