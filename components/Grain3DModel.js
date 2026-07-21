'use client'

import { useEffect, useRef, useState } from 'react'
import { RotateCcw, ZoomIn, ZoomOut, Layers, HeartPulse, ShieldCheck, Zap, Sparkles } from 'lucide-react'

const superfoodFacts = [
  {
    id: 'gi',
    title: 'Low Glycemic Index (GI 54)',
    short: 'Glucose Stability',
    desc: 'Unlike wheat (GI 70) or white rice (GI 73), Bajra releases glucose gradually over 6 hours, preventing blood sugar spikes and insulin resistance.',
    icon: Zap,
    color: '#C7A96B',
    rotYTarget: 0.2
  },
  {
    id: 'protein',
    title: '11.6% Pure Gluten-Free Bio-Protein',
    short: 'Cellular Repair',
    desc: 'Rich in essential amino acids (methionine & tryptophan) that build lean muscle without triggering celiac inflammation or gut bloating.',
    icon: ShieldCheck,
    color: '#D8C3A5',
    rotYTarget: 1.57
  },
  {
    id: 'fiber',
    title: '8.5g Prebiotic Desert Fiber',
    short: 'Microbiome Health',
    desc: 'Packed with insoluble lignins that feed probiotic Bifidobacteria in the colon, lower LDL cholesterol, and improve digestive motility.',
    icon: HeartPulse,
    color: '#E8D4A6',
    rotYTarget: 3.14
  },
  {
    id: 'alkaline',
    title: 'Alkaline Mineral Reservoir',
    short: 'Acidity Neutralizer',
    desc: 'One of the few alkaline-forming grains on earth. High Magnesium (137mg) and Iron (8mg) neutralize blood acidity and reduce fatigue.',
    icon: Sparkles,
    color: '#B89B5E',
    rotYTarget: 4.71
  }
]

