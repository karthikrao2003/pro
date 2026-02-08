import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'framer-motion'

interface CelebrationScreenProps {
  show: boolean
}

const loveNotes = [
  "You made me the happiest person alive 💕",
  "I promise to always protect your smile 🐼❤️",
  "Forever starts today with you Pavithra 💍",
  "Thank you for saying Yes my love 😘",
  "You're my bubu and I'm your dudu forever 🐻🐼",
  "Every day with you is a blessing 💝",
]

// Bubu Dudu style character component
const BubuDuduCouple = () => (
  <svg viewBox="0 0 220 120" className="w-40 h-24 md:w-56 md:h-32">
    {/* Bubu (White Bear) - Female */}
    <g>
      <ellipse cx="60" cy="90" rx="35" ry="32" fill="#F5E6D3" />
      <ellipse cx="60" cy="95" rx="20" ry="18" fill="#FFFEF0" />
      <circle cx="60" cy="50" r="32" fill="#F5E6D3" />
      {/* Ears */}
      <circle cx="30" cy="25" r="10" fill="#F5E6D3" />
      <circle cx="90" cy="25" r="10" fill="#F5E6D3" />
      <circle cx="30" cy="25" r="5" fill="#E8DCC8" />
      <circle cx="90" cy="25" r="5" fill="#E8DCC8" />
      {/* Eyes */}
      <ellipse cx="48" cy="48" rx="4" ry="5" fill="#1a1a1a" />
      <ellipse cx="72" cy="48" rx="4" ry="5" fill="#1a1a1a" />
      {/* Sparkle in eyes */}
      <circle cx="49" cy="47" r="1.5" fill="white" />
      <circle cx="73" cy="47" r="1.5" fill="white" />
      {/* Snout */}
      <ellipse cx="60" cy="58" rx="10" ry="7" fill="#FFFEF0" />
      <ellipse cx="60" cy="56" r="3" ry="2.5" fill="#1a1a1a" />
      <path d="M 55 62 Q 60 65 65 62" stroke="#1a1a1a" strokeWidth="1.2" fill="none" />
      {/* Blush */}
      <ellipse cx="40" cy="55" rx="5" ry="3.5" fill="#FFB6C1" opacity="0.7" />
      <ellipse cx="80" cy="55" rx="5" ry="3.5" fill="#FFB6C1" opacity="0.7" />
    </g>

    {/* Dudu (Brown Panda) - Male */}
    <g>
      <ellipse cx="160" cy="90" rx="35" ry="32" fill="#8B6F47" />
      <ellipse cx="160" cy="95" rx="20" ry="18" fill="#F5E6D3" />
      <circle cx="160" cy="50" r="32" fill="#8B6F47" />
      {/* Ears */}
      <circle cx="130" cy="25" r="10" fill="#8B6F47" />
      <circle cx="190" cy="25" r="10" fill="#8B6F47" />
      <circle cx="130" cy="25" r="5" fill="#5C4033" />
      <circle cx="190" cy="25" r="5" fill="#5C4033" />
      {/* Eye patches */}
      <ellipse cx="145" cy="48" rx="8" ry="6" fill="#3C2818" />
      <ellipse cx="175" cy="48" rx="8" ry="6" fill="#3C2818" />
      {/* Eyes */}
      <circle cx="145" cy="47" r="3" fill="white" />
      <circle cx="175" cy="47" r="3" fill="white" />
      <circle cx="145" cy="47" r="1.5" fill="#1a1a1a" />
      <circle cx="175" cy="47" r="1.5" fill="#1a1a1a" />
      {/* Snout */}
      <ellipse cx="160" cy="58" rx="10" ry="7" fill="#F5E6D3" />
      <ellipse cx="160" cy="56" r="3" ry="2.5" fill="#1a1a1a" />
      <path d="M 155 62 Q 160 65 165 62" stroke="#1a1a1a" strokeWidth="1.2" fill="none" />
      {/* Blush */}
      <ellipse cx="140" cy="55" rx="5" ry="3.5" fill="#FFB6C1" opacity="0.6" />
      <ellipse cx="180" cy="55" rx="5" ry="3.5" fill="#FFB6C1" opacity="0.6" />
    </g>

    {/* Holding hands */}
    <ellipse cx="110" cy="95" rx="8" ry="6" fill="#FFB6C1" opacity="0.5" />
    
    {/* Hearts between them */}
    <foreignObject x="95" y="20" width="25" height="25">
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-lg"
      >❤️</motion.div>
    </foreignObject>
  </svg>
)

