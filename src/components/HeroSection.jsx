import React from 'react';
import {
  Clock,
  Wifi,
  QrCode,
  ArrowRight,
  CalendarCheck,
  MapPin,
  Sparkles,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import { HeroLoungeIllustration } from './ArtIllustrations';

export default function HeroSection({
  activeMode,
  onOrderClick,
  onBookPodClick,
  onJumpInvestor,
}) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-[#3C2A21]/10"
    >
      {/* Subtle warm radial background accent */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C8A27A 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #3C2A21 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Contextual Mode Indicator Ribbon */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 bg-white/90 border border-[#3C2A21]/10 rounded-2xl px-4 py-2.5 shadow-warm-sm">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#3C2A21]">
            <MapPin className="w-4 h-4 text-[#C8A27A] shrink-0" />
            <span>
              <strong>Colombo 07 Flagship:</strong> No. 142, Colombo Academic Hub Zone, Sri Lanka
            </span>
          </div>
          <button
            type="button"
            onClick={onJumpInvestor}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3C2A21] hover:text-[#A67E56] transition-colors"
          >
            <TrendingUp className="w-3.5 h-3.5 text-[#C8A27A]" />
            <span>
              {activeMode === 'investor'
                ? 'Viewing Hybrid Platform · Jump to Investor Deck ↓'
                : 'IS 3109 Digital Innovation Pitch · Jump to Business Plan & Financials →'}
            </span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3C2A21] text-[#FAF7F2] text-xs font-bold tracking-wide shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A27A]" />
              <span>DIGITAL-FIRST COFFEE LOUNGE &amp; SMART BOOKSTORE</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#3C2A21] leading-[1.08] tracking-tight">
              Where Great{' '}
              <span className="relative inline-block text-[#3C2A21]">
                Ideas Brew
                <span className="absolute -bottom-1 left-0 right-0 h-3 bg-[#C8A27A]/40 -z-10 rounded-full" />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A3E37] leading-relaxed max-w-xl">
              Colombo’s premier digital-first hybrid space blending artisan Central Highlands coffee,
              fresh bakery items, curated books, and IoT-enabled study zones.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onOrderClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2] font-bold text-sm sm:text-base shadow-warm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Order Coffee &amp; Books</span>
                <ArrowRight className="w-4 h-4 text-[#C8A27A]" />
              </button>

              <button
                type="button"
                onClick={onBookPodClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F3EAE0] text-[#3C2A21] border-2 border-[#3C2A21]/20 hover:border-[#C8A27A] font-bold text-sm sm:text-base shadow-warm-sm transition-all duration-200"
              >
                <CalendarCheck className="w-4 h-4 text-[#C8A27A]" />
                <span>Book a Quiet Study Pod</span>
              </button>
            </div>

            {/* Key Badges */}
            <div className="pt-3 flex flex-wrap gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#3C2A21]/10 shadow-warm-sm text-xs sm:text-sm font-semibold text-[#1E1E1E]">
                <Clock className="w-4 h-4 text-[#C8A27A]" />
                <span>Open 7:00 AM – 10:00 PM Daily</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#3C2A21]/10 shadow-warm-sm text-xs sm:text-sm font-semibold text-[#1E1E1E]">
                <Wifi className="w-4 h-4 text-[#C8A27A]" />
                <span>High-Speed Wi-Fi &amp; Power Outlets</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#3C2A21]/10 shadow-warm-sm text-xs sm:text-sm font-semibold text-[#1E1E1E]">
                <QrCode className="w-4 h-4 text-[#C8102E]" />
                <span>LANKAQR Enabled</span>
              </div>
            </div>
          </div>

          {/* Right Architectural Lounge Visual + Live Badges */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl p-2 bg-white shadow-warm-lg border border-[#3C2A21]/10">
              <HeroLoungeIllustration />

              {/* Floating Live Telemetry Pill Top-Right */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -top-4 right-5 bg-white border border-[#3C2A21]/15 rounded-2xl px-4 py-2.5 shadow-warm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-600" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B574B]">
                    Live IoT Acoustic Feed
                  </p>
                  <p className="text-xs font-extrabold text-[#3C2A21]">
                    Quiet Pods: 38 dB · 6 Seats Open
                  </p>
                </div>
              </div>

              {/* Floating Dual-Mode Snapshot Bottom-Left */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-5 bg-[#3C2A21] text-[#FAF7F2] rounded-2xl px-4 py-3 shadow-warm-lg border border-[#C8A27A]/30">
                <div className="w-9 h-9 rounded-xl bg-[#C8A27A]/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-[#C8A27A]" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#DFC6AB] font-semibold">
                    Colombo 07 Academic Hub
                  </p>
                  <p className="text-xs font-bold text-white">
                    60% Social Cafe · 40% Quiet Alcoves
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
