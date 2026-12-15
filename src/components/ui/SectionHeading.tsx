import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SectionHeadingProps {
  /** Two-digit section number, e.g. "01". */
  index: string
  /** Short label next to the number, e.g. "About". */
  label: string
  title: ReactNode
  subtitle?: ReactNode
  /** Optional element on the right of the heading (a link, a 3D accent…). */
  aside?: ReactNode
}

/** The one heading style every section uses: eyebrow, large left-aligned title, subtitle. */
export default function SectionHeading({ index, label, title, subtitle, aside }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
    >
      <div className="max-w-3xl min-w-0">
        <p className="eyebrow">
          <span className="tabular-nums">{index}</span>
          <span className="h-px w-10 bg-current opacity-50" aria-hidden />
          {label}
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.04] mt-4 text-gray-100">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl">{subtitle}</p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </motion.div>
  )
}
