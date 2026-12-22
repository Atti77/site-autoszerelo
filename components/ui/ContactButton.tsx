"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { LocalizedText } from "@/lib/types";

const kinds = {
  call: { label: ui.call, icon: "phone", variant: "outline", demo: ui.demo.call },
  booking: { label: ui.book, icon: "calendar", variant: "primary", demo: ui.demo.booking },
} as const;

/** Calls the workshop or opens the booking page. Explains the demo while the target is not configured. */
export function ContactButton({
  kind,
  fullWidth,
  locale,
}: {
  kind: keyof typeof kinds;
  fullWidth?: boolean;
  locale: string;
}) {
  const [explaining, setExplaining] = useState(false);
  const { label, icon, variant, demo } = kinds[kind];
  const content = (
    <>
      <Icon name={icon} />
      <Text text={label} locale={locale} />
    </>
  );

  if (kind === "call" && site.contact.phone.number) {
    return (
      <ButtonLink href={`tel:${site.contact.phone.number}`} variant={variant} fullWidth={fullWidth}>
        {content}
      </ButtonLink>
    );
  }
  if (kind === "booking" && site.booking.url) {
    return (
      <ButtonLink external href={site.booking.url} variant={variant} fullWidth={fullWidth}>
        {content}
        <span className="sr-only">
          {" "}
          <Text text={ui.newTabHint} locale={locale} />
        </span>
      </ButtonLink>
    );
  }
  return (
    <>
      <Button opensDialog variant={variant} fullWidth={fullWidth} onClick={() => setExplaining(true)}>
        {content}
      </Button>
      {explaining && (
        <DemoDialog title={demo.title} text={demo.text} locale={locale} onClose={() => setExplaining(false)} />
      )}
    </>
  );
}

function DemoDialog({
  title,
  text,
  locale,
  onClose,
}: {
  title: LocalizedText;
  text: LocalizedText;
  locale: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    // Strict mode runs effects twice; some browsers throw when the dialog is already open.
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop has the dialog itself as its target.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[min(26rem,calc(100%-2.5rem))] rounded-panel border border-line bg-surface p-0 text-left text-text shadow-md backdrop:bg-background/80"
    >
      <div className="p-6">
        <Info aria-hidden="true" className="mb-3 size-8 text-accent-strong" />
        <h2 id={`${id}-title`} className="mb-2 text-2xl">
          <Text text={title} locale={locale} />
        </h2>
        <p id={`${id}-text`} className="mb-5 text-text-muted">
          <Text text={text} locale={locale} />
        </p>
        <Button fullWidth onClick={() => dialog.current?.close()}>
          <Text text={ui.close} locale={locale} />
        </Button>
      </div>
    </dialog>
  );
}
