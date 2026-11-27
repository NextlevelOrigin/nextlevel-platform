:root {
  /* ===== Contrato do motor (settings do painel) ===== */
  --color-background: {{ settings.background_color | default('#FBF7F1') }};
  --color-surface: {{ settings.surface_color | default('#F6EFE7') }};
  --color-text: {{ settings.text_color | default('#2B2118') }};
  --color-muted: {{ settings.muted_color | default('#7A6A5C') }};
  --color-accent: {{ settings.accent_color | default('#B8935A') }};
  --color-accent-strong: {{ settings.accent_strong_color | default('#8C6527') }};
  --color-button-background: {{ settings.button_background_color | default('#B8935A') }};
  --color-button-text: {{ settings.button_foreground_color | default('#FFFFFF') }};

  /* ===== Marca Império Maia (semi joias — não sobrescrever por seção) ===== */
  --sn-navy-deep: #1E1511;
  --sn-navy: #2A1E16;
  --sn-navy-soft: #3A2A1E;
  --sn-accent: #B8935A;
  --sn-accent-strong: #8C6527;
  --sn-accent-soft: #E8C98F;
  --sn-cyan: #D9A05B;
  --sn-focus: #8C6527;

  /* ===== Cor verde Império Maia ===== */
  --ip-green: #4CAF50;
  --ip-green-strong: #2E7D32;
  --ip-green-soft: #81C784;
  --ip-green-glow: rgba(76, 175, 80, 0.35);

  /* ===== Cor semântica ===== */
  --sn-bg: #FBF7F1;
  --sn-surface: #F6EFE7;
  --sn-surface-2: #EFE5D8;
  --sn-line: rgba(43, 33, 24, 0.10);
  --sn-line-strong: rgba(43, 33, 24, 0.18);
  --sn-text: #2B2118;
  --sn-text-soft: #4A3B2F;
  --sn-muted: #7A6A5C;
  --sn-text-on-dark: #F7EBD8;
  --sn-text-on-dark-soft: #E0CDB2;
  --sn-text-on-dark-muted: #C2AD8E;
  --sn-dock-muted: #CBB795;
  --sn-soft: #9A8A76;
  --sn-neon: #D9A05B;
  --sn-neon-2: #C98B6B;
  --sn-success: #3E7C4F;
  --sn-danger: #B4443A;
  --sn-warning: #A06A2C;

  /* ===== Tipografia ===== */
  --sn-font: "Muli", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-headings: "Muli", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-body: var(--sn-font);
  --sn-fs-11: 0.6875rem;
  --sn-fs-12: 0.75rem;
  --sn-fs-13: 0.8125rem;
  --sn-fs-14: 0.875rem;
  --sn-fs-15: 0.9375rem;
  --sn-fs-16: 1rem;
  --sn-fs-18: 1.125rem;
  --sn-fs-22: 1.375rem;
  --sn-fs-28: clamp(1.5rem, 1.2rem + 1vw, 1.75rem);
  --sn-fs-34: clamp(1.75rem, 1.3rem + 1.6vw, 2.125rem);
  --sn-fs-42: clamp(2rem, 1.4rem + 2.2vw, 2.625rem);
  --sn-fs-52: clamp(2.25rem, 1.5rem + 3vw, 3.25rem);

  /* ===== Espaço (escala 4) ===== */
  --sn-1: 4px;
  --sn-2: 8px;
  --sn-3: 12px;
  --sn-4: 16px;
  --sn-5: 20px;
  --sn-6: 24px;
  --sn-7: 32px;
  --sn-8: 40px;
  --sn-9: 48px;
  --sn-10: 64px;
  --sn-11: 80px;

  /* ===== Raio ===== */
  --sn-r-xs: 6px;
  --sn-r-sm: 10px;
  --sn-r-md: 14px;
  --sn-r-card: 16px;
  --sn-r-lg: 20px;
  --sn-r-xl: 28px;
  --sn-r-pill: 999px;

  /* ===== Sombra ===== */
  --sn-shadow-sm: 0 1px 2px rgba(43, 33, 24, 0.06), 0 1px 3px rgba(43, 33, 24, 0.10);
  --sn-shadow-md: 0 8px 24px rgba(43, 33, 24, 0.08), 0 2px 6px rgba(43, 33, 24, 0.06);
  --sn-shadow-lg: 0 24px 48px rgba(43, 33, 24, 0.14), 0 8px 16px rgba(43, 33, 24, 0.08);
  --sn-shadow-glow: 0 0 24px rgba(217, 160, 91, 0.35);

  /* ===== Movimento ===== */
  --sn-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --sn-fast: 120ms;
  --sn-base: 180ms;
  --sn-slow: 240ms;
  --sn-slower: 320ms;

  /* ===== Camadas ===== */
  --sn-z-header: 40;
  --sn-z-dock: 50;
  --sn-z-drawer: 80;
  --sn-z-toast: 90;

  /* ===== Medidas de layout ===== */
  --sn-container-max: 1200px;
  --sn-gutter: 16px;
  --sn-touch: 44px;
  --page-max-width: {% if settings.page_width == 'full' %}100%{% else %}1200px{% endif %};

  /* Compatibilidade com regras antigas */
  --brand-blue: var(--sn-accent);
  --brand-blue-strong: var(--sn-accent-strong);
  --brand-cyan: var(--sn-cyan);
  --brand-dark: var(--sn-navy-deep);
  --brand-navy: var(--sn-navy);
  --brand-light: var(--sn-surface-2);
  --radius-small: var(--sn-r-sm);
  --radius-medium: var(--sn-r-md);
  --radius-large: var(--sn-r-xl);
  --shadow-soft: var(--sn-shadow-md);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-headings);
  font-weight: 700;
  letter-spacing: -0.01em;
}

@media (min-width: 768px) {
  :root { --sn-gutter: 24px; }
}

@media (min-width: 1024px) {
  :root { --sn-gutter: 32px; }
}
