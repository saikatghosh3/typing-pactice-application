'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, Sparkles, Zap } from 'lucide-react'

const bars = [38, 55, 47, 70, 62, 84, 76, 92]

export function HomeHero() {
  return <section className="relative overflow-hidden">
    <div aria-hidden className="pointer-events-none absolute inset-0 hero-grid opacity-70" />
    <div aria-hidden className="pointer-events-none absolute -left-40 top-0 size-[34rem] rounded-full bg-primary/15 blur-3xl" />
    <div aria-hidden className="pointer-events-none absolute -right-24 top-24 size-[26rem] rounded-full bg-primary/10 blur-3xl" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_.95fr]">
      <div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 backdrop-blur">
          <Sparkles className="size-3.5 text-primary" />
          <span className="font-mono text-[11px] uppercase tracking-[.18em] text-muted-foreground">Typing practice, with a point of view</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 }} className="mt-6 max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-.045em] sm:text-5xl md:text-6xl">Make every <span className="text-primary">keystroke count.</span></motion.h1>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }} className="mt-6 max-w-lg text-pretty text-base leading-7 text-muted-foreground md:text-lg">Typely turns scattered practice into a calm, measurable routine for faster, more accurate work.</motion.p>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18 }} className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/practice" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]">Open practice<ArrowRight className="size-4" /></Link>
          <Link href="/product" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary">See the method<ArrowUpRight className="size-4" /></Link>
        </motion.div>
        <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .26 }} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {['No signup', 'Free to start', 'Stays on your device'].map((item) => <li key={item} className="inline-flex items-center gap-1.5"><Check className="size-4 text-primary" />{item}</li>)}
        </motion.ul>
      </div>
      <HomeVisual />
    </div>
  </section>
}

function HomeVisual() {
  return <motion.div initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .7, delay: .15, ease: [.16, 1, .3, 1] }} className="relative mx-auto w-full max-w-md lg:max-w-none">
    <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-primary/25 via-primary/5 to-transparent blur-2xl" />
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 }} className="absolute -left-4 top-12 z-10 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:block">
      <div className="flex items-center gap-2 text-xs font-medium"><Zap className="size-4 text-primary" />+12 WPM</div>
      <p className="mt-0.5 text-[10px] text-muted-foreground">this week</p>
    </motion.div>
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }} className="absolute -right-3 bottom-14 z-10 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:block">
      <div className="font-mono text-xs text-muted-foreground">15+ lessons</div>
      <p className="mt-0.5 text-[10px] text-primary">across 5 paths</p>
    </motion.div>
    <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-5 py-3">
        <span className="size-2.5 rounded-full bg-destructive/50" />
        <span className="size-2.5 rounded-full bg-primary/40" />
        <span className="size-2.5 rounded-full bg-muted-foreground/25" />
        <span className="ml-2 truncate font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">typely / 60-second sprint</span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary"><span className="size-1.5 animate-pulse rounded-full bg-primary" />live</span>
      </div>
      <div className="p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">current pace</p>
            <div className="mt-1 flex items-baseline gap-2"><span className="font-mono text-6xl font-semibold tracking-tight tabular-nums">82</span><span className="text-sm text-muted-foreground">WPM</span></div>
          </div>
          <span className="chip size-12"><Sparkles className="size-5" /></span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-background/60 px-3 py-2.5"><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">accuracy</p><p className="mt-1 font-mono text-xl">98%</p></div>
          <div className="rounded-xl border border-border bg-background/60 px-3 py-2.5"><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">streak</p><p className="mt-1 font-mono text-xl">6 days</p></div>
        </div>
        <div className="mt-6 flex h-16 items-end gap-1.5">
          {bars.map((height, index) => <motion.span key={index} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: .45 + index * .05, duration: .5, ease: [.16, 1, .3, 1] }} style={{ height: `${height}%` }} className={`w-full origin-bottom rounded-full ${index === bars.length - 1 ? 'bg-primary' : 'bg-primary/30'}`} />)}
        </div>
        <div className="mt-6 rounded-2xl border border-border bg-background/60 p-4 font-mono text-sm leading-7"><span className="text-primary">focus compounds</span><span className="text-foreground/70"> when the practice is small and repeatable</span><span className="ml-0.5 inline-block h-4 w-0.5 -translate-y-0.5 animate-pulse bg-primary align-middle" /></div>
      </div>
    </div>
  </motion.div>
}
