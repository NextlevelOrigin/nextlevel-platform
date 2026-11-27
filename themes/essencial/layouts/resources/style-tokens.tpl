:root {
  /* ===== Contrato do motor (settings do painel) ===== */
  --color-background: {{ settings.background_color | default('#FFFFFF') }};
  --color-surface: {{ settings.surface_color | default('#F8FAFC') }};
  --color-text: {{ settings.text_color | default('#0B1120') }};
  --color-muted: {{ settings.muted_color | default('#5B6475') }};
  --color-accent: {{ settings.accent_color | default('#2563EB') }};
  --color-accent-strong: {{ settings.accent_strong_color | default('#1D4ED8') }};
  --color-button-background: {{ settings.button_background_color | default('#2563EB') }};
  --color-button-text: {{ settings.button_foreground_color | default('#FFFFFF') }};

  /* ===== Marca Tech (não sobrescrever por seção) ===== */
  --sn-navy-deep: #05070D;
  --sn-navy: #081226;
  --sn-navy-soft: #0B1B3A;
  --sn-accent: #1E7BFF;
  --sn-accent-strong: #0B5CFF;
  --sn-accent-soft: #7FDBFF;
  --sn-cyan: #35D6FF;
  --sn-focus: #0B5CFF;

  /* ===== Cor semântica ===== */
  --sn-bg: #FFFFFF;
  --sn-surface: #F6F9FF;
  --sn-surface-2: #EEF4FF;
  --sn-line: rgba(11, 18, 32, 0.10);
  --sn-line-strong: rgba(11, 18, 32, 0.18);
  --sn-text: #0B1220;
  --sn-text-soft: #3C4A63;
  --sn-muted: #5B6B85;
  --sn-text-on-dark: #EAF2FF;
  --sn-text-on-dark-soft: #B8C8E6;
  --sn-text-on-dark-muted: #8FA4C7;
  --sn-dock-muted: #9FB3D9;
  --sn-soft: #98A2B3;
  --sn-neon: #35D6FF;
  --sn-neon-2: #2BF5C8;
  --sn-success: #0E9F6E;
  --sn-danger: #D92D20;
  --sn-warning: #B54708;

  /* ===== Tipografia ===== */
  --sn-font: "Sora", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-headings: var(--sn-font);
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
  --sn-shadow-sm: 0 1px 2px rgba(11, 18, 32, 0.06), 0 1px 3px rgba(11, 18, 32, 0.10);
  --sn-shadow-md: 0 8px 24px rgba(11, 18, 32, 0.08), 0 2px 6px rgba(11, 18, 32, 0.06);
  --sn-shadow-lg: 0 24px 48px rgba(11, 18, 32, 0.14), 0 8px 16px rgba(11, 18, 32, 0.08);
  --sn-shadow-glow: 0 0 24px rgba(53, 214, 255, 0.35);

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

@media (min-width: 768px) {
  :root { --sn-gutter: 24px; }
}

@media (min-width: 1024px) {
  :root { --sn-gutter: 32px; }
}
