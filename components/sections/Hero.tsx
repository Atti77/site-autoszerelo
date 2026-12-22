import { CarLift } from "@/components/sections/CarLift";
import { ContactButton } from "@/components/ui/ContactButton";
import { DemoNote } from "@/components/ui/DemoNote";
import { Container, Eyebrow } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { HeroContent } from "@/lib/types";

export function Hero({ content, locale }: { content: HeroContent; locale: string }) {
  return (
    <section
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      className="overflow-hidden border-b border-line bg-linear-to-b from-surface-muted to-background"
    >
      <Container className="grid items-center gap-8 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-20">
        <div>
          {content.eyebrow && (
            <Eyebrow>
              <Text text={content.eyebrow} locale={locale} />
            </Eyebrow>
          )}
          <h1 id={`${content.id}-title`} className="text-5xl leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
            <Text text={content.title} locale={locale} />
          </h1>
          <p className="mt-4 max-w-xl text-lg text-text-muted">
            <Text text={content.lead} locale={locale} />
          </p>
          {/* On smaller screens the action bar shows the same buttons. */}
          <div className="mt-8 hidden lg:block">
            <div className="flex flex-wrap gap-3">
              <ContactButton kind="booking" locale={locale} />
              <ContactButton kind="call" locale={locale} />
            </div>
            <DemoNote locale={locale} className="mt-4 text-sm" />
          </div>
        </div>
        <div className="mx-auto w-full max-w-lg">
          <CarLift />
        </div>
      </Container>
    </section>
  );
}
