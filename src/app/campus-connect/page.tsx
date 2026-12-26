import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  Coins,
  GraduationCap,
  Layers,
  Link2,
  ShieldCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { CampusHeroIllustration } from "@/components/campus-connect/CampusHeroIllustration";
import { ReferralFeatureStrip } from "@/components/campus-connect/ReferralFeatureStrip";
import { ProcessStepCard } from "@/components/campus-connect/ProcessStepCard";
import { CommissionCalculator } from "@/components/campus-connect/CommissionCalculator";
import { ReferralJourney } from "@/components/campus-connect/ReferralJourney";
import { CampusConnectFaq } from "@/components/campus-connect/CampusConnectFaq";
import { ShareCampusConnectButton } from "@/components/campus-connect/ShareCampusConnectButton";

export const metadata: Metadata = {
  title: "SkillForge Campus Connect | Refer. Build. Earn.",
  description:
    "Connect with engineering students, discover project opportunities and earn 5% commission on eligible verified project payments.",
  alternates: {
    canonical: "https://skillforgetechnology.app/campus-connect",
  },
  openGraph: {
    title: "SkillForge Campus Connect | Refer. Build. Earn.",
    description:
      "Connect with engineering students, discover project opportunities and earn 5% commission on eligible verified project payments.",
    url: "https://skillforgetechnology.app/campus-connect",
    type: "website",
    images: ["https://skillforgetechnology.app/campus-connect/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillForge Campus Connect | Refer. Build. Earn.",
    description:
      "Connect with engineering students, discover project opportunities and earn 5% commission on eligible verified project payments.",
    images: ["https://skillforgetechnology.app/campus-connect/opengraph-image"],
  },
};

export default function CampusConnectPage() {
  return (
    <main className="min-h-screen bg-[#F5F8FC] pt-20 pb-20 text-[#101828] overflow-x-hidden">
      {/* 1. FULL-BLEED NAVY/CYAN SPLIT HERO + OVERLAPPING FEATURE STRIP */}
      <section className="relative bg-[#091638] lg:bg-[linear-gradient(90deg,#091638_0%,#0c235c_41.666%,#0c235c_100%)] text-white">
        <div className="grid w-full grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Content (46% on desktop, first on mobile) */}
          <div className="px-5 pt-10 pb-8 sm:px-8 lg:col-span-5 lg:py-14 lg:pl-12 lg:pr-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#06c8d8]/80 bg-[#00cddd]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#70f4ff]">
              <GraduationCap className="h-4 w-4" />
              SKILLFORGE CAMPUS CONNECT
            </span>

            <h1 className="mt-5 text-[30px] min-[390px]:text-[38px] sm:text-5xl lg:text-[38px] xl:text-[48px] 2xl:text-[58px] font-black tracking-tight leading-[1.03]">
              Your Network.{" "}
              <span className="block bg-gradient-to-r from-[#00d7df] to-[#21a8ff] bg-clip-text text-transparent">
                <span className="text-white">Your </span>Opportunity.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#e0e9fb]">
              Refer your friends, help them build engineering projects with SkillForge, and earn{" "}
              <strong className="text-[#00d9e6]">5% commission</strong> on verified eligible project
              payments.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <Link
                href="/campus-connect/register"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#1765f5] px-6 text-sm font-bold text-white shadow-[0_8px_18px_rgba(21,94,239,0.28)] hover:bg-blue-500 transition-colors"
              >
                <span>Become a Campus Partner</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/90 bg-[#09183e]/20 px-6 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                <span>See How It Works</span>
              </a>
              <ShareCampusConnectButton />
            </div>

            {/* Supporting Mini-Flow */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm sm:text-base font-extrabold text-white">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-5 w-5 text-[#00d4e2]" /> Refer
              </span>
              <span className="text-[#d9edff] font-normal">›</span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-5 w-5 text-[#00d4e2]" /> Build
              </span>
              <span className="text-[#d9edff] font-normal">›</span>
              <span className="inline-flex items-center gap-1.5">
                <Coins className="h-5 w-5 text-[#00d4e2]" /> Earn
              </span>
              <span className="ml-auto text-xs font-semibold">
                <Link href="/campus-connect/login" className="text-[#70f4ff] hover:underline">
                  Partner Login →
                </Link>
              </span>
            </div>
          </div>

          {/* Right Custom Illustration (54% on desktop) */}
          <div className="lg:col-span-7">
            <CampusHeroIllustration />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        {/* SECTION A – BENEFIT STRIP */}
        <div className="mt-4 lg:-mt-8 relative z-20">
          <ReferralFeatureStrip />
        </div>

        {/* SECTION B – HOW IT WORKS */}
        <section id="how-it-works" className="mt-14 scroll-mt-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center gap-3 text-xs font-extrabold uppercase tracking-[2.5px] text-[#155EEF]">
              <span className="h-[2px] w-10 bg-[#397af2]" />
              <span>HOW IT WORKS</span>
              <span className="h-[2px] w-10 bg-[#397af2]" />
            </div>
            <h2 className="mt-2 text-[28px] sm:text-4xl font-black tracking-tight text-[#101828]">
              Turn Connections Into Opportunities
            </h2>
          </div>

          <div className="relative mt-8 grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-7">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-[72px] left-[10%] right-[10%] border-t-[3px] border-dotted border-[#2375ee]"
            />
            <ProcessStepCard
              step="01"
              title="Register"
              description="Create your account and receive your referral code."
              icon={UserPlus}
            />
            <ProcessStepCard
              step="02"
              title="Share Link"
              description="Share your personal referral link with friends and classmates."
              icon={Link2}
            />
            <ProcessStepCard
              step="03"
              title="Refer a Student"
              description="Your friend registers and submits a project enquiry."
              icon={Users}
            />
            <ProcessStepCard
              step="04"
              title="Earn 5%"
              description="Earn commission on eligible verified project payments."
              icon={Wallet}
            />
          </div>
        </section>

        {/* SECTION C – COMMISSION CALCULATOR */}
        <section className="mt-14">
          <CommissionCalculator />
        </section>

        {/* SECTION D – WHY JOIN */}
        <section className="mt-14">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
              WHY JOIN
            </p>
            <h2 className="mt-1 text-[26px] sm:text-3xl font-extrabold text-[#101828]">
              More Than Just a Referral Programme.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Wallet, title: "Earn Through Referrals", desc: "Receive 5% on eligible verified project revenue." },
              { icon: BarChart3, title: "Personal Dashboard", desc: "Track referrals, projects, and earnings in one place." },
              { icon: CheckCircle2, title: "Track Every Referral", desc: "Real-time status from registration to payout." },
              { icon: ShieldCheck, title: "Transparent Commission", desc: "Clear, fair, and fully visible." },
              { icon: Award, title: "Campus Recognition", desc: "Get recognized as a SkillForge Campus Partner." },
              { icon: Users, title: "Build Your Network", desc: "Connect with peers across AI, IoT, and Software." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#155EEF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#101828]">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#64748B]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION E – REFERRAL JOURNEY */}
        <section className="mt-14">
          <ReferralJourney />
        </section>

        {/* SECTION F – FAQ */}
        <section className="mt-14 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-[#101828]">Frequently Asked Questions</h2>
          <div className="mt-5">
            <CampusConnectFaq />
          </div>
        </section>

        {/* SECTION G – FINAL CTA */}
        <section className="mt-14 rounded-3xl bg-[#0B1740] p-8 sm:p-12 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Your Campus. Your Connections. Your Opportunity.
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm sm:text-base text-slate-300">
            Join SkillForge Campus Connect and turn your network into meaningful opportunities.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/campus-connect/register"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-7 text-sm font-semibold text-white hover:bg-blue-500"
            >
              <span>Become a Campus Partner</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/campus-connect/login"
              className="text-sm font-semibold text-[#06C8D8] hover:underline"
            >
              Already a partner? Login
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
