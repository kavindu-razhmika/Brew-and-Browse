import React, { useState } from 'react';
import {
  Compass,
  Target,
  Users,
  MapPin,
  ChevronDown,
  Award,
  CheckCircle2,
  XCircle,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import {
  TARGET_SEGMENTS,
  COMPETITIVE_MATRIX,
  PEST_FACTORS,
} from '../data/cafeData';

export default function BusinessPlanSection({ activeMode, onJumpFinancials }) {
  const [selectedSegmentId, setSelectedSegmentId] = useState(TARGET_SEGMENTS[0].id);
  const [openPestId, setOpenPestId] = useState('political');
  const [hoveredCompetitor, setHoveredCompetitor] = useState('Brew & Browse Cafe');

  const activeSegment =
    TARGET_SEGMENTS.find((s) => s.id === selectedSegmentId) || TARGET_SEGMENTS[0];

  return (
    <section id="business-plan" className="py-16 lg:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Executive Investor Deck Header Banner */}
        <div
          className={`rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
            activeMode === 'investor'
              ? 'bg-[#3C2A21] text-[#FAF7F2] border-[#C8A27A] shadow-warm-lg'
              : 'bg-white text-[#1E1E1E] border-[#3C2A21]/12 shadow-warm'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#C8A27A]">
                <Briefcase className="w-4 h-4" />
                <span>IS 3109 Digital Innovation · Investor &amp; Business Plan Deck</span>
              </div>
              <h2
                className={`font-serif text-3xl sm:text-4xl font-bold ${
                  activeMode === 'investor' ? 'text-white' : 'text-[#3C2A21]'
                }`}
              >
                Strategic Market Case &amp; Colombo 07 Hybrid Thesis
              </h2>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  activeMode === 'investor' ? 'text-[#DFC6AB]' : 'text-[#57534E]'
                }`}
              >
                Capturing high-frequency student, remote-tech, and literary demand in Colombo’s
                Academic Hub Zone with a capital-efficient LKR 3.00M launch model and 19.0% Year 2
                net profit margin.
              </p>
            </div>

            <button
              type="button"
              onClick={onJumpFinancials}
              className={`shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
                activeMode === 'investor'
                  ? 'bg-[#C8A27A] hover:bg-[#DFC6AB] text-[#1E1E1E]'
                  : 'bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2]'
              }`}
            >
              <span>View 2-Year Pro Forma Financials</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 1. Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <article className="bg-white rounded-2xl p-7 border border-[#3C2A21]/12 shadow-warm-sm hover:shadow-warm transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#3C2A21] flex items-center justify-center">
                <Target className="w-5 h-5 text-[#C8A27A]" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#A67E56]">
                  Core Purpose
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3C2A21]">Our Mission</h3>
              </div>
            </div>
            <p className="text-base text-[#1E1E1E] leading-relaxed font-medium">
              “Enrich community culture by mixing handcrafted coffee, great books, and smooth digital
              service encouraging learning, connection, and relaxation.”
            </p>
          </article>

          <article className="bg-[#3C2A21] text-[#FAF7F2] rounded-2xl p-7 border border-[#3C2A21] shadow-warm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#C8A27A]/20 flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#C8A27A]" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C8A27A]">
                  Long-Term Horizon
                </span>
                <h3 className="font-serif text-2xl font-bold text-white">Our Vision</h3>
              </div>
            </div>
            <p className="text-base text-[#FAF7F2]/95 leading-relaxed font-medium">
              “Sri Lanka&apos;s digital-first hybrid cafe and bookstore known for sustainable sourcing,
              community involvement, and innovative customer experiences.”
            </p>
          </article>
        </div>

        {/* 2. Target Segments & LKR 450M Addressable Market */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#3C2A21]/12 shadow-warm space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#3C2A21]/10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#A67E56]">
                <Users className="w-3.5 h-3.5" />
                Target Segments &amp; Market Size
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3C2A21] mt-1">
                LKR 450M Addressable Market within 5km of Colombo 07
              </h3>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#C8A27A]/50">
              <MapPin className="w-5 h-5 text-[#C8A27A] shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B574B]">
                  5km Catchment TAM
                </p>
                <p className="text-xl font-extrabold text-[#3C2A21]">LKR 450 Million / yr</p>
              </div>
            </div>
          </div>

          {/* 3 Segment Selector Cards */}
          <div className="grid md:grid-cols-3 gap-5">
            {TARGET_SEGMENTS.map((seg) => {
              const isSelected = seg.id === selectedSegmentId;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => setSelectedSegmentId(seg.id)}
                  className={`text-left rounded-2xl p-5 border transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#3C2A21] text-[#FAF7F2] border-[#3C2A21] shadow-warm'
                      : 'bg-[#FAF7F2] text-[#1E1E1E] border-[#3C2A21]/12 hover:border-[#C8A27A]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-[#C8A27A] text-[#1E1E1E]'
                          : 'bg-white text-[#3C2A21] border border-[#3C2A21]/10'
                      }`}
                    >
                      {seg.age}
                    </span>
                    <span
                      className={`text-lg font-extrabold ${
                        isSelected ? 'text-[#C8A27A]' : 'text-[#3C2A21]'
                      }`}
                    >
                      {seg.share} TAM
                    </span>
                  </div>
                  <h4
                    className={`font-serif text-xl font-bold mt-3 ${
                      isSelected ? 'text-white' : 'text-[#3C2A21]'
                    }`}
                  >
                    {seg.title}
                  </h4>
                  <p
                    className={`text-xs mt-1.5 leading-relaxed ${
                      isSelected ? 'text-[#DFC6AB]' : 'text-[#57534E]'
                    }`}
                  >
                    {seg.hubNote}
                  </p>
                  <div
                    className={`mt-4 pt-3 border-t flex justify-between text-xs font-bold ${
                      isSelected ? 'border-white/15 text-[#FAF7F2]' : 'border-[#3C2A21]/10 text-[#3C2A21]'
                    }`}
                  >
                    <span>Segment Pool: {seg.tamValue}</span>
                    <span>{seg.avgSpend}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Segment Deep-Dive Panel */}
          <div className="grid md:grid-cols-2 gap-4 bg-[#FAF7F2] rounded-2xl p-5 border border-[#3C2A21]/10">
            <div className="bg-white rounded-xl p-4 border border-[#3C2A21]/10">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#A67E56]">
                Unmet Friction for {activeSegment.title}
              </p>
              <p className="text-sm text-[#1E1E1E] mt-1.5 leading-relaxed">
                {activeSegment.painPoints}
              </p>
              <p className="text-xs font-bold text-[#6B574B] mt-2">
                Visit Frequency: {activeSegment.frequency}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#C8A27A]/40">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Brew &amp; Browse Value Proposition
              </p>
              <p className="text-sm text-[#1E1E1E] mt-1.5 leading-relaxed">
                {activeSegment.ourSolution}
              </p>
              <p className="text-xs font-bold text-[#3C2A21] mt-2">
                Est. Segment Market Size: {activeSegment.tamValue} ({activeSegment.share} of LKR 450M)
              </p>
            </div>
          </div>
        </div>

        {/* 3. Competitive Positioning Matrix */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#3C2A21]/12 shadow-warm space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#A67E56]">
              <Award className="w-3.5 h-3.5" />
              Competitive Positioning Matrix
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3C2A21] mt-1">
              Bridging Traditional Cafes &amp; Legacy Bookstores
            </h3>
            <p className="text-sm text-[#57534E] mt-1.5">
              Hover or select any Colombo competitor to inspect how Brew &amp; Browse unites specialty
              hospitality, curated reading, acoustic pods, and smart retail tech.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* 2x2 Quadrant SVG Map */}
            <div className="lg:col-span-5 bg-[#FAF7F2] rounded-2xl p-5 border border-[#3C2A21]/12">
              <p className="text-xs font-bold text-center text-[#3C2A21] mb-2">
                Strategic Positioning Map (Digital Tech vs. Hybrid Experience)
              </p>
              <svg viewBox="0 0 320 260" className="w-full h-auto">
                {/* Quadrant background */}
                <rect x="35" y="15" width="265" height="210" rx="10" fill="#FFFFFF" stroke="#3C2A21" strokeOpacity="0.15" />
                {/* Blue Ocean Highlight top-right */}
                <rect x="167.5" y="15" width="132.5" height="105" rx="6" fill="#C8A27A" fillOpacity="0.16" />

                {/* Axes */}
                <line x1="167.5" y1="15" x2="167.5" y2="225" stroke="#3C2A21" strokeOpacity="0.25" strokeDasharray="4 3" />
                <line x1="35" y1="120" x2="300" y2="120" stroke="#3C2A21" strokeOpacity="0.25" strokeDasharray="4 3" />

                {/* Axis Labels */}
                <text x="167.5" y="246" textAnchor="middle" fill="#6B574B" fontSize="9.5" fontWeight="700">
                  DIGITAL INNOVATION &amp; IOT TECH →
                </text>
                <text
                  x="16"
                  y="120"
                  textAnchor="middle"
                  fill="#6B574B"
                  fontSize="9.5"
                  fontWeight="700"
                  transform="rotate(-90 16 120)"
                >
                  HYBRID LOUNGE &amp; STUDY VALUE →
                </text>
                <text x="234" y="31" textAnchor="middle" fill="#3C2A21" fontSize="8.5" fontWeight="800">
                  BLUE OCEAN ZONE
                </text>

                {/* Plot Competitors */}
                {COMPETITIVE_MATRIX.map((c) => {
                  const cx = 35 + (c.techScore / 100) * 265;
                  const cy = 225 - (c.experienceScore / 100) * 210;
                  const active = hoveredCompetitor === c.brand;
                  return (
                    <g
                      key={c.brand}
                      onMouseEnter={() => setHoveredCompetitor(c.brand)}
                      onClick={() => setHoveredCompetitor(c.brand)}
                      className="cursor-pointer"
                    >
                      {c.isUs && (
                        <circle cx={cx} cy={cy} r="18" fill="#C8A27A" fillOpacity="0.35" />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={c.isUs ? 10 : active ? 8 : 6.5}
                        fill={c.isUs ? '#3C2A21' : active ? '#A67E56' : '#8C7A6B'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y={cy + (c.isUs ? -15 : 16)}
                        textAnchor="middle"
                        fill="#3C2A21"
                        fontSize={c.isUs ? '10' : '9'}
                        fontWeight={c.isUs || active ? '800' : '600'}
                      >
                        {c.brand}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Feature Comparison Table */}
            <div className="lg:col-span-7 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-[#3C2A21]/15 text-[11px] uppercase tracking-wider text-[#6B574B]">
                    <th className="py-3 pr-3">Brand</th>
                    <th className="py-3 px-3">Coffee &amp; Bakery</th>
                    <th className="py-3 px-3">Curated Books</th>
                    <th className="py-3 px-3">Acoustic Pods</th>
                    <th className="py-3 pl-3">Smart Tech</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3C2A21]/10">
                  {COMPETITIVE_MATRIX.map((row) => {
                    const isFocused = hoveredCompetitor === row.brand;
                    return (
                      <tr
                        key={row.brand}
                        onMouseEnter={() => setHoveredCompetitor(row.brand)}
                        onClick={() => setHoveredCompetitor(row.brand)}
                        className={`cursor-pointer transition-colors ${
                          row.isUs
                            ? 'bg-[#3C2A21] text-[#FAF7F2]'
                            : isFocused
                            ? 'bg-[#F3EAE0]'
                            : 'hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <td className="py-3.5 pr-3 font-bold rounded-l-xl pl-3">
                          <div>{row.brand}</div>
                          <div
                            className={`text-[10px] font-medium ${
                              row.isUs ? 'text-[#C8A27A]' : 'text-[#6B574B]'
                            }`}
                          >
                            {row.type}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          {row.coffeeBakery === 'None' ? (
                            <span className="inline-flex items-center gap-1 text-[#8C7A6B]">
                              <XCircle className="w-3.5 h-3.5" /> None
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium">
                              <CheckCircle2
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  row.isUs ? 'text-[#C8A27A]' : 'text-emerald-600'
                                }`}
                              />
                              {row.coffeeBakery}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          {row.booksCurated === 'None' ? (
                            <span className="inline-flex items-center gap-1 text-[#8C7A6B]">
                              <XCircle className="w-3.5 h-3.5" /> None
                            </span>
                          ) : (
                            row.booksCurated
                          )}
                        </td>
                        <td className="py-3.5 px-3">{row.studyPods}</td>
                        <td className="py-3.5 pl-3 pr-3 rounded-r-xl font-semibold">
                          {row.digitalStack}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 4. Interactive PEST Analysis Accordion */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#3C2A21]/12 shadow-warm">
          <div className="mb-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A67E56]">
              Macro-Environmental Scan (Sri Lanka)
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3C2A21] mt-1">
              Interactive PEST Analysis
            </h3>
            <p className="text-sm text-[#57534E] mt-1">
              Expand any dimension to review how Sri Lankan regulatory, economic, cultural, and
              digital shifts reinforce Brew &amp; Browse’s Colombo 07 model.
            </p>
          </div>

          <div className="space-y-3">
            {PEST_FACTORS.map((factor) => {
              const isOpen = openPestId === factor.id;
              return (
                <div
                  key={factor.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'border-[#3C2A21] bg-[#FAF7F2] shadow-warm-sm'
                      : 'border-[#3C2A21]/12 bg-white hover:border-[#C8A27A]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenPestId(isOpen ? null : factor.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 rounded-xl font-serif font-extrabold text-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#3C2A21] text-[#C8A27A]'
                            : 'bg-[#F3EAE0] text-[#3C2A21]'
                        }`}
                      >
                        {factor.letter}
                      </span>
                      <div>
                        <h4 className="font-serif text-lg font-bold text-[#3C2A21]">
                          {factor.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#57534E]">{factor.summary}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden md:inline-block px-3 py-1 rounded-full bg-white border border-[#3C2A21]/10 text-[11px] font-bold text-[#3C2A21]">
                        {factor.impactBadge}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#3C2A21] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-[#3C2A21]/10">
                      <ul className="space-y-2.5 mt-3">
                        {factor.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-sm text-[#1E1E1E]">
                            <CheckCircle2 className="w-4 h-4 text-[#C8A27A] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
