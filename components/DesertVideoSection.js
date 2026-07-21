'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

export default function DesertVideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef(null)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <section className="relative bg-[#1C1814] overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10 grid grid-cols-1 lg:grid-cols-2 items-end gap-8">
        <div className="space-y-4">
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#C7A96B]">
            Field Film · Hanumangarh · Rajasthan
          </span>
          <h2
            className="font-serif text-[#FCFBF8] leading-none"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}
          >
            The silence and<br />heat of the Thar.
          </h2>
        </div>
        <p className="text-sm font-sans text-[#FCFBF8]/50 leading-relaxed lg:text-right">
          A visual field recording — winter morning mist, traditional stone milling, and the dryland harvest of Hanumangarh.
        </p>
      </div>

      {/* Full-Bleed Video Frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden group cursor-pointer" onClick={togglePlay}>
        <video
          ref={videoRef}
          loop
          muted={isMuted}
          playsInline
          poster="/images/desert_dunes.jpg"
          className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-[1.02]"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-sand-dunes-in-a-desert-41558-large.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814]/80 via-[#1C1814]/10 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1814]/30 to-transparent pointer-events-none" />

        {/* Large centered play button */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-20 h-20 rounded-full bg-[#FCFBF8]/15 backdrop-blur-sm border border-[#FCFBF8]/25 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Play size={28} className="text-[#FCFBF8] ml-1" />
            </div>
          </div>
        )}

        {/* Bottom Controls */}
        <div className="absolute bottom-8 left-8 right-8 z-10 flex justify-between items-end pointer-events-none">
          <div className="space-y-1">
            <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-[#C7A96B]/80 block">
              28.0229° N · 74.2925° E
            </span>
            <span className="text-sm font-serif text-[#FCFBF8]/80">
              Harvest Season — Thar Reserve
            </span>
          </div>

          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              onClick={(e) => { e.stopPropagation(); togglePlay() }}
              className="px-5 py-2.5 rounded-full bg-[#FCFBF8]/10 backdrop-blur-sm text-[#FCFBF8] border border-[#FCFBF8]/20 hover:border-[#C7A96B] text-[10px] font-mono tracking-wider uppercase flex items-center gap-2 transition-all"
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); toggleMute() }}
              className="p-2.5 rounded-full bg-[#1C1814]/60 backdrop-blur-sm text-[#FCFBF8]/60 border border-[#FCFBF8]/15 hover:border-[#C7A96B] transition-all"
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="h-20 bg-gradient-to-b from-[#1C1814] to-[#FCFBF8] pointer-events-none" />
    </section>
  )
}
