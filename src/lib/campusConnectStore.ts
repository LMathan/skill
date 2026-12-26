import fs from "fs";
import path from "path";
import crypto from "crypto";

export type ReferralStatus =
  | "Registered"
  | "Enquiry Submitted"
  | "Validated"
  | "Payment Verified"
  | "Paid";

export interface CampusStudent {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  department: string;
  yearOfStudy: string;
  passwordHash: string;
  referralCode: string;
  referredByCode: string | null;
  createdAt: string;
}

export interface ReferralRecord {
  id: string;
  referrerId: string;
  referredStudentId: string;
  referredStudentName: string;
  projectCategory: string;
  projectValuation: number;
  collectedAmount: number;
  commissionAmount: number;
  status: ReferralStatus;
  payoutDate: string | null;
  updatedAt: string;
  auditLog: { timestamp: string; action: string }[];
}

interface CampusConnectDB {
  students: CampusStudent[];
  referrals: ReferralRecord[];
}

const DB_PATH = path.join(process.cwd(), "data", "campus-connect.json");

function readDB(): CampusConnectDB {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return { students: [], referrals: [] };
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw) as CampusConnectDB;
  } catch {
    return { students: [], referrals: [] };
  }
}

function writeDB(db: CampusConnectDB): void {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export function calculateCommission(collectedAmount: number): number {
  if (collectedAmount <= 0) return 0;
  return Math.round(collectedAmount * 0.05);
}

export function generateReferralCode(fullName: string): string {
  const prefix = fullName
    .replace(/[^a-zA-Z]/g, "")
    .slice(0, 3)
    .toUpperCase()
    .padEnd(3, "X");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SF-${prefix}${rand}`;
}

export function findStudentByEmail(email: string): CampusStudent | undefined {
  const db = readDB();
  return db.students.find((s) => s.email.toLowerCase() === email.toLowerCase());
}

export function findStudentById(id: string): CampusStudent | undefined {
  const db = readDB();
  return db.students.find((s) => s.id === id);
}

export function createStudent(input: {
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  department: string;
  yearOfStudy: string;
  passwordHash: string;
  referredByCode?: string | null;
}): CampusStudent {
  const db = readDB();
  const student: CampusStudent = {
    id: crypto.randomUUID(),
    fullName: input.fullName,
    email: input.email.toLowerCase(),
    mobile: input.mobile,
    college: input.college,
    department: input.department,
    yearOfStudy: input.yearOfStudy,
    passwordHash: input.passwordHash,
    referralCode: generateReferralCode(input.fullName),
    referredByCode: input.referredByCode || null,
    createdAt: new Date().toISOString(),
  };
  db.students.push(student);

  // Attribute referral if referredByCode matches an existing student
  if (input.referredByCode) {
    const referrer = db.students.find(
      (s) => s.referralCode.toUpperCase() === input.referredByCode!.toUpperCase()
    );
    if (referrer && referrer.id !== student.id) {
      db.referrals.push({
        id: crypto.randomUUID(),
        referrerId: referrer.id,
        referredStudentId: student.id,
        referredStudentName: student.fullName,
        projectCategory: "Pending Enquiry",
        projectValuation: 0,
        collectedAmount: 0,
        commissionAmount: 0,
        status: "Registered",
        payoutDate: null,
        updatedAt: new Date().toISOString(),
        auditLog: [
          {
            timestamp: new Date().toISOString(),
            action: `Referred by ${referrer.referralCode}`,
          },
        ],
      });
    }
  }

  writeDB(db);
  return student;
}

export function getReferralsForReferrer(referrerId: string): ReferralRecord[] {
  const db = readDB();
  return db.referrals.filter((r) => r.referrerId === referrerId);
}

export function getAllAdminData(): {
  students: Omit<CampusStudent, "passwordHash">[];
  referrals: ReferralRecord[];
} {
  const db = readDB();
  return {
    students: db.students.map(({ passwordHash: _pw, ...rest }) => rest),
    referrals: db.referrals,
  };
}

export function updateReferralByAdmin(input: {
  referralId: string;
  projectCategory?: string;
  projectValuation?: number;
  collectedAmount?: number;
  status?: ReferralStatus;
}): ReferralRecord | null {
  const db = readDB();
  const idx = db.referrals.findIndex((r) => r.id === input.referralId);
  if (idx === -1) return null;

  const current = db.referrals[idx];
  const nextCollected =
    typeof input.collectedAmount === "number" ? input.collectedAmount : current.collectedAmount;
  const nextStatus = input.status ?? current.status;
  // Never calculate payable commission from uncollected quotation; only from collectedAmount
  const nextCommission =
    nextStatus === "Payment Verified" || nextStatus === "Paid"
      ? calculateCommission(nextCollected)
      : 0;

  const updated: ReferralRecord = {
    ...current,
    projectCategory: input.projectCategory ?? current.projectCategory,
    projectValuation:
      typeof input.projectValuation === "number"
        ? input.projectValuation
        : current.projectValuation,
    collectedAmount: nextCollected,
    commissionAmount: nextCommission,
    status: nextStatus,
    payoutDate: nextStatus === "Paid" ? new Date().toISOString() : current.payoutDate,
    updatedAt: new Date().toISOString(),
    auditLog: [
      ...current.auditLog,
      {
        timestamp: new Date().toISOString(),
        action: `Admin updated status=${nextStatus}, valuation=₹${input.projectValuation ?? current.projectValuation}, collected=₹${nextCollected}, commission=₹${nextCommission}`,
      },
    ],
  };

  db.referrals[idx] = updated;
  writeDB(db);
  return updated;
}
