import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  X,
  ArrowLeft,
  ExternalLink,
  Github,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Youtube,
  Wine,
  AlertTriangle,
  MapPin,
  Bell,
  Database,
  LayoutDashboard,
  Sparkles,
  UserRound,
  MonitorSmartphone,
  BookOpen,
  Server,
  MessageCircleQuestion,
  Network,
  Building2,
  CreditCard,
  ShieldCheck,
  Waypoints,
  ServerCog,
  Smartphone,
  MousePointerClick,
  Images,
  Clapperboard,
  Blocks,
  Code2,
  Mic,
  Sun,
  AudioWaveform,
  Radio,
  Antenna,
  Wifi,
  Car,
  Users,
  KeyRound,
  CalendarRange,
  CircleCheck,
  ListTodo,
  CalendarClock,
  Flag,
  ChartNoAxesColumn,
  Cloud,
  Keyboard,
  Trophy,
  Play,
  Bomb,
  Gamepad2,
  Calculator,
  Wallet,
  FolderOpen,
  AppWindow,
  Star,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { resolveProjectImages, type Project } from '../../data/projects'
import { useSwipeNavigation } from '../../hooks/useSwipeNavigation'
import ProjectImageStack from './ProjectImageStack'

const featureIconMap: Record<string, LucideIcon> = {
  Wine,
  AlertTriangle,
  MapPin,
  Bell,
  Database,
  LayoutDashboard,
  Sparkles,
  UserRound,
  MonitorSmartphone,
  BookOpen,
  Server,
  MessageCircleQuestion,
  Network,
  Building2,
  CreditCard,
  ShieldCheck,
  Waypoints,
  ServerCog,
  Smartphone,
  MousePointerClick,
  Images,
  Clapperboard,
  Blocks,
  Code2,
  Mic,
  Sun,
  AudioWaveform,
  Radio,
  Antenna,
  Wifi,
  Car,
  Users,
  KeyRound,
  CalendarRange,
  CircleCheck,
  ListTodo,
  CalendarClock,
  Flag,
  ChartNoAxesColumn,
  Cloud,
  Keyboard,
  Trophy,
  Play,
  Bomb,
  Gamepad2,
  Calculator,
  Wallet,
  FolderOpen,
  AppWindow,
}

interface ProjectModalProps {
  project: Project | null
  Icon: LucideIcon
  onClose: () => void
}

