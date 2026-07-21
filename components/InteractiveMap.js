'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Landmark, Sparkles, Filter, Cpu, ShieldCheck, Home } from 'lucide-react'

const steps = [
  {
    id: '01',
    name: 'Farm Harvest',
    subtitle: 'Hanumangarh drylands, Rajasthan',
    desc: 'Sown in rich desert soils where winter mists and 48°C heat concentrate native seed minerals.',
    icon: Landmark,
    image: '/images/prem_kumar_field.jpg',
    detail: 'Grown naturally in the Hanumangarh belt using native seed strains passed down through generations. Zero canal irrigation.'
  },
  {
    id: '02',
    name: 'Solar Winnowing',
    subtitle: 'Traditional air cleaning',
    desc: 'Solar air-separated and stone dusted without washing away native seed oils.',
    icon: Sparkles,
    image: '/images/grain_linen.jpg',
    detail: 'Traditional wind winnowing separates light chaff while leaving the fiber-dense outer pericarp intact.'
  },
  {
    id: '03',
    name: 'Hand Selection',
    subtitle: 'Density-graded seeds',
    desc: 'Hand-sorted by weight and color, retaining only plump golden seeds.',
    icon: Filter,
    image: '/images/bajra_product_box.jpg',
    detail: 'Artisans grade every batch on density tables, discarding light seeds to guarantee high complex starch yield.'
  },
  {
    id: '04',
    name: 'Stone Milling',
    subtitle: 'Cold Emery stone grinding',
    desc: 'Cold-milled between natural Emery stones under 38°C to preserve vitamin B & E.',
    icon: Cpu,
    image: '/images/milling_process.jpg',
    detail: 'Our slow-turning Emery stones mill at low RPM, preventing heat buildup that destroys natural seed enzymes.'
  },
  {
    id: '05',
    name: 'Linen Packaging',
    subtitle: 'Breathable small batch',
    desc: 'Hand-packed in breathable unbleached kraft paper & linen pouches.',
    icon: ShieldCheck,
    image: '/images/linen_packing.jpg',
    detail: 'Batches are sealed immediately after milling in eco-friendly linen pouches, protecting against moisture.'
  },
  {
    id: '06',
    name: 'Direct Delivery',
    subtitle: 'Express dispatched',
    desc: 'Dispatched directly from Rajasthan to your doorstep in 2–4 days.',
    icon: Home,
    image: '/images/cookies_product_box.jpg',
    detail: 'Shipped fresh across India with real-time tracking, bringing centuries of desert heritage direct to your meal.'
  }
]

export default function InteractiveMap() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const current = steps[activeStep]
  const IconComponent = current.icon

  return (
    <div className="w-full bg-[#FCFBF8] border border-[#2D241D]/10 rounded-3xl p-6 lg:p-12 my-8 shadow-md font-sans select-none overflow-hidden">
      
      {/* Header */}
      <div className="max-w-2xl mb-10 space-y-2">
        <span className="text-[10px] font-mono tracking-widest text-[#C7A96B] uppercase font-bold">
          03 — The Journey
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#2D241D]">
          From a single field in the Thar, to your table.
        </h2>
      </div>

      {/* Main Active Stage */}
      <div className="relative w-full rounded-2xl overflow-hidden min-h-[300px] sm:min-h-[360px] bg-[#1C1814] text-[#FCFBF8] p-8 sm:p-12 flex flex-col justify-between border border-[#2D241D]/20 shadow-xl mb-10">
        
        {/* Low Opacity Background Photography */}
        {steps.map((step, idx) => (
          <div
            key={step.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === activeStep ? 'opacity-30 scale-105' : 'opacity-0 pointer-events-none'
            }`}
          >
            <Image
              src={step.image}
              alt={step.name}
              fill
              className="object-cover transition-transform duration-1000"
              sizes="100vw"
              priority={idx === 0}
            />
          </div>
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1814]/90 via-[#1C1814]/60 to-[#1C1814]/80 z-10"></div>

        {/* Stage Content */}
        <div className="relative z-20 flex justify-between items-start">
          <span className="text-4xl font-serif font-light text-[#D8C3A5]/50">
            {current.id} / 06
          </span>
        </div>

        <div className="relative z-20 max-w-xl space-y-3 mt-6 sm:mt-0">
          <div className="flex items-center space-x-3 text-[#C7A96B]">
            <IconComponent size={24} />
            <span className="text-xs font-mono uppercase tracking-widest font-bold">{current.subtitle}</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-serif text-[#FCFBF8] font-bold">
            {current.id} — {current.name}
          </h3>
          <p className="text-sm font-sans text-[#FCFBF8]/80 leading-relaxed font-light">
            {current.detail}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="relative z-20 w-full bg-[#FCFBF8]/10 rounded-full h-1 mt-6 overflow-hidden">
          <div 
            className="h-full bg-[#C7A96B] transition-all duration-500 rounded-full"
            style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* 6 Step Selector Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        {steps.map((step, idx) => {
          const isActive = idx === activeStep
          const StepIcon = step.icon

          return (
            <div
              key={step.id}
              onClick={() => setActiveStep(idx)}
              className={`relative rounded-xl overflow-hidden cursor-pointer p-4 border transition-all duration-300 flex flex-col justify-between space-y-4 min-h-[140px] ${
                isActive 
                  ? 'bg-[#2D241D] text-[#FCFBF8] border-[#2D241D] ring-2 ring-[#C7A96B] shadow-md -translate-y-1' 
                  : 'bg-[#F6F2EB]/60 text-[#2D241D] border-[#2D241D]/10 hover:bg-[#F6F2EB]'
              }`}
            >
              {/* Card Background Image */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${isActive ? 'opacity-20' : 'opacity-10'}`}>
                <Image src={step.image} alt={step.name} fill className="object-cover" />
              </div>

              <div className="relative z-10 flex justify-between items-start">
                <span className="text-xs font-mono font-bold text-[#C7A96B]">
                  {step.id}
                </span>
                <StepIcon size={16} className={isActive ? 'text-[#C7A96B]' : 'text-[#2D241D]/40'} />
              </div>

              <div className="relative z-10 space-y-1">
                <h4 className="text-sm font-serif font-bold leading-tight">{step.name}</h4>
                <p className={`text-[10px] font-sans truncate ${isActive ? 'text-[#FCFBF8]/70' : 'text-[#2D241D]/60'}`}>
                  {step.subtitle}
                </p>
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}
