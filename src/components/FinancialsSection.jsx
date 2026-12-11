import React, { useState } from 'react';
import {
  TrendingUp,
  PieChart,
  Landmark,
  Clock,
  CheckCircle2,
  Percent,
} from 'lucide-react';
import {
  FINANCIAL_KPIS,
  REVENUE_STREAMS,
} from '../data/cafeData';

export default function FinancialsSection() {
  const [streamYear, setStreamYear] = useState('y2'); // 'y1' | 'y2'
  const [selectedStreamId, setSelectedStreamId] = useState('beverages');

  // Compute SVG Donut arcs for Revenue Streams
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let cumulativeShare = 0;
  const donutSegments = REVENUE_STREAMS.map((stream) => {
    const dashLength = (stream.share / 100) * circumference;
    const dashOffset = -(cumulativeShare / 100) * circumference;
    cumulativeShare += stream.share;
    return {
      ...stream,
      dashLength,
      dashOffset,
    };
  });

  const activeStream =
    REVENUE_STREAMS.find((s) => s.id === selectedStreamId) || REVENUE_STREAMS[0];

  return (
    <section
      id="financials"
      className="py-16 lg:py-24 bg-[#F4EDE3] border-t border-[#3C2A21]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#A67E56] mb-2">
              <TrendingUp className="w-4 h-4" />
              Interactive Financial Projections Dashboard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3C2A21]">
              2-Year Pro Forma Financial Model (LKR)
            </h2>
            <p className="mt-2 text-[#4A3E37] text-sm sm:text-base">
              Capital-efficient deployment of LKR 3.00M achieves operational break-even at Month 10
              and full payback at Month 18.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#3C2A21]/12 text-xs font-bold text-[#3C2A21] shadow-warm-sm">
            <span>Currency: Sri Lankan Rupees (LKR Millions)</span>
          </div>
        </div>

        {/* Top 4 KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FINANCIAL_KPIS.map((kpi, idx) => {
            const Icon =
              idx === 0 ? Landmark : idx === 1 ? Clock : idx === 2 ? CheckCircle2 : Percent;
            return (
              <div
                key={kpi.label}
                className="bg-white rounded-2xl p-5 border border-[#3C2A21]/12 shadow-warm-sm hover:shadow-warm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6B574B]">
                      {kpi.label}
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#FAF7F2] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#C8A27A]" />
                    </div>
                  </div>
                  <p className="font-serif text-3xl font-bold text-[#3C2A21]">{kpi.value}</p>
                  <p className="text-xs text-[#57534E] mt-2 leading-relaxed">{kpi.subtext}</p>
                </div>

                {idx === 0 ? (
                  /* Capital Split Mini Bar */
                  <div className="mt-4 pt-3 border-t border-[#3C2A21]/10">
                    <div className="h-2 w-full rounded-full overflow-hidden flex bg-[#EFE7DC]">
                      <div className="bg-[#3C2A21]" style={{ width: '40%' }} title="40% Founder Equity" />
                      <div className="bg-[#C8A27A]" style={{ width: '60%' }} title="60% Angel/Debt" />
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-[#6B574B] mt-1">
                      <span>40% Equity (1.20M)</span>
                      <span>60% Angel/Debt (1.80M)</span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 pt-3 border-t border-[#3C2A21]/10">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[11px] font-bold text-[#3C2A21]">
                      {kpi.highlight}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Revenue Stream Breakdown Donut Chart */}
        <div className="max-w-3xl mx-auto w-full">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#3C2A21]/12 shadow-warm flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#3C2A21]/10">
                <div className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-[#C8A27A]" />
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3C2A21]">
                    Revenue Stream Mix
                  </h3>
                </div>

                {/* Year 1 / Year 2 Toggle */}
                <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] border border-[#3C2A21]/10">
                  <button
                    type="button"
                    onClick={() => setStreamYear('y1')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      streamYear === 'y1'
                        ? 'bg-[#3C2A21] text-[#FAF7F2]'
                        : 'text-[#57534E]'
                    }`}
                  >
                    Year 1
                  </button>
                  <button
                    type="button"
                    onClick={() => setStreamYear('y2')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      streamYear === 'y2'
                        ? 'bg-[#3C2A21] text-[#FAF7F2]'
                        : 'text-[#57534E]'
                    }`}
                  >
                    Year 2
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 items-center my-6">
                {/* Interactive SVG Donut */}
                <div className="flex items-center justify-center relative">
                  <svg viewBox="0 0 180 180" className="w-52 h-52 -rotate-90">
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="#EFE7DC"
                      strokeWidth="24"
                    />
                    {donutSegments.map((seg) => {
                      const isSelected = seg.id === selectedStreamId;
                      return (
                        <circle
                          key={seg.id}
                          cx="90"
                          cy="90"
                          r={radius}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth={isSelected ? '28' : '22'}
                          strokeDasharray={`${seg.dashLength} ${circumference}`}
                          strokeDashoffset={seg.dashOffset}
                          onClick={() => setSelectedStreamId(seg.id)}
                          className="cursor-pointer transition-all duration-300"
                        />
                      );
                    })}
                  </svg>

                  {/* Donut Center Callout */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-8">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#A67E56]">
                      {streamYear === 'y1' ? 'Year 1' : 'Year 2'} Share
                    </span>
                    <span className="font-serif text-2xl font-bold text-[#3C2A21]">
                      {activeStream.share}%
                    </span>
                    <span className="text-xs font-bold text-[#57534E]">
                      LKR {activeStream[streamYear].toFixed(2)}M
                    </span>
                  </div>
                </div>

                {/* Stream Legend Rows */}
                <div className="space-y-2.5">
                  {REVENUE_STREAMS.map((stream) => {
                    const isSelected = stream.id === selectedStreamId;
                    return (
                      <button
                        key={stream.id}
                        type="button"
                        onClick={() => setSelectedStreamId(stream.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-[#FAF7F2] border-[#3C2A21] shadow-warm-sm'
                            : 'bg-white border-[#3C2A21]/10 hover:bg-[#FAF7F2]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#3C2A21]">
                            <span
                              className="w-3 h-3 rounded-full shrink-0"
                              style={{ backgroundColor: stream.color }}
                            />
                            {stream.name}
                          </span>
                          <span className="text-xs font-extrabold text-[#3C2A21]">
                            {stream.share}%
                          </span>
                        </div>
                        <div className="mt-1.5 flex justify-between text-xs text-[#57534E]">
                          <span>Yr 1: LKR {stream.y1.toFixed(2)}M</span>
                          <span className="font-bold text-[#3C2A21]">
                            Yr 2: LKR {stream.y2.toFixed(2)}M
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-2 text-xs text-[#57534E] bg-[#FAF7F2] rounded-xl p-3.5 border border-[#3C2A21]/10">
              <strong className="text-[#3C2A21]">{activeStream.name}:</strong>{' '}
              {activeStream.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
