'use client'

import { animate, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function StatStrip({ items }: { items: Array<{ value: string; label: string }> }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return <section className="relative mx-auto max-w-7xl px-5 pb-4 md:px-8 md:pb-6">
    <div ref={ref} className="relative -mt-4 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/5 shadow-[0_30px_80px_-40px_color-mix(in_oklch,var(--primary)_45%,transparent)] md:-mt-8">
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="relative grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map((item, index) => <Counter key={item.label} value={item.value} label={item.label} index={index} start={inView} />)}
      </div>
    </div>
  </section>
}

function Counter({ value, label, index, start }: { value: string; label: string; index: number; start: boolean }) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : ''
  const [display, setDisplay] = useState(0)
  const bars = [[45, 70, 55, 85, 68], [52, 40, 72, 60, 82], [38, 66, 50, 78, 88]][index % 3]

  useEffect(() => {
    if (!start) return
    const controls = animate(0, target, { duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.15, onUpdate: (value) => setDisplay(Math.round(value)) })
    return () => controls.stop()
  }, [start, target, index])

  return <motion.div initial={{ opacity: 0, y: 18 }} animate={start ? { opacity: 1, y: 0 } : {}} transition={{ delay: index * 0.1, duration: 0.5 }} className="group relative overflow-hidden px-6 py-8 md:px-8 md:py-10">
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/0 to-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    <div className="relative flex items-center justify-between gap-3">
      <div className="inline-flex items-center gap-2.5">
        <span className="chip size-7 font-mono text-[10px]">0{index + 1}</span>
        <span className="text-[11px] uppercase tracking-[.16em] text-muted-foreground">{label}</span>
      </div>
      <div className="flex h-6 items-end gap-1">
        {bars.map((height, barIndex) => <motion.span key={barIndex} initial={{ scaleY: 0 }} animate={start ? { scaleY: 1 } : {}} transition={{ delay: .3 + barIndex * .06, duration: .45, ease: [.16, 1, .3, 1] }} style={{ height: `${height}%` }} className="w-1 origin-bottom rounded-full bg-primary/30 transition-colors duration-300 group-hover:bg-primary/60" />)}
      </div>
    </div>
    <div className="relative mt-4 font-mono text-4xl font-semibold tracking-tight text-foreground md:text-5xl">{match ? <><span className="tabular-nums">{display}</span>{suffix}</> : value}</div>
  </motion.div>
}
