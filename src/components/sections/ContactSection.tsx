import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { COMPANY_INFO } from "@/data/company";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 py-24 lg:py-32 px-6 lg:px-14 border-t border-[#E5E9E7] bg-[#F7F8F5]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-1">
            <span className="font-mono text-[11px] font-bold text-[#2563EB]">
              # CONNECT WITH ARCHITECTS
            </span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#172B3A] sm:text-5xl lg:text-[52px] leading-tight">
            Book a Technical{" "}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Discovery Call
            </span>
          </h2>

          <p className="text-base leading-relaxed text-[#526B7A]">
            Discuss deployment stacks, database structures, and development budgets with our solutions design coordinators.
          </p>
        </div>

        {/* Content Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Headquarters Operation Node */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#172B3A]">
              Headquarters Operation Node
            </p>

            <div className="space-y-4">
              {/* R&D Hub */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E5E9E7] bg-white p-5 shadow-sm transition-all hover:shadow-md">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] to-[#60A5FA]" />
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/20 text-[#2563EB]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#172B3A]">
                      Perundurai R&amp;D Hub
                    </p>
                    <p className="mt-0.5 text-xs text-[#526B7A]">
                      {COMPANY_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Active Support Lines */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E5E9E7] bg-white p-5 shadow-sm transition-all hover:shadow-md">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7C3AED] to-[#C084FC]" />
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#172B3A]">
                      Active Support Lines
                    </p>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                      className="mt-0.5 block text-xs font-mono text-[#526B7A] hover:text-[#172B3A] transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Primary Contact Email */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E5E9E7] bg-white p-5 shadow-sm transition-all hover:shadow-md">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#059669] to-[#34D399]" />
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#059669]/10 border border-[#059669]/20 text-[#059669]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#172B3A]">
                      Primary Contact Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-0.5 block text-xs font-mono text-[#526B7A] hover:text-[#172B3A] transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours of Operations */}
              <div className="rounded-2xl border border-[#E5E9E7] bg-white/70 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#526B7A]/10 text-[#526B7A]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#172B3A]">
                      Hours of Operations
                    </p>
                    <p className="mt-0.5 text-xs text-[#526B7A]">
                      Mon - Fri: 9:00 AM - 6:00 PM (IST)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Submission Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
