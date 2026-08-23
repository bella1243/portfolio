import { useCallback, useRef, useState } from 'react'

const SWIPE_THRESHOLD = 48
const DRAG_SLOP = 10
const TAP_MAX_MOVE = 10

interface SwipeHandlers {
  onPointerDown: (e: React.PointerEvent<HTMLElement>) => void
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => void
  onPointerUp: (e: React.PointerEvent<HTMLElement>) => void
  onPointerCancel: (e: React.PointerEvent<HTMLElement>) => void
}

export function useSwipeNavigation(
  onSwipeLeft: () => void,
  onSwipeRight: () => void,
  options?: {
    onTap?: () => void
    enabled?: boolean
  }
) {
  const enabled = options?.enabled ?? true
  const onTap = options?.onTap

  const dragStart = useRef<{ x: number; y: number } | null>(null)
  const dragging = useRef(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const reset = useCallback(() => {
    dragStart.current = null
    dragging.current = false
    setIsDragging(false)
    setDragOffset(0)
  }, [])

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled) return
      dragStart.current = { x: e.clientX, y: e.clientY }
      dragging.current = false
      setIsDragging(false)
      setDragOffset(0)
    },
    [enabled]
  )

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || !dragStart.current) return

      const dx = e.clientX - dragStart.current.x
      const dy = e.clientY - dragStart.current.y

      if (!dragging.current && Math.abs(dx) > DRAG_SLOP && Math.abs(dx) > Math.abs(dy)) {
        dragging.current = true
        setIsDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
      }

      if (dragging.current) {
        setDragOffset(dx)
        e.preventDefault()
      }
    },
    [enabled]
  )

  const onPointerUp = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || !dragStart.current) return

      const dx = e.clientX - dragStart.current.x
      const dy = e.clientY - dragStart.current.y
      const wasDragging = dragging.current

      if (wasDragging) {
        try {
          e.currentTarget.releasePointerCapture(e.pointerId)
        } catch {
          /* pointer may already be released */
        }
      }

      reset()

      if (wasDragging && Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onSwipeLeft()
        else onSwipeRight()
        return
      }

      if (
        onTap &&
        !wasDragging &&
        Math.abs(dx) < TAP_MAX_MOVE &&
        Math.abs(dy) < TAP_MAX_MOVE
      ) {
        onTap()
      }
    },
    [enabled, onSwipeLeft, onSwipeRight, onTap, reset]
  )

  const onPointerCancel = useCallback(() => {
    reset()
  }, [reset])

  const handlers: SwipeHandlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
  }

  return { dragOffset, isDragging, handlers }
}
