'use client'

import { X, HelpCircle, Mail, FileText, BookOpen } from 'lucide-react'

export default function FooterModal({ isOpen, modalContent, onClose }) {
  if (!isOpen || !modalContent) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1814]/80 backdrop-blur-md font-sans">
      <div className="w-full max-w-2xl bg-[#FCFBF8] border border-[#2D241D]/10 rounded-2xl p-8 shadow-2xl relative animate-fade-in max-h-[85vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-[#2D241D]/50 hover:text-[#2D241D] transition-colors"
        >
          <X size={22} />
        </button>

        {/* Dynamic Modal Content based on title */}
        {modalContent === 'faqs' && (
          <div className="space-y-6">
            <div className="border-b border-[#2D241D]/10 pb-4 flex items-center space-x-3">
              <HelpCircle size={24} className="text-[#C7A96B]" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7A96B] font-bold">Information</span>
                <h3 className="text-2xl font-serif text-[#2D241D] font-bold">Frequently Asked Questions</h3>
              </div>
            </div>

            <div className="space-y-5 text-xs text-[#2D241D]/80 leading-relaxed">
              <div>
                <h4 className="font-serif text-sm font-bold text-[#2D241D] mb-1">What makes Thar Reserve Bajra different from store-bought millets?</h4>
                <p>Thar Reserve Bajra is grown exclusively in the Hanumangarh belt of Rajasthan under 48°C dryland heat with zero artificial irrigation. It is cold-milled between natural Emery stones, preserving all natural seed oils and B-vitamins without chemical fortification.</p>
              </div>

              <div>
                <h4 className="font-serif text-sm font-bold text-[#2D241D] mb-1">How fast is product delivery across India?</h4>
                <p>We stone-mill orders in small batches and ship directly from Rajasthan via express courier. Delivery typically takes 2 to 4 business days to any major metro across India.</p>
              </div>

              <div>
                <h4 className="font-serif text-sm font-bold text-[#2D241D] mb-1">How should I store stone-ground flour?</h4>
                <p>Because our flour contains no artificial preservatives or anti-caking agents, store it in a cool, dry place inside an airtight glass or ceramic jar. Consume within 60 days of milling for peak flavor.</p>
              </div>
            </div>
          </div>
        )}

        {modalContent === 'contact' && (
          <div className="space-y-6">
            <div className="border-b border-[#2D241D]/10 pb-4 flex items-center space-x-3">
              <Mail size={24} className="text-[#C7A96B]" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7A96B] font-bold">Direct Assistance</span>
                <h3 className="text-2xl font-serif text-[#2D241D] font-bold">Contact Our Desk</h3>
              </div>
            </div>

            <div className="space-y-4 text-xs font-sans text-[#2D241D]/80">
              <p className="leading-relaxed">
                Have questions about single-origin harvests or bulk order allocations? Reach out directly to Prem Kumar's desk in Hanumangarh.
              </p>

              <div className="p-4 bg-[#F6F2EB] rounded-xl border border-[#2D241D]/5 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#2D241D]/60 font-mono">Email Inquiry:</span>
                  <span className="font-mono font-bold text-[#2D241D]">hello@tharreserve.in</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#2D241D]/60 font-mono">Hanumangarh Desk:</span>
                  <span className="font-mono text-[#2D241D]">+91 98765 43210</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#2D241D]/60 font-mono">Harvest Location:</span>
                  <span className="font-mono text-[#2D241D]">Hanumangarh Belt · 29.6°N, Rajasthan</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {modalContent === 'journal' && (
          <div className="space-y-6">
            <div className="border-b border-[#2D241D]/10 pb-4 flex items-center space-x-3">
              <BookOpen size={24} className="text-[#C7A96B]" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7A96B] font-bold">Dispatches</span>
                <h3 className="text-2xl font-serif text-[#2D241D] font-bold">The Field Journal</h3>
              </div>
            </div>

            <div className="space-y-4 text-xs font-sans text-[#2D241D]/80">
              <div className="p-4 bg-[#F6F2EB]/50 rounded-xl border border-[#2D241D]/5 space-y-1">
                <span className="text-[9px] font-mono text-[#C7A96B] uppercase font-bold">Entry 012 · Hanumangarh Harvest</span>
                <h4 className="font-serif text-base font-bold text-[#2D241D]">Why Summer Heat Concentrates Seed Energy</h4>
                <p className="text-[#2D241D]/70 leading-relaxed mt-1">
                  In extreme desert temperatures reaching 48°C, the Bajra plant slows its moisture evaporation, depositing concentrated complex carbohydrates and minerals into the seed germ.
                </p>
              </div>

              <div className="p-4 bg-[#F6F2EB]/50 rounded-xl border border-[#2D241D]/5 space-y-1">
                <span className="text-[9px] font-mono text-[#C7A96B] uppercase font-bold">Entry 009 · Stone Milling</span>
                <h4 className="font-serif text-base font-bold text-[#2D241D]">The Physics of Cold Emery Grinding</h4>
                <p className="text-[#2D241D]/70 leading-relaxed mt-1">
                  Modern roller mills run at 1200 RPM, scorching wheat enzymes. Our Emery stones turn at 180 RPM, ensuring cold milling under 38°C.
                </p>
              </div>
            </div>
          </div>
        )}

        {modalContent === 'terms' && (
          <div className="space-y-6">
            <div className="border-b border-[#2D241D]/10 pb-4 flex items-center space-x-3">
              <FileText size={24} className="text-[#C7A96B]" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7A96B] font-bold">Legal Guarantee</span>
                <h3 className="text-2xl font-serif text-[#2D241D] font-bold">Terms of Delivery & Service</h3>
              </div>
            </div>

            <div className="space-y-3 text-xs font-sans text-[#2D241D]/80 leading-relaxed">
              <p>1. <strong>Single-Origin Guarantee</strong>: Every packet sold under Thar Reserve is sourced 100% from certified dryland farms in Hanumangarh, Rajasthan.</p>
              <p>2. <strong>Express Dispatch</strong>: All product orders are stone-milled to order and dispatched within 24 hours of confirmation.</p>
              <p>3. <strong>Freshness Assurance</strong>: If any package arrives damaged or unsealed, our desk will issue an immediate replacement at zero cost.</p>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-[#2D241D]/10 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full text-xs font-sans font-bold uppercase tracking-widest bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  )
}
