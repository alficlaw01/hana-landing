// Generate a unique short referral code from an email + timestamp
export function generateReferralCode(email: string): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  const domain = email.split("@")[0];
  const base = domain.replace(/[^a-z0-9]/gi, "").slice(0, 4).toLowerCase();
  const suffix = Array.from({ length: 4 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
  return `${base}${suffix}`;
}

// Get the full referral URL for a given code
export function getReferralUrl(code: string): string {
  const base =
    process.env.NEXT_PUBLIC_BASE_URL || "https://hana.dating";
  return `${base}/?ref=${code}`;
}
