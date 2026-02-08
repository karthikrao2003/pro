import { motion } from 'framer-motion'

interface FloatingHeartsProps {
  count?: number
}

export default function FloatingHearts({ count = 20 }: FloatingHeartsProps) {
  const isMobile = window.innerWidth < 640
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 5,
    scale: 0.5 + Math.random() * 0.5,
    emoji: ['❤️', '💖', '💕', '💗', '💓', '💝'][Math.floor(Math.random() * 6)],
    size: isMobile ? (0.8 + Math.random() * 0.7) : (1 + Math.random() * 1.5),
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '110vh', opacity: 0, scale: heart.scale * heart.size }}
          animate={{
            y: '-10vh',
            opacity: [0, 1, 1, 0],
            x: [0, Math.random() * (isMobile ? 30 : 50) - (isMobile ? 15 : 25), Math.random() * (isMobile ? 30 : 50) - (isMobile ? 15 : 25), 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className={`absolute ${isMobile ? 'text-lg' : 'text-2xl'}`}
          style={{ left: heart.left }}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  )
}
