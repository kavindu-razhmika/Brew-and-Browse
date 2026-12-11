import React, { useState, useEffect, useCallback } from 'react';
import { ShoppingBag, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarketplaceSection from './components/MarketplaceSection';
import SmartTechSection from './components/SmartTechSection';
import BusinessPlanSection from './components/BusinessPlanSection';
import FinancialsSection from './components/FinancialsSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import PodReservationModal from './components/PodReservationModal';

const SECTION_IDS = ['home', 'marketplace', 'smart-tech', 'business-plan', 'financials'];

export default function App() {
  const [activeMode, setActiveMode] = useState('customer'); // 'customer' | 'investor'
  const [activeSection, setActiveSection] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [podModal, setPodModal] = useState({ isOpen: false, podId: 'pod-alpha' });
  const [toastMsg, setToastMsg] = useState(null);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectMode = useCallback(
    (mode, targetSectionId) => {
      setActiveMode(mode);
      if (targetSectionId) {
        setActiveSection(targetSectionId);
        scrollToSection(targetSectionId);
      }
    },
    [scrollToSection]
  );

  // Sync active nav section and mode highlight as user scrolls
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            if (id === 'business-plan' || id === 'financials') {
              setActiveMode('investor');
            } else {
              setActiveMode('customer');
            }
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = useCallback((item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === item.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === item.cartKey ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });

    setToastMsg(`${item.name} added to cart`);
  }, []);

  useEffect(() => {
    if (!toastMsg) return undefined;
    const t = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const handleUpdateQty = useCallback((cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.cartKey === cartKey ? { ...i, qty: nextQty } : i))
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey) => {
    setCartItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1E1E]">
      <Navbar
        activeMode={activeMode}
        onSelectMode={handleSelectMode}
        activeSection={activeSection}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          activeMode={activeMode}
          onOrderClick={() => handleSelectMode('customer', 'marketplace')}
          onBookPodClick={() => setPodModal({ isOpen: true, podId: 'pod-alpha' })}
          onJumpInvestor={() => handleSelectMode('investor', 'business-plan')}
        />

        <MarketplaceSection onAddToCart={handleAddToCart} />

        <SmartTechSection
          onAddToCart={handleAddToCart}
          onOpenPodModal={(podId) => setPodModal({ isOpen: true, podId: podId || 'pod-alpha' })}
        />

        <BusinessPlanSection
          activeMode={activeMode}
          onJumpFinancials={() => handleSelectMode('investor', 'financials')}
        />

        <FinancialsSection />
      </main>

      <Footer
        onNavigateSection={(id) =>
          handleSelectMode(
            id === 'business-plan' || id === 'financials' ? 'investor' : 'customer',
            id
          )
        }
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <PodReservationModal
        isOpen={podModal.isOpen}
        initialPodId={podModal.podId}
        onClose={() => setPodModal((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Non-intrusive Add-to-Cart Toast */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-40 bg-[#3C2A21] text-[#FAF7F2] px-4 py-3 rounded-2xl shadow-warm-lg border border-[#C8A27A]/40 flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 text-[#C8A27A] shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              setIsCartOpen(true);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#C8A27A] text-[#1E1E1E] text-xs font-extrabold hover:bg-[#DFC6AB]"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>Cart ({totalCartCount})</span>
          </button>
        </div>
      )}
    </div>
  );
}
