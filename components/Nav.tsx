'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const links = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,backdrop-filter,box-shadow] duration-500 ease-[var(--ease-out-quint)] ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_var(--color-border)]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="East Valley Pool Guy home">
            <Image
              src="/logo.png"
              alt="East Valley Pool Guy — Fountain Hills & Phoenix Area"
              width={200}
              height={140}
              priority
              className="h-11 md:h-14 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm tracking-wide text-[var(--color-foreground)] hover:text-[var(--color-accent)] transition-colors font-medium"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="tel:+14808812682"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-deep)] text-white text-sm font-medium rounded-full transition-colors duration-500 ease-[var(--ease-out-quint)] shadow-md shadow-[var(--color-accent)]/20"
            >
              <Phone size={15} strokeWidth={2} />
              (480) 881-2682
            </a>
          </div>

          <button
            className="md:hidden p-2 -mr-2 text-[var(--color-foreground)]"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={26} strokeWidth={1.8} />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-50 bg-[var(--color-background)] transition-[transform] duration-600 ease-[var(--ease-in-out-quint)] ${
          open ? 'translate-y-0' : '-translate-y-full'
        }`}
        aria-hidden={!open}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-[var(--color-border)]">
          <Image
            src="/logo.png"
            alt="East Valley Pool Guy"
            width={160}
            height={112}
            className="h-11 w-auto"
          />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 -mr-2">
            <X size={26} strokeWidth={1.8} />
          </button>
        </div>
        <div className="px-5 pt-12 pb-12 flex flex-col gap-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="display text-5xl leading-none hover:text-[var(--color-accent)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="absolute bottom-10 left-5 right-5 space-y-3">
          <a
            href="tel:+14808812682"
            className="block w-full text-center px-6 py-4 bg-[var(--color-accent)] text-white text-lg font-semibold rounded-full"
          >
            Call (480) 881-2682
          </a>
          <p className="text-center text-xs text-[var(--color-muted)]">
            Fountain Hills · Phoenix · East Valley
          </p>
        </div>
      </div>
    </>
  )
}
