import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileText, Linkedin, Github, Mail } from 'lucide-react'
import { profile, hasGithub } from '../../data/profile'

/** The cut-out portrait turns in 3D toward the cursor, anywhere on the page. */
function TiltingPortrait() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 })
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 })
  const rotateY = useTransform(sx, [-1, 1], [-16, 16])
  const rotateX = useTransform(sy, [-1, 1], [10, -10])
  const x = useTransform(sx, [-1, 1], [-14, 14])
  const y = useTransform(sy, [-1, 1], [-8, 8])

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      px.set((e.clientX / window.innerWidth) * 2 - 1)
      py.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, px, py])

  return (
    <div className="relative w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] aspect-[616/983]" style={{ perspective: 900 }}>
      {/* soft light behind the cut-out so it separates from the background */}
      <div
        className="absolute inset-x-[-10%] top-[8%] bottom-[10%] rounded-full blur-3xl opacity-70 pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, color-mix(in srgb, var(--accent) 32%, transparent), transparent)' }}
        aria-hidden
      />
      <motion.img
        src={profile.profileImage}
        alt={`${profile.name}, professional portrait`}
        className="hero-portrait relative h-full w-full object-contain object-bottom select-none"
        style={{ rotateX, rotateY, x, y, transformStyle: 'preserve-3d' }}
        draggable={false}
      />
    </div>
  )
}

export default function Hero() {
  const socials = [
    { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn', external: true },
    ...(hasGithub ? [{ icon: Github, href: profile.github, label: 'GitHub', external: true }] : []),
    { icon: Mail, href: `mailto:${profile.email}`, label: 'Email', external: false },
  ]

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center section-padding pt-28 sm:pt-32 pb-16 overflow-hidden"
      aria-label="Introduction"
    >
      <div className="max-w-6xl mx-auto w-full min-w-0">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 relative z-10"
          >
            <h1 className="font-display text-5xl xs:text-6xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.98] mb-5 sm:mb-6 text-gray-100">
              Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 font-display font-medium mb-4 max-w-xl leading-snug">
              Electrical &amp; Computer Engineer building intelligent systems.
            </p>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl">
              {profile.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                View Projects
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <FileText className="w-4 h-4" />
                Resume
              </a>

              <span className="hidden xs:block h-8 w-px bg-white/10 mx-1" aria-hidden />

              <ul className="flex items-center gap-2" aria-label="Social links">
                {socials.map(({ icon: Icon, href, label, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass text-gray-300 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end min-w-0"
          >
            <TiltingPortrait />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-gray-500 hover:text-amber-400 transition-colors"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </motion.a>
    </section>
  )
}
