"use client";

import React, { useMemo, useState } from "react";
import {
  Mail,
  Phone,
  Calendar,
  Clock,
  Copy,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Loader2,
} from "lucide-react";

const TIME_SLOTS = [
  "10:00 AM – 11:00 AM",
  "2:00 PM – 3:00 PM",
  "6:00 PM – 7:00 PM",
  "9:00 PM – 10:00 PM",
];

interface ContactLoungeModalProps {
  open: boolean;
  initialTab?: "contact" | "booking";
  onClose: () => void;
}

export function ContactLoungeModal({
  open,
  initialTab = "contact",
  onClose,
}: ContactLoungeModalProps) {
  const [tab, setTab] = useState<"contact" | "booking">(initialTab);
  const [statusHint, setStatusHint] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  // Calendar state
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Software Development");
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<"success" | "error" | null>(null);

  if (!open) return null;

  const monthName = new Date(viewYear, viewMonth, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canConfirm = Boolean(selectedDate && selectedSlot && isEmailValid && !submitting);

  const handleCopy = (text: string, field: "email" | "phone") => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canConfirm || !selectedDate || !selectedSlot) return;
    setSubmitting(true);
    setSubmitResult(null);
    try {
      const res = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim() || email.split("@")[0],
          email: email.trim(),
          mobileNumber: phone.trim() || undefined,
          serviceCategory: service,
          date: selectedDate.toDateString(),
          slot: selectedSlot,
        }),
      });
      if (res.ok) {
        setSubmitResult("success");
      } else {
        setSubmitResult("error");
      }
    } catch {
      setSubmitResult("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact SkillForge"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 sm:p-6 backdrop-blur-md"
    >
      <div className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[#38BDF8]/30 bg-[#0F172A]/95 text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 hover:bg-white/20 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 px-6 pt-5 pb-4">
          <button
            type="button"
            onClick={() => setTab("contact")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              tab === "contact"
                ? "bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white"
                : "bg-white/10 text-white/70 hover:text-white"
            }`}
          >
            Contact SkillForge
          </button>
          <button
            type="button"
            onClick={() => setTab("booking")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              tab === "booking"
                ? "bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white"
                : "bg-white/10 text-white/70 hover:text-white"
            }`}
          >
            Schedule a Discovery Call
          </button>
        </div>

        {tab === "contact" ? (
          <div className="p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-black tracking-tight">CONTACT SKILLFORGE</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Choose how you would like to connect with our engineering team.
            </p>

            {/* 01 — EMAIL US */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#38BDF8]/30 bg-white/5 p-4">
              <a
                href="mailto:info@skillforgetechnology.app"
                onClick={() => setStatusHint("Opening your email application...")}
                className="flex items-center gap-3.5 flex-1 min-w-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#38BDF8]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-bold text-[#38BDF8]">
                    01 — EMAIL US
                  </div>
                  <div className="truncate text-sm font-bold text-white">
                    info@skillforgetechnology.app
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("info@skillforgetechnology.app", "email")}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/90 hover:bg-white/20 cursor-pointer"
              >
                {copiedField === "email" ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedField === "email" ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* 02 — CALL US */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#38BDF8]/30 bg-white/5 p-4">
              <a
                href="tel:+919345518760"
                onClick={() => setStatusHint("Connecting to SkillForge...")}
                className="flex items-center gap-3.5 flex-1 min-w-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-bold text-[#60A5FA]">
                    02 — CALL US
                  </div>
                  <div className="text-sm font-bold text-white">+91 93455 18760</div>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("+919345518760", "phone")}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/90 hover:bg-white/20 cursor-pointer"
              >
                {copiedField === "phone" ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* 03 — SCHEDULE A DISCOVERY CALL */}
            <button
              type="button"
              onClick={() => setTab("booking")}
              className="w-full flex items-center justify-between gap-4 rounded-2xl border border-[#7C3AED]/40 bg-gradient-to-r from-[#2563EB]/20 to-[#7C3AED]/20 p-4 text-left hover:from-[#2563EB]/30 hover:to-[#7C3AED]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/30 text-[#C4B5FD]">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#C4B5FD]">
                    03 — SCHEDULE A DISCOVERY CALL
                  </div>
                  <div className="text-sm font-bold text-white">
                    Book a one-hour technical consultation with our team.
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-white/80" />
            </button>

            {statusHint && (
              <p className="text-xs font-medium text-[#38BDF8]">{statusHint}</p>
            )}
          </div>
        ) : (
          <form onSubmit={handleBookSubmit} className="p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Schedule a Technical Discovery Call
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Choose a suitable one-hour engineering discovery slot with our team.
            </p>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Calendar */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold">{monthName}</span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (viewMonth === 0) {
                          setViewMonth(11);
                          setViewYear((y) => y - 1);
                        } else setViewMonth((m) => m - 1);
                      }}
                      className="rounded-lg p-1 hover:bg-white/10 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (viewMonth === 11) {
                          setViewMonth(0);
                          setViewYear((y) => y + 1);
                        } else setViewMonth((m) => m + 1);
                      }}
                      className="rounded-lg p-1 hover:bg-white/10 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-400 mb-1">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                    <div key={`e-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const dObj = new Date(viewYear, viewMonth, day);
                    const isPast = dObj < today;
                    const isSelected =
                      selectedDate?.toDateString() === dObj.toDateString();
                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={isPast}
                        onClick={() => setSelectedDate(dObj)}
                        className={`h-8 rounded-lg font-semibold transition-colors ${
                          isPast
                            ? "text-slate-600 opacity-40 line-through cursor-not-allowed"
                            : isSelected
                            ? "bg-[#2563EB] text-white cursor-pointer"
                            : "hover:bg-white/15 text-slate-200 cursor-pointer"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Time Slots & Email */}
              <div className="flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-300 mb-2">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Select 1-Hour Slot
                    </span>
                    <span className="text-[#38BDF8]">India Standard Time (IST)</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const now = new Date();
                      const isToday =
                        selectedDate?.toDateString() === now.toDateString();
                      let slotPast = false;
                      if (isToday) {
                        const match = slot.match(/^(\d+):(\d+)\s*(AM|PM)/i);
                        if (match) {
                          let hour = parseInt(match[1], 10);
                          const min = parseInt(match[2], 10);
                          const period = match[3].toUpperCase();
                          if (period === "PM" && hour !== 12) hour += 12;
                          if (period === "AM" && hour === 12) hour = 0;
                          slotPast =
                            now.getHours() + now.getMinutes() / 60 >=
                            hour + min / 60;
                        }
                      }
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={slotPast}
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-xl border px-3 py-2 text-xs font-bold text-left transition-all ${
                            slotPast
                              ? "border-white/5 bg-white/[0.02] text-slate-600 opacity-45 line-through cursor-not-allowed"
                              : selectedSlot === slot
                              ? "border-[#38BDF8] bg-[#2563EB]/30 text-white cursor-pointer"
                              : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 cursor-pointer"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-300 mb-1">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 mb-1">
                      Service Category
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#1E293B] px-3 py-1.5 text-xs text-white focus:border-[#38BDF8] focus:outline-none"
                    >
                      <option value="Software Development">Software Development</option>
                      <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                      <option value="Embedded Systems & IoT">Embedded Systems &amp; IoT</option>
                      <option value="Automation Solutions">Automation Solutions</option>
                      <option value="Digital Marketing & Creative">Digital Marketing &amp; Creative</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 mb-1">
                      Corporate Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Summary & Submit */}
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="text-[11px] text-slate-300">
                {selectedDate && selectedSlot
                  ? `Selected: ${selectedDate.toDateString()} • ${selectedSlot} (IST)`
                  : "Select a date, time slot, and enter your corporate email."}
              </div>
              <button
                type="submit"
                disabled={!canConfirm}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-2.5 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Confirm Discovery Call</span>
              </button>
            </div>

            {submitResult === "success" && (
              <p className="mt-3 text-xs font-semibold text-emerald-400">
                Discovery call request sent to SkillForge Technologies.
              </p>
            )}
            {submitResult === "error" && (
              <p className="mt-3 text-xs font-semibold text-rose-400">
                Unable to submit right now. Please email info@skillforgetechnology.app directly.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
