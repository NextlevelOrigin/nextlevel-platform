:root {
  /* Contrato do motor (settings do painel) */
  --color-background: {{ settings.background_color | default('#F8FAFC') }};
  --color-surface: {{ settings.surface_color | default('#FFFFFF') }};
  --color-text: {{ settings.text_color | default('#0F172A') }};
  --color-muted: {{ settings.muted_color | default('#64748B') }};
  --color-accent: {{ settings.accent_color | default('#1D4ED8') }};
  --color-accent-strong: {{ settings.accent_strong_color | default('#059669') }};
  --color-button-background: {{ settings.button_background_color | default('#0F172A') }};
  --color-button-text: {{ settings.button_foreground_color | default('#FFFFFF') }};

  /* Design tokens Luis Fornecedor (canvas-source.html) */
  --lf-ink: #0B0F17;
  --lf-surface-dark: #111827;
  --lf-border-dark: #1E293B;
  --lf-bg: {{ settings.background_color | default('#F8FAFC') }};
  --lf-card: {{ settings.surface_color | default('#FFFFFF') }};
  --lf-border: #E2E8F0;
  --lf-border-strong: #CBD5E1;
  --lf-text: {{ settings.text_color | default('#0F172A') }};
  --lf-text-soft: #334155;
  --lf-muted: {{ settings.muted_color | default('#64748B') }};
  --lf-emerald: {{ settings.accent_strong_color | default('#059669') }};
  --lf-emerald-bg: #ECFDF5;
  --lf-emerald-border: #A7F3D0;
  --lf-blue: {{ settings.accent_color | default('#1D4ED8') }};
  --lf-ease: cubic-bezier(.16, 1, .3, 1);
  --lf-max: {% if settings.page_width == 'full' %}100%{% else %}1280px{% endif %};
}
