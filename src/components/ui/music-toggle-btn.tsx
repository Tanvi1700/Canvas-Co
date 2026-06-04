import { motion } from "framer-motion"
import React, { useEffect, useState, useRef } from "react"

export const MusicToggleButton = () => {
  const bars = 5
  
  const getRandomHeights = () => {
    return Array.from({ length: bars }, () => Math.random() * 0.8 + 0.2)
  }

  const [heights, setHeights] = useState(getRandomHeights())
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Using a soft, classical violin track (Mozart Violin Concerto No. 5, II. Adagio)
    const audio = new Audio("https://archive.org/download/100ClassicalMusicMasterpieces/1775%20Mozart%20%2C%20Violin%20Concerto%20No.%205%20in%20A%2C%202nd%20Movement.mp3")
    audio.loop = true
    audio.volume = 0.3 // Soft background volume
    audioRef.current = audio

    // Play music when the user starts scrolling to bypass browser autoplay policies
    const handleScrollPlay = () => {
      if (audioRef.current && audioRef.current.paused && !isPlaying) {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true)
          })
          .catch((err) => {
            console.log("Autoplay scroll trigger blocked until user gesture:", err)
          })
        window.removeEventListener("scroll", handleScrollPlay)
      }
    }

    window.addEventListener("scroll", handleScrollPlay)

    return () => {
      window.removeEventListener("scroll", handleScrollPlay)
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  useEffect(() => {
    if (isPlaying) {
      const waveformIntervalId = setInterval(() => {
        setHeights(getRandomHeights())
      }, 100)

      return () => {
        clearInterval(waveformIntervalId)
      }
    }
    setHeights(Array(bars).fill(0.1))
  }, [isPlaying])

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch((err) => {
          console.error("Audio play failed:", err)
        })
    }
  }

  return (
    <motion.div
      onClick={handleClick}
      key="audio"
      initial={{ padding: "10px 10px" }}
      whileHover={{ padding: "12px 18px" }}
      whileTap={{ padding: "12px 18px" }}
      transition={{ duration: 0.8, bounce: 0.5, type: "spring" }}
      className="bg-primary/10 border border-outline/10 cursor-pointer rounded-full flex items-center justify-center transition-colors hover:bg-primary/20 shrink-0"
      title={isPlaying ? "Mute Background Music" : "Play Background Music"}
    >
      <motion.div
        initial={{ opacity: 0, filter: "blur(4px)" }}
        animate={{
          opacity: 1,
          filter: "blur(0px)",
        }}
        exit={{ opacity: 0, filter: "blur(4px)" }}
        transition={{ type: "spring", bounce: 0.35 }}
        className="flex h-[14px] items-center gap-1 rounded-full justify-center"
      >
        {/* Waveform visualization */}
        {heights.map((height, index) => (
          <motion.div
            key={index}
            className="bg-primary w-[2px] rounded-full"
            initial={{ height: 1 }}
            animate={{
              height: Math.max(3, height * 12),
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 12,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
