/** Tokens de design da apresentação NextLevel para agências.
 * Centraliza cores, superfícies, sombras e transições usadas em /apresentacao.
 */

export const colors = {
  brandPrimary: "#0A7AE4",
  brandPrimaryDark: "#086BCA",
  brandBackground: "#F8FAFC",
  brandCard: "#FFFFFF",
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  textMuted: "#94A3B8",
  success: "rgba(34, 224, 138, 0.1)",
  warning: "rgba(251, 191, 36, 0.1)",
  info: "rgba(10, 122, 228, 0.1)",
} as const;

export const surfaces = {
  card: "var(--color-brandCard)",
  cardHover: "rgba(255, 255, 255, 0.95)",
  heroOverlay: "rgba(0, 0, 0, 0.3)",
  heroTextOverlay: "rgba(0, 0, 0, 0.55)",
} as const;

export const shadows = {
  base: "0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)",
  elevated:
    "0 10px 40px rgba(0, 0, 0, 0.12), 0 4px 16px rgba(0, 0, 0, 0.08)",
  cta: "0 20px 50px -12px rgba(10, 122, 228, 0.4)",
} as const;

export const transitions = {
  fast: "150ms ease",
  normal: "250ms ease",
  slow: "350ms cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const spacing = {
  cardRadius: "16px",
  sectionMaxWidth: "1280px",
} as const;
