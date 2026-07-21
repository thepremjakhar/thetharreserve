'use client'

import { useState } from 'react'
import Image from 'next/image'

const milestones = [
  {
    season: 'June – August',
    phase: 'Sowing',
    code: 'HAR-01',
    headline: 'Seed meets desert.',
    body: `Native seed strains—passed down through three generations of the Kumar family—are sown in Hanumangarh's mineral-dense sandy loam as the monsoon approaches.`,
    image: '/images/prem_kumar_field.jpg',
    stat: 'Zero canal irrigation',
  },
  {
    season: 'August – October',
    phase: 'Growing',
    code: 'HAR-02',
    headline: 'Root deeper than rain.',
    body: 'Without canal water, roots extend two to three meters into the earth seeking ancient mineral springs. What survives 48°C heat emerges with extraordinary nutritional density.',
    image: '/images/desert_dunes.jpg',
    stat: '48°C growing heat',
  },
  {
    season: 'October – November',
    phase: 'Harvest',
    code: 'HAR-03',
    headline: 'Once a year. By hand.',
    body: 'The winter harvest is a single event. Families cut stalks at dawn when dew keeps the grain intact. Each batch is coded and dated at the field level.',
    image: '/images/oxen_farmer.jpg',
    stat: 'Single annual harvest',
  },
  {
    season: 'November',
    phase: 'Cleaning',
    code: 'HAR-04',
    headline: 'Wind cleans what hands cannot.',
    body: 'Traditional solar winnowing separates the chaff using natural desert wind. No washing. No chemical treatment. The pericarp seed oils remain fully intact.',
    image: '/images/grain_linen.jpg',
    stat: 'Zero chemical treatment',
  },
  {
    season: 'November – December',
    phase: 'Stone Milling',
    code: 'HAR-05',
    headline: 'Cold. Slow. Alive.',
    body: 'Natural Emery millstones turn at 42 RPM—just fast enough to mill, slow enough to keep heat below 38°C. Vitamin B, E, and native enzymes remain biologically intact.',
    image: '/images/milling_process.jpg',
    stat: 'Under 38°C milling temp',
  },
  {
    season: 'December – Dispatch',
    phase: 'Packaging',
    code: 'HAR-06',
    headline: 'Sealed the same day.',
    body: 'Flour is packed within 4 hours of milling in unbleached kraft and breathable linen. Every pouch carries its batch harvest code—traceable to a specific field and date.',
    image: '/images/linen_packing.jpg',
    stat: 'Packed within 4 hours',
  },
]

export default function ProvenanceTimeline() {
  const [active, setActive] = useState(0)
  const current = milestones[active]

  return (
    <section id="provenance" className="py-24 lg:py-36 bg-[#1C1814] text-[#FCFBF8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div className="space-y-4">
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#C7A96B]">
              Harvest Provenance · Traceable Origin
            </span>
            <h2 className="font-serif text-[#FCFBF8] leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}>
              From a single<br />field in the Thar.
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-sm font-sans text-[#FCFBF8]/50 leading-relaxed max-w-sm">
              Every batch of The Thar Reserve is traceable to a specific harvest event, field location, and milling date.
              Luxury buyers deserve evidence, not promises.
            </p>
          </div>
        </div>

        {/* Main Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">

          {/* Image */}
          <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden img-zoom-wrap">
            {milestones.map((m, idx) => (
              <div
                key={m.code}
                className={`absolute inset-0 transition-all duration-1000 ${idx === active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              >
                <Image
                  src={m.image}
                  alt={m.phase}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814]/60 via-transparent to-transparent" />
              </div>
            ))}

            {/* Batch code overlay */}
            <div className="absolute bottom-6 left-6 z-10">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#FCFBF8]/60 bg-[#1C1814]/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                {current.code} · {current.season}
              </span>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#C7A96B] block mb-3">
                Phase {String(active + 1).padStart(2, '0')} of 06 · {current.phase}
              </span>
              <h3
                className="font-serif text-[#FCFBF8] leading-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', letterSpacing: '-0.02em' }}
              >
                {current.headline}
              </h3>
              <p className="text-sm font-sans text-[#FCFBF8]/65 leading-relaxed">
                {current.body}
              </p>
            </div>

            <div className="flex items-center gap-3 py-4 border-t border-[#FCFBF8]/10">
              <div className="w-8 h-8 rounded-full border border-[#C7A96B]/40 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#C7A96B]" />
              </div>
              <span className="text-xs font-mono tracking-[0.15em] uppercase text-[#C7A96B]">
                {current.stat}
              </span>
            </div>

            {/* Progress */}
            <div className="flex gap-1">
              {milestones.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-0.5 flex-1 rounded-full transition-all duration-500 cursor-pointer ${
                    idx <= active ? 'bg-[#C7A96B]' : 'bg-[#FCFBF8]/15'
                  }`}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 6-Step Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {milestones.map((m, idx) => (
            <button
              key={m.code}
              onClick={() => setActive(idx)}
              className={`text-left p-4 rounded-xl border transition-all duration-300 group ${
                idx === active
                  ? 'bg-[#C7A96B] border-[#C7A96B] text-[#1C1814]'
                  : 'bg-[#2D241D]/80 border-[#FCFBF8]/8 text-[#FCFBF8] hover:border-[#C7A96B]/40'
              }`}
            >
              <span className={`text-[9px] font-mono tracking-[0.2em] uppercase block mb-2 ${idx === active ? 'text-[#1C1814]/60' : 'text-[#C7A96B]'}`}>
                {m.code}
              </span>
              <span className="text-xs font-sans font-bold block leading-tight">
                {m.phase}
              </span>
              <span className={`text-[9px] font-mono block mt-1 ${idx === active ? 'text-[#1C1814]/50' : 'text-[#FCFBF8]/40'}`}>
                {m.season.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  )
}
