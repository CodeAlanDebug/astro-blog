// Single source of truth for the XCMG digital business card.
// Used by the card page (src/pages/xcmg/index.astro), the vCard
// (src/pages/xcmg/alan-zheng.vcf.ts) and the QR display page
// (src/pages/xcmg/qr/index.astro), so they can never drift apart.

export const card = {
  givenName: "Alan",
  familyName: "Zheng",
  title: "Head of Global Key Account Operations",
  org: "XCMG",
  // Where the logo on the card links to. xcmgglobal.com is XCMG's English
  // international site (the one its overseas material points to).
  // Alternatives: https://www.xcmg.com/en-eu/ (EU section of the group site),
  // https://xcmg-europe.de/ (XCMG Europe GmbH). Empty = logo not linked.
  orgUrl: "https://www.xcmgglobal.com/",
  // Shown under the company name with a location pin. Empty hides it.
  location: "Based in the Netherlands",
  email: "gge@xcmg.com",
  // E.164, no spaces (used for tel: and the vCard).
  // Leave empty to hide the phone row and omit TEL from the vCard.
  phone: "+31616921520",
  // How the number is shown on the page.
  phoneDisplay: "+31 6 1692 1520",
  // WhatsApp is on a different number from the calling number above.
  // wa.me format: digits only, country code, no "+". Empty hides the row.
  whatsapp: "31619213030",
  // How the WhatsApp number is shown on the page.
  whatsappDisplay: "+31 6 1921 3030",
  // Personal WeChat "My QR Code" image (EXIF stripped; image data untouched).
  // Adds as a friend without exposing the phone number. Re-export it if the
  // code is ever reset in WeChat (Me → QR Code → ··· → Reset QR Code).
  // Leave empty to hide the WeChat row.
  wechatQr: "/xcmg/wechat-qr.jpg",
  linkedin: "https://www.linkedin.com/in/alanszheng",
  path: "/xcmg/",
  vcfPath: "/xcmg/alan-zheng.vcf",
  // What the QR code encodes. xcmg.alan.one is a Cloudflare Single Redirect
  // (alan.one zone) to https://alan.zheng.dev/xcmg/, so the target can move
  // without re-issuing the QR code. Lower-case keeps it in byte mode, which
  // every scanner handles; at ECC level M it fits a 25x25 (version 2) code.
  qrUrl: "https://xcmg.alan.one",
} as const;

export const fullName = `${card.givenName} ${card.familyName}`;

// XCMG corporate blue, taken from the fill of the official logo
// (https://www.xcmgglobal.com/resources/web/img/logo.svg). White on it is
// 6.2:1, so it is AA for text and buttons in light and dark mode.
export const brand = {
  primary: "#0062b0",
  // Darker end of the header/background gradient.
  primaryDeep: "#00477f",
  // Lighter tint for focus rings and icons on dark backgrounds.
  primaryLight: "#5aa2e6",
} as const;
