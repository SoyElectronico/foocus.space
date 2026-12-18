// Globale Seiten-Daten. In jedem Template als {{ site.* }} verfuegbar.
// Einzige Stelle, an der die Domain steht — sie taucht in canonical, hreflang,
// Open Graph, sitemap.xml und robots.txt auf.
module.exports = {
  url: "https://foocus.space",
  name: "Foocus.space",
  // Fallback, falls eine Seite keine eigene description im Frontmatter hat
  description: {
    de: "Foocus ist ein Lernsystem aus App und Cube: Ziele digital planen, offline fokussiert lernen.",
    en: "Foocus is a learning system made of an app and a cube: plan goals digitally, focus offline.",
  },
  ogImage: "/assets/images/og-image.png",

  // Brevo-Formular "Foocus Launch-Anmeldung" (Double Opt-in, Liste "Foocus Launch").
  // Die Adresse ist oeffentlich (steht im HTML) und kein Geheimnis.
  brevoFormAction:
    "https://db56a5fa.sibforms.com/serve/MUIFAKrm4DSHGKwlrNmgAfbevPKPEbz8gVqzksP1LeT1y7-cFNBmqlIO8dV8wRgIl0H_BXOm6ZGcdjkaTYcUxEGQEuS1KFHYanf4ciWEehY--B_MwITo6o17E-I8riZH774F-8U4Qkfjlfinq0wXwXUpy08sCZdRXmQiARXyrcC457rJ6bdLm3t59n-L7U_Tk64RWO69o9Rr2-QWrg==",

  // Google Search Console — Bestaetigung per HTML-Tag (URL-Praefix-Property).
  // Hier NUR den Wert hinter content="..." eintragen, nicht das ganze Tag.
  // Nach der Bestaetigung stehen lassen: Google prueft regelmaessig nach,
  // beim Entfernen verlierst du den Zugriff auf die Property.
  googleSiteVerification: "a6mSMrh7oJgWjuIr9uJx2quPZj-asDs0uwX6ih2hmzc",
};
