'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Layers, Sparkles, ShieldCheck, Cpu, ArrowRight } from 'lucide-react'

const layers = [
  {
    id: 'pericarp',
    number: '01',
    name: 'Outer Pericarp Husk',
    metric: '8.5% Crude Fiber',
    headline: 'Protective fiber barrier resisting 48°C desert climate',
    description: 'The outermost fibrous coating formed by dryland climate adaptation. Unlike refined wheat where the husk is discarded, our stone milling preserves this insoluable fiber shield to sustain colon health and slow down digestion.',
    benefits: ['Lowers glycemic index', 'Rich in insoluble lignins', 'Prevents intestinal inflammation'],
    image: '/images/macro_grain.jpg'
  },
  {
    id: 'aleurone',
    number: '02',
    name: 'Aleurone Matrix',
    metric: '137mg Magnesium',
    headline: 'Enzyme-rich mineral vault protecting seed vitality',
    description: 'A micro-thin cellular layer lying directly beneath the hull. It holds concentrated bioavailable Magnesium, Iron, Zinc, and B-complex vitamins essential for mitochondrial ATP energy production.',
    benefits: ['Supports cardiac rhythm', 'Fights metabolic fatigue', 'Neutralizes blood acidity'],
    image: '/images/grain_linen.jpg'
  },
  {
    id: 'endosperm',
    number: '03',
    name: 'Starchy Endosperm',
    metric: '67% Slow Carbohydrate',
    headline: 'Slow-release complex amylase starch matrix',
    description: 'The dense central core packed with complex carbohydrate polymers. Because of its dense crystalline structure, it breaks down into glucose at a steady rate over 6 hours, eliminating energy crashes.',
    benefits: ['Zero insulin spikes', '6+ hours sustained endurance', 'Naturally gluten-free'],
    image: '/images/flour_bowl.jpg'
  },
  {
    id: 'germ',
    number: '04',
    name: 'Living Germ Core',
    metric: '11.6% Protein + Essential Oils',
    headline: 'Nutrient-rich embryo packed with amino acids',
    description: 'The heart of the Bajra grain containing living plant oils, Vitamin E, and all 9 essential amino acids including methionine and lysine. Stone milling preserves this living core without oxidation.',
    benefits: ['Cellular tissue repair', 'Rich in natural Vitamin E', 'Essential amino acid profile'],
    image: '/images/bajra_sack.jpg'
  }
]

export default function GrainExploration() {
  const [activeLayer, setActiveLayer] = useState(layers[0])

  return (
    <div className="w-full bg-[#1C1814] text-[#FCFBF8] rounded-3xl p-8 sm:p-12 my-8 shadow-2xl overflow-hidden font-sans border border-[#FCFBF8]/10 select-none">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-12 space-y-3">
        <div className="inline-flex items-center space-x-2 bg-[#C7A96B]/20 border border-[#C7A96B]/30 px-3.5 py-1 rounded-full">
          <Sparkles size={12} className="text-[#C7A96B]" />
          <span className="text-[10px] font-mono tracking-widest text-[#C7A96B] uppercase font-bold">
            07 — Anatomy of a Grain
          </span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif text-[#FCFBF8] leading-tight">
          Four layers. Complete human nutrition.
        </h2>
        <p className="text-xs sm:text-sm font-sans text-[#FCFBF8]/70 leading-relaxed font-light">
          Click through each structural seed layer to discover how nature designed Pearl Millet for maximum bio-availability.
        </p>
      </div>

      {/* Main Interactive Anatomy Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#2D241D]/80 p-8 rounded-2xl border border-[#C7A96B]/30 shadow-xl backdrop-blur-md">
        
        {/* Left: High Resolution Macro Photography */}
        <div className="lg:col-span-6 relative aspect-square w-full rounded-xl overflow-hidden border border-[#FCFBF8]/10 shadow-2xl">
          <Image
            src={activeLayer.image}
            alt={activeLayer.name}
            fill
            className="object-cover transition-all duration-700 hover:scale-105"
            sizes="(max-w-720px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814]/80 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <span className="text-4xl font-serif font-bold text-[#C7A96B]">
              {activeLayer.number}
            </span>
            <span className="text-xs font-mono text-[#FCFBF8]/80 bg-[#1C1814]/80 px-3 py-1 rounded-full border border-[#C7A96B]/30">
              {activeLayer.metric}
            </span>
          </div>
        </div>

        {/* Right: Layer Description & Health Benefits */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono text-[#C7A96B] uppercase tracking-wider font-bold">
              Structural Layer {activeLayer.number}
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#FCFBF8] font-bold">
              {activeLayer.name}
            </h3>
            <p className="text-sm font-serif italic text-[#D8C3A5]">
              "{activeLayer.headline}"
            </p>
          </div>

          <p className="text-xs sm:text-sm font-sans text-[#FCFBF8]/80 leading-relaxed font-light">
            {activeLayer.description}
          </p>

          <div className="space-y-2 pt-2 border-t border-[#FCFBF8]/10">
            <span className="text-[10px] font-mono uppercase text-[#C7A96B] font-bold block">
              Key Health Benefits
            </span>
            <div className="space-y-1.5">
              {activeLayer.benefits.map((b, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs font-sans text-[#FCFBF8]/90">
                  <ShieldCheck size={14} className="text-[#C7A96B] shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Layer Selector Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {layers.map((layer) => {
          const isActive = layer.id === activeLayer.id

          return (
            <div
              key={layer.id}
              onClick={() => setActiveLayer(layer)}
              className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border flex flex-col justify-between space-y-4 ${
                isActive 
                  ? 'bg-[#C7A96B] text-[#1C1814] border-[#C7A96B] shadow-lg -translate-y-1 font-bold' 
                  : 'bg-[#2D241D]/60 text-[#FCFBF8] border-[#FCFBF8]/10 hover:border-[#C7A96B]/50 hover:bg-[#2D241D]'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  isActive ? 'bg-[#1C1814] text-[#C7A96B]' : 'bg-[#1C1814]/60 text-[#C7A96B]'
                }`}>
                  {layer.number}
                </span>
                <span className={`text-[10px] font-mono ${isActive ? 'text-[#1C1814]/80' : 'text-[#FCFBF8]/50'}`}>
                  {layer.metric}
                </span>
              </div>

              <h4 className="text-sm font-serif font-bold leading-tight">{layer.name}</h4>
            </div>
          )
        })}
      </div>

    </div>
  )
}
