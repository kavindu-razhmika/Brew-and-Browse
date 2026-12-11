import React, { useState, useEffect } from 'react';
import {
  X,
  CalendarCheck,
  Volume2,
  Wifi,
  Zap,
  CheckCircle2,
  Clock,
  Coffee,
  QrCode,
} from 'lucide-react';
import { INITIAL_IOT_ZONES } from '../data/cafeData';

const QUIET_PODS = INITIAL_IOT_ZONES.filter((z) => z.category === 'quiet');

const TIME_SLOTS = [
  '07:30 AM',
  '09:00 AM',
  '11:00 AM',
  '01:30 PM',
  '03:30 PM',
  '05:30 PM',
  '07:30 PM',
];

export default function PodReservationModal({ isOpen, initialPodId, onClose }) {
  const [selectedPodId, setSelectedPodId] = useState(initialPodId || 'pod-alpha');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('09:00 AM');
  const [duration, setDuration] = useState('2 Hours');
  const [guestName, setGuestName] = useState('');
  const [guestContact, setGuestContact] = useState('');
  const [welcomeBrew, setWelcomeBrew] = useState('Central Highlands Espresso');
  const [bookingPass, setBookingPass] = useState(null);

  useEffect(() => {
    if (initialPodId) {
      const exists = QUIET_PODS.some((p) => p.id === initialPodId);
      setSelectedPodId(exists ? initialPodId : 'pod-alpha');
    }
  }, [initialPodId]);

  if (!isOpen) return null;

  const activePod = QUIET_PODS.find((p) => p.id === selectedPodId) || QUIET_PODS[0];

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const passCode = `POD-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingPass({
      passCode,
      podName: activePod.name,
      db: activePod.dbBase,
      lighting: activePod.lighting,
      date,
      timeSlot,
      duration,
      guestName: guestName.trim() || 'Colombo 07 Guest',
      guestContact: guestContact.trim() || 'B&Bcafe@gmail.com',
      welcomeBrew,
    });
  };

  const handleClose = () => {
    setBookingPass(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1E1E]/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pod-modal-title"
        className="bg-[#FAF7F2] rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto border border-[#3C2A21]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#3C2A21] text-[#FAF7F2] flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#C8A27A]/20 flex items-center justify-center">
              <CalendarCheck className="w-5 h-5 text-[#C8A27A]" />
            </div>
            <div>
              <h2 id="pod-modal-title" className="font-serif text-xl font-bold">
                {bookingPass ? 'Digital Study Pod Pass Ready' : 'Reserve an Acoustic Quiet Study Pod'}
              </h2>
              <p className="text-xs text-[#DFC6AB]">
                Colombo 07 · 40% Acoustic Quiet Reading Zone (Open 7:00 AM – 10:00 PM)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close pod reservation modal"
            className="p-2 rounded-xl text-[#FAF7F2]/80 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {bookingPass ? (
            <div className="bg-white rounded-2xl p-6 border border-[#3C2A21]/12 shadow-warm-sm space-y-5">
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>RESERVATION CONFIRMED</span>
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3C2A21]">
                  {bookingPass.podName}
                </h3>
                <p className="text-xs text-[#6B574B]">
                  Pass Code: <strong className="text-[#3C2A21]">{bookingPass.passCode}</strong> ·
                  Tap QR at pod door for smart lighting &amp; VLAN unlock
                </p>
              </div>

              <div className="bg-[#FAF7F2] rounded-xl p-4 border border-[#3C2A21]/10 grid sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#6B574B] block">Reserved For</span>
                  <strong className="text-[#3C2A21] text-sm">{bookingPass.guestName}</strong>
                </div>
                <div>
                  <span className="text-[#6B574B] block">Date &amp; Time</span>
                  <strong className="text-[#3C2A21] text-sm">
                    {bookingPass.date} · {bookingPass.timeSlot} ({bookingPass.duration})
                  </strong>
                </div>
                <div>
                  <span className="text-[#6B574B] block">Acoustic &amp; Lighting Preset</span>
                  <strong className="text-[#3C2A21]">
                    ~{bookingPass.db} dB · {bookingPass.lighting}
                  </strong>
                </div>
                <div>
                  <span className="text-[#6B574B] block">Pre-Staged Welcome Brew</span>
                  <strong className="text-[#3C2A21]">{bookingPass.welcomeBrew}</strong>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#3C2A21] text-[#FAF7F2]">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#C8A27A] uppercase tracking-wider">
                    IoT Smart Access Token
                  </p>
                  <p className="text-xs text-[#DFC6AB]">
                    Includes Gigabit Wi-Fi access, USB-C PD outlets &amp; quiet-zone entry.
                  </p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-white text-[#3C2A21] flex flex-col items-center justify-center shrink-0">
                  <QrCode className="w-8 h-8" />
                  <span className="text-[9px] font-extrabold">{bookingPass.passCode}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setBookingPass(null)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-[#3C2A21]/20 text-xs font-bold text-[#3C2A21] hover:bg-[#FAF7F2]"
                >
                  Book Another Slot
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#3C2A21] text-[#FAF7F2] text-xs font-bold hover:bg-[#2A1D17]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmBooking} className="space-y-5">
              {/* Pod Picker Cards */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#6B574B] mb-2">
                  1. Select Acoustic Quiet Zone
                </label>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {QUIET_PODS.map((pod) => {
                    const selected = pod.id === selectedPodId;
                    return (
                      <button
                        key={pod.id}
                        type="button"
                        onClick={() => setSelectedPodId(pod.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all ${
                          selected
                            ? 'bg-[#3C2A21] text-[#FAF7F2] border-[#3C2A21] shadow-warm-sm'
                            : 'bg-white text-[#1E1E1E] border-[#3C2A21]/15 hover:border-[#C8A27A]'
                        }`}
                      >
                        <p className="font-serif font-bold text-sm">{pod.name}</p>
                        <div className="mt-2 flex items-center justify-between text-[11px]">
                          <span className={selected ? 'text-[#C8A27A]' : 'text-emerald-700 font-semibold'}>
                            {pod.availableSeats} seats open
                          </span>
                          <span className={selected ? 'text-[#DFC6AB]' : 'text-[#6B574B]'}>
                            {pod.dbBase} dB
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Pod Telemetry Specs */}
                <div className="mt-2.5 p-3 rounded-xl bg-white border border-[#3C2A21]/10 flex flex-wrap gap-4 text-xs text-[#57534E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-[#C8A27A]" />
                    <span>{activePod.dbBase} dB Whisper Quiet</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Wifi className="w-3.5 h-3.5 text-[#C8A27A]" />
                    <span>{activePod.wifiSpeed}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#C8A27A]" />
                    <span>{activePod.powerOutlets}</span>
                  </span>
                </div>
              </div>

              {/* Date, Time & Duration */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="pod-date"
                    className="block text-xs font-bold text-[#3C2A21] mb-1"
                  >
                    Date
                  </label>
                  <input
                    id="pod-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pod-time"
                    className="block text-xs font-bold text-[#3C2A21] mb-1"
                  >
                    Start Time
                  </label>
                  <select
                    id="pod-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="pod-duration"
                    className="block text-xs font-bold text-[#3C2A21] mb-1"
                  >
                    Duration
                  </label>
                  <select
                    id="pod-duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E]"
                  >
                    <option value="1 Hour">1 Hour</option>
                    <option value="2 Hours">2 Hours</option>
                    <option value="4 Hours">4 Hours (Deep Focus)</option>
                    <option value="Full Day">Full Day (Pass Holders)</option>
                  </select>
                </div>
              </div>

              {/* Optional Pre-Staged Coffee */}
              <div>
                <label
                  htmlFor="pod-welcome-brew"
                  className="block text-xs font-bold text-[#3C2A21] mb-1"
                >
                  Pre-Order Desk Brew (Delivered at check-in via QR)
                </label>
                <div className="relative">
                  <Coffee className="w-4 h-4 text-[#C8A27A] absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    id="pod-welcome-brew"
                    value={welcomeBrew}
                    onChange={(e) => setWelcomeBrew(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E]"
                  >
                    <option value="Central Highlands Espresso">
                      Central Highlands Espresso (LKR 650)
                    </option>
                    <option value="Signature Cinnamon Latte">
                      Signature Cinnamon Latte (LKR 850)
                    </option>
                    <option value="Caramel Cold Brew">Caramel Cold Brew (LKR 950)</option>
                    <option value="Chamomile & Honey Blossom Tea">
                      Chamomile &amp; Honey Blossom Tea (LKR 720)
                    </option>
                    <option value="No drink for now">No drink for now</option>
                  </select>
                </div>
              </div>

              {/* Guest Info */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pod-guest-name"
                    className="block text-xs font-bold text-[#3C2A21] mb-1"
                  >
                    Full Name / Student ID
                  </label>
                  <input
                    id="pod-guest-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Kavinda Perera (23FIS...)"
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pod-guest-contact"
                    className="block text-xs font-bold text-[#3C2A21] mb-1"
                  >
                    Mobile or Email for QR Pass
                  </label>
                  <input
                    id="pod-guest-contact"
                    type="text"
                    required
                    value={guestContact}
                    onChange={(e) => setGuestContact(e.target.value)}
                    placeholder="+94 77 ... or email"
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#3C2A21]/15 text-xs font-semibold text-[#1E1E1E]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2] font-bold text-sm shadow-warm flex items-center justify-center gap-2 transition-all"
              >
                <Clock className="w-4 h-4 text-[#C8A27A]" />
                <span>Confirm Quiet Pod Reservation</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
