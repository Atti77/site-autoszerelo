import { Clock } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import type { RepairTrackingContent } from "@/lib/types";

const markerClass = {
  done: "border-accent bg-accent-soft text-accent-strong",
  current: "border-accent-strong bg-accent-strong text-surface",
  next: "border-line bg-surface text-text-muted",
};

/** Illustration of a planned feature: nothing here is interactive. */
export function RepairTracking({ content, locale }: { content: RepairTrackingContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <div className={`${cardClass} p-5 sm:p-7`}>
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent-strong px-4 py-1.5 text-sm font-bold text-surface">
          <Clock aria-hidden="true" className="size-4" />
          <Text text={ui.comingSoon} locale={locale} />
        </p>
        <ol className="grid lg:grid-cols-6">
          {content.steps.map((step, index) => {
            const state =
              index < content.exampleStep ? "done" : index === content.exampleStep ? "current" : "next";
            return (
              <li key={index} className="group relative flex gap-4 pb-6 last:pb-0 lg:flex-col lg:gap-3 lg:pr-4 lg:pb-0">
                {/* Line to the next step: vertical on phones, horizontal on desktop */}
                <span
                  aria-hidden="true"
                  className={`absolute top-11 bottom-0 left-[1.3125rem] w-0.5 group-last:hidden lg:top-[1.3125rem] lg:right-0 lg:bottom-auto lg:left-11 lg:h-0.5 lg:w-auto ${
                    state === "done" ? "bg-accent" : "bg-line"
                  }`}
                />
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full border-2 ${markerClass[state]}`}
                >
                  <Icon name={step.icon} />
                </span>
                <div>
                  <h3 className="text-lg">
                    <Text text={step.title} locale={locale} />
                  </h3>
                  <p className="text-sm text-text-muted">
                    <Text text={step.text} locale={locale} />
                  </p>
                  {state === "current" && (
                    <p className="mt-1 text-xs font-semibold text-accent-strong">
                      <Text text={ui.exampleState} locale={locale} />
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
