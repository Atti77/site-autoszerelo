import type { SiteConfig } from "@/lib/types";

/**
 * EVERY client specific text and setting of the site.
 *
 * - Texts: "Hungarian only" or { hu: "...", en: "..." }. A missing translation shows the Hungarian text.
 * - Unknown data: "[HELYKITÖLTŐ: what is missing]". Never invent data, prices or testimonials.
 *
 * The workshop below is fictional: the page is a demo for real workshops.
 */
export const site: SiteConfig = {
  // url: "https://www.example.hu",
  approvedByClient: false, // false = search engines are asked not to list the site
  sampleBanner: {
    enabled: true,
    text: "BEMUTATÓ OLDAL: a Minta Autószerviz kitalált műhely. Kérjük, ne adjon meg valódi személyes adatot.",
  },

  // ---------------------------------------------------------------------------
  // Sections: `enabled` switches them on and off, the order here is the order on the page.
  // The footer always stays at the bottom.
  // ---------------------------------------------------------------------------
  sections: [
    { key: "hero", enabled: true },
    { key: "services", enabled: true },
    { key: "howItWorks", enabled: true },
    { key: "repairTracking", enabled: true },
    { key: "openingHours", enabled: true },
    { key: "contact", enabled: true },
    { key: "map", enabled: true },
    { key: "footer", enabled: true },
  ],

  // ---------------------------------------------------------------------------
  // General
  // ---------------------------------------------------------------------------
  secondLanguage: { enabled: false, code: "en", name: "English" },
  seo: {
    title: "Minta Autószerviz – bemutató autószerelő weboldal",
    description:
      "Autószerelő műhely bemutató weboldala: szolgáltatások, online időpontfoglalás, nyitvatartás és elérhetőség egy helyen.",
  },
  brand: {
    name: "Minta Autószerviz",
    subtitle: "Bemutató oldal",
    initial: "M",
    // logo: { src: "/logo.webp", alt: "..." },
  },
  contact: {
    address: "[HELYKITÖLTŐ: a műhely címe]",
    // Without `number` the call buttons explain that this is a demo. Format: "+36301234567"
    phone: { display: "[HELYKITÖLTŐ: telefonszám]" },
    email: { display: "[HELYKITÖLTŐ: e-mail-cím]" }, // address: "..."
  },
  booking: {
    // Set it when the demo workshop is ready: url: "https://booking.netvibe.hu/<workshop>"
    // Without `url` the booking buttons explain that the demo booking page is not available yet.
  },

  // ---------------------------------------------------------------------------
  // Content of the sections
  // ---------------------------------------------------------------------------
  content: {
    hero: {
      id: "kezdolap",
      eyebrow: "Autószerelő műhely",
      title: "Autószerviz, előre foglalt időpontra",
      lead: "Foglaljon időpontot online, vagy hívjon minket. A hibakereséstől az olajcseréig egy helyen intézzük az autóját.",
    },

    services: {
      id: "szolgaltatasok",
      navLabel: "Szolgáltatások",
      eyebrow: "Szolgáltatások",
      title: "Miben segíthetünk?",
      intro: "Árak: [HELYKITÖLTŐ: irányárak a műhelytől]",
      items: [
        {
          icon: "car",
          label: "Hibás autó behozása",
          text: "Furcsa hang, világító jelzőfény, gyenge fék? Mondja el, mit tapasztal, és hozza be az autót átvizsgálásra.",
        },
        {
          icon: "tire",
          label: "Gumicsere",
          text: "Téli és nyári gumi cseréje, előre lefoglalt időpontban.",
        },
        {
          icon: "oil",
          label: "Olajcsere és időszakos szerviz",
          text: "Olaj és szűrők cseréje, az esedékes átvizsgálás elvégzése.",
        },
        {
          icon: "checklist",
          label: "Műszaki vizsga előtti átnézés",
          text: "Még a vizsga előtt kiderül, mit érdemes megjavítani.",
        },
        {
          icon: "snowflake",
          label: "Klímatisztítás és klímatöltés",
          text: "Hogy nyári melegben is friss és hűvös legyen az utastér.",
        },
      ],
    },

    howItWorks: {
      id: "igy-mukodik",
      navLabel: "Így működik",
      eyebrow: "Így működik",
      title: "Három lépés, és kész",
      steps: [
        {
          icon: "calendar",
          title: "Időpontot foglal",
          text: "Kiválasztja a szolgáltatást és a szabad időpontot, akár este, telefonálás nélkül.",
        },
        {
          icon: "key",
          title: "Behozza az autót",
          text: "A lefoglalt időpontban átvesszük az autót, és egyeztetjük a teendőket.",
        },
        {
          icon: "check",
          title: "Elviszi készen",
          text: "Szólunk, amikor elkészült, és átadáskor elmondjuk, mit végeztünk el.",
        },
      ],
    },

    repairTracking: {
      id: "javitaskovetes",
      navLabel: "Javításkövetés",
      eyebrow: "Javításkövetés",
      title: "Így követheti majd a javítást",
      intro:
        "Ez a funkció még készül, egyelőre nem használható. Az ábra azt mutatja, hogyan láthatja majd a telefonján, hol tart az autója.",
      exampleStep: 3,
      steps: [
        { icon: "key", title: "Átvettük", text: "Az autó a műhelyben van." },
        { icon: "search", title: "Vizsgáljuk", text: "Megkeressük a hiba okát." },
        { icon: "parts", title: "Alkatrészre vár", text: "Megrendeltük, ami kell." },
        { icon: "wrench", title: "Javítás alatt", text: "Dolgozunk az autón." },
        { icon: "check", title: "Elkészült", text: "Jöhet az autóért." },
        { icon: "handshake", title: "Átadva", text: "Jó utat kívánunk!" },
      ],
    },

    openingHours: {
      id: "nyitvatartas",
      navLabel: "Nyitvatartás",
      eyebrow: "Nyitvatartás",
      title: "Mikor vagyunk nyitva?",
      days: [
        { day: "Hétfő–péntek", hours: "[HELYKITÖLTŐ: óra–óra]" },
        { day: "Szombat", hours: "[HELYKITÖLTŐ: óra–óra]" },
        { day: "Vasárnap", hours: "[HELYKITÖLTŐ: óra–óra]" },
      ],
    },

    contact: {
      id: "kapcsolat",
      navLabel: "Kapcsolat",
      eyebrow: "Kapcsolat",
      title: "Keressen minket",
      people: [],
    },

    map: {
      id: "terkep",
      eyebrow: "Megközelítés",
      title: "Így talál meg minket",
      image: { alt: "Helykitöltő a térképnek" },
      // destination: "47.0000,19.0000",
      tips: ["[HELYKITÖLTŐ: megközelítés autóval, parkolás]"],
    },

    footer: {
      id: "lablec",
      about: "Bemutató weboldal autószerelő műhelyeknek. Nem valódi vállalkozás oldala.",
      columns: [
        {
          title: "Az oldalon",
          links: [
            { label: "Szolgáltatások", href: "#szolgaltatasok" },
            { label: "Így működik", href: "#igy-mukodik" },
            { label: "Nyitvatartás", href: "#nyitvatartas" },
            { label: "Megközelítés", href: "#terkep" },
          ],
        },
        {
          title: "Információk",
          links: [
            { label: "[HELYKITÖLTŐ: adatkezelési tájékoztató]" },
            { label: "[HELYKITÖLTŐ: impresszum]" },
          ],
        },
      ],
      copyright: "Bemutató oldal",
    },
  },
};
