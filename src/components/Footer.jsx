import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Users,
  GraduationCap,
  ChevronDown,
  X,
} from 'lucide-react';
import { CAFE_INFO, GROUP_27_MEMBERS } from '../data/cafeData';
import { BrandMark } from './ArtIllustrations';

export default function Footer({ onNavigateSection }) {
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [teamExpandedInline, setTeamExpandedInline] = useState(false);

  return (
    <footer className="bg-[#3C2A21] text-[#FAF7F2] pt-14 pb-10 border-t border-[#C8A27A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark className="w-11 h-11 border border-[#C8A27A]/40 rounded-2xl" />
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">{CAFE_INFO.name}</h3>
                <p className="text-xs text-[#C8A27A] font-semibold">
                  {CAFE_INFO.tagline} · Digital Hybrid Coffee Lounge &amp; Bookstore
                </p>
              </div>
            </div>
            <p className="text-sm text-[#DFC6AB] leading-relaxed max-w-md">
              Sri Lanka’s smart third-place combining Central Highlands specialty brews, curated
              literature, 40% acoustic study pods, and seamless LANKAQR + RFID service.
            </p>
          </div>

          {/* Location & Contact */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#C8A27A]">
              Visit &amp; Contact
            </h4>
            <div className="space-y-2.5 text-[#FAF7F2]/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A27A] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A27A] shrink-0" />
                <a href="tel:+94771234567" className="hover:text-[#C8A27A] transition-colors">
                  {CAFE_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A27A] shrink-0" />
                <a
                  href="mailto:B&Bcafe@gmail.com"
                  className="hover:text-[#C8A27A] transition-colors"
                >
                  {CAFE_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C8A27A] shrink-0" />
                <span>{CAFE_INFO.hours}</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#C8A27A]">
              Explore Platform
            </h4>
            <ul className="space-y-2 text-[#DFC6AB]">
              {[
                { id: 'home', label: 'Home & Pod Booking' },
                { id: 'marketplace', label: 'Menu & Bookstore' },
                { id: 'smart-tech', label: 'AI, IoT & RFID Stack' },
                { id: 'business-plan', label: 'Business Plan & PEST' },
                { id: 'financials', label: '2-Year Pro Forma Financials' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(item.id)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Academic Project Attribution Badge & Collapsible Group 27 Roster */}
        <div className="rounded-2xl bg-[#2A1D17] border border-[#C8A27A]/25 p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C8A27A]/20 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-[#C8A27A]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">
                  {CAFE_INFO.course} | {CAFE_INFO.department}
                </p>
                <p className="text-xs text-[#DFC6AB] mt-0.5">
                  Academic Business Innovation &amp; Full-Stack E-Business Prototype
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setTeamExpandedInline((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C8A27A] hover:bg-[#DFC6AB] text-[#1E1E1E] text-xs font-extrabold transition-colors"
              >
                <Users className="w-3.5 h-3.5" />
                <span>View Group 27 Team</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    teamExpandedInline ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => setTeamModalOpen(true)}
                className="px-3.5 py-2 rounded-xl border border-[#C8A27A]/40 text-xs font-bold text-[#FAF7F2] hover:bg-white/10 transition-colors"
              >
                Pop-Out Roster
              </button>
            </div>
          </div>

          {/* Collapsible Inline Team Roster */}
          {teamExpandedInline && (
            <div className="pt-4 border-t border-white/10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {GROUP_27_MEMBERS.map((member) => (
                <div
                  key={member.regNo}
                  className="bg-[#3C2A21] rounded-xl p-3 border border-[#C8A27A]/20 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#C8A27A]">{member.regNo}</p>
                    <p className="text-sm font-bold text-white">{member.name}</p>
                    <p className="text-[11px] text-[#DFC6AB]">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#DFC6AB]/80">
          <span>© 2026 Brew &amp; Browse Cafe · Colombo 07, Sri Lanka</span>
          <span>Sabaragamuwa University of Sri Lanka · IS 3109 Digital Innovation</span>
        </div>
      </div>

      {/* Optional Pop-Out Modal for Group 27 Team */}
      {teamModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1E1E1E]/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTeamModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Group 27 Team Members"
            className="bg-[#FAF7F2] text-[#1E1E1E] rounded-2xl max-w-2xl w-full p-6 border border-[#3C2A21]/15 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setTeamModalOpen(false)}
              aria-label="Close team modal"
              className="absolute top-4 right-4 p-2 rounded-xl bg-white text-[#3C2A21] hover:bg-[#EFE7DC]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5 mb-2">
              <GraduationCap className="w-5 h-5 text-[#C8A27A]" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#A67E56]">
                IS 3109 Digital Innovation · Group No. 27
              </span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#3C2A21]">
              Project Team — Sabaragamuwa University of Sri Lanka
            </h3>
            <p className="text-xs text-[#57534E] mt-1 mb-5">
              Department of Computing &amp; Information Systems, Faculty of Computing
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {GROUP_27_MEMBERS.map((m) => (
                <div
                  key={m.regNo}
                  className="bg-white rounded-xl p-4 border border-[#3C2A21]/12 shadow-warm-sm"
                >
                  <span className="inline-block px-2 py-0.5 rounded bg-[#3C2A21] text-[#C8A27A] text-[11px] font-extrabold">
                    {m.regNo}
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#3C2A21] mt-1.5">
                    {m.name}
                  </h4>
                  <p className="text-xs text-[#57534E] mt-0.5">{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
