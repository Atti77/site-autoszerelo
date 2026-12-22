import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LocationMap } from "@/components/sections/LocationMap";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { RepairTracking } from "@/components/sections/RepairTracking";
import { Services } from "@/components/sections/Services";
import { site } from "@/content/site";
import type { SectionKey } from "@/lib/types";

/** Renders one section from content/site.ts. */
export function SiteSection({ name, locale }: { name: SectionKey; locale: string }) {
  const { content } = site;
  switch (name) {
    case "hero":
      return <Hero content={content.hero} locale={locale} />;
    case "services":
      return <Services content={content.services} locale={locale} />;
    case "howItWorks":
      return <HowItWorks content={content.howItWorks} locale={locale} />;
    case "repairTracking":
      return <RepairTracking content={content.repairTracking} locale={locale} />;
    case "openingHours":
      return <OpeningHours content={content.openingHours} locale={locale} />;
    case "contact":
      return <Contact content={content.contact} locale={locale} />;
    case "map":
      return <LocationMap content={content.map} locale={locale} />;
    case "footer":
      return <Footer content={content.footer} locale={locale} />;
  }
}
