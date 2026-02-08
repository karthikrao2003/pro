import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ProposalCardProps {
  onYesClick: () => void
}

// Bubu (white bear) and Dudu (brown panda) style illustrations using SVG
const BubuDuduWithFlowers = () => (
  <svg viewBox="0 0 200 180" className="w-48 h-44 md:w-64 md:h-56">
    {/* Dudu (Brown Panda) - Male */}
    <g>
      {/* Body */}
      <ellipse cx="100" cy="130" rx="45" ry="40" fill="#8B6F47" />
      {/* Belly */}
      <ellipse cx="100" cy="135" rx="25" ry="22" fill="#F5E6D3" />
      {/* Head */}
      <circle cx="100" cy="80" r="40" fill="#8B6F47" />
      {/* Ears */}
      <circle cx="65" cy="50" r="12" fill="#8B6F47" />
      <circle cx="135" cy="50" r="12" fill="#8B6F47" />
      <circle cx="65" cy="50" r="6" fill="#5C4033" />
      <circle cx="135" cy="50" r="6" fill="#5C4033" />
      {/* Eye patches */}
      <ellipse cx="85" cy="75" rx="10" ry="8" fill="#3C2818" />
      <ellipse cx="115" cy="75" rx="10" ry="8" fill="#3C2818" />
      {/* Eyes */}
      <circle cx="85" cy="74" r="4" fill="white" />
      <circle cx="115" cy="74" r="4" fill="white" />
      <circle cx="85" cy="74" r="2" fill="#1a1a1a" />
      <circle cx="115" cy="74" r="2" fill="#1a1a1a" />
      {/* Snout */}
      <ellipse cx="100" cy="88" rx="12" ry="8" fill="#F5E6D3" />
      {/* Nose */}
      <ellipse cx="100" cy="86" r="4" ry="3" fill="#1a1a1a" />
      {/* Mouth */}
      <path d="M 95 92 Q 100 96 105 92" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
      {/* Blush */}
      <ellipse cx="70" cy="85" rx="6" ry="4" fill="#FFB6C1" opacity="0.6" />
      <ellipse cx="130" cy="85" rx="6" ry="4" fill="#FFB6C1" opacity="0.6" />
      {/* Arms holding flowers */}
      <ellipse cx="70" cy="115" rx="12" ry="20" fill="#8B6F47" transform="rotate(-20 70 115)" />
      <ellipse cx="130" cy="115" rx="12" ry="20" fill="#8B6F47" transform="rotate(20 130 115)" />
    </g>
    {/* Flowers bouquet */}
    <g>
      <circle cx="55" cy="105" r="8" fill="#FF69B4" />
      <circle cx="145" cy="105" r="8" fill="#FF1493" />
      <circle cx="65" cy="100" r="7" fill="#FFB6C1" />
      <circle cx="135" cy="100" r="7" fill="#FF69B4" />
      <circle cx="100" cy="95" r="10" fill="#FF1493" />
      {/* Flower centers */}
      <circle cx="55" cy="105" r="3" fill="#FFD700" />
      <circle cx="145" cy="105" r="3" fill="#FFD700" />
      <circle cx="65" cy="100" r="2.5" fill="#FFD700" />
      <circle cx="135" cy="100" r="2.5" fill="#FFD700" />
      <circle cx="100" cy="95" r="4" fill="#FFD700" />
    </g>
    {/* Hearts floating - using foreignObject for motion */}
    <foreignObject x="30" y="20" width="30" height="30">
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-lg"
      >💕</motion.div>
    </foreignObject>
    <foreignObject x="160" y="15" width="30" height="30">
      <motion.div
        animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
        className="text-base"
      >💖</motion.div>
    </foreignObject>
    <foreignObject x="150" y="40" width="25" height="25">
      <motion.div
        animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 1 }}
        className="text-sm"
      >💗</motion.div>
    </foreignObject>
  </svg>
)

