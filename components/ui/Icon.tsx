import {
  CalendarDays, Car, CircleCheck, ClipboardCheck, Disc3, Droplet, Handshake, KeyRound, PackageSearch, Phone,
  Search, Snowflake, Wrench, type LucideIcon,
} from "lucide-react";

/** Icons that can be used by name in content/site.ts. Extend the list when needed. */
const icons = {
  calendar: CalendarDays,
  car: Car,
  check: CircleCheck,
  checklist: ClipboardCheck,
  handshake: Handshake,
  key: KeyRound,
  oil: Droplet,
  parts: PackageSearch,
  phone: Phone,
  search: Search,
  snowflake: Snowflake,
  tire: Disc3,
  wrench: Wrench,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={`shrink-0 ${className}`} />;
}
