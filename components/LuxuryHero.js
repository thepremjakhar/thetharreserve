'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function LuxuryHero({ onDiscoverClick }) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  const [currentMouse, setCurrentMouse] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const rafRef = useRef(null)
  const targetRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Fade in on mount
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window
      targetRef.current = {
        x: (e.clientX - innerWidth / 2) * 0.018,
        y: (e.clientY - innerHeight / 2) * 0.018,
      }
    }

    // Smooth spring-damped parallax via rAF
    const animate = () => {
      setMouseOffset(prev => ({
        x: prev.x + (targetRef.current.x - prev.x) * 0.07,
        y: prev.y + (targetRef.current.y - prev.y) * 0.07,
      }))
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#1C1814]"
    >
      {/* Full-Bleed Background Image with Dark Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/desert_dunes.jpg"
          alt="Golden hour Thar Desert dunes, Rajasthan"
          fill
          className="object-cover object-center opacity-50"
          priority
          sizes="100vw"
        />
        {/* Layered cinematic overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1814]/60 via-[#1C1814]/30 to-[#1C1814]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1814]/50 via-transparent to-[#1C1814]/50" />
      </div>

      {/* Grain texture overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px'
        }}
      />

      {/* Top-left Coordinates (Hanumangarh) */}
      <div
        className={`absolute top-32 left-6 lg:left-12 z-20 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ transitionDelay: '1.2s' }}
      >
        <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#C7A96B]/70">
          28.0229° N · 74.2925° E
        </span>
        <br />
        <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#FCFBF8]/30">
          Hanumangarh · Rajasthan · India
        </span>
      </div>

      {/* Top-right Season Tag */}
      <div
        className={`absolute top-32 right-6 lg:right-12 z-20 text-right transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ transitionDelay: '1.2s' }}
      >
        <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#FCFBF8]/30">
          Winter Harvest
        </span>
        <br />
        <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#C7A96B]/70">
          Single Origin · 2024–25
        </span>
      </div>

      {/* Central Editorial Content with Mouse Parallax */}
      <div
        className="relative z-20 text-center px-6 max-w-6xl mx-auto"
        style={{
          transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
          transition: 'transform 0.05s linear',
          willChange: 'transform',
        }}
      >
        {/* Small badge label */}
        <div
          className={`inline-flex items-center space-x-2 mb-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0.3s' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7A96B] animate-pulse-glow" />
          <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-[#FCFBF8]/60">
            The Thar Reserve
          </span>
        </div>

        {/* Iconic Headline */}
        <h1
          className={`font-serif text-[#FCFBF8] font-light leading-[0.92] text-balance transition-all duration-1200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          style={{
            fontSize: 'clamp(4rem, 10vw, 11rem)',
            letterSpacing: '-0.03em',
            transitionDelay: '0.5s',
          }}
        >
          Desert Raised.<br />
          <em style={{ fontStyle: 'italic', color: '#C7A96B' }}>Exceptionally</em>{' '}
          Refined.
        </h1>

        {/* Divider */}
        <div
          className={`flex items-center justify-center mt-10 mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: '0.9s' }}
        >
          <div className="w-12 h-px bg-[#C7A96B]/40" />
          <span className="mx-4 text-[10px] font-mono tracking-[0.25em] uppercase text-[#FCFBF8]/40">
            Pearl Millet
          </span>
          <div className="w-12 h-px bg-[#C7A96B]/40" />
        </div>

        {/* Subheading */}
        <p
          className={`font-serif text-[#FCFBF8]/75 font-light leading-relaxed max-w-xl mx-auto transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{
            fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
            transitionDelay: '0.8s',
          }}
        >
          Single-origin Bajra from Rajasthan's oldest growing lands.
        </p>

        {/* CTA Button */}
        <div
          className={`mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '1s' }}
        >
          <button
            onClick={onDiscoverClick}
            className="group inline-flex items-center gap-3 px-10 py-4 rounded-full text-[10px] font-mono tracking-[0.25em] uppercase font-bold bg-[#FCFBF8] text-[#1C1814] hover:bg-[#C7A96B] hover:text-[#1C1814] transition-all duration-500 shadow-2xl"
          >
            <span>Discover The Reserve</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '1.4s' }}
      >
        <span className="text-[9px] font-mono tracking-[0.28em] uppercase text-[#FCFBF8]/30">
          Scroll to explore
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#C7A96B]/50 to-transparent animate-scroll-bob" />
      </div>

      {/* Bottom edge fade to cream — smooth section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-10 bg-gradient-to-t from-[#FCFBF8] to-transparent pointer-events-none" />
    </section>
  )
}
