"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

interface ProjectCenterEnquiryFormProps {
  defaultCategory?: string;
  heading?: string;
}

export function ProjectCenterEnquiryForm({
  defaultCategory = "Final Year Engineering Project",
  heading = "Project & Workshop Enquiry",
}: ProjectCenterEnquiryFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [department, setDepartment] = useState("ECE / EEE");
  const [academicYear, setAcademicYear] = useState("Final Year");
  const [category, setCategory] = useState(defaultCategory);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consent) return;
    setSubmitting(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim() || "student-enquiry@skillforgetechnology.app",
          phone: phone.trim(),
          company: college.trim() || "Student / College",
          service: `Project Center: ${category}`,
          message: `Vertical: Engineering Project Center\nCollege: ${college}\nDepartment: ${department}\nYear: ${academicYear}\nCategory: ${category}\nDetails: ${description}`,
        }),
      });
      if (!res.ok) {
        throw new Error("Submission failed");
      }
      setStatus("success");
      setName("");
      setCollege("");
      setPhone("");
      setEmail("");
      setDescription("");
      setStep(1);
    } catch {
      setStatus("error");
      setErrorMsg("Could not submit online right now. Please use WhatsApp or call +91 93455 18760.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/919345518760?text=${encodeURIComponent(
    `Hello SkillForge Engineering Project Center, I would like to enquire about ${category}.`
  )}`;

  return (
    <div className="rounded-2xl border border-[#DCE5F2] bg-white p-5 sm:p-8 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">{heading}</h2>
        {status !== "success" && (
          <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#155EEF]">
            Step {step} of 3
          </span>
        )}
      </div>

      {/* Progress Bar */}
      {status !== "success" && (
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E5EAF2]">
          <div
            className="h-full rounded-full bg-[#155EEF] transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      )}

      {status === "success" ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>Enquiry Received</span>
          </div>
          <p className="mt-1 text-sm">
            Thank you! Our Engineering Project Center team will contact you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Student / Faculty Name *"
                  className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
                />
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="College / Institution Name"
                  className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  aria-label="Department"
                  className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 text-sm text-[#111827]"
                >
                  <option>CSE / IT</option>
                  <option>ECE / EEE</option>
                  <option>Biomedical</option>
                  <option>Mechanical / Mechatronics</option>
                  <option>Polytechnic / Diploma</option>
                  <option>Faculty / HOD</option>
                </select>

                <select
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  aria-label="Academic Year"
                  className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 text-sm text-[#111827]"
                >
                  <option>Final Year</option>
                  <option>3rd Year</option>
                  <option>2nd Year</option>
                  <option>Diploma</option>
                  <option>Institution / Faculty</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (name.trim()) setStep(2);
                }}
                disabled={!name.trim()}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-6 text-sm font-semibold text-white hover:bg-[#1249C7] disabled:opacity-50 cursor-pointer"
              >
                <span>Next: Project Details</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Enquiry Category"
                className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 text-sm text-[#111827]"
              >
                <option>Final Year Engineering Project</option>
                <option>Mini Project</option>
                <option>AI & ML Project</option>
                <option>IoT & Embedded Systems</option>
                <option>Biomedical Project</option>
                <option>Robotics & Automation</option>
                <option>Workshop / College Training</option>
                <option>Student Internship</option>
                <option>Hardware Kits</option>
              </select>

              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your project idea, preferred technology, or workshop requirement..."
                className="w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] p-3.5 text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
              />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-5 text-sm font-semibold text-[#111827] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-6 text-sm font-semibold text-white hover:bg-[#1249C7] cursor-pointer"
                >
                  <span>Next: Contact Info</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number *"
                  className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm text-[#111827] focus:border-[#155EEF] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#475569]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-[#DCE5F2]"
                />
                <span>I consent to SkillForge Technologies contacting me regarding this enquiry.</span>
              </label>

              {status === "error" && (
                <p className="text-sm font-medium text-red-600">{errorMsg}</p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-5 text-sm font-semibold text-[#111827] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-6 text-sm font-semibold text-white hover:bg-[#1249C7] disabled:opacity-60 cursor-pointer"
                >
                  <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-5 text-sm font-semibold text-[#111827] hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