// Cute animated heart
const FloatingHeart = ({ delay = 0, x, size = 24 }: { delay?: number, x: number, size?: number }) => (
  <motion.div
    initial={{ y: 0, opacity: 0, scale: 0 }}
    animate={{ y: [-20, -60], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
    transition={{ duration: 3, repeat: Infinity, delay, ease: "easeOut" }}
    className="absolute text-rose-400 pointer-events-none"
    style={{ left: x, fontSize: size }}
  >
    ❤️
  </motion.div>
)

export default function ProposalCard({ onYesClick }: ProposalCardProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [isHoveringNearNo, setIsHoveringNearNo] = useState(false)
  const [noClickCount, setNoClickCount] = useState(0)
  const [showCuteMessage, setShowCuteMessage] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const noButtonRef = useRef<HTMLButtonElement>(null)

  const cuteMessages = [
    "Nope! Can't catch me! 🐼💨",
    "Too slow! Try again! 🏃‍♂️💨",
    "I'm too quick for you! ⚡",
    "Almost had me! 😜",
    "Keep trying! I believe in you! 💪",
    "You're getting closer! 🎯",
    "Not today! Maybe tomorrow? 😋",
  ]

  const getRandomPosition = useCallback(() => {
    const isMobile = window.innerWidth < 640
    const maxMove = isMobile ? 120 : 200
    return {
      x: (Math.random() - 0.5) * maxMove * 2,
      y: (Math.random() - 0.5) * maxMove,
    }
  }, [])

  const moveNoButton = useCallback(() => {
    setNoButtonPosition(getRandomPosition())
    setNoClickCount(prev => {
      const newCount = prev + 1
      if (newCount % 2 === 0) {
        setShowCuteMessage(true)
        setTimeout(() => setShowCuteMessage(false), 1500)
      }
      return newCount
    })
  }, [getRandomPosition])

  const handlePointerMove = useCallback(
    (e: PointerEvent | TouchEvent | MouseEvent) => {
      const clientX = 'touches' in e ? e.touches[0]?.clientX : (e as PointerEvent).clientX
      const clientY = 'touches' in e ? e.touches[0]?.clientY : (e as PointerEvent).clientY
      
      if (!clientX || !clientY || !noButtonRef.current) return

      const rect = noButtonRef.current.getBoundingClientRect()
      const buttonCenterX = rect.left + rect.width / 2
      const buttonCenterY = rect.top + rect.height / 2
      
      const isMobile = window.innerWidth < 640
      const detectionDistance = isMobile ? 100 : 80
      
      const distance = Math.sqrt(
        Math.pow(clientX - buttonCenterX, 2) +
        Math.pow(clientY - buttonCenterY, 2)
      )

      if (distance < detectionDistance && !isHoveringNearNo) {
        setIsHoveringNearNo(true)
        moveNoButton()
        setTimeout(() => setIsHoveringNearNo(false), 300)
      }
    },
    [isHoveringNearNo, moveNoButton]
  )

  useEffect(() => {
    window.addEventListener('mousemove', handlePointerMove)
    window.addEventListener('touchmove', handlePointerMove as EventListener, { passive: true })
    window.addEventListener('pointermove', handlePointerMove)
    
    return () => {
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('touchmove', handlePointerMove as EventListener)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [handlePointerMove])

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen px-3 py-6 md:px-4 md:py-0"
    >
      <motion.div
        className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-5 md:p-10 w-full max-w-md md:max-w-xl text-center border-4 border-pink-200 relative overflow-hidden"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingHeart x={20} delay={0} size={16} />
          <FloatingHeart x={80} delay={1} size={20} />
          <FloatingHeart x={140} delay={2} size={14} />
          <FloatingHeart x={180} delay={0.5} size={18} />
        </div>

        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl md:text-5xl z-20"
        >
          💝
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl sm:text-3xl md:text-5xl font-['Pacifico'] text-rose-600 mb-4 md:mb-6 drop-shadow-sm leading-tight"
        >
          Pavithra,
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> </span>
          Will you be my Valentine?
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block ml-1 md:ml-2"
          >
            ❤️
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          className="my-4 md:my-6 flex justify-center relative"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <BubuDuduWithFlowers />
          </motion.div>
          
          <motion.div
            className="absolute top-0 right-4 md:right-10"
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0], rotate: [0, 180] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            ✨
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-4 md:left-8"
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0], rotate: [0, -180] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          >
            ✨
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-2 md:gap-3 mb-4 md:mb-6"
        >
          <motion.span
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0 }}
            className="text-2xl md:text-3xl"
          >
            🌸
          </motion.span>
          <motion.span
            animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.4 }}
            className="text-2xl md:text-3xl"
          >
            🌺
          </motion.span>
          <motion.span
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 }}
            className="text-2xl md:text-3xl"
          >
            🌷
          </motion.span>
          <motion.span
            animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1.2 }}
            className="text-2xl md:text-3xl"
          >
            🌹
          </motion.span>
        </motion.div>

        <AnimatePresence>
          {showCuteMessage && (
            <motion.p
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.8 }}
              className="text-sm md:text-base text-rose-500 font-['Dancing_Script'] mb-3 md:mb-4 font-bold"
            >
              {cuteMessages[Math.min(Math.floor(noClickCount / 2), cuteMessages.length - 1)]}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-row items-center justify-center gap-3 md:gap-6 mt-4 md:mt-8"
        >
          <motion.button
            onClick={onYesClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-green-400 via-green-500 to-green-400 text-white rounded-full text-base md:text-xl font-bold shadow-lg active:shadow-green-300/50 min-w-[100px] md:min-w-[140px] touch-manipulation"
          >
            <motion.span
              className="absolute inset-0 rounded-full"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(74, 222, 128, 0.5)', 
                  '0 0 40px rgba(74, 222, 128, 0.9)', 
                  '0 0 20px rgba(74, 222, 128, 0.5)'
                ] 
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="relative z-10 flex items-center justify-center gap-1 md:gap-2">
              <span className="text-lg md:text-xl">💖</span>
              <span>Yes</span>
            </span>
          </motion.button>

          <motion.button
            ref={noButtonRef}
            id="no-button"
            animate={{
              x: noButtonPosition.x,
              y: noButtonPosition.y,
            }}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 15,
            }}
            whileTap={{ scale: 0.9 }}
            onClick={moveNoButton}
            className="px-5 py-3 md:px-8 md:py-4 bg-gradient-to-r from-red-400 via-red-500 to-red-400 text-white rounded-full text-base md:text-xl font-bold shadow-lg opacity-90 active:opacity-100 min-w-[90px] md:min-w-[120px] touch-manipulation"
          >
            <span className="flex items-center justify-center gap-1 md:gap-2">
              <span className="text-lg md:text-xl">💔</span>
              <span>No</span>
            </span>
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-4 md:mt-6 text-xs md:text-sm text-gray-500 font-['Poppins'] px-2"
        >
          The &quot;No&quot; button is very shy... 
          <br className="sm:hidden" />
          try to catch it if you can! 🐻💨
        </motion.p>

        <motion.div
          className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4"
          animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="text-3xl md:text-5xl">🐻</span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
