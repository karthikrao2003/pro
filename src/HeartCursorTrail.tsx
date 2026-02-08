import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Heart {
  id: number
  x: number
  y: number
}

export default function HeartCursorTrail() {
  const [hearts, setHearts] = useState<Heart[]>([])
  const [heartId, setHeartId] = useState(0)

  const addHeart = useCallback(
    (x: number, y: number) => {
      const newHeart: Heart = { id: heartId, x, y }
      setHearts((prev) => [...prev.slice(-20), newHeart])
      setHeartId((prev) => prev + 1)
    },
    [heartId]
  )

  useEffect(() => {
    let throttle = false
    const handleMouseMove = (e: MouseEvent) => {
      if (!throttle) {
        throttle = true
        addHeart(e.clientX, e.clientY)
        setTimeout(() => {
          throttle = false
        }, 50)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [addHeart])

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.span
            key={heart.id}
            initial={{ opacity: 1, scale: 1, y: heart.y, x: heart.x }}
            animate={{ opacity: 0, scale: 0.5, y: heart.y - 50 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute text-xl text-pink-400"
            style={{
              left: 0,
              top: 0,
              transform: `translate(${heart.x}px, ${heart.y}px)`,
            }}
          >
            ❤️
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  )
}
