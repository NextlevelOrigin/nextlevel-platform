export type EngineVersion = "v1" | "v2";
export type ContainerMode = "full" | "boxed";

export type HeroSlideV2 = {
  id: string;
  badge?: string;
  title: string;
  subtitle: string;
  desktopImageUrl?: string | null;
  mobileImageUrl?: string | null;
  ctaPrimaryLabel?: string;
  ctaPrimaryHref?: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryHref?: string;
  startsAt?: string;
  endsAt?: string;
};

export type WholesaleRuleV2 = {
  minShippingCents: number;
  pickupLabel: string;
  pickupNoMinimum: boolean;
  cutoffLabel: string;
  quickQuantities: readonly number[];
  defaultResaleMultiplier: number;
};

export type ThemeV2Config = {
  engineVersion: EngineVersion;
  themeKey: string;
  containerMode: ContainerMode;
  heroSlides: HeroSlideV2[];
  wholesale: WholesaleRuleV2;
};
