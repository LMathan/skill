"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReferralRecord, ReferralStatus } from "@/lib/campusConnectStore";

export interface AdminStudent {
  id: string;
  full_name: string;
  email: string;
  mobile: string;
  college: string;
  department: string;
  year_of_study: string;
  referral_code: string;
  referred_by_code: string | null;
  created_at?: string;
}

export interface AdminEnquiry {
  id: string;
  student_id: string;
  student_name: string;
  student_email: string;
  student_mobile: string;
  student_college: string;
  enquiry_type: string;
  project_title: string;
  description: string;
  project_category: string;
  budget_range: string;
  timeline: string;
  status: string;
  quoted_amount: number;
  payment_status: string;
  created_at: string;
}

interface AdminContextValue {
  adminKey: string;
  unlocked: boolean;
  loading: boolean;
  error: string;
  enquiries: AdminEnquiry[];
  referrals: ReferralRecord[];
  students: AdminStudent[];
  unlock: (key: string) => Promise<boolean>;
  lock: () => void;
  refresh: () => Promise<void>;
  updateEnquiry: (
    enquiryId: string,
    status: string,
    quotedAmount: number,
    paymentStatus: string
  ) => Promise<boolean>;
  updateReferral: (
    referralId: string,
    projectValuation: number,
    collectedAmount: number,
    status: ReferralStatus
  ) => Promise<boolean>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [adminKey, setAdminKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [enquiries, setEnquiries] = useState<AdminEnquiry[]>([]);
  const [referrals, setReferrals] = useState<ReferralRecord[]>([]);
  const [students, setStudents] = useState<AdminStudent[]>([]);

  const fetchWithKey = useCallback(async (key: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/campus-connect/admin", {
        headers: { "x-admin-key": key },
      });
      if (!res.ok) {
        setError("Invalid admin key.");
        setUnlocked(false);
        return false;
      }
      const json = await res.json();
      setEnquiries(json.enquiries || []);
      setReferrals(json.referrals || []);
      setStudents(json.students || []);
      setUnlocked(true);
      return true;
    } catch {
      setError("Failed to connect to admin API.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("sf_cc_admin_key");
      if (saved) {
        setAdminKey(saved);
        void fetchWithKey(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, [fetchWithKey]);

  const unlock = async (key: string) => {
    setAdminKey(key);
    const ok = await fetchWithKey(key);
    if (ok) {
      try {
        sessionStorage.setItem("sf_cc_admin_key", key);
      } catch {
        // ignore
      }
    }
    return ok;
  };

  const lock = () => {
    setUnlocked(false);
    setAdminKey("");
    try {
      sessionStorage.removeItem("sf_cc_admin_key");
    } catch {
      // ignore
    }
  };

  const refresh = async () => {
    if (adminKey) await fetchWithKey(adminKey);
  };

  const updateEnquiry = async (
    enquiryId: string,
    status: string,
    quotedAmount: number,
    paymentStatus: string
  ) => {
    const res = await fetch("/api/campus-connect/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({ type: "enquiry", enquiryId, status, quotedAmount, paymentStatus }),
    });
    if (!res.ok) return false;
    setEnquiries((prev) =>
      prev.map((e) =>
        e.id === enquiryId
          ? { ...e, status, quoted_amount: quotedAmount, payment_status: paymentStatus }
          : e
      )
    );
    return true;
  };

  const updateReferral = async (
    referralId: string,
    projectValuation: number,
    collectedAmount: number,
    status: ReferralStatus
  ) => {
    const res = await fetch("/api/campus-connect/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({ type: "referral", referralId, projectValuation, collectedAmount, status }),
    });
    if (!res.ok) return false;
    const json = await res.json();
    setReferrals((prev) => prev.map((r) => (r.id === referralId ? json.referral : r)));
    return true;
  };

  return (
    <AdminContext.Provider
      value={{
        adminKey,
        unlocked,
        loading,
        error,
        enquiries,
        referrals,
        students,
        unlock,
        lock,
        refresh,
        updateEnquiry,
        updateReferral,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
  return ctx;
}
