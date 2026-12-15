import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, ImageIcon } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useSwipeNavigation } from '../../hooks/useSwipeNavigation'

interface ProjectImageStackProps {
  images: string[]
  isLoading?: boolean
  title: string
  accent: string
  gradient: string
  Icon: LucideIcon
  onOpenLightbox: (index: number) => void
}

const cardBase =
  'project-image-card absolute inset-0 overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'

export default function ProjectImageStack({
  images,
  isLoading = false,
  title,
  accent,
  gradient,
  Icon,
  onOpenLightbox,
}: ProjectImageStackProps) {
  const [active, setActive] = useState(0)
  const count = images.length

  useEffect(() => {
    setActive(0)
  }, [images])

  const goNext = () => setActive((i) => (i + 1) % count)
  const goPrev = () => setActive((i) => (i - 1 + count) % count)

  const { dragOffset, isDragging, handlers } = useSwipeNavigation(goNext, goPrev, {
    enabled: count > 1,
    onTap: () => onOpenLightbox(active),
  })

  if (isLoading) {
    return (
      <div className="relative mx-auto w-full max-w-[380px]" aria-busy="true" aria-label="Loading project photos">
        <div
          className={`relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} shadow-xl animate-pulse`}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gray-400">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/15"
              style={{ backgroundColor: `${accent}26` }}
            >
              <Icon className="w-7 h-7 text-amber-400/80" />
            </div>
            <span className="text-xs tracking-wide text-gray-400">Loading preview…</span>
          </div>
        </div>
      </div>
    )
  }

  if (count === 0) {
    return (
      <div className="relative mx-auto w-full max-w-[380px]">
        <div
          className={`relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} shadow-xl`}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gray-500 px-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center border border-white/15"
              style={{ backgroundColor: `${accent}33` }}
            >
              <Icon className="w-8 h-8 text-amber-400" />
            </div>
            <div className="flex items-center gap-2 text-xs">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Add photos in /files</span>
            </div>
            <p className="text-[11px] text-gray-600 text-center">
              “{title}.jpg”, “{title}-2.jpg”, “{title}-3.jpg”…
            </p>
          </div>
        </div>
      </div>
    )
  }

  const leftIndex = count > 1 ? (active - 1 + count) % count : null
  const rightIndex = count > 1 ? (active + 1) % count : null
  const showBothSides = count >= 3
  const showLeft = leftIndex !== null
  const showRight = rightIndex !== null && (showBothSides || leftIndex !== rightIndex)

  type Layer = {
    side: 'left' | 'center' | 'right'
    imageIndex: number
  }

  const layers: Layer[] = [{ side: 'center', imageIndex: active }]
  if (showLeft && leftIndex !== null) layers.unshift({ side: 'left', imageIndex: leftIndex })
  if (showRight && rightIndex !== null) layers.push({ side: 'right', imageIndex: rightIndex })

  const poseClass = {
    left: `${cardBase} z-[1] -translate-x-[42px] translate-y-[8px] -rotate-[9deg] scale-90 opacity-90`,
    right: `${cardBase} z-[1] translate-x-[42px] -translate-y-[6px] rotate-[7deg] scale-90 opacity-90`,
    center: `${cardBase} z-[2] -translate-x-[8px] translate-y-[10px] -rotate-[5deg] scale-100 opacity-100`,
  } as const

  const stackClassName = [
    'relative mx-auto aspect-[3/4] w-[88%] xs:w-[82%] sm:w-[78%] overflow-visible project-image-stack',
    count > 1 ? 'touch-pan-y select-none cursor-grab' : '',
    isDragging ? 'cursor-grabbing' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="relative mx-auto w-full max-w-[420px] min-w-0 isolate">
      <div
        className={stackClassName}
        style={
          dragOffset
            ? { transform: `translateX(${dragOffset * 0.3}px)`, transition: 'none' }
            : undefined
        }
        {...(count > 1 ? handlers : {})}
        aria-label={count > 1 ? 'Swipe or drag to change photo' : undefined}
      >
        {layers.map(({ side, imageIndex }) => {
          const isFront = side === 'center'
          const className =
            count === 1
              ? `${cardBase} z-[2] opacity-100`
              : poseClass[side]

          if (isFront) {
            const frontProps =
              count === 1
                ? {
                    role: 'button' as const,
                    tabIndex: 0,
                    onClick: () => onOpenLightbox(imageIndex),
                    onKeyDown: (e: React.KeyboardEvent) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onOpenLightbox(imageIndex)
                      }
                    },
                  }
                : {}

            return (
              <div
                key={`${side}-${imageIndex}`}
                className={className}
                aria-label={`Photo ${imageIndex + 1} of ${count}`}
                {...frontProps}
              >
                <img
                  src={images[imageIndex]}
                  alt={`${title} photo ${imageIndex + 1}`}
                  className="h-full w-full object-cover pointer-events-none"
                  width={420}
                  height={560}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white pointer-events-none">
                  <Expand className="w-3 h-3" />
                  View full
                </span>
              </div>
            )
          }

          return (
            <button
              key={`${side}-${imageIndex}`}
              type="button"
              onClick={() => (side === 'left' ? goPrev() : goNext())}
              className={className}
              aria-label={`Show photo ${imageIndex + 1}`}
            >
              <img
                src={images[imageIndex]}
                alt={`${title} photo ${imageIndex + 1}`}
                className="h-full w-full object-cover pointer-events-none"
                width={420}
                height={560}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <span className="absolute inset-0 bg-black/20 pointer-events-none" aria-hidden />
            </button>
          )
        })}
      </div>

      {count > 1 && (
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-1 sm:px-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="liquid-glass-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-200"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="liquid-glass-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-200"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2" aria-label="Photo indicators">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  i === active ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <p className="text-xs text-gray-500 tabular-nums">
            {active + 1} / {count}
          </p>
        </div>
      )}
    </div>
  )
}
