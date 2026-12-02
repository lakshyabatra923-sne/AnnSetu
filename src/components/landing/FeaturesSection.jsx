import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Sparkles,
  MapPin,
  QrCode,
  BarChart3,
  Bell,
  ClipboardCheck,
  TrendingUp,
  Check,
  AlertCircle,
} from 'lucide-react';

function formatCountdown(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}`;
}

const SAMPLE_MAP_PINS = [
  { id: 'k1', label: 'Hostel Mess B • 120 Meals', type: 'kitchen', x: 26, y: 34 },
  { id: 'k2', label: 'Campus Canteen • 85 Meals', type: 'kitchen', x: 64, y: 28 },
  { id: 'n1', label: 'Seva Setu NGO • 1.4 km', type: 'ngo', x: 46, y: 66 },
];

const INITIAL_SAFETY_ITEMS = [
  { id: 'prep', label: 'Preparation time logged (12:30 PM)', checked: true },
  { id: 'storage', label: 'Stored in covered insulated vessels', checked: true },
  { id: 'allergens', label: 'Allergen note: Contains dairy / ghee', checked: true },
  { id: 'handling', label: 'Clean serving ladle & gloves used', checked: false },
];

/**
 * Modern asymmetrical Bento-Grid showcasing Annsetu's 8 core & upcoming features
 * with interactive miniature UI previews.
 */
export function FeaturesSection() {
  const [rescueSeconds, setRescueSeconds] = useState(2 * 3600 + 44 * 60 + 18);
  const [selectedPin, setSelectedPin] = useState(SAMPLE_MAP_PINS[0]);
  const [verifyMode, setVerifyMode] = useState('qr');
  const [safetyItems, setSafetyItems] = useState(INITIAL_SAFETY_ITEMS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRescueSeconds((prev) => (prev > 120 ? prev - 1 : 2 * 3600 + 45 * 60));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleSafetyItem = (id) => {
    setSafetyItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="features-heading"
            className="font-heading text-3xl font-bold tracking-tight text-[#052E16] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
          >
            More Than Food Donation. A Smarter Way to Make an Impact.
          </h2>
          <p className="mt-3 text-base text-[#6B7280] sm:text-lg">
            Every card below previews how Annsetu coordinates time-sensitive
            surplus redistribution with clarity and accountability.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* 1. RescueClock (Wide 6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="group flex flex-col justify-between rounded-3xl border border-orange-200/80 bg-gradient-to-br from-orange-50/70 via-white to-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-6 lg:col-span-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 ring-1 ring-orange-200">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#052E16]">
                    RescueClock
                  </h3>
                  <p className="text-xs font-semibold text-orange-600">
                    Urgency &amp; Deadline Tracker
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-orange-100 px-3 py-1 text-[11px] font-semibold text-orange-700">
                Sample Timer
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">
              Prioritise time-sensitive food listings and coordinate collection
              before expiry.
            </p>

            {/* Live Countdown Mini-UI */}
            <div className="mt-5 rounded-2xl border border-orange-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">
                    Remaining before safe-use deadline
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold tabular-nums text-orange-600 sm:text-3xl">
                    {formatCountdown(rescueSeconds)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-200">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
                    High Priority
                  </span>
                  <p className="mt-1.5 text-[11px] text-[#6B7280]">
                    Hostel Mess • 120 Meals
                  </p>
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-orange-100">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-orange-500 to-[#EAB308]" />
              </div>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />
              Coordination aid based on provider-entered deadline — not a food-safety certification.
            </p>
          </motion.div>

          {/* 2. SmartMatch (Wide 6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#10B981]/25 bg-gradient-to-br from-[#ECFDF5]/60 via-white to-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-6 lg:col-span-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#052E16]">
                    SmartMatch
                  </h3>
                  <p className="text-xs font-semibold text-[#166534]">
                    Intelligent Partner Discovery
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold text-[#166534]">
                Illustrative
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">
              Discover suitable NGO matches based on distance, capacity and
              reliability.
            </p>

            {/* Visual Connection Mini-UI */}
            <div className="mt-5 rounded-2xl border border-[#166534]/12 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="rounded-xl bg-[#052E16] px-3 py-2.5 text-white">
                  <p className="text-[10px] uppercase tracking-wider text-emerald-300">
                    Source Kitchen
                  </p>
                  <p className="font-heading text-xs font-semibold">
                    Central Mess
                  </p>
                </div>

                <div className="flex flex-1 items-center px-2" aria-hidden="true">
                  <div className="h-0.5 flex-1 border-t-2 border-dashed border-[#10B981]" />
                  <span className="mx-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#166534]">
                    1.4 km
                  </span>
                  <div className="h-0.5 flex-1 border-t-2 border-dashed border-[#10B981]" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#10B981]/30 bg-[#ECFDF5] px-3 py-1.5">
                    <span className="text-xs font-semibold text-[#052E16]">
                      Seva Setu
                    </span>
                    <span className="rounded-full bg-[#10B981] px-2 py-0.5 text-[10px] font-bold text-white">
                      96%
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-[#F8FAF5] px-3 py-1.5">
                    <span className="text-xs font-medium text-[#1F2937]">
                      Aasha Trust
                    </span>
                    <span className="rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-semibold text-[#1F2937]">
                      89%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. Nearby Food Map (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#166534]/12 bg-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-3 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#052E16]">
                  Nearby Food Map
                </h3>
              </div>
              <p className="mt-3 text-sm text-[#6B7280]">
                Discover surplus food and nearby redistribution partners.
              </p>
            </div>

            {/* Interactive SVG Mini Map */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#166534]/15 bg-white p-3">
              <div className="relative h-36 w-full overflow-hidden rounded-xl bg-[#ECFDF5]">
                <svg
                  viewBox="0 0 200 120"
                  className="h-full w-full text-[#166534]/15"
                  aria-hidden="true"
                >
                  <path
                    d="M0 35 H200 M0 75 H200 M55 0 V120 M135 0 V120"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M15 105 Q95 60 185 20"
                    stroke="#10B981"
                    strokeOpacity="0.35"
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                </svg>

                {SAMPLE_MAP_PINS.map((pin) => {
                  const active = selectedPin.id === pin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedPin(pin)}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      aria-label={pin.label}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5 shadow-md transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                        pin.type === 'kitchen'
                          ? 'bg-[#166534] text-white'
                          : 'bg-[#EAB308] text-[#052E16]'
                      } ${active ? 'scale-125 ring-4 ring-white' : 'hover:scale-110'}`}
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 truncate text-center text-xs font-semibold text-[#052E16]">
                {selectedPin.label}
              </p>
            </div>
          </motion.div>

          {/* 4. Verified Pickup (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#166534]/12 bg-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-3 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                    <QrCode className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#052E16]">
                    Verified Pickup
                  </h3>
                </div>
                <div className="inline-flex rounded-lg bg-white p-0.5 ring-1 ring-gray-200">
                  <button
                    type="button"
                    onClick={() => setVerifyMode('qr')}
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                      verifyMode === 'qr'
                        ? 'bg-[#166534] text-white'
                        : 'text-[#6B7280]'
                    }`}
                  >
                    QR
                  </button>
                  <button
                    type="button"
                    onClick={() => setVerifyMode('otp')}
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                      verifyMode === 'otp'
                        ? 'bg-[#166534] text-white'
                        : 'text-[#6B7280]'
                    }`}
                  >
                    OTP
                  </button>
                </div>
              </div>
              <p className="mt-3 text-sm text-[#6B7280]">
                Confirm food collection before recording completed donations.
              </p>
            </div>

            <div className="mt-5 flex min-h-[144px] flex-col items-center justify-center rounded-2xl border border-[#166534]/15 bg-white p-4 text-center">
              {verifyMode === 'qr' ? (
                <>
                  <div className="grid grid-cols-5 gap-1 rounded-xl border border-gray-200 bg-[#F8FAF5] p-2.5">
                    {[
                      1, 1, 0, 1, 1,
                      1, 0, 1, 0, 1,
                      0, 1, 1, 1, 0,
                      1, 0, 1, 0, 1,
                      1, 1, 0, 1, 1,
                    ].map((cell, i) => (
                      <span
                        key={i}
                        className={`h-3 w-3 rounded-[2px] ${
                          cell ? 'bg-[#052E16]' : 'bg-transparent'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-[#166534]">
                    Scan Handover QR (Sample)
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                    Handover Code
                  </p>
                  <div className="mt-2 flex gap-2">
                    {['4', '8', '2', '9'].map((digit, i) => (
                      <span
                        key={i}
                        className="flex h-11 w-10 items-center justify-center rounded-xl border border-[#10B981]/40 bg-[#ECFDF5] font-heading text-lg font-bold text-[#052E16]"
                      >
                        {digit}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-[#166534]">
                    Verified Before Logging Impact
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* 5. Impact Analytics (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#166534]/12 bg-[#052E16] p-6 text-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/20 text-[#10B981]">
                    <BarChart3 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-bold">
                    Impact Analytics
                  </h3>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-200">
                  Sample Chart
                </span>
              </div>
              <p className="mt-3 text-sm text-emerald-100/80">
                Track meals redistributed, completed donations and food-waste
                trends.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <div className="flex h-24 items-end justify-between gap-2">
                {[38, 52, 46, 68, 82, 74, 94].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                    <div
                      style={{ height: `${h}%` }}
                      className={`w-full rounded-t-md ${
                        i === 6
                          ? 'bg-[#EAB308]'
                          : 'bg-gradient-to-t from-[#166534] to-[#10B981]'
                      }`}
                    />
                    <span className="text-[10px] text-emerald-200/70">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 6. Smart Notifications (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#166534]/12 bg-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-3 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Bell className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#052E16]">
                  Smart Notifications
                </h3>
              </div>
              <p className="mt-3 text-sm text-[#6B7280]">
                Stay informed about food claims, pickup updates and approaching
                deadlines.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              {[
                {
                  title: '80 meals claimed by Seva Setu',
                  time: '2m ago • Sample',
                  dot: 'bg-[#10B981]',
                },
                {
                  title: 'Pickup volunteer 5 mins away',
                  time: '8m ago • Sample',
                  dot: 'bg-[#166534]',
                },
                {
                  title: 'Deadline alert: 45 mins remaining',
                  time: 'Urgent • Sample',
                  dot: 'bg-orange-500',
                },
              ].map((notif) => (
                <div
                  key={notif.title}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200/80 bg-white px-3.5 py-2.5 shadow-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${notif.dot}`} />
                    <p className="truncate text-xs font-semibold text-[#1F2937]">
                      {notif.title}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] text-[#6B7280]">
                    {notif.time}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 7. Food Safety Checklist (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#166534]/12 bg-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-3 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#052E16]">
                  Food Safety Checklist
                </h3>
              </div>
              <p className="mt-3 text-sm text-[#6B7280]">
                Capture preparation time, storage conditions, allergens and
                handling details with every listing.
              </p>
            </div>

            <div className="mt-5 space-y-2">
              {safetyItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleSafetyItem(item.id)}
                  aria-pressed={item.checked}
                  className="flex w-full items-center gap-2.5 rounded-xl border border-gray-200/80 bg-white px-3 py-2 text-left text-xs transition-colors hover:border-[#10B981]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                      item.checked
                        ? 'bg-[#10B981] text-white'
                        : 'border border-gray-300 bg-white'
                    }`}
                  >
                    {item.checked && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                  <span
                    className={
                      item.checked
                        ? 'font-medium text-[#052E16]'
                        : 'text-[#6B7280]'
                    }
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* 8. Demand Estimation (4 cols - Upcoming / Advanced) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#EAB308]/35 bg-gradient-to-br from-[#FEFCE8]/60 via-white to-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card md:col-span-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAB308]/20 text-[#854D0E]">
                    <TrendingUp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#052E16]">
                    Demand Estimation
                  </h3>
                </div>
                <span className="rounded-full bg-[#FEF9C3] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#854D0E] ring-1 ring-[#EAB308]/40">
                  Upcoming Feature
                </span>
              </div>
              <p className="mt-3 text-sm text-[#6B7280]">
                Help kitchens plan future meal preparation using historical
                attendance and food demand.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-[#EAB308]/25 bg-white p-4">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#6B7280]">
                <span>Attendance vs. Meal Forecast</span>
                <span className="font-semibold text-[#854D0E]">Concept Preview</span>
              </div>
              <svg
                viewBox="0 0 220 70"
                className="mt-2 h-16 w-full"
                aria-hidden="true"
              >
                <polyline
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="2"
                  points="5,52 45,42 85,48 125,30 165,36 210,20"
                />
                <polyline
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                  points="5,58 45,46 85,44 125,34 165,28 210,16"
                />
                <circle cx="210" cy="16" r="4" fill="#EAB308" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
