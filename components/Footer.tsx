import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[var(--color-foreground)] text-[var(--color-background)] mt-20 md:mt-32">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 py-14 md:py-20 grid md:grid-cols-12 gap-10 md:gap-12">
        <div className="md:col-span-5">
          <div className="bg-white inline-block rounded-2xl px-5 py-4 mb-5">
            <Image
              src="/logo.png"
              alt="East Valley Pool Guy"
              width={200}
              height={140}
              className="h-14 w-auto"
            />
          </div>
          <p className="text-[var(--color-background)]/70 leading-relaxed max-w-md">
            Friendly, reliable pool service for Fountain Hills, Phoenix, and the surrounding East Valley. We show up when we say we will.
          </p>
        </div>

        <div className="md:col-span-3">
          <h4 className="display-light text-xs uppercase tracking-[0.22em] text-[var(--color-background)]/50 mb-5">
            Explore
          </h4>
          <ul className="space-y-3">
            <li><Link href="/about" className="hover:text-[var(--color-accent)] transition-colors">About</Link></li>
            <li><Link href="/services" className="hover:text-[var(--color-accent)] transition-colors">Services</Link></li>
            <li><Link href="/work" className="hover:text-[var(--color-accent)] transition-colors">Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--color-accent)] transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="display-light text-xs uppercase tracking-[0.22em] text-[var(--color-background)]/50 mb-5">
            Get in touch
          </h4>
          <ul className="space-y-3.5 text-base">
            <li>
              <a href="tel:+14808812682" className="flex items-start gap-3 hover:text-[var(--color-accent)] transition-colors">
                <Phone size={16} strokeWidth={2} className="mt-1 flex-shrink-0 text-[var(--color-sun)]" />
                <span className="display tracking-tight text-lg">(480) 881-2682</span>
              </a>
            </li>
            <li>
              <a href="mailto:hello@eastvalleypoolguy.com" className="flex items-start gap-3 hover:text-[var(--color-accent)] transition-colors break-all">
                <Mail size={16} strokeWidth={2} className="mt-1 flex-shrink-0 text-[var(--color-sun)]" />
                hello@eastvalleypoolguy.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} strokeWidth={2} className="mt-1 flex-shrink-0 text-[var(--color-sun)]" />
              <span>Serving Fountain Hills, Phoenix &amp; the East Valley</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 py-5 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-[var(--color-background)]/60">
          <div>© {new Date().getFullYear()} East Valley Pool Guy</div>
          <a href="https://aydenbuilds.com" className="hover:text-white transition-colors">
            Site by Ayden Anderson
          </a>
        </div>
      </div>
    </footer>
  )
}
