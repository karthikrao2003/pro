import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa'
import FloatingHearts from './FloatingHearts'
import ProposalCard from './ProposalCard'
import CelebrationScreen from './CelebrationScreen'
import HeartCursorTrail from './HeartCursorTrail'
import './App.css'

function App() {
  const [showCelebration, setShowCelebration] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)

  const handleYesClick = () => {
    setShowCelebration(true)
  }

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff6b9d' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating hearts background - fewer on mobile */}
      <FloatingHearts count={window.innerWidth < 640 ? 12 : 20} />

      {/* Heart cursor trail - disabled on mobile for performance */}
      {window.innerWidth >= 640 && <HeartCursorTrail />}

      {/* Music toggle button - larger touch target on mobile */}
      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed top-3 right-3 md:top-4 md:right-4 z-50 p-3 md:p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg text-rose-500 hover:bg-white transition-colors touch-manipulation"
      >
        {isMusicPlaying ? <FaVolumeUp size={20} className="md:w-6 md:h-6" /> : <FaVolumeMute size={20} className="md:w-6 md:h-6" />}
      </motion.button>

      {/* Hidden audio element for background music */}
      <audio
        autoPlay={isMusicPlaying}
        loop
        muted={!isMusicPlaying}
        className="hidden"
      >
        <source src="https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3" type="audio/mpeg" />
      </audio>

      {/* Main content */}
      <AnimatePresence mode="wait">
        {!showCelebration ? (
          <ProposalCard key="proposal" onYesClick={handleYesClick} />
        ) : (
          <CelebrationScreen key="celebration" show={showCelebration} />
        )}
      </AnimatePresence>

      {/* Decorative corner elements - mobile optimized */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-2 left-2 md:bottom-4 md:left-4 text-4xl md:text-6xl z-20"
      >
        🌸
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7 }}
        className="fixed bottom-2 right-2 md:bottom-4 md:right-4 text-4xl md:text-6xl z-20"
      >
        🌺
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="fixed top-14 left-2 md:top-4 md:left-4 text-3xl md:text-5xl z-20"
      >
        💕
      </motion.div>
    </div>
  )
}

export default App
