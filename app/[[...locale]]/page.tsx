import { ActionBar } from "@/components/layout/ActionBar";
import { Header } from "@/components/layout/Header";
import { SiteSection } from "@/components/sections";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import { enabledSections, localePath, locales, menuItems } from "@/lib/site";

export default async function Page({ params }: { params: Promise<{ locale?: string[] }> }) {
  const locale = (await params).locale?.[0] ?? DEFAULT_LOCALE;
  const mainSections = enabledSections.filter((key) => key !== "footer");
  const languages =
    locales.length > 1
      ? locales.map((code) => ({
          code,
          name: code === DEFAULT_LOCALE ? "Magyar" : site.secondLanguage.name,
          href: localePath(code),
        }))
      : [];

  return (
    <>
      <a
        href="#tartalom"
        className="sr-only z-50 rounded-field bg-surface px-4 py-3 font-semibold text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        <Text text={ui.skipToContent} locale={locale} />
      </a>
      {/* On desktop the banner stays visible above the booking button of the header. On smaller screens
          only the header is sticky, the action bar has its own note there. */}
      <div className="contents lg:sticky lg:top-0 lg:z-40 lg:block">
        {site.sampleBanner.enabled && (
          <aside aria-label={t(ui.sample, locale)} className="bg-accent-strong px-4 py-2 text-center text-sm font-semibold text-surface">
            <Text text={site.sampleBanner.text} locale={locale} />
          </aside>
        )}
        <Header
          brand={site.brand}
          menu={menuItems()}
          languages={languages}
          homeHref={localePath(locale)}
          locale={locale}
        />
      </div>
      <main id="tartalom" tabIndex={-1} className="outline-none">
        {mainSections.map((key) => (
          <SiteSection key={key} name={key} locale={locale} />
        ))}
      </main>
      {enabledSections.includes("footer") && <SiteSection name="footer" locale={locale} />}
      <ActionBar locale={locale} />
    </>
  );
}
