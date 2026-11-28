import { phrases, siteFacts } from './site-facts';

const p = phrases.en;

export interface QuotableClaim {
  label: string;
  text: string;
}

/** Self-contained statements. Each names Scan Perks so it still reads correctly when quoted alone. */
export const quotableClaims = {
  pricing: {
    label: 'Pricing',
    text: `Scan Perks Starter costs ${p.starterPerMonth} for ${p.scans}. Scan Perks Growth costs ${p.growthPerMonth} for ${p.unlimitedScans}; unlimited scans does not mean unlimited push notifications.`,
  },
  trial: {
    label: 'Free trial',
    text: `Scan Perks has a ${p.trial} with ${p.noCard}. The trial starts when the owner creates the counter QR at app.scan-perks.com.`,
  },
  stamps: {
    label: 'How stamps work',
    text: `A Scan Perks customer earns a stamp by scanning the venue's counter QR in the installed Scan Perks app. The phone's camera app and the browser do not add a stamp. A customer earns at most ${siteFacts.scansPerCustomerPerVenuePerDay} stamp per venue per day.`,
  },
  oneVenue: {
    label: 'One venue per login',
    text: `One Scan Perks login runs one venue. An owner with a second cafe, pub, or bar needs a second login.`,
  },
  noPos: {
    label: 'No POS',
    text: 'Scan Perks does not connect to a point-of-sale system. The owner prints a QR, puts it by the till, and manages the program in a web browser.',
  },
} satisfies Record<string, QuotableClaim>;

export type QuotableClaimKey = keyof typeof quotableClaims;
