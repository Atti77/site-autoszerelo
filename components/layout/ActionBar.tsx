import { ContactButton } from "@/components/ui/ContactButton";
import { DemoNote } from "@/components/ui/DemoNote";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";

/**
 * Call and booking buttons that stay at the bottom of the screen on phones and tablets.
 * Sticky, not fixed: at the end of the page it takes its own place and covers nothing.
 */
export function ActionBar({ locale }: { locale: string }) {
  return (
    <aside
      aria-label={t(ui.quickContact, locale)}
      className="sticky bottom-0 z-30 border-t border-line bg-surface px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <DemoNote locale={locale} className="mb-2 text-center text-xs" />
      <div className="mx-auto grid max-w-md grid-cols-[auto_1fr] gap-2.5">
        <ContactButton kind="call" fullWidth locale={locale} />
        <ContactButton kind="booking" fullWidth locale={locale} />
      </div>
    </aside>
  );
}
