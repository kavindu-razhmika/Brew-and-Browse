import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Sparkles,
  Volume2,
  Sun,
  Users,
  Radio,
  BellRing,
  QrCode,
  Check,
  RefreshCw,
  ArrowRight,
  Zap,
  Eye,
  ShoppingBag,
  Layers,
} from 'lucide-react';
import {
  AI_DISCOVERY_PAIRINGS,
  INITIAL_IOT_ZONES,
  ERP_MODULES,
  BOOK_ITEMS,
  formatLKR,
} from '../data/cafeData';
import { BookCoverArt } from './ArtIllustrations';

export default function SmartTechSection({ onAddToCart, onOpenPodModal }) {
  // 1. AI Book Discovery State
  const [selectedMoodId, setSelectedMoodId] = useState(AI_DISCOVERY_PAIRINGS[0].id);
  const [activePairing, setActivePairing] = useState(AI_DISCOVERY_PAIRINGS[0]);
  const [isMatching, setIsMatching] = useState(false);
  const [showArPreview, setShowArPreview] = useState(false);
  const [pairAdded, setPairAdded] = useState(false);

  // 2. IoT Smart Quiet Zones Live Monitor State
  const [zones, setZones] = useState(INITIAL_IOT_ZONES);
  const [selectedZoneId, setSelectedZoneId] = useState('pod-alpha');
  const [quietLightingPreset, setQuietLightingPreset] = useState('Focus Daylight · 4500K');
  const [peakMode, setPeakMode] = useState(false);

  // 3. Smart ERP & RFID Ecosystem State
  const [activeErpId, setActiveErpId] = useState('rfid');
  const [rfidAuditCount, setRfidAuditCount] = useState(342);
  const [orderSpeedMode, setOrderSpeedMode] = useState('smart'); // 'legacy' | 'smart'
  const [lastLiveEvent, setLastLiveEvent] = useState(ERP_MODULES[0].liveEvent);

  // Gentle real-time simulated IoT decibel telemetry oscillation
  useEffect(() => {
    const interval = setInterval(() => {
      setZones((prev) =>
        prev.map((z) => {
          const jitter = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
          const base = z.dbBase + (peakMode ? (z.category === 'social' ? 5 : 1) : 0);
          const nextDb = Math.max(34, Math.min(72, base + jitter));
          return { ...z, liveDb: nextDb };
        })
      );
    }, 2600);
    return () => clearInterval(interval);
  }, [peakMode]);

  const handleFindPair = () => {
    setIsMatching(true);
    setShowArPreview(false);
    setPairAdded(false);
    setTimeout(() => {
      const found =
        AI_DISCOVERY_PAIRINGS.find((p) => p.id === selectedMoodId) || AI_DISCOVERY_PAIRINGS[0];
      setActivePairing(found);
      setIsMatching(false);
    }, 320);
  };

  const handleAddPairToCart = () => {
    const bookObj = BOOK_ITEMS.find((b) => b.id === activePairing.bookId);
    onAddToCart({
      cartKey: activePairing.drinkId,
      id: activePairing.drinkId,
      name: activePairing.drinkName,
      category: 'coffee',
      price: activePairing.drinkPrice,
      subtitle: 'AI Discovery Pair · Beverage',
    });
    onAddToCart({
      cartKey: `${activePairing.bookId}-ai`,
      id: activePairing.bookId,
      name: activePairing.bookTitle,
      category: 'books',
      price: activePairing.bookPrice,
      subtitle: `${activePairing.bookAuthor} · ${activePairing.bookFormat}`,
      coverTheme: bookObj?.coverTheme || 'espresso',
    });
    setPairAdded(true);
    setTimeout(() => setPairAdded(false), 1800);
  };

  const selectedZone = zones.find((z) => z.id === selectedZoneId) || zones[0];
  const activeBookMeta = BOOK_ITEMS.find((b) => b.id === activePairing.bookId) || BOOK_ITEMS[0];
  const activeErp = ERP_MODULES.find((m) => m.id === activeErpId) || ERP_MODULES[0];

  const handleSimulateErpAction = (moduleId) => {
    setActiveErpId(moduleId);
    if (moduleId === 'rfid') {
      const nextCount = rfidAuditCount === 342 ? 344 : 342;
      setRfidAuditCount(nextCount);
      setLastLiveEvent(
        `RFID Portal Sweep Completed in 0.8s: ${nextCount} physical volumes verified on shelves.`
      );
    } else if (moduleId === 'erp-stock') {
      setLastLiveEvent(
        'ERP Auto-Restock Triggered: Central Highlands Arabica Roastery PO #882 dispatched for tomorrow 06:00 AM.'
      );
    } else {
      setLastLiveEvent(
        'QR Order #1049 (Quiet Pod Alpha) batched to Barista KDS · Wait time cut from 14.0m to 8.4m (-40%).'
      );
    }
  };

  return (
    <section
      id="smart-tech"
      className="py-16 lg:py-24 bg-[#F4EDE3] border-y border-[#3C2A21]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Title */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#A67E56] mb-2">
            <Cpu className="w-4 h-4" />
            Digital Innovation Showcase · IS 3109 Tech Stack
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3C2A21]">
            Interactive Smart-Retail &amp; IoT Lounge Prototypes
          </h2>
          <p className="mt-2.5 text-[#4A3E37] text-sm sm:text-base">
            Test our three core digital innovations live: AI-curated beverage &amp; book pairing,
            real-time IoT quiet-zone acoustic monitoring, and our RFID + ERP workflow engine.
          </p>
        </div>

        {/* WIDGET 1: AI Book Discovery Engine */}
        <div className="bg-white rounded-2xl border border-[#3C2A21]/12 shadow-warm p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#3C2A21]/10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#3C2A21] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#C8A27A]" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#A67E56]">
                  Interactive Demo 01
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3C2A21]">
                  AI Book Discovery Engine
                </h3>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#3C2A21]/12 text-xs font-bold text-[#3C2A21]">
              Mood × Brew × Reading Goal Matching
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 pt-6 items-start">
            {/* Left Selector Controls */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B574B]">
                Step 1 · Select Your Current Mood or Drink
              </p>
              <div className="space-y-2.5">
                {AI_DISCOVERY_PAIRINGS.map((option) => {
                  const selected = selectedMoodId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedMoodId(option.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                        selected
                          ? 'bg-[#3C2A21] text-[#FAF7F2] border-[#3C2A21] shadow-warm-sm'
                          : 'bg-[#FAF7F2] text-[#1E1E1E] border-[#3C2A21]/12 hover:border-[#C8A27A]'
                      }`}
                    >
                      <span className="text-sm font-bold">{option.moodLabel}</span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          selected
                            ? 'bg-[#C8A27A] text-[#1E1E1E]'
                            : 'bg-white text-[#6B574B]'
                        }`}
                      >
                        {option.matchScore}% Fit
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleFindPair}
                className="w-full py-3.5 px-5 rounded-xl bg-[#C8A27A] hover:bg-[#B89066] text-[#1E1E1E] font-extrabold text-sm shadow-warm-sm flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isMatching ? 'Analyzing Taste & Topic Vectors...' : 'Find My Pair'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Dynamic Recommendation Output */}
            <div className="lg:col-span-7 bg-[#FAF7F2] rounded-2xl p-5 sm:p-6 border border-[#3C2A21]/12">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  AI Match Score: {activePairing.matchScore}%
                </span>
                <button
                  type="button"
                  onClick={() => setShowArPreview((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3C2A21] text-[#C8A27A] text-xs font-bold hover:bg-[#2A1D17] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>AR Preview · {showArPreview ? 'Hide Overlay' : 'Inspect'}</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5">
                  <BookCoverArt
                    title={activePairing.bookTitle}
                    author={activePairing.bookAuthor}
                    genre={activeBookMeta.genre}
                    coverTheme={activeBookMeta.coverTheme}
                    format={activePairing.bookFormat.includes('Digital') ? 'digital' : 'physical'}
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#A67E56]">
                      Recommended Pairing
                    </p>
                    <h4 className="font-serif text-xl font-bold text-[#3C2A21] leading-snug">
                      {activePairing.bookTitle}
                    </h4>
                    <p className="text-xs font-semibold text-[#57534E] mt-0.5">
                      Paired with <strong>{activePairing.drinkName}</strong> (
                      {formatLKR(activePairing.drinkPrice)})
                    </p>
                  </div>

                  <p className="text-sm text-[#4A3E37] leading-relaxed">
                    {activePairing.reasoning}
                  </p>

                  <div className="text-xs bg-white rounded-xl p-3 border border-[#3C2A21]/10 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[#6B574B]">Optimal Zone</span>
                      <span className="font-bold text-[#3C2A21]">
                        {activePairing.zoneRecommendation}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B574B]">Bundle Total</span>
                      <span className="font-extrabold text-[#3C2A21]">
                        {formatLKR(activePairing.drinkPrice + activePairing.bookPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive AR Preview Drawer inside Card */}
              {showArPreview && (
                <div className="mt-4 p-4 rounded-xl bg-[#3C2A21] text-[#FAF7F2] border border-[#C8A27A]/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8A27A]">
                      {activePairing.arBadge}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-white/10">
                      WebAR Spatial Layer Active
                    </span>
                  </div>
                  <ul className="grid sm:grid-cols-3 gap-2 pt-1">
                    {activePairing.arHighlights.map((hl) => (
                      <li
                        key={hl}
                        className="text-xs bg-white/10 rounded-lg p-2.5 text-[#FAF7F2]/90"
                      >
                        • {hl}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#3C2A21]/10">
                <span className="text-xs text-[#6B574B]">
                  Includes {activePairing.bookFormat} + {activePairing.drinkName}
                </span>
                <button
                  type="button"
                  onClick={handleAddPairToCart}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all ${
                    pairAdded
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2]'
                  }`}
                >
                  {pairAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Pair Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#C8A27A]" />
                      <span>
                        Add Pair to Cart (
                        {formatLKR(activePairing.drinkPrice + activePairing.bookPrice)})
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* WIDGET 2: IoT Smart Quiet Zones Live Monitor */}
        <div className="bg-white rounded-2xl border border-[#3C2A21]/12 shadow-warm p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#3C2A21]/10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#3C2A21] flex items-center justify-center">
                <Volume2 className="w-5 h-5 text-[#C8A27A]" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#A67E56]">
                  Interactive Demo 02
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3C2A21]">
                  IoT Smart Quiet Zones Live Monitor
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPeakMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  peakMode
                    ? 'bg-[#3C2A21] text-[#FAF7F2] border-[#3C2A21]'
                    : 'bg-[#FAF7F2] text-[#3C2A21] border-[#3C2A21]/15 hover:bg-[#EFE7DC]'
                }`}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${peakMode ? 'text-[#C8A27A]' : ''}`} />
                <span>{peakMode ? 'Simulating Peak 4 PM Rush' : 'Simulate Peak Rush Hour'}</span>
              </button>
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                Live Sensor Stream
              </span>
            </div>
          </div>

          {/* Spatial Split Bar: 60% Social vs 40% Quiet */}
          <div className="mt-5 p-4 rounded-2xl bg-[#FAF7F2] border border-[#3C2A21]/10">
            <div className="flex flex-wrap justify-between text-xs font-bold text-[#3C2A21] mb-2">
              <span>60% Social Cafe Area (Espresso Bar &amp; Collab Tables)</span>
              <span>40% Acoustic Quiet Reading Alcoves (Sound-Baffled Glass)</span>
            </div>
            <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-[#E6DDD0]">
              <div
                className="h-full bg-[#C8A27A] flex items-center justify-center text-[9px] font-extrabold text-[#1E1E1E]"
                style={{ width: '60%' }}
              >
                60% SOCIAL
              </div>
              <div
                className="h-full bg-[#3C2A21] flex items-center justify-center text-[9px] font-extrabold text-[#FAF7F2]"
                style={{ width: '40%' }}
              >
                40% QUIET
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 mt-6 items-start">
            {/* Interactive Floor Plan SVG */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#6B574B]">
                <span className="font-bold uppercase tracking-wider">
                  Colombo 07 Interactive Floor Blueprint (Click Any Zone)
                </span>
                <span>Acoustic Isolation Wall separating zones</span>
              </div>

              <div className="rounded-2xl bg-[#2A1D17] p-4 border border-[#3C2A21] shadow-inner">
                <svg viewBox="0 0 100 100" className="w-full h-64 sm:h-72">
                  {/* Floor grid lines */}
                  <rect x="1" y="1" width="98" height="98" rx="4" fill="#32221B" stroke="#C8A27A" strokeOpacity="0.25" strokeWidth="0.6" />
                  <text x="4" y="7" fill="#DFC6AB" fontSize="3.2" fontWeight="700">
                    60% SOCIAL CAFE ZONE
                  </text>
                  <text x="64" y="7" fill="#C8A27A" fontSize="3.2" fontWeight="700">
                    40% QUIET ALCOVES
                  </text>

                  {/* Acoustic Glass Partition Wall */}
                  <line
                    x1="62.5"
                    y1="8"
                    x2="62.5"
                    y2="92"
                    stroke="#C8A27A"
                    strokeWidth="0.9"
                    strokeDasharray="2 1.2"
                  />

                  {zones.map((z) => {
                    const isSelected = z.id === selectedZoneId;
                    const dbVal = z.liveDb ?? z.dbBase;
                    const isQuiet = z.category === 'quiet';
                    return (
                      <g
                        key={z.id}
                        onClick={() => setSelectedZoneId(z.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={z.floorPos.x}
                          y={z.floorPos.y}
                          width={z.floorPos.w}
                          height={z.floorPos.h}
                          rx="3"
                          fill={
                            isSelected
                              ? isQuiet
                                ? '#C8A27A'
                                : '#8C6239'
                              : isQuiet
                              ? '#3C2A21'
                              : '#4A352A'
                          }
                          stroke={isSelected ? '#FFFFFF' : '#C8A27A'}
                          strokeWidth={isSelected ? '1.1' : '0.45'}
                          strokeOpacity={isSelected ? 1 : 0.45}
                        />
                        <text
                          x={z.floorPos.x + 2.5}
                          y={z.floorPos.y + 8}
                          fill={isSelected && isQuiet ? '#1E1E1E' : '#FAF7F2'}
                          fontSize="3.3"
                          fontWeight="700"
                        >
                          {z.name}
                        </text>
                        <text
                          x={z.floorPos.x + 2.5}
                          y={z.floorPos.y + 15.5}
                          fill={isSelected && isQuiet ? '#2A1D17' : '#DFC6AB'}
                          fontSize="4.4"
                          fontWeight="800"
                        >
                          {dbVal} dB
                        </text>
                        <text
                          x={z.floorPos.x + 2.5}
                          y={z.floorPos.y + 23}
                          fill={isSelected && isQuiet ? '#1E1E1E' : '#C8A27A'}
                          fontSize="2.9"
                          fontWeight="600"
                        >
                          {z.availableSeats}/{z.totalSeats} seats open
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Selected Zone Inspector + 1-Click Reserve Pod */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#3C2A21]/12 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#A67E56]">
                      {selectedZone.areaType}
                    </span>
                    <h4 className="font-serif text-xl font-bold text-[#3C2A21]">
                      {selectedZone.name}
                    </h4>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                      selectedZone.category === 'quiet'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-[#C8A27A]/30 text-[#3C2A21]'
                    }`}
                  >
                    {selectedZone.status}
                  </span>
                </div>

                {/* Live Telemetry Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-3 border border-[#3C2A21]/10">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#6B574B] font-semibold">
                      <Volume2 className="w-3.5 h-3.5 text-[#C8A27A]" />
                      <span>Acoustic Level</span>
                    </div>
                    <p className="text-2xl font-extrabold text-[#3C2A21] mt-1">
                      {selectedZone.liveDb ?? selectedZone.dbBase}{' '}
                      <span className="text-xs font-bold text-[#6B574B]">dB</span>
                    </p>
                    <p className="text-[10px] text-emerald-700 font-semibold">
                      {(selectedZone.liveDb ?? selectedZone.dbBase) <= 42
                        ? 'Library-Grade Silence'
                        : 'Ambient Social Buzz'}
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-[#3C2A21]/10">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#6B574B] font-semibold">
                      <Users className="w-3.5 h-3.5 text-[#C8A27A]" />
                      <span>Seat Availability</span>
                    </div>
                    <p className="text-2xl font-extrabold text-[#3C2A21] mt-1">
                      {selectedZone.availableSeats}
                      <span className="text-sm font-bold text-[#6B574B]">
                        /{selectedZone.totalSeats}
                      </span>
                    </p>
                    <p className="text-[10px] text-[#6B574B] font-semibold">
                      {selectedZone.temp}°C · Fresh HVAC
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3.5 border border-[#3C2A21]/10 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[#6B574B]">
                      <Sun className="w-3.5 h-3.5 text-[#C8A27A]" />
                      Lighting Status
                    </span>
                    <strong className="text-[#3C2A21]">
                      {selectedZone.category === 'quiet'
                        ? quietLightingPreset
                        : selectedZone.lighting}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[#6B574B]">
                      <Zap className="w-3.5 h-3.5 text-[#C8A27A]" />
                      Power &amp; Wi-Fi
                    </span>
                    <strong className="text-[#3C2A21]">{selectedZone.wifiSpeed}</strong>
                  </div>
                </div>

                {/* Interactive Lighting Preset Switcher for Quiet Zones */}
                {selectedZone.category === 'quiet' && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B574B] mb-1.5">
                      Test Smart Pod Lighting Mode
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {['Focus Daylight · 4500K', 'Warm Amber · 2700K'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setQuietLightingPreset(preset)}
                          className={`py-2 px-2.5 rounded-lg text-[11px] font-bold border transition-all ${
                            quietLightingPreset === preset
                              ? 'bg-[#3C2A21] text-[#FAF7F2] border-[#3C2A21]'
                              : 'bg-white text-[#57534E] border-[#3C2A21]/15'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onOpenPodModal(
                      selectedZone.category === 'quiet' ? selectedZone.id : 'pod-alpha'
                    )
                  }
                  className="w-full py-3 px-4 rounded-xl bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2] font-bold text-sm shadow-warm-sm flex items-center justify-center gap-2 transition-all"
                >
                  <span>Reserve Pod</span>
                  <ArrowRight className="w-4 h-4 text-[#C8A27A]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* WIDGET 3: Smart ERP & RFID Ecosystem */}
        <div className="bg-white rounded-2xl border border-[#3C2A21]/12 shadow-warm p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#3C2A21]/10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#3C2A21] flex items-center justify-center">
                <Layers className="w-5 h-5 text-[#C8A27A]" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#A67E56]">
                  Interactive Demo 03
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3C2A21]">
                  Smart ERP &amp; RFID Ecosystem
                </h3>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#3C2A21] text-[#FAF7F2] text-xs font-extrabold">
              <Zap className="w-4 h-4 text-[#C8A27A]" />
              <span>40% Reduction in Customer Wait Times</span>
            </div>
          </div>

          {/* 3 Interactive Feature Cards */}
          <div className="grid md:grid-cols-3 gap-5 mt-6">
            {ERP_MODULES.map((mod) => {
              const Icon =
                mod.id === 'rfid' ? Radio : mod.id === 'erp-stock' ? BellRing : QrCode;
              const isSelected = activeErpId === mod.id;
              return (
                <div
                  key={mod.id}
                  onClick={() => setActiveErpId(mod.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveErpId(mod.id)}
                  className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#3C2A21] text-[#FAF7F2] border-[#3C2A21] shadow-warm'
                      : 'bg-[#FAF7F2] text-[#1E1E1E] border-[#3C2A21]/12 hover:border-[#C8A27A]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected ? 'bg-[#C8A27A]/20' : 'bg-white'
                        }`}
                      >
                        <Icon className="w-5 h-5 text-[#C8A27A]" />
                      </div>
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                          isSelected
                            ? 'bg-[#C8A27A] text-[#1E1E1E]'
                            : 'bg-white text-[#3C2A21] border border-[#3C2A21]/10'
                        }`}
                      >
                        {mod.impact}
                      </span>
                    </div>

                    <h4
                      className={`font-serif text-lg font-bold ${
                        isSelected ? 'text-white' : 'text-[#3C2A21]'
                      }`}
                    >
                      {mod.title}
                    </h4>
                    <p
                      className={`text-xs font-bold mt-1 ${
                        isSelected ? 'text-[#C8A27A]' : 'text-[#A67E56]'
                      }`}
                    >
                      {mod.metric}
                    </p>
                    <p
                      className={`text-sm mt-2.5 leading-relaxed ${
                        isSelected ? 'text-[#FAF7F2]/85' : 'text-[#57534E]'
                      }`}
                    >
                      {mod.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSimulateErpAction(mod.id);
                    }}
                    className={`mt-4 w-full py-2 px-3 rounded-xl text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-white/15 hover:bg-white/25 text-white'
                        : 'bg-white hover:bg-[#EFE7DC] text-[#3C2A21] border border-[#3C2A21]/15'
                    }`}
                  >
                    Simulate {mod.id === 'rfid' ? 'RFID Scan' : mod.id === 'erp-stock' ? 'Stock Alert' : 'QR Order'} →
                  </button>
                </div>
              );
            })}
          </div>

          {/* Interactive Wait-Time & Telemetry Console */}
          <div className="mt-6 grid lg:grid-cols-12 gap-5 items-center bg-[#FAF7F2] rounded-2xl p-5 border border-[#3C2A21]/12">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B574B]">
                  Live ERP Telemetry Event ({activeErp.title})
                </span>
              </div>
              <p className="text-sm font-bold text-[#3C2A21] bg-white px-4 py-3 rounded-xl border border-[#3C2A21]/10">
                {lastLiveEvent}
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-xl p-4 border border-[#3C2A21]/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#3C2A21]">
                  Service Speed Benchmark
                </span>
                <div className="inline-flex rounded-lg bg-[#FAF7F2] p-0.5 border border-[#3C2A21]/10">
                  <button
                    type="button"
                    onClick={() => setOrderSpeedMode('legacy')}
                    className={`px-2 py-1 rounded text-[11px] font-bold ${
                      orderSpeedMode === 'legacy'
                        ? 'bg-[#3C2A21] text-white'
                        : 'text-[#6B574B]'
                    }`}
                  >
                    Legacy Cafe
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderSpeedMode('smart')}
                    className={`px-2 py-1 rounded text-[11px] font-bold ${
                      orderSpeedMode === 'smart'
                        ? 'bg-emerald-700 text-white'
                        : 'text-[#6B574B]'
                    }`}
                  >
                    Brew &amp; Browse
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#57534E]">
                    {orderSpeedMode === 'smart'
                      ? 'Table QR + KDS + RFID Checkout'
                      : 'Manual Counter Queue + Manual Lookup'}
                  </span>
                  <span
                    className={
                      orderSpeedMode === 'smart' ? 'text-emerald-700' : 'text-[#3C2A21]'
                    }
                  >
                    {orderSpeedMode === 'smart' ? '8.4 mins (-40%)' : '14.0 mins'}
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#EFE7DC] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      orderSpeedMode === 'smart' ? 'bg-emerald-600' : 'bg-[#A67E56]'
                    }`}
                    style={{ width: orderSpeedMode === 'smart' ? '60%' : '100%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