export default function CelebrationScreen({ show }: CelebrationScreenProps) {
  useEffect(() => {
    if (!show) return

    // Trigger confetti explosion
    const duration = 4000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff6b9d', '#c44569', '#f8b500', '#ff9ff3', '#feca57', '#8B6F47'],
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff6b9d', '#c44569', '#f8b500', '#ff9ff3', '#feca57', '#F5E6D3'],
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    frame()

    // Additional bursts
    const bursts = [500, 1500, 2500, 3500]
    bursts.forEach((delay) => {
      setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#ff6b9d', '#c44569', '#f8b500', '#ff9ff3', '#feca57', '#48dbfb', '#8B6F47'],
          shapes: ['circle', 'square'],
        })
      }, delay)
    })
  }, [show])

  if (!show) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-pink-100 to-rose-100 overflow-hidden px-4"
    >
      {/* Floating animated elements - mobile optimized count */}
      <AnimatePresence>
        {Array.from({ length: window.innerWidth < 640 ? 8 : 15 }).map((_, i) => (
          <motion.div
            key={`float-${i}`}
            initial={{ opacity: 0, y: 100 }}
            animate={{
              opacity: 1,
              y: -150,
              x: [0, Math.random() * 60 - 30, Math.random() * 60 - 30, 0],
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              delay: i * 0.4,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute text-3xl md:text-5xl"
            style={{
              top: `${85 + Math.random() * 15}%`,
              left: `${Math.random() * 90}%`,
            }}
          >
            {['🐻', '🐼', '🧸', '🎀', '💝', '💗', '💖', '💕', '🌸', '🌺'][i % 10]}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Rotating love notes - mobile optimized */}
      <motion.div className="relative z-10 text-center w-full max-w-lg">
        {/* Bubu Dudu couple illustration */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 10, stiffness: 100, delay: 0.2 }}
          className="mb-4 md:mb-6 flex justify-center"
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-full p-3 md:p-4 shadow-lg">
            <BubuDuduCouple />
          </div>
        </motion.div>

        {/* Big celebration emoji */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring' }}
          className="text-5xl md:text-7xl mb-4"
        >
          💍💕🐻🐼
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-2 md:space-y-4 mb-6"
        >
          {loveNotes.map((note, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, x: -30, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ 
                delay: 0.8 + index * 1.2,
                type: 'spring',
                stiffness: 100
              }}
              className="text-lg md:text-2xl text-rose-700 font-['Dancing_Script'] drop-shadow-sm leading-relaxed"
            >
              {note}
            </motion.p>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 8, type: 'spring', stiffness: 80 }}
          className="text-2xl md:text-4xl font-['Pacifico'] text-rose-600 drop-shadow-lg mt-6 leading-tight"
        >
          Thank you for accepting my love,
          <br />
          Pavithra ❤️🐻🐼
        </motion.h1>

        {/* Animated hearts row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 9 }}
          className="mt-6 md:mt-8 flex justify-center gap-2 md:gap-4 flex-wrap"
        >
          {Array.from({ length: window.innerWidth < 640 ? 5 : 7 }).map((_, i) => (
            <motion.span
              key={i}
              animate={{ 
                scale: [1, 1.4, 1],
                y: [0, -10, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.15, 
                repeat: Infinity,
                repeatType: 'reverse'
              }}
              className="text-2xl md:text-4xl"
            >
              {['❤️', '💖', '💕', '💗', '💓', '💝', '💘'][i % 7]}
            </motion.span>
          ))}
        </motion.div>

        {/* Dancing Bubu Dudu at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 10 }}
          className="mt-6 md:mt-8 flex justify-center gap-4"
        >
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, -10, 10, 0]
            }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-4xl md:text-5xl"
          >
            🐻
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
            className="text-4xl md:text-5xl"
          >
            🐼
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
