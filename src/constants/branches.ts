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

// Verified per-branch Google listing links (from the Google Business Profile
// API, checked by opening each one). Smart Auto has no single combined
// review page, so review buttons must send visitors to their own branch.
export const GOOGLE_REVIEW_LINKS: Record<string, { viewReviews: string; leaveReview: string }> = {
  motorcity: {
    viewReviews: "https://www.google.com/maps?cid=8335409308100544381",
    leaveReview: "https://search.google.com/local/writereview?placeid=ChIJxyz_20NvXz4RfUfRUppSrXM",
  },
  alquoz: {
    viewReviews: "https://www.google.com/maps?cid=11117077136779909086",
    leaveReview: "https://search.google.com/local/writereview?placeid=ChIJI7Gkie1rXz4R3hdiTsHKR5o",
  },
  mirdif: {
    viewReviews: "https://www.google.com/maps?cid=3503064169519479874",
    leaveReview: "https://search.google.com/local/writereview?placeid=ChIJCdS_zpdgXz4RQnybWU1inTA",
  },
  sharjah: {
    viewReviews: "https://www.google.com/maps?cid=12443821482880628834",
    leaveReview: "https://search.google.com/local/writereview?placeid=ChIJs-njQJZZXz4RYnh5X7VVsaw",
  },
};
