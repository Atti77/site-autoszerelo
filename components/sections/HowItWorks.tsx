import { ContactButton } from "@/components/ui/ContactButton";
import { DemoNote } from "@/components/ui/DemoNote";
import { Icon } from "@/components/ui/Icon";
import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { HowItWorksContent } from "@/lib/types";

export function HowItWorks({ content, locale }: { content: HowItWorksContent; locale: string }) {
  return (
    <Section heading={content} locale={locale} tone="muted">
      <ol className="grid gap-4 md:grid-cols-3">
        {content.steps.map((step, index) => (
          <li key={index} className={`${cardClass} p-5`}>
            <div className="mb-4 flex items-center justify-between">
              <span aria-hidden="true" className="font-heading text-5xl leading-none font-bold text-accent-strong">
                {index + 1}
              </span>
              <Icon name={step.icon} className="size-6 text-text-muted" />
            </div>
            <h3 className="mb-1 text-xl">
              <Text text={step.title} locale={locale} />
            </h3>
            <p className="text-sm text-text-muted">
              <Text text={step.text} locale={locale} />
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <ContactButton kind="booking" locale={locale} />
        <DemoNote locale={locale} className="text-sm" />
      </div>
    </Section>
  );
}
