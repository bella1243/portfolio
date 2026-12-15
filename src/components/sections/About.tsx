import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'
import { experiences } from '../../data/experience'
import SectionHeading from '../ui/SectionHeading'
import { Shape3D } from '../three/Lazy3D'
import ChessKnightIcon from '../ui/ChessKnightIcon'

const stats = [
  { label: 'Shipped projects', value: 9, suffix: '+' },
  { label: 'Industry roles', value: experiences.length, suffix: '' },
  { label: 'Certifications', value: 6, suffix: '+' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value)
      return
    }
    const duration = 1200
    const startTime = performance.now()
    let id = 0
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * value))
      if (progress < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function About({ theme }: { theme: 'dark' | 'light' }) {
  return (
    <section id="about" className="section-padding relative" aria-label="About me">
      <div className="max-w-6xl mx-auto min-w-0">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              Where hardware meets <span className="gradient-text">intelligent software</span>
            </>
          }
        />

        <div className="grid lg:grid-cols-[1fr_320px] gap-10 lg:gap-14 items-center mb-14 md:mb-20">
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gray-500 mb-4">Biography</p>
              <p className="text-gray-200 text-lg sm:text-xl leading-relaxed font-display">{profile.bio}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="sm:border-l sm:border-white/10 sm:pl-10"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gray-500 mb-4">Direction</p>
              <p className="text-gray-400 text-base sm:text-lg leading-relaxed">{profile.careerGoals}</p>
            </motion.div>
          </div>

          {/* 3D accent */}
          <div className="relative mx-auto h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80 hidden sm:block" aria-hidden>
            <div
              className="absolute inset-8 rounded-full blur-3xl opacity-60"
              style={{ background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)' }}
            />
            <Shape3D variant="crystal" theme={theme} />
          </div>
        </div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-14 sm:mb-20 grid grid-cols-3 rounded-3xl glass overflow-hidden"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse px-4 py-6 sm:px-10 sm:py-9 ${i > 0 ? 'border-l border-white/10' : ''}`}
            >
              <dt className="mt-3 text-xs sm:text-sm text-gray-400 tracking-wide">{stat.label}</dt>
              <dd className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text tabular-nums leading-none">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* Interests */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-gray-100">
            What I care about
          </h3>
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-amber-400 transition-colors"
          >
            See the work
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <ul className="flex flex-wrap gap-2.5">
          {profile.interests.map((interest) => (
            <li key={interest}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 transition-colors hover:border-amber-500/35 hover:text-amber-300 hover:bg-amber-500/5">
                {interest.toLowerCase() === 'chess' && <ChessKnightIcon className="h-4 w-4 text-amber-400" />}
                {interest}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
