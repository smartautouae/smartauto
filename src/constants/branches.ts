// constants/branches.ts  ← shared across all service pages
import type { Branch } from "@/components/BookingModal";

export const BRANCHES: Branch[] = [
  { name: "MotorCity", area: "Dubai",   phone: "+971 56 726 9666", whatsapp: "971567269666" },
  { name: "Al Quoz",   area: "Dubai",   phone: "+971 56 726 9666", whatsapp: "971567269666" },
  { name: "Mirdif",    area: "Dubai",   phone: "+971 55 782 3731", whatsapp: "971557823731" },
  { name: "Sharjah",   area: "Sharjah", phone: "+971 56 425 5770", whatsapp: "971564255770" },
];

// Google Business Profile figures, snapshot Dec 2026
// Real per-branch Google ratings. Keyed by the branch id used on the
// branches and contact pages. Does not include the home-service listing.
export const BRANCH_RATINGS: Record<string, { rating: string; reviews: number }> = {
  motorcity: { rating: "4.7", reviews: 297 },
  alquoz:    { rating: "4.7", reviews: 139 },
  mirdif:    { rating: "4.8", reviews: 178 },
  sharjah:   { rating: "4.9", reviews: 53 },
};

// Small muted note shown once near each place the ratings appear.
export const RATINGS_AS_OF_NOTE = "Google ratings as of Dec 2026";
