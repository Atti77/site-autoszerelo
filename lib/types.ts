import type { IconName } from "@/components/ui/Icon";

/**
 * Hungarian text, optionally with translations keyed by language code.
 * A plain string is Hungarian only. Missing translations fall back to Hungarian.
 */
export type LocalizedText = string | ({ hu: string } & { [code: string]: string });

export type SiteImage = {
  /** Path under `public/`. Leave out to show the neutral placeholder. */
  src?: string;
  alt: LocalizedText;
};

export type LinkItem = {
  label: LocalizedText;
  /** `#anchor` links disappear when their section is switched off. No href = plain text. */
  href?: string;
  icon?: IconName;
};

export type SectionHeading = {
  /** Anchor in the URL, without `#`. */
  id: string;
  /** Leave out to keep the section out of the menu. */
  navLabel?: LocalizedText;
  eyebrow?: LocalizedText;
  title: LocalizedText;
  intro?: LocalizedText;
};

export type HeroContent = {
  id: string;
  eyebrow?: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
};

export type ServicesContent = SectionHeading & {
  items: (LinkItem & { icon: IconName; text: LocalizedText })[];
};

export type Step = { icon: IconName; title: LocalizedText; text: LocalizedText };

export type HowItWorksContent = SectionHeading & { steps: Step[] };

export type RepairTrackingContent = SectionHeading & {
  steps: Step[];
  /** Index of the step that is highlighted as an example. */
  exampleStep: number;
};

export type OpeningHoursContent = SectionHeading & {
  days: { day: LocalizedText; hours: LocalizedText }[];
  note?: LocalizedText;
};

export type MapContent = SectionHeading & {
  image?: SiteImage;
  /** Address or "lat,lng" for route planning. Leave out until it is known. */
  destination?: string;
  tips: LocalizedText[];
};

export type ContactContent = SectionHeading & {
  people: { name: LocalizedText; role: LocalizedText; phone?: Phone; email?: Email }[];
};

export type FooterContent = {
  id: string;
  about: LocalizedText;
  columns: { title: LocalizedText; links: LinkItem[] }[];
  copyright: LocalizedText;
};

export type Phone = { display: LocalizedText; /** International format: +36301234567 */ number?: string };
export type Email = { display: LocalizedText; address?: string };

/** Section key -> shape of its content. */
export type SectionContents = {
  hero: HeroContent;
  services: ServicesContent;
  howItWorks: HowItWorksContent;
  repairTracking: RepairTrackingContent;
  openingHours: OpeningHoursContent;
  contact: ContactContent;
  map: MapContent;
  footer: FooterContent;
};

export type SectionKey = keyof SectionContents;

export type SiteConfig = {
  /** Public address without trailing slash, needed for language alternates once live. */
  url?: string;
  /** Set to true only after the client approved the page. Until then: noindex. */
  approvedByClient: boolean;
  /** Also switches the "do not enter real data" notes next to the booking buttons. */
  sampleBanner: { enabled: boolean; text: LocalizedText };
  seo: { title: LocalizedText; description: LocalizedText };
  brand: { name: LocalizedText; subtitle: LocalizedText; initial: string; logo?: SiteImage };
  contact: { address: LocalizedText; phone: Phone; email: Email };
  /** External booking page. Without `url` the booking buttons open an explanation. */
  booking: { url?: string };
  secondLanguage: { enabled: boolean; code: string; name: string };
  sections: { key: SectionKey; enabled: boolean }[];
  content: SectionContents;
};
