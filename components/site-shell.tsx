'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Check, FileText, Gauge, HeartHandshake, Keyboard, Menu, Quote, ShieldCheck, Sparkles, Terminal, X } from 'lucide-react'
import { useState } from 'react'
import { Logo } from '@/components/logo'

const links = [
  { href: '/product', label: 'Product' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/integrations', label: 'Integrations' },
  { href: '/exam', label: 'Exam' },
  { href: '/careers', label: 'Careers' },
  { href: '/customers', label: 'Customers' },
  { href: '/resources', label: 'Resources' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
      <Link href="/" className="flex items-center gap-3"><Logo className="size-9" /></Link>
      <nav className="hidden items-center gap-6 text-sm lg:flex">{links.map((link) => <Link key={link.href} href={link.href} className="nav-link">{link.label}</Link>)}<Link href="/practice" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-transform hover:scale-105">Practice <ArrowUpRight data-icon="inline-end" /></Link></nav>
      <button aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-full border border-border lg:hidden">{open ? <X /> : <Menu />}</button>
    </div>
    {open && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="flex flex-col gap-1 border-t border-border px-5 py-4 lg:hidden">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm hover:bg-muted">{link.label}</Link>)}<Link href="/practice" onClick={() => setOpen(false)} className="mt-2 rounded-lg bg-primary px-3 py-3 text-center text-sm font-medium text-primary-foreground">Open practice</Link></motion.nav>}
  </header>
}

export function SiteFooter() {
  return <footer className="border-t border-border bg-muted/30"><div className="mx-auto max-w-7xl px-5 py-14 md:px-8"><div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr_1fr]"><div><Link href="/" className="flex w-fit items-center gap-3"><Logo className="size-9" /></Link><p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">A calmer way to build the keyboard muscle memory behind your best work.</p><Link href="/practice" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105">Open practice <ArrowUpRight className="size-4" /></Link></div><div><p className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-muted-foreground">Explore</p><nav className="flex flex-col items-start gap-3 text-sm">{links.map((link) => <Link key={link.href} href={link.href} className="nav-link">{link.label}</Link>)}</nav></div><div><p className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-muted-foreground">Legal</p><nav className="flex flex-col items-start gap-3 text-sm"><Link href="/privacy" className="nav-link">Privacy Policy</Link><Link href="/terms" className="nav-link">Terms & Conditions</Link></nav></div><div className="rounded-3xl border border-border bg-background p-6"><p className="mb-3 font-mono text-xs uppercase tracking-[.18em] text-muted-foreground">Get started</p><h3 className="text-lg font-medium tracking-tight">Give your next ten minutes a job.</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Pick a lesson, type with focus, and watch the momentum build.</p><Link href="/exam" className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-foreground">Take the exam <ArrowUpRight className="size-4" /></Link></div></div><div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><span className="font-mono tracking-widest">© 2026 TYPELY</span><span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-primary" />Practice with intention.</span></div></div></footer>
}

export function PageFrame({ children }: { children: React.ReactNode }) { return <><SiteHeader /><main>{children}</main><SiteFooter /></> }

const heroIcons = { gauge: Gauge, sparkles: Sparkles, terminal: Terminal, heart: HeartHandshake, quote: Quote, book: BookOpen, shield: ShieldCheck, file: FileText }
export type HeroIcon = keyof typeof heroIcons

export function PageHero({ eyebrow, title, description, action = 'Start practicing', points = [], icon }: { eyebrow: string; title: React.ReactNode; description: string; action?: string; points?: string[]; icon?: HeroIcon }) {
  const highlights = points.length ? points : ['Focused, goal-led lessons', 'Live speed and accuracy feedback', 'Progress that stays on your device']
  return <section className="relative overflow-hidden">
    <div aria-hidden className="pointer-events-none absolute inset-0 hero-grid opacity-60" />
    <div aria-hidden className="pointer-events-none absolute -right-32 -top-40 size-[32rem] rounded-full bg-primary/15 blur-3xl" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_.95fr]">
      <div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 backdrop-blur">
          <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" /><span className="relative inline-flex size-2 rounded-full bg-primary" /></span>
          <span className="font-mono text-[11px] uppercase tracking-[.18em] text-muted-foreground">{eyebrow}</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 }} className="max-w-2xl text-balance text-4xl font-semibold leading-[1.03] tracking-[-.045em] sm:text-5xl md:text-6xl">{title}</motion.h1>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }} className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">{description}</motion.p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/practice" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]">{action}<ArrowUpRight className="size-4" data-icon="inline-end" /></Link>
          <Link href="/exam" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary">Take the exam</Link>
        </div>
      </div>
      <HeroPanel highlights={highlights} icon={icon} />
    </div>
  </section>
}

function HeroPanel({ highlights, icon }: { highlights: string[]; icon?: HeroIcon }) {
  const Icon = icon ? heroIcons[icon] : Keyboard
  const bars = [42, 58, 50, 72, 64, 86, 78]
  return <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .15, ease: [.16, 1, .3, 1] }} className="relative mx-auto w-full max-w-md lg:max-w-none">
    <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-primary/20 via-primary/5 to-transparent blur-2xl" />
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-5 py-3">
        <span className="size-2.5 rounded-full bg-destructive/50" />
        <span className="size-2.5 rounded-full bg-primary/40" />
        <span className="size-2.5 rounded-full bg-muted-foreground/25" />
        <span className="ml-2 truncate font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">typely / live session</span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary"><span className="size-1.5 animate-pulse rounded-full bg-primary" />live</span>
      </div>
      <div className="p-5 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">current pace</p>
            <div className="mt-1 flex items-baseline gap-2"><span className="font-mono text-5xl font-semibold tracking-tight tabular-nums">82</span><span className="text-sm text-muted-foreground">WPM</span></div>
          </div>
          <span className="chip size-12">{Icon ? <Icon className="size-5" /> : <Keyboard className="size-5" />}</span>
        </div>
        <div className="mt-5 flex h-16 items-end gap-1.5">
          {bars.map((height, index) => <motion.span key={index} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: .35 + index * .05, duration: .5, ease: [.16, 1, .3, 1] }} style={{ height: `${height}%` }} className={`w-full origin-bottom rounded-full ${index === bars.length - 1 ? 'bg-primary' : 'bg-primary/30'}`} />)}
        </div>
        <div className="mt-6 rounded-2xl border border-border bg-background/60 p-4 font-mono text-sm leading-7"><span className="text-primary">focus compounds</span><span className="text-foreground/70"> when the practice is small and repeatable</span><span className="ml-0.5 inline-block h-4 w-0.5 -translate-y-0.5 animate-pulse bg-primary align-middle" /></div>
        <ul className="mt-6 grid gap-2.5">
          {highlights.map((point) => <li key={point} className="flex items-start gap-2 text-sm leading-6"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{point}</li>)}
        </ul>
      </div>
    </div>
  </motion.div>
}

export function SectionLabel({ children }: { children: React.ReactNode }) { return <p className="mb-3 font-mono text-xs uppercase tracking-[.18em] text-muted-foreground">{children}</p> }

export function FeatureCard({ number, title, text }: { number: string; title: string; text: string }) { return <article className="card p-6"><div aria-hidden className="card-glow" /><div className="relative mb-12 flex items-center justify-between"><span className="chip px-3 py-1 font-mono text-xs">{number}</span><span className="size-2 rounded-full bg-primary transition-transform duration-500 group-hover:scale-150" /></div><h3 className="relative mb-3 text-xl font-medium tracking-tight">{title}</h3><p className="relative text-sm leading-6 text-muted-foreground">{text}</p></article> }
