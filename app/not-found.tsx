import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-5 pool-backdrop">
      <div className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-semibold mb-6">404 · Drained dry</div>
      <h1 className="display text-[clamp(96px,18vw,260px)] leading-[0.9] tracking-tight">
        <span className="text-[var(--color-accent)]">404</span>
      </h1>
      <p className="mt-6 md:mt-8 text-lg md:text-xl text-[var(--color-muted)] max-w-md leading-relaxed">
        This page is dry. Let&apos;s get you back to the pool.
      </p>
      <Link
        href="/"
        className="mt-10 inline-block px-7 py-4 bg-[var(--color-accent)] text-white font-semibold rounded-full hover:bg-[var(--color-accent-deep)] transition-colors duration-500 shadow-lg shadow-[var(--color-accent)]/25"
      >
        Back home
      </Link>
    </section>
  )
}
