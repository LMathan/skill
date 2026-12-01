"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, FileText, Heart, Mail, Send } from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { COMPANY_INFO } from "@/data/company";

const SERVICE_OPTIONS: ContactFormValues["serviceRequired"][] = [
  "Software Development",
  "AI & Data Solutions",
  "Embedded Systems",
  "Automation & IoT",
  "Digital Solutions",
  "Product Inquiry",
];

interface SubmissionState {
  status: "idle" | "success" | "error" | "unconfigured";
  message: string;
}

export function ContactForm() {
  const [tab, setTab] = useState<"scope" | "feedback">("scope");
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
    message: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      serviceRequired: "Software Development",
      projectDescription: "",
      inquiryType: "scope",
    },
  });

  const handleTabChange = (newTab: "scope" | "feedback") => {
    setTab(newTab);
    setValue("inquiryType", newTab);
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmission({ status: "idle", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (response.ok && data.ok) {
        setSubmission({
          status: "success",
          message:
            data.message ??
            "Thank you. Your project enquiry has been delivered to solutions coordinators.",
        });
        reset();
        return;
      }

      if (data.configured === false) {
        setSubmission({
          status: "unconfigured",
          message:
            data.message ??
            "Email delivery backend is not configured on this host. Please submit your requirements directly via email.",
        });
        return;
      }

      setSubmission({
        status: "error",
        message:
          data.message ?? "Unable to submit your enquiry. Please try again.",
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "Network error while sending your enquiry. Please try again or email us directly.",
      });
    }
  };

  return (
    <div className="rounded-3xl border border-[#E5E9E7] bg-white p-7 sm:p-9 shadow-xl">
      <div className="border-b border-[#E5E9E7] pb-5">
        <h3 className="text-xl font-bold text-[#172B3A]">
          Submit Scope Inquiry
        </h3>
        <p className="mt-1 text-xs text-[#526B7A]">
          Submit your target features to receive a granular architecture quote and timeframe schedule within 24 hours.
        </p>
      </div>

      {/* Mode Selector */}
      <div className="mt-6 flex rounded-2xl border border-[#E5E9E7] bg-[#F1F0E9] p-1.5">
        <button
          type="button"
          onClick={() => handleTabChange("scope")}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all cursor-pointer ${
            tab === "scope"
              ? "bg-white text-[#172B3A] shadow-sm font-bold"
              : "text-[#526B7A] hover:text-[#172B3A]"
          }`}
        >
          <FileText className="h-3.5 w-3.5 text-[#2563EB]" />
          <span>Request Technical Scope</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("feedback")}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all cursor-pointer ${
            tab === "feedback"
              ? "bg-white text-[#172B3A] shadow-sm font-bold"
              : "text-[#526B7A] hover:text-[#172B3A]"
          }`}
        >
          <Heart className="h-3.5 w-3.5 text-[#7C3AED]" />
          <span>Submit Client Feedback</span>
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#526B7A]"
          >
            FULL NAME <span className="text-rose-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="e.g., Alexander Mercer"
            {...register("fullName")}
            className="mt-2 w-full rounded-xl border border-[#E5E9E7] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder-[#526B7A]/50 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none transition-colors"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#526B7A]"
            >
              CORPORATE EMAIL ADDRESS <span className="text-rose-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="e.g., alex@enterprise.com"
              {...register("email")}
              className="mt-2 w-full rounded-xl border border-[#E5E9E7] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder-[#526B7A]/50 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none transition-colors"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#526B7A]"
            >
              MOBILE PHONE NUMBER
            </label>
            <input
              id="phone"
              type="text"
              placeholder="e.g., +1 (555) 019-2834"
              {...register("phone")}
              className="mt-2 w-full rounded-xl border border-[#E5E9E7] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder-[#526B7A]/50 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none transition-colors"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-rose-500">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#526B7A]"
          >
            SELECT DEVELOPMENT DIVISION <span className="text-rose-500">*</span>
          </label>
          <select
            id="serviceRequired"
            {...register("serviceRequired")}
            className="mt-2 w-full rounded-xl border border-[#E5E9E7] bg-white px-4 py-3 text-sm text-[#172B3A] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none transition-colors"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-white text-[#172B3A]">
                {option}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p className="mt-1 text-xs text-rose-500">
              {errors.serviceRequired.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectDescription"
            className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#526B7A]"
          >
            SYSTEM SCOPE OUTLINE <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="projectDescription"
            rows={4}
            placeholder="Outline database sizes, compliance requirements, or target launch constraints..."
            {...register("projectDescription")}
            className="mt-2 w-full rounded-xl border border-[#E5E9E7] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder-[#526B7A]/50 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none resize-y transition-colors"
          />
          {errors.projectDescription && (
            <p className="mt-1 text-xs text-rose-500">
              {errors.projectDescription.message}
            </p>
          )}
        </div>

        {submission.status === "success" && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-xs text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{submission.message}</span>
          </div>
        )}

        {submission.status === "error" && (
          <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-xs text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
            <span>{submission.message}</span>
          </div>
        )}

        {submission.status === "unconfigured" && (
          <div className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{submission.message}</span>
            </div>
            <a
              href={`mailto:${COMPANY_INFO.email}?subject=Project%20Scope%20Inquiry`}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400 bg-white px-4 py-2 text-xs font-medium text-[#172B3A] hover:border-[#2563EB] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Email {COMPANY_INFO.email} directly</span>
            </a>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] px-6 py-4 text-sm font-bold text-white shadow-lg transition-all hover:opacity-95 disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{isSubmitting ? "Submitting Scope to Core..." : "Submit Scope to Core"}</span>
        </button>
      </form>
    </div>
  );
}
