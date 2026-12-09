import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import { profile } from '../../data/profile'

const buttonClass =
  'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full glass border border-amber-500/30 text-sm font-medium text-gray-100 transition-colors'

export default function FloatingContact() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="floating-contact-btn hidden md:flex fixed top-24 left-0 right-0 z-40 justify-center px-4 pointer-events-none"
          aria-label="Quick contact"
        >
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href={`mailto:${profile.email}`}
              className={buttonClass}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Mail className="w-4 h-4 text-amber-400" aria-hidden />
              Email me
            </motion.a>

            <motion.a
              href={`tel:${profile.phone}`}
              className={buttonClass}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Phone className="w-4 h-4 text-amber-400" aria-hidden />
              Call me
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
