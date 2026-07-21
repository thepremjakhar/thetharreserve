'use client'

const items = [
  'Single Origin · Hanumangarh, Rajasthan',
  'Harvested Once Each Winter',
  'Cold Stone-Milled to Order',
  'Zero Canal Irrigation',
  'Stone-Cleaned · Never Chemically Polished',
  'Express Dispatch Across India · 2–4 Days',
  '28.0229° N · 74.2925° E',
  'Small Batch Production · Traceable Harvest',
]

export default function MarqueeTicker({ dark = false }) {
  const doubled = [...items, ...items]

  return (
    <div className={`w-full py-4 border-y overflow-hidden ${
      dark
        ? 'bg-[#1C1814] border-[#FCFBF8]/8 text-[#FCFBF8]/50'
        : 'bg-[#F0EBE1] border-[#1C1814]/8 text-[#1C1814]/60'
    }`}>
      <div className="animate-marquee whitespace-nowrap">
        {doubled.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-3 text-[10px] font-mono tracking-[0.22em] uppercase">
            <span>{item}</span>
            <span className={`inline-block w-1 h-1 rounded-full ${dark ? 'bg-[#C7A96B]/50' : 'bg-[#C7A96B]'}`} />
          </span>
        ))}
      </div>
    </div>
  )
}
