import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  QrCode,
  Truck,
  CheckCircle2,
  UtensilsCrossed,
  Printer,
  ArrowLeft,
} from 'lucide-react';
import { formatLKR } from '../data/cafeData';
import { LankaQrMatrix } from './ArtIllustrations';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [fulfillmentMode, setFulfillmentMode] = useState('dine-in'); // 'dine-in' | 'delivery'
  const [tableNumber, setTableNumber] = useState('Table 04');
  const [deliveryAddress, setDeliveryAddress] = useState('Reid Avenue, Colombo 07');
  const [receipt, setReceipt] = useState(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee =
    fulfillmentMode === 'delivery' && items.length > 0 ? (subtotal >= 3500 ? 0 : 250) : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleLankaQrPay = () => {
    if (items.length === 0) return;
    const txId = `LQR-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date().toLocaleTimeString('en-LK', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setReceipt({
      txId,
      timestamp: now,
      fulfillmentMode,
      destination:
        fulfillmentMode === 'dine-in'
          ? tableNumber.trim() || 'Table 01'
          : deliveryAddress.trim() || 'Colombo 07',
      items: [...items],
      subtotal,
      deliveryFee,
      total: grandTotal,
    });
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setReceipt(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E1E1E]/55 backdrop-blur-sm transition-opacity"
        onClick={handleCloseDrawer}
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Shopping Cart Drawer"
        className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#3C2A21]/15 flex flex-col z-10"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#3C2A21]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#3C2A21] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#C8A27A]" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#3C2A21]">
                {receipt ? 'LANKAQR Payment Receipt' : 'Your Brew & Browse Order'}
              </h2>
              <p className="text-xs text-[#6B574B]">
                {receipt
                  ? 'Instant Cashless Settlement Confirmed'
                  : `${items.reduce((s, i) => s + i.qty, 0)} item(s) · Colombo 07 Hub`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close cart drawer"
            className="p-2 rounded-xl text-[#3C2A21] hover:bg-[#FAF7F2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {receipt ? (
            /* Mock LANKAQR Payment Confirmation Receipt */
            <div className="bg-white rounded-2xl border border-[#3C2A21]/12 shadow-warm-sm p-5 space-y-4">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>LANKAQR PAYMENT CONFIRMED</span>
                </div>
                <p className="font-serif text-xl font-bold text-[#3C2A21]">
                  Thank you! Order Sent to Barista KDS
                </p>
                <p className="text-xs text-[#57534E]">
                  Ref: <strong className="text-[#3C2A21]">{receipt.txId}</strong> · Settled at{' '}
                  {receipt.timestamp}
                </p>
              </div>

              <div className="py-3 bg-[#FAF7F2] rounded-xl border border-[#3C2A21]/10 text-center">
                <LankaQrMatrix size={136} />
                <p className="text-[11px] font-bold text-[#C8102E] mt-2 tracking-wider uppercase">
                  LANKAQR Verified · Merchant ID: BNB-CMB07
                </p>
              </div>

              <div className="text-xs space-y-2 border-t border-dashed border-[#3C2A21]/20 pt-3">
                <div className="flex justify-between">
                  <span className="text-[#6B574B]">Fulfillment Mode</span>
                  <span className="font-bold text-[#3C2A21]">
                    {receipt.fulfillmentMode === 'dine-in'
                      ? 'Table QR Dine-In'
                      : 'Colombo Doorstep Delivery'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B574B]">
                    {receipt.fulfillmentMode === 'dine-in' ? 'Table / Pod' : 'Delivery Address'}
                  </span>
                  <span className="font-bold text-[#3C2A21]">{receipt.destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B574B]">Estimated Ready Time</span>
                  <span className="font-bold text-emerald-700">
                    {receipt.fulfillmentMode === 'dine-in' ? '8 mins (-40% QR Fast Track)' : '25–35 mins'}
                  </span>
                </div>
              </div>

              <div className="border-t border-dashed border-[#3C2A21]/20 pt-3 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B574B]">
                  Order Summary
                </p>
                {receipt.items.map((item) => (
                  <div key={item.cartKey} className="flex justify-between text-xs text-[#1E1E1E]">
                    <span>
                      {item.qty}× {item.name}
                    </span>
                    <span className="font-semibold">{formatLKR(item.price * item.qty)}</span>
                  </div>
                ))}
                {receipt.deliveryFee > 0 && (
                  <div className="flex justify-between text-xs text-[#57534E]">
                    <span>Colombo Delivery</span>
                    <span>{formatLKR(receipt.deliveryFee)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-extrabold text-[#3C2A21] pt-2 border-t border-[#3C2A21]/10">
                  <span>Total Paid (LKR)</span>
                  <span>{formatLKR(receipt.total)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-2.5 px-3 rounded-xl border border-[#3C2A21]/20 text-xs font-bold text-[#3C2A21] inline-flex items-center justify-center gap-1.5 hover:bg-[#FAF7F2]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="py-2.5 px-3 rounded-xl bg-[#3C2A21] text-[#FAF7F2] text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#2A1D17]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>New Order</span>
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14 px-4 bg-white rounded-2xl border border-[#3C2A21]/10">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FAF7F2] flex items-center justify-center mb-3">
                <ShoppingBag className="w-7 h-7 text-[#C8A27A]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#3C2A21]">Your Cart is Empty</h3>
              <p className="text-sm text-[#57534E] mt-1.5">
                Explore artisan Central Highlands coffee, fresh bakery items, or use our AI Book
                Discovery Engine for a custom pairing.
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#3C2A21] text-[#FAF7F2] text-xs font-bold"
              >
                Browse Menu &amp; Books
              </button>
            </div>
          ) : (
            <>
              {/* Fulfillment Toggle */}
              <div className="bg-white rounded-2xl p-4 border border-[#3C2A21]/10 shadow-warm-sm space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B574B]">
                  Order Fulfillment Mode
                </p>
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#FAF7F2] border border-[#3C2A21]/10">
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('dine-in')}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                      fulfillmentMode === 'dine-in'
                        ? 'bg-[#3C2A21] text-[#FAF7F2] shadow-sm'
                        : 'text-[#57534E] hover:text-[#3C2A21]'
                    }`}
                  >
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    <span>Table QR Dine-In</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('delivery')}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                      fulfillmentMode === 'delivery'
                        ? 'bg-[#3C2A21] text-[#FAF7F2] shadow-sm'
                        : 'text-[#57534E] hover:text-[#3C2A21]'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Colombo Delivery</span>
                  </button>
                </div>

                {fulfillmentMode === 'dine-in' ? (
                  <div>
                    <label
                      htmlFor="cart-table-input"
                      className="block text-xs font-semibold text-[#3C2A21] mb-1"
                    >
                      Enter Table # or Quiet Pod
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="cart-table-input"
                        type="text"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        placeholder="e.g., Table 04 or Pod Alpha"
                        className="flex-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E] focus:outline-none focus:ring-2 focus:ring-[#C8A27A]"
                      />
                      <select
                        aria-label="Quick select table"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        className="px-2.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#3C2A21]/15 text-xs font-semibold text-[#3C2A21]"
                      >
                        <option value="Table 01">Table 01</option>
                        <option value="Table 04">Table 04</option>
                        <option value="Table 08">Table 08</option>
                        <option value="Pod Alpha">Pod Alpha</option>
                        <option value="Alcove Gamma">Alcove Gamma</option>
                        <option value="Booth Delta">Booth Delta</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="cart-delivery-address"
                      className="block text-xs font-semibold text-[#3C2A21] mb-1"
                    >
                      Colombo Doorstep Address (Free delivery over LKR 3,500)
                    </label>
                    <input
                      id="cart-delivery-address"
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Street & Zone, Colombo 01–08"
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E] focus:outline-none focus:ring-2 focus:ring-[#C8A27A]"
                    />
                  </div>
                )}
              </div>

              {/* Cart Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="bg-white rounded-2xl p-4 border border-[#3C2A21]/10 shadow-warm-sm flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <h4 className="font-serif font-bold text-sm text-[#3C2A21] leading-snug">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-[#6B574B] mt-0.5 truncate">{item.subtitle}</p>
                      <p className="text-xs font-extrabold text-[#3C2A21] mt-1.5">
                        {formatLKR(item.price * item.qty)}{' '}
                        <span className="font-normal text-[#8C7A6B]">
                          ({formatLKR(item.price)} ea)
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#8C7A6B] hover:text-[#C8102E] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="inline-flex items-center gap-1.5 bg-[#FAF7F2] rounded-lg border border-[#3C2A21]/15 p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="w-6 h-6 rounded flex items-center justify-center text-[#3C2A21] hover:bg-[#EFE7DC]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-[#1E1E1E]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="w-6 h-6 rounded flex items-center justify-center text-[#3C2A21] hover:bg-[#EFE7DC]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout Bar */}
        {!receipt && items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#3C2A21]/10 space-y-3.5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#57534E]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1E1E1E]">{formatLKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#57534E]">
                <span>
                  {fulfillmentMode === 'dine-in' ? 'Table QR Service' : 'Colombo Delivery Fee'}
                </span>
                <span className="font-semibold text-emerald-700">
                  {deliveryFee === 0 ? 'FREE' : formatLKR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#3C2A21] pt-2 border-t border-[#3C2A21]/10">
                <span>Total</span>
                <span>{formatLKR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLankaQrPay}
              className="w-full py-3.5 px-5 rounded-xl bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2] font-bold text-sm shadow-warm flex items-center justify-center gap-2.5 transition-all active:scale-[0.99]"
            >
              <QrCode className="w-4 h-4 text-[#C8A27A]" />
              <span>Pay with LANKAQR · {formatLKR(grandTotal)}</span>
            </button>
            <p className="text-[11px] text-center text-[#6B574B]">
              Simulated CBSL LANKAQR checkout generates instant payment confirmation receipt
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
