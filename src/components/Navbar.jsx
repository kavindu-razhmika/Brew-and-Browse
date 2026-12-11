import React, { useState } from 'react';
import { ShoppingBag, Coffee, BookOpen, Briefcase, Store, Menu, X } from 'lucide-react';
import { BrandMark } from './ArtIllustrations';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'marketplace', label: 'Menu & Bookstore' },
  { id: 'smart-tech', label: 'Smart Tech' },
  { id: 'business-plan', label: 'Business Plan' },
  { id: 'financials', label: 'Financials' },
];

export default function Navbar({
  activeMode,
  onSelectMode,
  activeSection,
  cartCount,
  onOpenCart,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId) => {
    setMobileMenuOpen(false);
    const isInvestorSection = sectionId === 'business-plan' || sectionId === 'financials';
    onSelectMode(isInvestorSection ? 'investor' : 'customer', sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#3C2A21]/10 shadow-warm-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[74px] flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="relative">
              <BrandMark className="w-10 h-10 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg sm:text-xl font-bold text-[#3C2A21] tracking-tight">
                  Brew &amp; Browse
                </span>
                <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#C8A27A]/25 text-[#3C2A21]">
                  <Coffee className="w-2.5 h-2.5" />
                  <BookOpen className="w-2.5 h-2.5" />
                </span>
              </div>
              <p className="text-[11px] font-medium text-[#6B574B] hidden sm:block">
                Colombo 07 · Hybrid Lounge
              </p>
            </div>
          </a>

          {/* Desktop Smooth Scroll Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#3C2A21]/10 text-[#3C2A21]'
                      : 'text-[#57534E] hover:text-[#3C2A21] hover:bg-[#3C2A21]/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Mode Switcher Pill + Cart */}
          <div className="flex items-center gap-2.5">
            {/* Prominent Mode Switcher Pill */}
            <div
              className="hidden md:flex items-center p-1 rounded-full bg-[#EFE7DC] border border-[#3C2A21]/15 shadow-inner"
              role="group"
              aria-label="Experience Mode Switcher"
            >
              <button
                type="button"
                onClick={() => onSelectMode('customer', 'marketplace')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                  activeMode === 'customer'
                    ? 'bg-[#3C2A21] text-[#FAF7F2] shadow-sm'
                    : 'text-[#3C2A21]/75 hover:text-[#3C2A21]'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Customer Storefront</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectMode('investor', 'business-plan')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                  activeMode === 'investor'
                    ? 'bg-[#C8A27A] text-[#1E1E1E] shadow-sm'
                    : 'text-[#3C2A21]/75 hover:text-[#3C2A21]'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Investor &amp; Business Plan Deck</span>
              </button>
            </div>

            {/* Interactive Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="relative inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2] text-sm font-semibold shadow-warm-sm transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-[#C8A27A]" />
              <span className="hidden sm:inline">Cart</span>
              <span
                className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-extrabold transition-colors ${
                  cartCount > 0
                    ? 'bg-[#C8A27A] text-[#1E1E1E]'
                    : 'bg-[#FAF7F2]/20 text-[#FAF7F2]'
                }`}
              >
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl border border-[#3C2A21]/15 text-[#3C2A21] hover:bg-[#3C2A21]/5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Mode Switcher & Links Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-[#3C2A21]/10 space-y-3">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#EFE7DC] border border-[#3C2A21]/10">
              <button
                type="button"
                onClick={() => {
                  onSelectMode('customer', 'marketplace');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                  activeMode === 'customer'
                    ? 'bg-[#3C2A21] text-[#FAF7F2]'
                    : 'text-[#3C2A21]'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Storefront</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectMode('investor', 'business-plan');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                  activeMode === 'investor'
                    ? 'bg-[#C8A27A] text-[#1E1E1E]'
                    : 'text-[#3C2A21]'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Investor Deck</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold ${
                    activeSection === link.id
                      ? 'bg-[#3C2A21] text-[#FAF7F2]'
                      : 'bg-white text-[#3C2A21] border border-[#3C2A21]/10'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