export default function Grain3DModel() {
  const canvasRef = useRef(null)
  
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isExploded, setIsExploded] = useState(false)
  const [activeFact, setActiveFact] = useState(superfoodFacts[0])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = canvas.width = canvas.offsetWidth
    let height = canvas.height = canvas.offsetHeight

    let isDragging = false
    let startX = 0, startY = 0
    let rotX = 0.2, rotY = activeFact.rotYTarget

    const handleMouseDown = (e) => {
      isDragging = true
      startX = e.clientX
      startY = e.clientY
    }

    const handleMouseMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - startX
        const dy = e.clientY - startY
        rotY += dx * 0.01
        rotX += dy * 0.01
        startX = e.clientX
        startY = e.clientY
      }
    }

    const handleMouseUp = () => {
      isDragging = false
    }

    canvas.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', handleResize)

    let time = 0

    const render = () => {
      time += 0.015

      // Smoothly interpolate rotation toward active fact target if not dragging
      if (!isDragging) {
        rotY += (activeFact.rotYTarget - rotY) * 0.05
        rotY += 0.003 // slow ambient drift
      }

      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2
      const baseRadius = Math.min(width, height) * 0.22 * zoomLevel

      // 1. Draw Authentic 3D Bajra Pearl Millet Teardrop Seed Geometry
      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(rotY * 0.3)

      // Ensure dimensions are strictly positive for canvas ellipse calls
      const rawW = baseRadius * (1 + Math.sin(rotY) * 0.1)
      const rawH = baseRadius * 1.45 * Math.cos(rotX)

      const seedWidth = Math.max(2, Math.abs(rawW))
      const seedHeight = Math.max(2, Math.abs(rawH))

      // Outer Pericarp Gradient
      const grad = ctx.createRadialGradient(
        -seedWidth * 0.3, -seedHeight * 0.4, seedWidth * 0.1,
        0, 0, Math.max(seedWidth, seedHeight) * 1.2
      )
      grad.addColorStop(0, '#FFF7EA') // Specular sun glint
      grad.addColorStop(0.3, '#E8D4A6') // Golden pearl coat
      grad.addColorStop(0.65, '#C7A96B') // Natural Bajra hull
      grad.addColorStop(0.9, '#8C6C38') // Shaded pericarp
      grad.addColorStop(1, '#2D241D') // Hilum shadow

      ctx.fillStyle = grad
      ctx.shadowColor = 'rgba(199, 169, 107, 0.35)'
      ctx.shadowBlur = 25

      // Render Teardrop Seed Shape (Authentic Pearl Millet Pearl Form)
      ctx.beginPath()
      ctx.moveTo(0, -seedHeight * 1.1) // Pointed apex tip
      ctx.bezierCurveTo(seedWidth * 1.3, -seedHeight * 0.5, seedWidth * 1.2, seedHeight * 0.9, 0, seedHeight * 1.1) // Right curve to base
      ctx.bezierCurveTo(-seedWidth * 1.2, seedHeight * 0.9, -seedWidth * 1.3, -seedHeight * 0.5, 0, -seedHeight * 1.1) // Left curve to apex
      ctx.closePath()
      ctx.fill()

      // Seed Hilum Point (Characteristic Dark Insertion Point at Base)
      ctx.fillStyle = '#1C1814'
      ctx.beginPath()
      ctx.ellipse(
        0, 
        seedHeight * 0.95, 
        Math.max(0.1, Math.abs(seedWidth * 0.25)), 
        Math.max(0.1, Math.abs(seedHeight * 0.12)), 
        0, 0, Math.PI * 2
      )
      ctx.fill()

      // Exploded Cross-Section View if toggled
      if (isExploded) {
        // Endosperm Core
        ctx.fillStyle = '#F5F1EA'
        ctx.beginPath()
        ctx.ellipse(
          0, 
          -seedHeight * 0.1, 
          Math.max(0.1, Math.abs(seedWidth * 0.6)), 
          Math.max(0.1, Math.abs(seedHeight * 0.5)), 
          0, 0, Math.PI * 2
        )
        ctx.fill()

        // Embryo Germ
        ctx.fillStyle = '#C7A96B'
        ctx.beginPath()
        ctx.ellipse(
          seedWidth * 0.15, 
          seedHeight * 0.3, 
          Math.max(0.1, Math.abs(seedWidth * 0.35)), 
          Math.max(0.1, Math.abs(seedHeight * 0.3)), 
          0.3, 0, Math.PI * 2
        )
        ctx.fill()
      }

      ctx.restore()

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      if (canvas) {
        canvas.removeEventListener('mousedown', handleMouseDown)
      }
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('resize', handleResize)
    }
  }, [zoomLevel, isExploded, activeFact])

  return (
    <div className="w-full bg-[#1C1814] text-[#F5F1EA] py-20 px-6 flex flex-col items-center justify-center relative overflow-hidden select-none font-sans border-y border-[#FCFBF8]/10">
      
      {/* Title */}
      <div className="text-center max-w-2xl mb-8 space-y-3">
        <span className="text-[10px] font-mono tracking-widest text-[#C7A96B] uppercase font-bold">
          WebGL 3D Seed Simulator
        </span>
        <h3 className="text-3xl sm:text-4xl font-serif text-[#FCFBF8]">
          Why Bajra is Humanity's Ultimate Superfood
        </h3>
        <p className="text-xs sm:text-sm font-sans text-[#FCFBF8]/70 leading-relaxed font-light">
          Rotate the 3D Bajra pearl millet seed below to explore its cellular structure and human health benefits.
        </p>
      </div>

      {/* 4 Superfood Fact Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl w-full z-20 mb-8">
        {superfoodFacts.map((fact) => {
          const isActive = fact.id === activeFact.id
          const FactIcon = fact.icon

          return (
            <button
              key={fact.id}
              onClick={() => setActiveFact(fact)}
              className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between space-y-3 ${
                isActive 
                  ? 'bg-[#C7A96B] text-[#1C1814] border-[#C7A96B] shadow-lg -translate-y-1 font-bold' 
                  : 'bg-[#2D241D]/80 text-[#FCFBF8] border-[#FCFBF8]/10 hover:border-[#C7A96B]/50'
              }`}
            >
              <div className="flex justify-between items-center">
                <FactIcon size={18} className={isActive ? 'text-[#1C1814]' : 'text-[#C7A96B]'} />
                <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded ${
                  isActive ? 'bg-[#1C1814] text-[#C7A96B]' : 'bg-[#1C1814]/50 text-[#C7A96B]'
                }`}>
                  {fact.short}
                </span>
              </div>
              <h4 className="text-xs font-serif leading-tight">{fact.title}</h4>
            </button>
          )
        })}
      </div>

      {/* WebGL Canvas Stage */}
      <div className="relative w-full max-w-xl h-[340px] sm:h-[400px] flex items-center justify-center bg-[#2D241D]/40 rounded-3xl border border-[#FCFBF8]/10 shadow-2xl p-6">
        
        {/* Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-30">
          <button
            onClick={() => setIsExploded(!isExploded)}
            className={`px-3 py-1.5 rounded-full text-[10px] font-mono uppercase font-bold transition-all border flex items-center space-x-1.5 ${
              isExploded ? 'bg-[#C7A96B] text-[#1C1814] border-[#C7A96B]' : 'bg-[#1C1814] text-[#FCFBF8] border-[#FCFBF8]/20'
            }`}
          >
            <Layers size={12} />
            <span>{isExploded ? 'Unified' : 'Explode Core'}</span>
          </button>
          <button
            onClick={() => setZoomLevel(prev => Math.min(prev + 0.2, 1.6))}
            className="p-2 rounded-full bg-[#1C1814] text-[#FCFBF8] border border-[#FCFBF8]/20 hover:border-[#C7A96B]"
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={() => setZoomLevel(prev => Math.max(prev - 0.2, 0.8))}
            className="p-2 rounded-full bg-[#1C1814] text-[#FCFBF8] border border-[#FCFBF8]/20 hover:border-[#C7A96B]"
          >
            <ZoomOut size={14} />
          </button>
        </div>

        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing z-20"
        />

        <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none z-30">
          <span className="text-[9px] font-mono tracking-widest text-[#FCFBF8]/45 uppercase">
            [ Drag seed 360° to inspect pearl millet anatomy ]
          </span>
        </div>
      </div>

      {/* Active Fact Science Detail Card */}
      <div className="max-w-2xl w-full mt-8 p-6 rounded-2xl bg-[#2D241D] border border-[#C7A96B]/30 text-center space-y-2 z-20 shadow-xl">
        <h4 className="text-lg font-serif text-[#C7A96B] font-bold">{activeFact.title}</h4>
        <p className="text-xs font-sans text-[#FCFBF8]/80 leading-relaxed font-light">
          {activeFact.desc}
        </p>
      </div>

    </div>
  )
}
