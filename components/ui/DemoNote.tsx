import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";

/** Warning next to the booking buttons, visible before the visitor leaves for the booking page. */
export function DemoNote({ locale, className = "" }: { locale: string; className?: string }) {
  if (!site.sampleBanner.enabled) return null;
  return (
    <p className={`text-text-muted ${className}`}>
      <Text text={ui.demo.note} locale={locale} />
    </p>
  );
}
