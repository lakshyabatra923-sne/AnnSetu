import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChefHat,
  HandHeart,
  Clock,
  MapPin,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { KITCHEN_PREVIEW_DATA, NGO_PREVIEW_DATA } from '../../data/landingData';

function formatClock(totalSeconds) {
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

/**
 * Lightweight interactive frontend preview inside a browser-style frame.
 * Showcases Kitchen Dashboard and NGO Dashboard concepts using clearly labelled sample data.
 */
export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('kitchen');
  const [selectedNgoListing, setSelectedNgoListing] = useState(
    NGO_PREVIEW_DATA.listings[0]
  );
  const [tickOffset, setTickOffset] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickOffset((prev) => (prev + 1) % 600);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-labelledby="dashboard-preview-heading"
      className="bg-[#F8FAF5] py-20 sm:py-24"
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
          <span className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#166534]">
            Interactive Frontend Preview
          </span>
          <h2
            id="dashboard-preview-heading"
            className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#052E16] sm:text-4xl lg:text-[2.65rem]"
          >
            Experience Annsetu in Action
          </h2>
          <p className="mt-3 text-base text-[#6B7280] sm:text-lg">
            Switch between the Kitchen and NGO perspectives below to explore how
            each portal organises listings, matches, and verified pickups.
          </p>
        </motion.div>

        {/* Tab Selector */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Dashboard preview perspective"
            className="inline-flex rounded-2xl border border-[#166534]/15 bg-white p-1.5 shadow-soft"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'kitchen'}
              onClick={() => setActiveTab('kitchen')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-heading text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                activeTab === 'kitchen'
                  ? 'bg-[#166534] text-white shadow-sm'
                  : 'text-[#6B7280] hover:text-[#052E16]'
              }`}
            >
              <ChefHat className="h-4 w-4" aria-hidden="true" />
              <span>Kitchen Dashboard</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ngo'}
              onClick={() => setActiveTab('ngo')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-heading text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                activeTab === 'ngo'
                  ? 'bg-[#166534] text-white shadow-sm'
                  : 'text-[#6B7280] hover:text-[#052E16]'
              }`}
            >
              <HandHeart className="h-4 w-4" aria-hidden="true" />
              <span>NGO Dashboard</span>
            </button>
          </div>
        </div>

        {/* Browser-Style Mockup Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mt-8 overflow-hidden rounded-3xl border border-[#166534]/15 bg-white shadow-card"
        >
          {/* Browser Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200/80 bg-[#052E16] px-4 py-3 text-white sm:px-6">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-[#EAB308]/85" />
              <span className="h-3 w-3 rounded-full bg-[#10B981]" />
            </div>

            <div className="rounded-full bg-white/10 px-4 py-1 text-xs font-medium text-emerald-100">
              annsetu.app/{activeTab === 'kitchen' ? 'kitchen/dashboard' : 'ngo/dashboard'}
            </div>

            <span className="rounded-full bg-[#10B981]/20 px-3 py-1 text-[11px] font-semibold text-emerald-200 ring-1 ring-[#10B981]/30">
              Sample Data Preview
            </span>
          </div>

          {/* Preview Body */}
          <div className="bg-[#F8FAF5]/70 p-5 sm:p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'kitchen' ? (
                <motion.div
                  key="kitchen-preview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Summary Metrics */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                    {KITCHEN_PREVIEW_DATA.summaryStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-[#166534]/10 bg-white p-4 shadow-sm"
                      >
                        <p className="text-xs font-medium text-[#6B7280]">
                          {stat.label}
                        </p>
                        <p className="mt-1.5 font-heading text-2xl font-bold text-[#052E16]">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Two-Column Kitchen Details */}
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Active Listings & RescueClock */}
                    <div className="rounded-2xl border border-[#166534]/10 bg-white p-5 shadow-sm lg:col-span-7">
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading text-base font-bold text-[#052E16]">
                          Active Food Listings &amp; RescueClock
                        </h3>
                        <span className="text-xs font-medium text-[#6B7280]">
                          Sample entries
                        </span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {KITCHEN_PREVIEW_DATA.listings.map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-200/80 bg-[#F8FAF5] p-4 sm:flex-row sm:items-center"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#166534]">
                                  {item.id}
                                </span>
                                <p className="font-heading text-sm font-bold text-[#052E16]">
                                  {item.item}
                                </p>
                              </div>
                              <p className="mt-1 text-xs text-[#6B7280]">
                                {item.quantity} •{' '}
                                <span className="font-semibold text-[#166534]">
                                  {item.claimed}
                                </span>
                              </p>
                            </div>

                            <div className="flex items-center gap-2.5 self-start sm:self-center">
                              <span className="inline-flex items-center gap-1.5 rounded-xl bg-orange-50 px-3 py-1.5 font-heading text-xs font-bold tabular-nums text-orange-600 ring-1 ring-orange-200">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                {formatClock(item.countdownSeconds - tickOffset)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Donation Requests & Verification */}
                    <div className="rounded-2xl border border-[#166534]/10 bg-white p-5 shadow-sm lg:col-span-5">
                      <h3 className="font-heading text-base font-bold text-[#052E16]">
                        Donation Requests &amp; Pickup OTP
                      </h3>
                      <div className="mt-4 space-y-3">
                        {KITCHEN_PREVIEW_DATA.requests.map((req) => (
                          <div
                            key={req.ngo}
                            className="rounded-2xl border border-[#10B981]/20 bg-[#ECFDF5]/60 p-4"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-heading text-sm font-bold text-[#052E16]">
                                  {req.ngo}
                                </p>
                                <p className="mt-0.5 text-xs text-[#6B7280]">
                                  {req.portions} • {req.distance} away
                                </p>
                              </div>
                              <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#166534] ring-1 ring-[#166534]/15">
                                {req.state}
                              </span>
                            </div>
                            <div className="mt-3 flex items-center justify-between border-t border-[#10B981]/15 pt-2.5 text-xs">
                              <span className="inline-flex items-center gap-1.5 font-medium text-[#1F2937]">
                                <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                                Handover OTP
                              </span>
                              <span className="font-heading font-bold tracking-widest text-[#052E16]">
                                {req.otp}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ngo-preview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Summary Metrics */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                    {NGO_PREVIEW_DATA.summaryStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-[#166534]/10 bg-white p-4 shadow-sm"
                      >
                        <p className="text-xs font-medium text-[#6B7280]">
                          {stat.label}
                        </p>
                        <p className="mt-1.5 font-heading text-2xl font-bold text-[#052E16]">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Two-Column NGO Discovery + Map */}
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="rounded-2xl border border-[#166534]/10 bg-white p-5 shadow-sm lg:col-span-7">
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading text-base font-bold text-[#052E16]">
                          Nearby Listings &amp; SmartMatch
                        </h3>
                        <span className="text-xs text-[#6B7280]">
                          Click a row to focus map
                        </span>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {NGO_PREVIEW_DATA.listings.map((item) => {
                          const selected = selectedNgoListing.id === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedNgoListing(item)}
                              className={`flex w-full flex-col justify-between gap-2 rounded-2xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] sm:flex-row sm:items-center ${
                                selected
                                  ? 'border-[#10B981] bg-[#ECFDF5]'
                                  : 'border-gray-200/80 bg-[#F8FAF5] hover:border-[#10B981]/50'
                              }`}
                            >
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-heading text-sm font-bold text-[#052E16]">
                                    {item.kitchen}
                                  </p>
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#166534]">
                                    <Sparkles className="h-3 w-3" />
                                    {item.match}
                                  </span>
                                </div>
                                <p className="mt-1 text-xs text-[#6B7280]">
                                  {item.item} •{' '}
                                  <span className="font-semibold text-[#1F2937]">
                                    {item.available}
                                  </span>
                                </p>
                              </div>

                              <div className="flex items-center gap-2 text-xs">
                                <span className="rounded-full bg-white px-2.5 py-1 font-medium text-[#166534] ring-1 ring-gray-200">
                                  {item.distance}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#052E16] px-2.5 py-1 font-medium text-white">
                                  <CheckCircle2 className="h-3 w-3 text-[#10B981]" />
                                  {item.pickupStatus}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Interactive Mini Location Map */}
                    <div className="flex flex-col justify-between rounded-2xl border border-[#166534]/10 bg-white p-5 shadow-sm lg:col-span-5">
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#052E16]">
                          Illustrative Pickup Map
                        </h3>
                        <p className="mt-1 text-xs text-[#6B7280]">
                          Showing: <strong className="text-[#052E16]">{selectedNgoListing.kitchen}</strong>
                        </p>
                      </div>

                      <div className="relative mt-4 h-48 overflow-hidden rounded-2xl border border-[#166534]/15 bg-[#ECFDF5]">
                        <svg
                          viewBox="0 0 240 160"
                          className="h-full w-full text-[#166534]/15"
                          aria-hidden="true"
                        >
                          <path
                            d="M0 45 H240 M0 105 H240 M70 0 V160 M165 0 V160"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <circle
                            cx="120"
                            cy="80"
                            r="56"
                            fill="none"
                            stroke="#10B981"
                            strokeOpacity="0.35"
                            strokeDasharray="4 4"
                            strokeWidth="1.5"
                          />
                        </svg>

                        {/* NGO Hub Marker */}
                        <div
                          style={{ left: '50%', top: '50%' }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EAB308] px-2.5 py-1 text-[10px] font-bold text-[#052E16] shadow-md ring-2 ring-white"
                        >
                          Your NGO
                        </div>

                        {NGO_PREVIEW_DATA.listings.map((item) => {
                          const isSelected = selectedNgoListing.id === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedNgoListing(item)}
                              style={{
                                left: `${item.coords.x}%`,
                                top: `${item.coords.y}%`,
                              }}
                              aria-label={item.kitchen}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2 shadow-md transition-transform ${
                                isSelected
                                  ? 'scale-125 bg-[#166534] text-white ring-4 ring-white'
                                  : 'bg-white text-[#166534] hover:scale-110'
                              }`}
                            >
                              <MapPin className="h-4 w-4" aria-hidden="true" />
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs text-[#6B7280]">
                        <span>Distance: {selectedNgoListing.distance}</span>
                        <span className="font-semibold text-[#166534]">
                          {selectedNgoListing.pickupStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
