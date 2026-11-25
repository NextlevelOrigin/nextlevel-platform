/** Tokens de design da apresentação NextLevel para agências.
 * Centraliza cores, tipografia, superfícies, sombras e transições.
 * Estética de alta performance: marinho profundo, azul elétrico,
 * superfície branca com profundidade e tipografia serif para títulos.
 */

export const colors = {
  brandPrimary: "#0A7AE4",
  brandPrimaryDark: "#086BCA",
  brandBackground: "#F8FAFC",
  brandCard: "#FFFFFF",
  surfaceElevated: "#FFFFFF",
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  textMuted: "#94A3B8",
  textInverse: "#FFFFFF",
  accentBlue: "#0A7AE4",
  accentBlueGlow: "rgba(10, 122, 228, 0.15)",
  accentIndigo: "#4F46E5",
  accentEmerald: "#10B981",
  accentAmber: "#F59E0B",
  accentRose: "#E11D48",
  success: "rgba(34, 224, 138, 0.1)",
  warning: "rgba(251, 191, 36, 0.1)",
  info: "rgba(10, 122, 228, 0.1)",
  heroGradientStart: "#0B1120",
  heroGradientEnd: "#0A192F",
  heroOverlay: "rgba(0, 0, 0, 0.55)",
} as const;

export const typography = {
  // Playfair Display — serif sofisticada para títulos (arquivos já em public/fonts/)
  display: "var(--nl-font-playfair)",
  // Inter — limpa e moderna para corpo de texto
  body: "var(--nl-font-text)",
  // Jakarta Sans — alternativa para elementos de UI
  ui: "var(--nl-font-display)",
} as const;

export const fontSizes = {
  h1: "clamp(2.5rem, 6vw, 4.5rem)",
  h2: "clamp(1.875rem, 4vw, 3rem)",
  h3: "clamp(1.25rem, 2.5vw, 1.75rem)",
  body: "1rem",
  small: "0.875rem",
  xs: "0.75rem",
} as const;

export const surfaces = {
  card: "var(--color-brandCard)",
  cardHover: "rgba(255, 255, 255, 0.95)",
  heroOverlay: "rgba(0, 0, 0, 0.55)",
  heroTextOverlay: "linear-gradient(to bottom, rgba(11, 17, 32, 0.8), transparent 40%, rgba(11, 17, 32, 0.95))",
  glass: "rgba(255, 255, 255, 0.7)",
} as const;

export const shadows = {
  base: "0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)",
  elevated:
    "0 10px 40px rgba(0, 0, 0, 0.12), 0 4px 16px rgba(0, 0, 0, 0.08)",
  cta: "0 20px 50px -12px rgba(10, 122, 228, 0.4)",
  glow: "0 0 40px rgba(10, 122, 228, 0.25)",
} as const;

export const transitions = {
  fast: "150ms ease",
  normal: "250ms ease",
  slow: "350ms cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const spacing = {
  cardRadius: "20px",
  sectionMaxWidth: "1200px",
  sectionPadding: "6rem",
} as const;

export const borderRadius = {
  card: "20px",
  pill: "9999px",
} as const;
