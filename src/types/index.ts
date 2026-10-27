// ─── MediMitra Type Definitions ───────────────────────────────────────────────
// NOTE: All data here is illustrative sample data only.
// No real patient or health information is stored or used.

export type Language = 'en' | 'hi' | 'mr';

export interface Translation {
  en: string;
  hi: string;
  mr: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string; // e.g. "Father", "Mother", "Child"
  age: number;
  avatarInitials: string;
  avatarColor: string;
  medicineCount: number;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  purpose: Translation;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  prescribedFor: string; // family member name
  pillsRemaining: number;
  totalPills: number;
  color: string; // pill card accent color
  icon: string; // emoji icon
  nextDose: string; // ISO time string
  tags: string[];
}

export interface Reminder {
  id: string;
  medicineName: string;
  memberName: string;
  time: string; // e.g. "08:00 AM"
  dosage: string;
  status: 'upcoming' | 'taken' | 'missed';
  icon: string;
  color: string;
}

export interface QuickAction {
  id: string;
  title: Translation;
  description: Translation;
  icon: string;
  color: string;
  gradient: string;
  isComingSoon?: boolean;
}
