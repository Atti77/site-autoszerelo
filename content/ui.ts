import type { LocalizedText } from "@/lib/types";

/**
 * Shared interface texts (buttons, labels, messages).
 * They are the same for every client; client specific texts are in content/site.ts.
 */
export const ui = {
  skipToContent: "Ugrás a tartalomhoz",
  mainMenu: "Fő menü",
  openMenu: "Menü",
  closeMenu: "Menü bezárása",
  language: "Nyelv",
  sample: "Bemutató",
  call: "Hívás",
  book: "Időpontfoglalás",
  quickContact: "Hívás és időpontfoglalás",
  close: "Rendben",
  address: "Cím",
  phone: "Telefon",
  email: "E-mail",
  directions: "Útvonaltervezés",
  newTabHint: "(új lapon nyílik)",
  missingDestination: "[HELYKITÖLTŐ: pontos cím vagy GPS-koordináta az útvonaltervezéshez]",
  builtBy: "Tervezte és fejleszti:",
  comingSoon: "Hamarosan",
  exampleState: "Példa: itt tart az autó",
  notFound: {
    title: "Ez az oldal nem található",
    text: "Lehet, hogy elköltözött, vagy elírás van a címben.",
    back: "Vissza a kezdőlapra",
  },
  demo: {
    note: "Bemutató oldal: kérjük, ne adjon meg valódi személyes adatot.",
    call: {
      title: "Ez egy bemutató oldal",
      text: "A gomb most nem indít hívást. Az éles oldalon egy koppintással a műhelyt hívja.",
    },
    booking: {
      title: "A bemutató foglaló még nem elérhető",
      text: "Az éles oldalon innen nyílik az online időpontfoglaló, ahol az ügyfél szolgáltatást és szabad időpontot választ.",
    },
  },
} satisfies UiTexts;

type UiTexts = { [key: string]: LocalizedText | UiTexts };
