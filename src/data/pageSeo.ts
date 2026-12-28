import { phrases } from './site-facts';
/** CTR-optimized titles & descriptions (GSC Oct 2026: pricing pos~5 / how~7 / features~10, near-zero CTR) */

export const featuresSeo = {
  title: 'Features: QR Stamp Card, Offers, Analytics | Scan Perks',
  description:
    `Scan Perks features for cafes and pubs: counter QR, stamp card in the free customer app, offers, visit analytics. ${phrases.en.trial}, then ${phrases.en.starterPerMo}. No POS.`,
  h1: 'Scan Perks Features for Cafes and Pubs',
  heroSeoLine:
    'Everything owners need for a cafe loyalty app or pub loyalty card: counter QR, stamps, offers and visit analytics.',
  heroDesc:
    'QR stamps, push offers, visit analytics, and print-ready posters. No POS. Setup in about 5 minutes — then open the app and go live.',
  directAnswer:
    'Scan Perks includes a counter QR, digital stamp cards, push offers, happy-hour offers, birthday treats, and visit analytics. It needs no POS or extra hardware, and setup takes about 5 minutes. Customers collect stamps in the installed Scan Perks app, at most one stamp per customer per venue per day. Owners use the web dashboard.',
};

export const pricingSeo = {
  title: `Scan Perks Pricing: ${phrases.en.starterPerMo} Stamp Card, ${phrases.en.trialShort}`,
  description:
    `Scan Perks pricing for owners: Starter ${phrases.en.starterPerMo} (${phrases.en.scansSlash}), Growth ${phrases.en.growthPerMo} (${phrases.en.unlimitedScans}). ${phrases.en.trial}, ${phrases.en.noCard}. No POS. USD billing.`,
  h1: `Scan Perks pricing: ${phrases.en.starterPerMo} or ${phrases.en.growthPerMo}`,
  heroSeoLine:
    `Starter ${phrases.en.starterPerMo} (${phrases.en.scans}) or Growth ${phrases.en.growthPerMo} (${phrases.en.unlimitedScans}) after a ${phrases.en.trialShort} with ${phrases.en.noCard}.`,
  directAnswer:
    `Scan Perks is self-serve owner pricing: Starter ${phrases.en.starterPerMonth} for ${phrases.en.scans}, Growth ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans} (unlimited scans, not unlimited push). Every venue starts with a ${phrases.en.trial} with ${phrases.en.noCard} — billing starts when you add a card. No annual contract, no POS. Owners run the dashboard at app.scan-perks.com.`,
};
