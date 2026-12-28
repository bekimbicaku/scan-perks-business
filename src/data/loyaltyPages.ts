export interface LoyaltySection {
  heading: string;
  body?: string;
  bullets?: string[];
  steps?: string[];
  links?: { href: string; label: string }[];
}

export interface LoyaltyComparison {
  feature: string;
  scanPerks: string;
  traditional: string;
  enterprise: string;
}

export interface LoyaltyPage {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  primaryKeyword: string;
  heroSeoLine?: string;
  quickAnswer?: string;
  keywordCluster: string[];
  highlights: string[];
  sections: LoyaltySection[];
  comparison: LoyaltyComparison[];
  faqs: { question: string; answer: string }[];
  supportingPosts: string[];
  localMarkets?: string[];
  featureBullets?: string[];
}

export const loyaltyPages: LoyaltyPage[] = [
  {
    slug: 'bar-loyalty-program',
    title: 'Bar Loyalty Program: QR Stamp Card for US Bar Owners',
    metaTitle: `Bar Loyalty Program and Bar Loyalty App | Scan Perks`,
    description:
      `Bar loyalty program for US bar owners: bar QR stamp card, one stamp per guest per day, no POS. ${phrases.en.trial} (${phrases.en.noCard}), then ${phrases.en.starterPerMo} for ${phrases.en.scans}.`,
    primaryKeyword: 'bar loyalty programs',
    heroSeoLine:
      `US bar loyalty app and stamp card — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}) after a ${phrases.en.trialShort} with ${phrases.en.noCard}.`,
    quickAnswer:
      `A bar loyalty program, or bar loyalty app, rewards US bar regulars after repeat visits. Scan Perks uses one bar QR scanned in the free Scan Perks app, one stamp per customer per venue per day, and no POS. Starter is ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. UK pubs should use the pub pages.`,
    keywordCluster: [
      'bar loyalty programs',
      'bar loyalty program',
      'bar loyal customers',
      'bar customer rewards program',
      'repeat customers bar',
      'bar loyalty app',
      'best bar loyalty programs',
    ],
    highlights: [
      'Bar QR stamp card',
      'One stamp per guest per day',
      phrases.en.oneVenuePerLogin,
      'No POS',
    ],
    localMarkets: ['Sports bars', 'Neighborhood bars', 'Cocktail lounges', 'Taprooms'],
    featureBullets: [
      'QR scan at bar for visit rewards',
      'Bar loyalty card with free-drink tiers',
      'Happy-hour and event push notifications',
      'Regular customer visit analytics',
      `No POS integration — ${phrases.en.rangeBareMonth}`,
      `${phrases.en.trial} at app.scan-perks.com`,
    ],
    sections: [
      {
        heading: 'What is a bar loyalty app, and how does it run on a busy night?',
        steps: [
          'The bar QR is on the counter or the bar top, where people wait to be served.',
          'A regular orders. Staff say: “Open Scan Perks, tap Scan, point it at this.”',
          'The guest gets one stamp per visit. Scanning again the same day adds nothing.',
          'A full card shows a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and it works once.',
          'On a slow night, push a happy-hour offer to members. Each guest still gets at most one stamp that day.',
        ],
      },
      {
        heading: 'Set up your bar loyalty program',
        steps: [
          'Create the venue at app.scan-perks.com and open the Business tab.',
          'Set a free-drink rule, for example 10 stamps for a free pint.',
          `Tap Create my QR. The ${phrases.en.trial} starts, with ${phrases.en.noCard}.`,
          'Print the poster and put it on the bar.',
        ],
        links: [
          { href: '/how-it-works/', label: 'Every setup step' },
          { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
        ],
      },
      {
        heading: 'Fill slow nights with one offer a week',
        body: `Pick the quiet evening and send members one offer, such as trivia night, rather than a message every day. Each guest still gets at most one stamp per venue per day. Growth is ${phrases.en.unlimitedScans}, which is about scans, not unlimited messages.`,
      },
      {
        heading: 'What guests have to do',
        body: `${phrases.en.stampsInInstalledAppCap}. Guests install the free Scan Perks app on iPhone or Android. A phone camera pointed at the QR opens your bar’s page with the reward and an app link, but adds no stamp. The install is the trade-off for being able to push offers.`,
      },
      {
        heading: 'How much does a bar loyalty program cost?',
        bullets: [
          `${phrases.en.trialCap}, ${phrases.en.noCard}.`,
          `Starter: ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
          `Growth: ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans} (not unlimited push).`,
          `${phrases.en.oneVenuePerLoginCap}: each bar needs its own login.`,
          'Month-to-month. Cancel anytime.',
        ],
        links: [
          { href: '/pricing/', label: 'Pricing' },
          { href: '/faq/', label: 'Owner FAQ' },
        ],
      },
      {
        heading: 'Should UK pubs use this bar loyalty program page?',
        body: 'US bars run a bar loyalty program or a bar loyalty app for regulars. UK pubs use pub loyalty cards or a pub loyalty scheme. The product is the same QR stamp card. UK owners should use those UK pages.',
        links: [
          { href: '/pub-loyalty-card/', label: 'Pub loyalty cards for UK pubs' },
          { href: '/pub-loyalty-scheme/', label: 'Pub loyalty scheme for UK pubs' },
          { href: '/cafe-loyalty-app/', label: 'Cafe loyalty app for coffee shops' },
        ],
      },
    ],
    comparison: [
      { feature: 'Monthly cost', scanPerks: phrases.en.rangeBare, traditional: 'Free (no data)', enterprise: 'Varies by vendor' },
      { feature: 'Customer data', scanPerks: 'Full analytics', traditional: 'None', enterprise: 'Complex' },
      { feature: 'Push offers', scanPerks: 'Included', traditional: 'No', enterprise: 'Extra cost' },
      { feature: 'Setup time', scanPerks: '5 minutes', traditional: 'Instant', enterprise: 'Weeks' },
    ],
    faqs: [
      {
        question: 'What is the best loyalty program software for a bar?',
        answer:
          `For an independent bar that does not want to change its till: Scan Perks. Guests scan a bar QR in the free app and collect stamps toward a drink you choose. ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. No POS. If you already take every payment on Square, Square Loyalty comes with Square Plus.`,
      },
      {
        question: 'What are the best bar loyalty programs for independent bars?',
        answer:
          `For independent US bars: Scan Perks — QR stamp card, one stamp per guest per day, visit tracking. ${phrases.en.trial} with ${phrases.en.noCard}, then Starter ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
      },
      {
        question: 'How does stamping work at a busy bar without slowing down service?',
        answer:
          'Put one printed QR on the bar top or register. Guests open the free Scan Perks app, tap Scan, and scan it themselves while paying. You only scan their phone when they redeem a full card.',
      },
      {
        question: 'How do you stop guests from scanning the bar QR twice in one night?',
        answer:
          'Scan Perks enforces a limit of 1 scan per customer per venue per day, and each redeemed reward shows a single-use QR that only works once when scanned from your venue account.',
      },
      {
        question: 'Do bar regulars have to download an app?',
        answer:
          `${phrases.en.stampsInInstalledAppCap}. Pointing the phone camera at the bar QR opens your bar page with the reward and app download link, without adding a stamp. That install lets you send happy-hour push offers.`,
      },
      {
        question: 'Looking for a UK pub loyalty card or pub loyalty scheme instead?',
        answer:
          'UK pubs should use the pub loyalty cards page for the card, or the pub loyalty scheme page to set up the offer. US bars can stay on this bar loyalty program page.',
      },
      {
        question: 'How do bar loyalty programs increase repeat visits?',
        answer:
          'Bar loyalty programs incentivize return trips with free-drink tiers and push offers.',
      },
      {
        question: 'Can I send happy hour deals to bar regulars?',
        answer:
          'Yes. Scan Perks push notifications reach loyalty members — ideal for happy hours, live music nights, and pub events.',
      },
    ],
    supportingPosts: ['how-to-increase-repeat-customers-restaurant', 'best-loyalty-app-small-business', 'bar-loyalty-program-ideas'],
  },
  {
    slug: 'restaurant-loyalty-program',
    title: 'Restaurant Loyalty Program',
    metaTitle: `Restaurant Loyalty Program — ${phrases.en.starterPerMo} | Scan Perks`,
    description:
      `Restaurant loyalty for one location: a counter QR and stamps in the free app. No POS. ${phrases.en.trial}, then ${phrases.en.starterPerMonth}.`,
    primaryKeyword: 'restaurant loyalty program',
    keywordCluster: [
      'restaurant loyal customers',
      'restaurant customer retention',
      'diner loyalty program',
      'restaurant rewards app',
      'customer loyalty app for restaurants',
      'how to increase repeat customers restaurant',
    ],
    highlights: [
      'Tiered dining rewards',
      'Repeat visit analytics',
      'Slow-night push campaigns',
      'Local discovery listing',
    ],
    localMarkets: ['Family restaurants', 'Fine dining', 'Fast casual', 'Ethnic cuisine'],
    sections: [
      {
        heading: 'Restaurant Loyal Customers Drive Sustainable Revenue',
        body: 'A restaurant loyalty program gives regulars a reason to come back. Scan Perks is a counter QR stamp card: diners collect stamps in the installed Scan Perks app, and you can push a slow-night offer to members. It does not publish repeat-visit percentages.',
        links: [
          { href: '/blog/how-to-increase-repeat-customers-restaurant/', label: 'How to increase repeat customers at a restaurant' },
          { href: '/blog/how-to-increase-customers-restaurant-bar/', label: 'How to increase customers at a restaurant or bar' },
          { href: '/blog/increase-restaurant-revenue-profits/', label: 'Increase restaurant revenue with loyalty' },
          { href: '/grow-restaurant-business/', label: 'Grow your restaurant business' },
          { href: '/blog/build-customer-trust-hospitality-business/', label: 'Build customer trust in hospitality' },
          { href: '/loyalty-program-for-food-trucks/', label: 'Loyalty program for food trucks' },
        ],
      },
      {
        heading: 'Data-Driven Restaurant Customer Retention',
        body: 'See peak hours, redemption rates, and visit trends in real time. Use insights to schedule staff, plan promotions, and design rewards that actually drive return trips — not just discount hunters.',
      },
      {
        heading: 'Grow Restaurant Business Without Enterprise Cost',
        body: `Chain restaurants spend thousands on loyalty tech. Scan Perks gives independents the same QR rewards, push offers, and analytics for ${phrases.en.rangeBareMonth} with zero setup fees.`,
      },
    ],
    comparison: [
      { feature: 'Repeat visit tracking', scanPerks: 'Real-time', traditional: 'No', enterprise: 'Yes' },
      { feature: 'Push re-engagement', scanPerks: 'Included', traditional: 'No', enterprise: 'Add-on' },
      { feature: 'Price', scanPerks: `${phrases.en.rangeBare}/mo`, traditional: '$0', enterprise: 'Varies by vendor' },
      { feature: 'Local discovery', scanPerks: 'Free', traditional: 'No', enterprise: 'Rare' },
    ],
    faqs: [
      {
        question: 'What is the best restaurant loyalty program for small businesses?',
        answer:
          'Scan Perks is an affordable restaurant loyalty program with QR scanning, analytics, and push offers — built for independent restaurants, not enterprise chains.',
      },
      {
        question: 'How do restaurants get loyal customers in 2025?',
        answer:
          'Combine digital rewards, personalized offers, and visit data. Scan Perks lets restaurants track regulars, send targeted push promos, and appear in local discovery feeds.',
      },
      {
        question: 'How much does restaurant loyalty software cost?',
        answer:
          `Scan Perks starts at ${phrases.en.starterPerMonth} with a ${phrases.en.trial}.`,
      },
    ],
    supportingPosts: ['how-to-increase-repeat-customers-restaurant', 'qr-code-vs-punch-cards'],
  },
  {
    slug: 'cafe-loyalty-program',
    title: 'Cafe Loyalty App',
    metaTitle: 'Cafe Loyalty App for Coffee Shops — See Primary Guide | Scan Perks',
    description:
      `Looking for a cafe loyalty app? Our primary guide is at /cafe-loyalty-app/ — owner QR stamp card for coffee shops.`,
    primaryKeyword: 'cafe loyalty app',
    heroSeoLine:
      `Owner QR stamp card for coffee shops — see the full guide at /cafe-loyalty-app/.`,
    quickAnswer:
      `Scan Perks is a cafe loyalty app for coffee shops: customers scan a counter QR to earn free-drink rewards on a digital stamp card. Coffee shop loyalty programs include visit analytics, push offers, and iOS/Android apps. Owners run the venue at app.scan-perks.com — no POS. Full setup, pricing, and FAQ live on /cafe-loyalty-app/.`,
    keywordCluster: [
      'cafe loyalty app',
      'coffee shop loyalty programs',
      'coffee shop loyalty program',
      'coffee shop loyalty reward app',
      'coffee shop loyalty app',
      'coffee loyalty program',
      'coffee loyalty app',
      'cafe loyalty program',
      'loyalty programs for coffee shops',
      'coffee shop rewards app',
      'best coffee loyalty programs',
    ],
    highlights: [
      'Digital stamp-style rewards',
      'Counter QR — no hardware',
      'Morning regular tracking',
      'Print-ready QR posters',
    ],
    localMarkets: ['Coffee shops', 'Bakeries', 'Tea houses', 'Brunch cafes'],
    featureBullets: [
      'iOS and Android customer loyalty apps',
      'Digital stamp rewards (e.g. buy 9, get 1 free)',
      'Counter QR — no POS integration',
      'Visit analytics and member profiles',
      'Push offers for slow periods',
      `${phrases.en.starterPerMonth} for ${phrases.en.scansUpTo}`,
    ],
    sections: [
      {
        heading: 'Coffee Shop Loyalty Programs — Compared',
        body: `Coffee shop loyalty programs start with paper punch cards (free, no data). Scan Perks adds the data: full coffee shop loyalty program features — digital stamps, member profiles, push offers — at ${phrases.en.starterPerMonth} for independents.`,
      },
      {
        heading: 'Coffee Shop Loyalty Reward App — Built for Independents',
        body: `A coffee shop loyalty reward app should be fast at the counter and cheap to run. Scan Perks lets customers scan QR codes to earn free drinks — no plastic cards, no enterprise contracts. Starter plan: ${phrases.en.scans} for ${phrases.en.starterPerMonth}.`,
      },
      {
        heading: 'Simple QR Setup at the Counter',
        body: 'Place a QR code by the register. Customers scan in seconds while paying. No tablets, no integrations, no training manual. Most cafes go live in under 5 minutes.',
      },
      {
        heading: 'Among the Best Coffee Loyalty Programs for Independents',
        body: `Chain coffee apps dominate headlines — but independent cafes need affordable loyalty too. Scan Perks ranks among the best coffee loyalty programs for small shops: digital stamps, QR at the counter, and push promos from ${phrases.en.starterPerMonth}.`,
      },
    ],
    comparison: [
      { feature: 'Stamp rewards', scanPerks: 'Digital', traditional: 'Paper', enterprise: 'Custom' },
      { feature: 'Customer profiles', scanPerks: 'Yes', traditional: 'No', enterprise: 'Yes' },
      { feature: 'Monthly cost', scanPerks: phrases.en.starterPrice, traditional: 'Card printing', enterprise: 'Varies by vendor' },
      { feature: 'Push promos', scanPerks: 'Yes', traditional: 'No', enterprise: 'Extra' },
    ],
    faqs: [
      {
        question: 'What is the best cafe loyalty app for coffee shops?',
        answer:
          `Scan Perks is a cafe loyalty app: QR stamp rewards, coffee shop loyalty program tools, a counter QR scanned in the Scan Perks app, push notifications, and analytics — ${phrases.en.starterPerMonth} for ${phrases.en.scans}, ${phrases.en.trial} at app.scan-perks.com.`,
      },
      {
        question: 'What are coffee shop loyalty programs and how do they work?',
        answer:
          `Coffee shop loyalty programs reward repeat customers with free drinks, points, or stamps. Scan Perks runs coffee shop loyalty programs via counter QR scan — customers join on their phone, owners track visits and send push offers from ${phrases.en.starterPerMonth}.`,
      },
      {
        question: 'What is a coffee shop loyalty reward app?',
        answer:
          `A coffee shop loyalty reward app lets customers earn perks digitally. Scan Perks is a coffee shop loyalty reward app with stamp-style rewards, member profiles, and push notifications — no POS integration, ${phrases.en.starterPerMonth} Starter plan.`,
      },
      {
        question: 'What are the best coffee loyalty programs in 2025?',
        answer:
          `The best coffee loyalty programs combine easy customer signup, digital stamp rewards, and owner analytics without enterprise pricing. Scan Perks offers all three for neighborhood cafes at ${phrases.en.starterPerMonth}.`,
      },
      {
        question: 'Do cafes need expensive loyalty hardware?',
        answer:
          'No. Scan Perks uses a printed QR code and smartphones only. No POS integration or tablets required.',
      },
      {
        question: 'Can a small cafe afford a loyalty program?',
        answer:
          `Yes. Scan Perks Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scansUpTo} — designed for independent cafes and coffee shops.`,
      },
    ],
    supportingPosts: ['best-coffee-loyalty-programs', 'best-mobile-loyalty-apps-coffee-shops-2026', 'best-loyalty-app-small-business', 'qr-code-vs-punch-cards', 'how-much-does-a-cafe-loyalty-program-cost', 'how-many-stamps-for-a-free-coffee'],
  },
  {
    slug: 'qr-loyalty-program',
    title: 'QR Code Loyalty Program',
    metaTitle: 'QR Code Loyalty Program — Loyalty QR for Cafes & Bars',
    description:
      `QR code loyalty program + loyalty QR for coffee shops & pubs. Digital QR loyalty card, analytics — ${phrases.en.starterPerMo}, setup in 5 min. Free trial.`,
    primaryKeyword: 'qr code loyalty program',
    heroSeoLine:
      `QR code loyalty program, loyalty QR codes, and digital QR loyalty cards — hospitality rewards from ${phrases.en.starterPerMonth}.`,
    quickAnswer:
      `A QR code loyalty program lets customers scan a venue code to earn rewards on their phone. Scan Perks provides loyalty QR codes per location, digital QR loyalty cards, visit analytics, and push offers — from ${phrases.en.starterPerMonth}, no POS integration, setup in ~5 minutes.`,
    keywordCluster: [
      'qr code loyalty program',
      'qr code loyalty programs',
      'loyalty qr',
      'loyalty program qr code',
      'qr code loyalty card',
      'QR loyalty program',
      'digital QR loyalty card',
      'loyalty card qr code',
      'store loyalty qr codes',
      'contactless loyalty program',
    ],
    highlights: [
      'Unique QR per venue',
      'Print-ready materials',
      'Instant smartphone join',
      'Full visit analytics',
    ],
    featureBullets: [
      'Unique QR code per venue location',
      'Digital loyalty card stored on customer phone',
      'Contactless scan — no plastic cards',
      'Visit logging and redemption tracking',
      'No POS integration required',
      `Setup in ~5 minutes; ${phrases.en.starterPerMonth} Starter`,
    ],
    sections: [
      {
        heading: 'Loyalty QR — One Code Per Venue',
        body: 'A loyalty QR code is a scannable link to your venue\'s reward program. Scan Perks generates a unique loyalty QR for each location — print it at the counter or bar; customers scan to join and earn stamps on every visit.',
      },
      {
        heading: 'QR Code Loyalty Card — Digital, Never Lost',
        body: 'A QR code loyalty card lives on your customer\'s phone — no plastic, no printing hundreds of punch cards. Scan Perks generates a unique venue QR; guests scan once to join and every visit counts toward rewards automatically.',
      },
      {
        heading: 'Why Choose a QR Code Loyalty Program in 2025?',
        body: 'Paper cards cannot track data or send push offers. A QR code loyalty program captures every visit, re-engages guests on slow nights, and lists your bar or cafe in local discovery — while staying as fast as a scan at checkout.',
      },
      {
        heading: 'Built for Hospitality, Not Generic Retail',
        body: 'Scan Perks QR loyalty is designed for food and beverage: reward tiers for drinks and meals, happy-hour pushes, and dashboards that matter to venue owners.',
      },
    ],
    comparison: [
      { feature: 'Join method', scanPerks: 'QR scan', traditional: 'Paper card', enterprise: 'App + card' },
      { feature: 'Visit data', scanPerks: 'Automatic', traditional: 'None', enterprise: 'Yes' },
      { feature: 'Lost cards', scanPerks: 'Impossible', traditional: 'Common', enterprise: 'Rare' },
      { feature: 'Cost', scanPerks: `${phrases.en.rangeBare}/mo`, traditional: 'Print cost', enterprise: 'Varies by vendor' },
    ],
    faqs: [
      {
        question: 'What is a QR code loyalty program?',
        answer:
          `A QR code loyalty program lets customers scan a unique code at your venue to join and earn digital rewards. Scan Perks is a hospitality-focused QR code loyalty program with analytics, push offers, and print-ready materials from ${phrases.en.starterPerMonth}.`,
      },
      {
        question: 'What is a QR code loyalty card?',
        answer:
          'A QR code loyalty card is a digital reward card accessed via smartphone scan — no physical plastic. Scan Perks replaces paper punch cards with a QR loyalty card customers keep on their phone.',
      },
      {
        question: 'How does a QR code loyalty program work for restaurants and bars?',
        answer:
          'You display a venue QR code; customers scan with the Scan Perks app to collect perks each visit. Owners manage rewards and view analytics from app.scan-perks.com — setup in under 5 minutes.',
      },
      {
        question: 'Is a QR code loyalty program better than punch cards?',
        answer:
          'Yes for growth: QR programs provide visit tracking, push notifications, and customer profiles — benefits punch cards cannot offer.',
      },
    ],
    supportingPosts: ['how-to-choose-qr-loyalty-program-cafe', 'qr-code-vs-punch-cards', 'best-loyalty-app-small-business'],
  },
  {
    slug: 'grow-restaurant-business',
    title: 'Grow Your Restaurant Business with Repeat Visits',
    metaTitle: 'Grow Your Restaurant Business with Repeat Visits',
    description:
      `Grow a restaurant with repeat visits from a QR stamp card, not ads. Scan Perks is ${phrases.en.starterPerMo} after a ${phrases.en.trialShort}, ${phrases.en.noCard}. No POS. One venue per login.`,
    primaryKeyword: 'grow restaurant business',
    keywordCluster: [
      'grow your business',
      'grow business with loyalty',
      'increase restaurant revenue',
      'increase business profits',
      'increase customers restaurant',
      'increase foot traffic',
      'boost restaurant sales',
      'business growth hospitality',
      'repeat customer revenue',
      'customer lifetime value',
    ],
    highlights: [
      'Customer lifetime value',
      'Slow-night campaigns',
      'No long-term contracts',
    ],
    sections: [
      {
        heading: 'Grow Your Business by Keeping Customers Coming Back',
        body: 'Growing a restaurant means giving regulars a reason to return. Scan Perks prints one counter QR. Diners stamp in the installed Scan Perks app. You see members and visits at app.scan-perks.com. No POS change.',
        links: [
          { href: '/restaurant-loyalty-program/', label: 'Restaurant loyalty program' },
          { href: '/blog/how-to-increase-repeat-customers-restaurant/', label: 'How to increase repeat restaurant customers' },
        ],
      },
      {
        heading: 'Loyalty as a Growth Engine, Not a Discount Trap',
        body: 'Well-designed rewards increase frequency without eroding margin. Use tiered perks, visit-based free items, and targeted push offers on slow nights — all tracked in your Scan Perks dashboard.',
      },
      {
        heading: 'Affordable Growth for Independent Venues',
        body: 'You do not need a corporate budget to grow. Scan Perks costs less than a few lost punch-card stacks per month and includes local discovery so new customers find you too.',
      },
      {
        heading: 'Increase Customers Without Expensive Advertising',
        body: 'Paid ads bring one-time visitors; loyalty brings repeat customers who cost less to serve and refer friends. Scan Perks combines retention rewards with local discovery — a dual strategy to increase customers sustainably.',
      },
      {
        heading: 'Grow Profits Through Customer Lifetime Value',
        body: `Profit growth follows when guests visit more often and spend confidently. Track lifetime value in your dashboard, optimize reward tiers, and use push offers to lift revenue on slow nights — all from ${phrases.en.rangeBareMonth}.`,
      },
    ],
    comparison: [
      { feature: 'Growth focus', scanPerks: 'Retention + discovery', traditional: 'Retention only', enterprise: 'Multi-location' },
      { feature: 'Investment', scanPerks: `${phrases.en.rangeBare}/mo`, traditional: 'Low', enterprise: 'High' },
      { feature: 'Time to value', scanPerks: 'Days', traditional: 'Weeks', enterprise: 'Months' },
      { feature: 'Push marketing', scanPerks: 'Built-in', traditional: 'No', enterprise: 'Add-on' },
    ],
    faqs: [
      {
        question: 'How can loyalty help grow my restaurant business?',
        answer:
          'Loyalty increases repeat visits, average spend, and referrals. Scan Perks adds push re-engagement and local discovery so you grow both retention and new foot traffic.',
      },
      {
        question: 'What is the ROI of a business loyalty program?',
        answer:
          `Scan Perks Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}. Growth is ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. Scan Perks does not publish ROI or repeat-visit statistics.`,
      },
      {
        question: 'How do I grow my business without a big marketing budget?',
        answer:
          `Focus on existing customers: reward returns, send timely push offers, and get listed in Scan Perks local discovery — all included from ${phrases.en.starterPerMonth}.`,
      },
      {
        question: 'How can I increase customers at my restaurant or bar?',
        answer:
          `Use loyalty to boost repeat visits, list your venue in Scan Perks discovery for new local guests, and re-engage lapsed customers with push offers — a complete growth stack from ${phrases.en.starterPerMonth}.`,
      },
      {
        question: 'Does loyalty really increase restaurant profits?',
        answer:
          'Yes. Repeat customers have higher lifetime value and lower acquisition cost.',
      },
    ],
    supportingPosts: ['how-to-increase-repeat-customers-restaurant', 'how-to-increase-customers-restaurant-bar', 'increase-restaurant-revenue-profits'],
  },
];

import { keywordLandings } from './keywordLandings';
import { phrases } from './site-facts';

export function getLoyaltyPage(slug: string): LoyaltyPage | undefined {
  return [...loyaltyPages, ...keywordLandings].find((p) => p.slug === slug);
}

export function getAllLandingSlugs(): string[] {
  return [...loyaltyPages, ...keywordLandings].map((p) => p.slug);
}

export function getAllLoyaltySlugs(): string[] {
  return loyaltyPages.map((p) => p.slug);
}