export default function ProjectModal({ project, Icon, onClose }: ProjectModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [demoMenuOpen, setDemoMenuOpen] = useState(false)
  const [images, setImages] = useState<string[]>([])
  const [imagesLoading, setImagesLoading] = useState(false)
  const demoMenuRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)

  // Move focus into the dialog on open, and give it back to the card on close.
  useEffect(() => {
    if (!project) return
    returnFocusRef.current = document.activeElement as HTMLElement | null
    const id = requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }))
    return () => {
      cancelAnimationFrame(id)
      returnFocusRef.current?.focus({ preventScroll: true })
    }
  }, [project])

  // Keep Tab / Shift+Tab inside whichever layer is on top (lightbox or dialog).
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const root = lightboxIndex !== null ? lightboxRef.current : dialogRef.current
      if (!root) return
      const items = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null)
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement as HTMLElement | null
      if (e.shiftKey && (current === first || !root.contains(current))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (current === last || !root.contains(current))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [project, lightboxIndex])

  useEffect(() => {
    let cancelled = false
    if (!project || project.hideImages) {
      setImages([])
      setImagesLoading(false)
      return
    }
    setImages([])
    setImagesLoading(true)
    resolveProjectImages(project)
      .then((urls) => {
        if (!cancelled) setImages(urls)
      })
      .finally(() => {
        if (!cancelled) setImagesLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [project])

  const goLightboxNext = useCallback(() => {
    setLightboxIndex((i) => ((i ?? 0) + 1) % images.length)
  }, [images.length])

  const goLightboxPrev = useCallback(() => {
    setLightboxIndex((i) => ((i ?? 0) - 1 + images.length) % images.length)
  }, [images.length])

  const {
    dragOffset: lightboxDragOffset,
    isDragging: lightboxDragging,
    handlers: lightboxSwipeHandlers,
  } = useSwipeNavigation(goLightboxNext, goLightboxPrev, {
    enabled: lightboxIndex !== null && images.length > 1,
  })

  useEffect(() => {
    setDemoMenuOpen(false)
  }, [project?.title])

  useEffect(() => {
    if (!demoMenuOpen) return

    const onPointerDown = (e: MouseEvent) => {
      if (demoMenuRef.current && !demoMenuRef.current.contains(e.target as Node)) {
        setDemoMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [demoMenuOpen])

  useEffect(() => {
    if (!project) {
      setLightboxIndex(null)
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.classList.add('project-modal-open')

    return () => {
      document.body.style.overflow = previousOverflow
      document.documentElement.classList.remove('project-modal-open')
    }
  }, [project])

  useEffect(() => {
    if (!project) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') {
          setLightboxIndex(null)
          return
        }
        if (e.key === 'ArrowRight' && images.length > 1) {
          setLightboxIndex((i) => ((i ?? 0) + 1) % images.length)
          return
        }
        if (e.key === 'ArrowLeft' && images.length > 1) {
          setLightboxIndex((i) => ((i ?? 0) - 1 + images.length) % images.length)
          return
        }
      }

      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, lightboxIndex, images.length])

  return createPortal(
    <AnimatePresence mode="wait">
      {project ? (
        <>
          <motion.div
            key="project-modal-backdrop"
            className="fixed inset-0 z-[100] bg-[#07070c]/95 [.light_&]:bg-[#f3efe8]/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden
          />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[101] project-detail-page project-detail-scroll"
            style={{ ['--project-accent' as string]: project.accent }}
          >
            <header className="sticky top-0 z-50 px-4 sm:px-8 lg:px-12 py-4 project-detail-topbar liquid-glass-topbar">
              <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="liquid-glass-btn inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm text-gray-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to projects
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  className="liquid-glass-btn inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-200"
                  aria-label="Close project details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </header>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 pb-[max(6rem,env(safe-area-inset-bottom))] sm:pb-24">
              {/* Hero: title left, photos right */}
              <section className="pt-2 sm:pt-4 pb-10 sm:pb-16 lg:pb-20">
                <div
                  className={`grid gap-8 sm:gap-12 lg:gap-10 items-center ${!project.hideImages ? 'lg:grid-cols-2' : ''
                    }`}
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-amber-400 mb-4 sm:mb-5">
                      Project
                    </p>
                    <h1
                      id="project-modal-title"
                      className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.08] mb-4 sm:mb-6 break-words"
                    >
                      {project.title}
                    </h1>
                    <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-md mb-7">
                      {project.tagline}
                    </p>

                    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 mb-6 max-w-md">
                      {[
                        { k: 'Role', v: project.role },
                        { k: 'Year', v: project.duration },
                        { k: 'Status', v: project.status },
                      ].map(({ k, v }) => (
                        <div key={k} className="bg-[#0d0d14] [.light_&]:bg-white/80 px-4 py-3 flex flex-col-reverse">
                          <dd className="text-sm font-medium text-gray-200 leading-snug">{v}</dd>
                          <dt className="text-[11px] uppercase tracking-[0.16em] text-gray-500 mb-1">{k}</dt>
                        </div>
                      ))}
                    </dl>

                    <ul className="flex flex-wrap gap-2 mb-9 max-w-md" aria-label="Tech stack">
                      {project.technologies.map((t) => (
                        <li
                          key={t}
                          className="liquid-glass-chip rounded-full px-3 py-1 text-xs font-medium text-gray-200"
                          style={{ ['--chip-accent' as string]: project.accent }}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                    {!project.hideLiveDemo &&
                      (project.liveDemoOptions?.length ? (
                        <div ref={demoMenuRef} className="relative inline-block">
                          <button
                            type="button"
                            onClick={() => setDemoMenuOpen((open) => !open)}
                            aria-expanded={demoMenuOpen}
                            aria-haspopup="menu"
                            className="project-detail-cta group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold shadow-lg shadow-black/20 hover:scale-[1.02] active:scale-[0.98] transition-transform"
                          >
                            Live Demo
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${demoMenuOpen ? 'rotate-180' : ''}`}
                            />
                          </button>

                          {demoMenuOpen && (
                            <div
                              role="menu"
                              className="absolute left-0 top-[calc(100%+0.5rem)] z-20 min-w-[12rem] overflow-hidden rounded-2xl border border-white/12 liquid-glass-panel p-1.5 shadow-xl"
                            >
                              {project.liveDemoOptions.map((option) => {
                                const OptionIcon =
                                  option.label.toLowerCase() === 'instagram'
                                    ? Instagram
                                    : option.label.toLowerCase() === 'youtube'
                                      ? Youtube
                                      : ExternalLink

                                return (
                                  <a
                                    key={option.label}
                                    href={option.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    role="menuitem"
                                    onClick={() => setDemoMenuOpen(false)}
                                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-100 transition-colors hover:bg-white/10"
                                  >
                                    <OptionIcon className="h-4 w-4 shrink-0 text-amber-400" />
                                    {option.label}
                                    <ExternalLink className="ml-auto h-3.5 w-3.5 text-gray-500" />
                                  </a>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      ) : project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-detail-cta group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold shadow-lg shadow-black/20 hover:scale-[1.02] active:scale-[0.98] transition-transform"
                        >
                          Live Demo
                          <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : null)}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-glass-btn inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold text-gray-100"
                      >
                        <Github className="w-4 h-4" />
                        Source code
                      </a>
                    )}
                    </div>
                  </div>

                  {!project.hideImages && (
                    <div className="relative lg:justify-self-end w-full">
                      <ProjectImageStack
                        images={images}
                        isLoading={imagesLoading}
                        title={project.title}
                        accent={project.accent}
                        gradient={project.gradient}
                        Icon={Icon}
                        onOpenLightbox={setLightboxIndex}
                      />
                    </div>
                  )}
                </div>
              </section>

              {/* Overview */}
              <section className="pb-14 max-w-2xl">
                <div className="liquid-glass-panel rounded-3xl p-6 sm:p-8">
                  <h2 className="text-[11px] font-semibold tracking-[0.24em] uppercase text-amber-400 mb-5">
                    Overview
                  </h2>
                  <div className="space-y-5">
                    {project.overview.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-gray-300 text-base sm:text-[1.05rem] leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </section>

              {/* Features */}
              {project.features.length > 0 && (
                <section>
                  <div className="flex items-end justify-between gap-4 mb-8">
                    <h2 className="text-[11px] font-semibold tracking-[0.24em] uppercase text-amber-400">
                      Key Features
                    </h2>
                    <p className="hidden sm:block text-sm text-gray-500">
                      What makes this project work
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.features.map((feature) => {
                      const FeatureIcon = featureIconMap[feature.icon] || Star
                      return (
                        <article
                          key={feature.title}
                          className="liquid-glass-card group relative overflow-hidden rounded-2xl p-5 sm:p-6"
                        >
                          <div
                            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-40"
                            style={{ backgroundColor: project.accent }}
                            aria-hidden
                          />
                          <div
                            className="liquid-glass-chip mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                            style={{ ['--chip-accent' as string]: project.accent }}
                          >
                            <FeatureIcon className="h-5 w-5 text-amber-400" />
                          </div>
                          <h3 className="font-display text-base font-semibold text-gray-100 mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-gray-400 leading-relaxed">
                            {feature.description}
                          </p>
                        </article>
                      )
                    })}
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Lightbox */}
          <AnimatePresence>
            {lightboxIndex !== null && images[lightboxIndex] && (
              <motion.div
                ref={lightboxRef}
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} photo viewer`}
                key="project-lightbox"
                className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <button
                  type="button"
                  className="absolute inset-0 bg-black/92 backdrop-blur-md"
                  aria-label="Close full photo"
                  onClick={() => setLightboxIndex(null)}
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 flex max-h-full w-full max-w-6xl flex-col items-center"
                >
                  <div className="mb-4 flex w-full items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/15"
                    >
                      <X className="w-4 h-4" />
                      Close
                    </button>
                    <p className="text-sm text-gray-400 tabular-nums">
                      {lightboxIndex + 1} / {images.length}
                    </p>
                  </div>

                  <div
                    className={`relative flex w-full items-center justify-center gap-3 ${
                      images.length > 1
                        ? 'touch-pan-y select-none cursor-grab'
                        : ''
                    } ${lightboxDragging ? 'cursor-grabbing' : ''}`}
                    {...(images.length > 1 ? lightboxSwipeHandlers : {})}
                    aria-label={images.length > 1 ? 'Swipe or drag to change photo' : undefined}
                  >
                    {images.length > 1 && (
                      <button
                        type="button"
                        onClick={goLightboxPrev}
                        className="absolute left-0 z-10 hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/15"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    )}

                    <img
                      src={images[lightboxIndex]}
                      alt={`${project.title} full view ${lightboxIndex + 1}`}
                      className="max-h-[80vh] w-auto max-w-full rounded-xl object-contain shadow-2xl pointer-events-none"
                      style={
                        lightboxDragOffset
                          ? {
                              transform: `translateX(${lightboxDragOffset * 0.35}px)`,
                              transition: 'none',
                            }
                          : undefined
                      }
                      draggable={false}
                    />

                    {images.length > 1 && (
                      <button
                        type="button"
                        onClick={goLightboxNext}
                        className="absolute right-0 z-10 hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/15"
                        aria-label="Next photo"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : null}
    </AnimatePresence>,
    document.body
  )
}
