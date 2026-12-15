import { useEffect, useRef, useState } from 'react'

const MODAL_CLASS = 'project-modal-open'

/**
 * Whether a 3D scene should be rendering: it is on screen and no project
 * modal covers the page. Also reports the reduced-motion preference.
 */
export function useSceneActivity<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '100px',
    })
    io.observe(el)

    const root = document.documentElement
    const mo = new MutationObserver(() => setModalOpen(root.classList.contains(MODAL_CLASS)))
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)

    return () => {
      io.disconnect()
      mo.disconnect()
      mq.removeEventListener('change', onChange)
    }
  }, [])

  return { ref, active: visible && !modalOpen, reducedMotion }
}
