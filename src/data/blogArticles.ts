import { phrases, siteFacts } from './site-facts';
import { longtailArticles } from './longtailArticles';

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  publishedAt: string;
  /** Optional freshness date for major rewrites */
  updatedAt?: string;
  answer: string;
  sections: {
    heading: string;
    body?: string;
    bullets?: string[];
    steps?: string[];
    links?: { href: string; label: string }[];
    table?: { headers: string[]; rows: string[][] };
  }[];
  faqs: { question: string; answer: string }[];
  clusterPage: { href: string; label: string; anchor: string };
  /** Optional comparison table (Scan Perks vs paper vs enterprise) */
  comparison?: { feature: string; scanPerks: string; traditional: string; enterprise: string }[];
  /** Show the named competitor price table (Loopy, Square, LoyaltyPass, Brewstamp) */
  namedVendors?: boolean;
  relatedLinks?: { href: string; label: string }[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'how-to-increase-repeat-customers-restaurant',
    title: 'How to Increase Repeat Customers at Your Restaurant',
    metaTitle: 'How to Increase Repeat Restaurant Customers',
    description:
      `Increase restaurant repeat customers with a QR stamp card, one stamp per visit, and a slow-night offer. Scan Perks is ${phrases.en.starterPerMo} after a ${phrases.en.trialShort}, no POS.`,
    keywords: [
      'how to increase repeat customers restaurant',
      'restaurant loyal customers',
      'restaurant customer retention',
      'repeat diners',
    ],
    publishedAt: '2025-03-15',
    updatedAt: '2026-12-20',
    answer:
      `Increase restaurant repeat customers with a digital loyalty program (QR rewards), personalized push offers on slow nights, and visit analytics. Scan Perks combines all three for ${phrases.en.rangeBareMonth}.`,
    sections: [
      {
        heading: 'Why Repeat Customers Matter More Than New Traffic',
        body: 'Repeat diners spend more per year and refer friends. Focusing on restaurant loyal customers lowers marketing cost per visit and stabilizes revenue across seasons.',
      },
      {
        heading: 'Replace Punch Cards with Digital Rewards',
        body: 'Paper cards get lost and tell you nothing about behavior. A restaurant loyalty program with QR scanning captures every visit and enables push re-engagement.',
      },
      {
        heading: 'Use Data to Time Your Offers',
        body: 'Dashboard analytics show slow nights and redemption patterns. Send push notifications when you need covers, not random discounts that hurt margin.',
      },
      {
        heading: 'A stamp rule a restaurant can run this week',
        body: `Set one reward, for example a free starter after 8 visits. Print the counter QR. Diners stamp in the installed Scan Perks app. One stamp per diner per restaurant per day. ${phrases.en.stampsInInstalledAppCap}.`,
        links: [
          { href: '/restaurant-loyalty-program/', label: 'Restaurant loyalty program' },
          { href: '/grow-restaurant-business/', label: 'Grow your restaurant business' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the fastest way to get more repeat restaurant customers?',
        answer:
          'Launch a QR loyalty program with clear rewards (e.g. free appetizer after 8 visits) and promote it at every table. Scan Perks setup takes under 5 minutes.',
      },
      {
        question: 'How often should restaurants send loyalty offers?',
        answer:
          `Start with one targeted push per week — happy hour or slow-night specials. Avoid daily spam. Growth is ${phrases.en.unlimitedScans}, not a reason to message people every day.`,
      },
    ],
    clusterPage: {
      href: '/restaurant-loyalty-program/',
      label: 'Restaurant Loyalty Program',
      anchor: 'restaurant loyalty program with Scan Perks',
    },
    relatedLinks: [
      { href: '/restaurant-loyalty-program/', label: 'Restaurant loyalty program' },
      { href: '/grow-restaurant-business/', label: 'Grow your restaurant business' },
      { href: '/pricing/', label: 'Pricing' },
    ],
  },
  {
    slug: 'best-loyalty-app-small-business',
    title: 'Best Loyalty App for a Small Restaurant',
    metaTitle: 'Best Loyalty Tool for a Small Restaurant | Scan Perks',
    description:
      `Best customer loyalty tool for a small restaurant: counter QR, stamps in the free customer app, no POS. ${phrases.en.trial}, ${phrases.en.noCard}, then ${phrases.en.starterPerMo}.`,
    keywords: [
      'best loyalty app for small business',
      'small business loyalty software',
      'affordable loyalty app',
      'loyalty app for restaurants',
    ],
    publishedAt: '2025-04-02',
    updatedAt: '2026-12-28',
    answer:
      `The best customer loyalty tool for a small restaurant is a stamp card that works at one location and skips a POS install. Scan Perks prints one counter QR. Customers scan in the free app, you set the reward, and you manage it at app.scan-perks.com. ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}.`,
    sections: [
      {
        heading: 'What is the best customer loyalty tool for a small restaurant?',
        body: `Restaurant loyalty apps are often built for chains or tied to one POS. For a single dining room, a stamp card is easier to explain: a set number of visits, then a reward you choose. Scan Perks prints one QR, customers collect stamps in the free app, and staff do not switch the till. ${phrases.en.starterPerMonth} after a ${phrases.en.trial}.`,
        links: [{ href: '/restaurant-loyalty-program/', label: 'Restaurant loyalty program' }],
      },
      {
        heading: 'What Small Businesses Should Look For',
        body: 'Avoid enterprise contracts and complex POS integrations if you run one location. Prioritize QR simplicity, monthly pricing under $20, and hospitality-specific features.',
      },
      {
        heading: 'Scan Perks vs Enterprise Loyalty',
        body: `Scan Perks is ${phrases.en.rangeBareMonth}, with no POS install — designed for independent bars, cafes, and restaurants.`,
      },
      {
        heading: 'Features That Actually Matter',
        body: 'QR scanning, visit analytics, push offers, print-ready materials, and local discovery. Scan Perks includes these without upsells for basic hospitality needs.',
      },
    ],
    faqs: [
      {
        question: 'What is the best loyalty app for restaurants?',
        answer:
          `For an independent restaurant: a stamp card on a counter QR, with no POS change. Scan Perks does that. Customers use the free app. ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. Chain apps and full POS loyalty suites are a different product.`,
      },
      {
        question: 'What is the cheapest loyalty app for a small cafe?',
        answer:
          `Scan Perks Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scansUpTo} — among the most affordable full-featured hospitality loyalty apps available.`,
      },
      {
        question: 'Do small businesses need loyalty software?',
        answer:
          'If repeat customers drive your revenue, yes. Digital loyalty beats punch cards with data and re-engagement — Scan Perks makes it accessible for small venues.',
      },
    ],
    clusterPage: {
      href: '/cafe-loyalty-app/',
      label: 'Cafe loyalty app',
      anchor: 'cafe loyalty app on Scan Perks',
    },
  },
  {
    slug: 'qr-code-vs-punch-cards',
    title: 'Punch Card vs Digital Rewards App',
    metaTitle: 'Punch Card vs Digital Rewards App | Scan Perks Guide',
    description:
      `A punch card counts visits. A digital rewards app keeps that stamp rule on a phone. Scan Perks is a stamp card from ${phrases.en.starterPerMonth}, not points. ${phrases.en.trial}.`,
    keywords: [
      'QR code loyalty vs punch cards',
      'digital loyalty cards',
      'replace punch cards',
      'QR loyalty program',
    ],
    publishedAt: '2025-05-10',
    updatedAt: '2026-12-28',
    answer:
      `A punch card counts visits toward one free item. A points program adds a balance, usually per dollar spent, that can be redeemed for several rewards. Scan Perks is a stamp card — one stamp per venue per day — not a points balance. It replaces the paper card for ${phrases.en.starterPerMonth}, and each visit is logged.`,
    sections: [
      {
        heading: "What's the difference between a punch card and a digital rewards app?",
        body: 'A punch card, also called a stamp card, counts visits: one stamp per visit, a free item at a number you set. A points program assigns a balance, usually per dollar or per item, and the customer spends that balance on a menu of rewards. Scan Perks is the punch-card version: one stamp per venue per day, then a reward you choose, such as a free coffee after 8 stamps. Square Loyalty is the points-at-checkout option, and it only works if you take payments on Square. Paper and Scan Perks use the same visit rule; the phone card is not lost, and you can see who stopped coming.',
      },
      {
        heading: 'The Hidden Cost of Punch Cards',
        body: 'Printing, staff time, and lost cards add up. Worse, punch cards provide zero analytics — you never know who your regulars are or when they stopped coming.',
      },
      {
        heading: 'What QR Loyalty Adds',
        body: 'Every scan is logged. You can send push offers, list your venue in discovery feeds, and design tiered rewards — all impossible with cardboard stamps.',
      },
      {
        heading: 'Making the Switch Without Confusing Customers',
        body: 'Keep the same reward logic (buy 10, get 1 free) but display a QR at the counter. Scan Perks provides print-ready posters; most guests prefer phone-based rewards.',
      },
    ],
    faqs: [
      {
        question: 'Are punch cards still effective for bars?',
        answer:
          'Punch cards work for basic retention but miss data and marketing. Bars switching to Scan Perks QR loyalty gain push notifications and visit analytics for a few dollars monthly.',
      },
      {
        question: 'What is the difference between a points-based rewards program and a punch card?',
        answer:
          'A punch card counts visits toward one free item. A points program adds a balance, usually per dollar, that can be spent on several rewards. Scan Perks is a punch-style stamp card (one stamp per visit per day), not points. Square Loyalty is points, and it requires Square POS.',
      },
      {
        question: 'How do customers join a QR loyalty program?',
        answer:
          'They scan your venue QR with the Scan Perks app — one-time signup, then every visit is a quick scan at the counter.',
      },
    ],
    clusterPage: {
      href: '/qr-code-loyalty-program/',
      label: 'QR Loyalty Program',
      anchor: 'QR code loyalty program on Scan Perks',
    },
  },
  {
    slug: 'bar-customer-retention-tips',
    title: '7 Bar Customer Retention Tips That Actually Work',
    metaTitle: 'Bar Customer Retention Tips — Loyal Regulars | Scan Perks',
    description:
      'Seven proven bar customer retention strategies: loyalty rewards, happy hour pushes, events, and data. Grow bar loyal customers with Scan Perks.',
    keywords: [
      'bar customer retention',
      'bar loyal customers',
      'retain bar regulars',
      'bar marketing tips',
    ],
    publishedAt: '2025-06-01',
    updatedAt: '2026-12-28',
    answer:
      `Bars keep regulars with a simple stamp card, a quiet-night offer, and a record of who stopped coming. Scan Perks runs that from one bar QR. Guests collect stamps in the free Scan Perks app, at most one stamp per venue per day. Starter is ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. No POS.`,
    sections: [
      {
        heading: 'How do bars keep regulars coming back?',
        body: 'Visit analytics show who comes weekly vs monthly. Reward top regulars with VIP tiers — Scan Perks customer profiles make this automatic.',
      },
      {
        heading: 'Push Happy Hour to the Right People',
        body: 'Social posts miss your best customers. Push notifications reach loyalty members who already opted in — perfect for Tuesday specials.',
      },
      {
        heading: 'Make Rewards Simple: Free Drink Tiers',
        body: 'Complex points confuse bartenders. Visit-based free drink rewards are easy to explain and redeem — ideal for bar loyalty programs.',
      },
    ],
    faqs: [
      {
        question: 'How do bars keep customers coming back?',
        answer:
          'Combine atmosphere with tangible rewards. A bar loyalty program like Scan Perks gives regulars progress toward free drinks and alerts them about events.',
      },
      {
        question: 'What rewards work best for bar loyalty?',
        answer:
          'Free drinks after X visits, birthday perks, and exclusive event access. Scan Perks supports flexible tier design for any bar format.',
      },
    ],
    clusterPage: {
      href: '/bar-loyalty-program/',
      label: 'Bar Loyalty Program',
      anchor: 'bar loyalty program with Scan Perks',
    },
  },
  {
    slug: 'how-to-increase-customers-restaurant-bar',
    title: 'How to Increase Customers at Your Restaurant or Bar',
    metaTitle: 'How to Increase Customers at Your Restaurant or Bar | Scan Perks',
    description:
      `Learn how to increase customers and foot traffic at restaurants and bars: loyalty rewards, local discovery, and push marketing with Scan Perks from ${phrases.en.starterPerMonth}.`,
    keywords: [
      'how to increase customers',
      'increase foot traffic restaurant',
      'get more customers bar',
      'increase restaurant customers',
    ],
    publishedAt: '2025-07-01',
    updatedAt: '2026-12-28',
    answer:
      `Increase customers by combining loyalty rewards (repeat visits), local app discovery (new guests), and push offers (re-engagement). Scan Perks delivers all three for bars and restaurants from ${phrases.en.starterPerMonth} — without expensive ad campaigns.`,
    sections: [
      {
        heading: 'Retain First, Then Grow',
        body: 'The fastest way to increase customers profitably is keeping the ones you have. Loyal guests visit more often and bring friends. Scan Perks QR loyalty makes retention measurable before you spend on acquisition.',
      },
      {
        heading: 'Get Discovered by Nearby Customers',
        body: 'Scan Perks lists your venue in the consumer app discovery feed — putting you in front of locals actively looking for new bars, cafes, and restaurants to try.',
      },
      {
        heading: 'Re-Engage Lapsed Guests with Push Offers',
        body: 'Push notifications bring back customers who have not visited in weeks. A targeted happy hour or event invite costs nothing extra on the Growth plan.',
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest way to increase restaurant customers?',
        answer:
          `Loyalty plus local discovery via Scan Perks starts at ${phrases.en.starterPerMonth} — far cheaper than paid social ads and focused on guests who already prefer hospitality venues like yours.`,
      },
      {
        question: 'How long until I see more customers with a loyalty program?',
        answer:
          'Most venues see measurable repeat visit increases within the first 30 days once QR codes are displayed and staff mention rewards at checkout.',
      },
    ],
    relatedLinks: [
      { href: '/blog/how-to-increase-repeat-customers-restaurant/', label: 'How to increase repeat restaurant customers' },
      { href: '/restaurant-loyalty-program/', label: 'Restaurant loyalty program' },
    ],
    clusterPage: {
      href: '/grow-restaurant-business/',
      label: 'Grow Restaurant Business',
      anchor: 'grow your business with Scan Perks',
    },
  },
  {
    slug: 'build-customer-trust-hospitality-business',
    title: 'How to Build Customer Trust in Your Bar or Restaurant',
    metaTitle: 'Build Customer Trust — Hospitality Loyalty Tips | Scan Perks',
    description:
      `Build customer trust and credibility with transparent loyalty rewards. How Scan Perks helps bars, cafes & restaurants strengthen guest relationships from ${phrases.en.starterPerMonth}.`,
    keywords: [
      'build customer trust',
      'customer trust restaurant',
      'business credibility',
      'customer loyalty trust',
    ],
    publishedAt: '2025-07-15',
    updatedAt: '2026-12-28',
    answer:
      'Build customer trust with consistent, transparent rewards guests can track on their phone. Scan Perks digital loyalty replaces informal punch cards with a professional system that signals reliability and fairness — key to credibility for independent venues.',
    sections: [
      {
        heading: 'Trust Comes from Consistency',
        body: 'Guests trust venues that honor promises. Digital loyalty tracks every visit automatically — no disputed punch holes or forgotten cards. Scan Perks makes rewards fair and visible.',
      },
      {
        heading: 'Professional Systems Signal Credibility',
        body: 'A branded QR loyalty program looks as polished as chain competitors. Independent bars and restaurants build credibility when customers see the same quality experience as larger brands.',
      },
      {
        heading: 'Personal Connection Through Data',
        body: 'Knowing your regulars — visit frequency, favorite rewards — lets you personalize service. Customers feel valued when you recognize their loyalty with relevant offers.',
      },
    ],
    faqs: [
      {
        question: 'Does loyalty software help build customer trust?',
        answer:
          'Yes. Transparent reward tracking and consistent perks show customers you value their business. Scan Perks makes loyalty visible and reliable.',
      },
      {
        question: 'How is digital loyalty more trustworthy than punch cards?',
        answer:
          'Digital records cannot be lost or disputed. Customers see reward progress on their phone — building confidence that every visit counts.',
      },
    ],
    relatedLinks: [
      { href: '/restaurant-loyalty-program/', label: 'Restaurant loyalty program' },
      { href: '/blog/how-to-increase-repeat-customers-restaurant/', label: 'How to increase repeat restaurant customers' },
    ],
    clusterPage: {
      href: '/business-loyalty-program/',
      label: 'Business Loyalty Guide',
      anchor: 'business loyalty program on Scan Perks',
    },
  },
  {
    slug: 'increase-restaurant-revenue-profits',
    title: 'How to Increase Restaurant Revenue and Profits with Loyalty',
    metaTitle: 'Increase Restaurant Revenue & Profits with Loyalty | Scan Perks',
    description:
      `Increase restaurant revenue and business profits through customer retention and lifetime value. Scan Perks loyalty programs from ${phrases.en.starterPerMonth} boost repeat visits and sales.`,
    keywords: [
      'increase restaurant revenue',
      'increase business profits',
      'boost restaurant sales',
      'restaurant profit growth',
    ],
    publishedAt: '2025-08-01',
    updatedAt: '2026-12-28',
    answer:
      `Increase restaurant revenue by growing repeat visits and customer lifetime value — not just one-time covers. Scan Perks gives regulars a stamp card and pushed offers for ${phrases.en.rangeBareMonth} vs hundreds on enterprise tools.`,
    sections: [
      {
        heading: 'Profit Grows from Retention, Not Just Traffic',
        body: 'Repeat diners are cheaper to serve than a stream of first visits. Scan Perks is a stamp card for that: one counter QR, stamps in the installed app, and a dashboard of members. Scan Perks does not publish acquisition-cost ratios.',
      },
      {
        heading: 'Increase Average Spend with Tiered Rewards',
        body: 'Design perks that encourage slightly higher spend — appetizer add-ons, premium drink tiers, or VIP status after milestone visits. Dashboard data shows which rewards drive the most revenue.',
      },
      {
        heading: 'Fill Slow Periods Without Eroding Margin',
        body: 'Targeted push offers on quiet nights bring revenue when you need it — without blanket discounts that hurt profits. Scan Perks lets you market surgically to loyalty members.',
      },
    ],
    faqs: [
      {
        question: `Can a ${phrases.en.starterPerMonth} loyalty app really increase restaurant profits?`,
        answer:
          `Scan Perks costs ${phrases.en.rangeBareMonth} after a ${phrases.en.trial}. It is a stamp card and pushed offers ${phrases.en.forOneVenue}.`,
      },
      {
        question: 'What metric should I track for profit growth?',
        answer:
          'Track repeat visit rate, redemption patterns, and visit frequency per customer in your Scan Perks dashboard — leading indicators of rising lifetime value and revenue.',
      },
    ],
    relatedLinks: [
      { href: '/blog/how-to-increase-repeat-customers-restaurant/', label: 'How to increase repeat restaurant customers' },
      { href: '/restaurant-loyalty-program/', label: 'Restaurant loyalty program' },
    ],
    clusterPage: {
      href: '/grow-restaurant-business/',
      label: 'Grow Restaurant Business',
      anchor: 'increase profits with Scan Perks',
    },
  },
  {
    slug: 'best-coffee-loyalty-programs',
    title: 'Best Loyalty Program Software for Coffee Shops',
    metaTitle: 'Best Loyalty Software for Coffee Shops | Scan Perks',
    description:
      `Best loyalty program software for a local coffee shop: Scan Perks, Brewstamp, Loopy, Square and paper. Starter ${phrases.en.starterPerMo}. ${phrases.en.trial}, ${phrases.en.noCard}.`,
    keywords: [
      'best loyalty program for coffee shops 2026',
      'best coffee loyalty software',
      'best loyalty program for cafes',
      'best coffee loyalty programs',
      'coffee shop loyalty programs',
      'coffeeshop loyalty program',
      'cafe loyalty app',
      'coffee loyalty app',
      'coffee shop loyalty program',
      'loyalty software for cafes',
      'mobile rewards program for coffee shops',
      'brewstamp',
      'brewstamp alternative',
    ],
    publishedAt: '2026-07-01',
    updatedAt: '2026-12-28',
    answer:
      `The best loyalty program software for a local coffee shop is the tool that matches your till. This page is for owners, not chain rewards. Frequent buyers should use the cafe’s own app. Owners can compare Scan Perks, Brewstamp, Loopy, Square, and paper. Scan Perks is ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}.`,
    sections: [
      {
        heading: 'What is the best loyalty program software for a local coffee shop?',
        body: 'Answer these before you compare feature lists. They rule out most options quickly.',
        bullets: [
          'Which POS do you use? If it is Square, Square Loyalty needs no extra setup. If it is anything else, the other four tools work without touching your till.',
          'Will customers install an app? Wallet-pass tools and Brewstamp do not need one. Scan Perks does, and that install is what lets you push offers later.',
          'Is it coffee only, or do you also run a pub or bar? Brewstamp is built for coffee. Scan Perks covers cafes, pubs and bars.',
          'What can you spend each month? The tools below run from free (Brewstamp, first 50 stamps) to a $9,500 custom build.',
        ],
      },
      {
        heading: `1. Scan Perks: no POS change, push offers (${phrases.en.starterPerMo})`,
        body: `Customers scan your counter QR in the free Scan Perks app (iPhone or Android) and collect stamps toward the reward you set. You see members and visits, and push offers, at app.scan-perks.com. Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}. Growth is ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. The ${phrases.en.trial} needs ${phrases.en.noCard}. Trade-offs: customers must install the app, ${phrases.en.oneVenuePerLogin}, and it is loyalty only with no mobile ordering.`,
        links: [
          { href: '/cafe-loyalty-app/', label: 'How the Scan Perks cafe loyalty app works' },
          { href: '/pricing/', label: 'Pricing' },
        ],
      },
      {
        heading: '2. Loopy Loyalty: Wallet stamp cards, $25/mo',
        body: `Loopy issues stamp cards as Apple Wallet and Google Wallet passes, with no POS required. Starter is $25/month for one location (pricing page, ${phrases.en.checkedOn}). A fit if the card has to live in Wallet and you do not need an app. It is aimed at local businesses in general rather than hospitality.`,
        links: [{ href: '/loopy-loyalty-alternative/', label: 'Loopy Loyalty alternative' }],
      },
      {
        heading: `3. Square Loyalty: included with Square Plus (${phrases.en.squarePerMo} per ${siteFacts.squarePlus.per})`,
        body: `Square Loyalty is tied to Square checkout: customers earn at the point of sale using their phone number. On the US pricing page it is included in Square Plus at ${phrases.en.squarePerMonthLocation} (checked ${phrases.en.checkedOn}), not sold as a separate add-on. If every payment already runs through Square, it is the least extra work. On another POS you would have to move payments to use it.`,
        links: [{ href: '/square-loyalty-alternative/', label: 'Square Loyalty alternative' }],
      },
      {
        heading: '4. LoyaltyPass: custom build, not a monthly cafe plan',
        body: `LoyaltyPass’s pricing page lists custom loyalty builds from $9,500, not a monthly price for a single cafe (checked ${phrases.en.checkedOn}). For a Wallet stamp card on a monthly plan, Loopy Loyalty Starter is $25/month.`,
      },
      {
        heading: '5. Brewstamp: coffee only, free for 50 stamps then $9/mo',
        body: `Brewstamp is a browser stamp card for coffee shops, with Apple and Google Wallet and no customer app. The first 50 stamps are free; Pro is $9/month for one shop (brewstamp.app, ${phrases.en.checkedOn}). Scan Perks is ${phrases.en.starterPerMonth} and also covers a pub or bar, but customers use the Scan Perks app.`,
        links: [{ href: '/brewstamp-alternative/', label: 'Brewstamp alternative' }],
      },
      {
        heading: 'Which one should you pick?',
        body: 'Match your situation to one line.',
        bullets: [
          `You run Square for payments: Square Loyalty, from Square Plus at ${phrases.en.squarePerMonthLocation}.`,
          'You sell coffee only and want to test for free: Brewstamp, then $9/month after 50 stamps (checked 28 Dec 2026).',
          'You want the card in Apple or Google Wallet and no app at all: Loopy Loyalty at $25/month.',
          `You run a cafe, pub or bar, want no POS change and want to push offers: Scan Perks at ${phrases.en.starterPerMonth}.`,
          'You want a fully custom build: LoyaltyPass, from $9,500.',
          'You want to spend nothing and do not need visit data: paper punch cards.',
        ],
      },
      {
        heading: 'What a loyalty program costs a cafe in practice',
        body: `Take an 8-stamp card with a free coffee as the reward. If a coffee sells for $4 and costs about $1 to make, the reward gives away about $1 for every $32 the customer spends, roughly 3% of those visits. On top of that is the software: Scan Perks Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}; busier counters move to Growth at ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. Paper cards skip the software fee, but you never learn who your regulars are.`,
        links: [{ href: '/pricing/', label: 'Compare Starter and Growth' }],
      },
      {
        heading: 'What the Scan Perks till workflow looks like',
        body: 'If Scan Perks is on your shortlist, this is the whole routine.',
        steps: [
          'Open app.scan-perks.com, go to the Business tab and set a stamp rule, for example 8 stamps for a free coffee.',
          `Tap Create my QR. The ${phrases.en.trialShort} starts, ${phrases.en.noCard}. Print the poster.`,
          'Put the QR by the till. Staff say: “Open Scan Perks, tap Scan, point it at this.”',
          'Customers collect one stamp per day. When a card is full, you scan the reward QR from the Scan Perks app signed in as your venue.',
        ],
        links: [
          { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
          { href: '/how-it-works/', label: 'See every setup step' },
        ],
      },
      {
        heading: 'How stamping and fraud protection work',
        body: `${phrases.en.stampsInInstalledAppCap}. Pointing a phone camera at the counter poster opens your venue page with the reward and an app download link without adding a stamp. Inside the app, each customer is capped at 1 stamp per venue per day, and a full card produces a single-use reward QR that only your venue login can redeem.`,
      },
      {
        heading: 'Which coffee chain has the best mobile app rewards?',
        body: 'This page compares software that a shop owner runs. It does not rank chain rewards such as Starbucks Rewards or Dunkin’ Rewards, and it does not say which coffee chain has the best app or the best value for frequent buyers. If you want a stamp card at your local cafe, ask at the counter which app they use.',
      },
    ],
    namedVendors: true,
    faqs: [
      {
        question: 'What is the best loyalty program for coffee shops in 2026?',
        answer:
          `For cafe owners: match the tool to the till you have. Prices checked ${phrases.en.checkedOn}. No POS change, a counter QR, and the same tool for a cafe or bar: Scan Perks at ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. Coffee only, no customer app: Brewstamp, free for the first 50 stamps, then $9/month. Already on Square: Square Loyalty, included in Square Plus at ${phrases.en.squarePerMonthLocation}. Wallet card and no extra app: Loopy Loyalty Starter at $25/month. LoyaltyPass lists custom builds from $9,500.`,
      },
      {
        question: 'What is the best coffee loyalty software?',
        answer:
          `For one independent shop, coffee loyalty software should skip a POS install and stay under a simple monthly price. Scan Perks is ${phrases.en.starterPerMonth} after a ${phrases.en.trial}: counter QR, stamps in the free customer app, and the same tool if you also run a bar. Brewstamp is coffee-only. Square Loyalty needs Square. Loopy is a Wallet card.`,
      },
      {
        question: 'How much does a coffee shop loyalty program cost per month?',
        answer:
          `Public list prices checked ${phrases.en.checkedOn}: Scan Perks ${phrases.en.starterPrice} (Starter, ${phrases.en.scans}) or ${phrases.en.growthPrice} (Growth, ${phrases.en.unlimitedScans}). Brewstamp is free for the first 50 stamps, then $9. Loopy Loyalty Starter is $25. Square Loyalty is included in Square Plus at ${phrases.en.squarePerLocation}. LoyaltyPass lists custom builds from $9,500. Paper punch cards cost only printing but give no visit data.`,
      },
      {
        question: 'Is Scan Perks a Brewstamp alternative?',
        answer:
          `Yes, for cafes that also want pubs and bars. Brewstamp is coffee-only: free for the first 50 stamps, then $9/month (checked 28 Dec 2026), and customers do not install an app. Scan Perks is ${phrases.en.starterPerMonth}, customers scan a counter QR in its app, there is no POS, and it covers cafes, pubs and bars. ${phrases.en.trial} at app.scan-perks.com.`,
      },
      {
        question: 'Which coffee shop loyalty program does not need a customer download?',
        answer:
          'Loopy Loyalty and LoyaltyPass add a pass to Apple/Google Wallet, so there is no extra app. Brewstamp opens in the browser. Square Loyalty works at Square checkout by phone number. Scan Perks needs its free customer app, which is the trade-off for being able to push offers to members.',
      },
      {
        question: 'Does Scan Perks include mobile ordering?',
        answer:
          'No. Scan Perks is loyalty only: stamps, analytics and push offers. Keep your existing ordering or POS.',
      },
    ],
    clusterPage: {
      href: '/cafe-loyalty-app/',
      label: 'Cafe Loyalty App',
      anchor: 'cafe loyalty app on Scan Perks',
    },
    relatedLinks: [
      { href: '/cafe-loyalty-app/', label: 'Cafe loyalty app' },
      { href: '/pricing/', label: `Pricing — Starter ${phrases.en.starterPerMo}` },
      { href: '/faq/', label: 'FAQ — best loyalty program for cafes' },
      { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
      { href: '/brewstamp-alternative/', label: 'Brewstamp alternative' },
      { href: '/loopy-loyalty-alternative/', label: 'Loopy Loyalty alternative' },
      { href: '/coffee-shop-loyalty-programs/', label: 'Coffee shop loyalty programs' },
      { href: '/blog/best-mobile-loyalty-apps-coffee-shops-2026/', label: 'Wallet pass vs app: how customers join' },
    ],
  },
  {
    slug: 'best-mobile-loyalty-apps-coffee-shops-2026',
    title: 'Mobile Rewards Program for Coffee Shops',
    metaTitle: 'Mobile Rewards Program for Coffee Shops | Scan Perks',
    description:
      `Mobile rewards program for coffee shops: Wallet pass, Square checkout, or an installed app. Scan Perks is ${phrases.en.starterPerMo} after a ${phrases.en.trial}, ${phrases.en.noCard}.`,
    keywords: [
      'cafe loyalty app no download',
      'coffee shop loyalty without app',
      'loyalty app no download',
      'wallet pass vs loyalty app',
    ],
    publishedAt: '2026-01-10',
    updatedAt: '2026-12-28',
    answer:
      `A mobile rewards program for coffee shops lets a regular join by Wallet pass, Square checkout, or an installed app. Scan Perks uses the installed app: customers scan the counter QR there, at most one stamp per day. Starter is ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. Chain apps are not owner software.`,
    sections: [
      {
        heading: 'What is a mobile rewards program for coffee shops?',
        body: 'Each route trades sign-up friction against how well you can reach the customer later.',
        bullets: [
          'Wallet pass: the customer adds a card to Apple or Google Wallet. No app, but no app-style push offers from you. Examples: Loopy Loyalty ($25/month), LoyaltyPass (custom build).',
          'Checkout loyalty: the customer gives a phone number at the till and earns there. No install, but it only works on that POS. Example: Square Loyalty, included in Square Plus.',
          'Installed app: the customer installs once, then scans a QR per visit and receives your offers by push. Example: Scan Perks. Brewstamp sits between the two: a browser card with Wallet and no customer app.',
        ],
        links: [
          { href: '/blog/best-coffee-loyalty-programs/', label: 'Best loyalty program software for a local coffee shop' },
          { href: '/cafe-loyalty-app/', label: 'Cafe loyalty app for coffee shop owners' },
        ],
      },
      {
        heading: 'What an app download costs you, and what it buys',
        body: 'At a busy counter, every extra step costs sign-ups: finding the app, installing it, creating an account. That is the real cost of app-based loyalty. What it buys is a direct line to the customer: push offers for slow days, birthday treats, and happy-hour offers. Each customer still gets at most one stamp per venue per day. With Scan Perks, pointing the phone camera at your QR opens your venue page with the reward and an app link. That page does not add a stamp; the scan inside the app does.',
      },
      {
        heading: 'How to decide in two questions',
        body: 'You can answer both without a trial.',
        bullets: [
          'Will you actually send offers? If you will only ever stamp cards and never message customers, a Wallet pass or Brewstamp is enough and the join is easier.',
          'Do you also run a pub or bar, or want one tool for several kinds of venue? Scan Perks covers cafes, pubs and bars, one venue per login.',
        ],
      },
      {
        heading: 'Scan Perks vs Square Loyalty for coffee shops',
        body: `Square Loyalty requires Square and comes with Square Plus at ${phrases.en.squarePerMonthLocation}. Scan Perks does not touch your POS and costs ${phrases.en.starterPerMonth} for ${phrases.en.scans}. Choose Square if all payments already run on Square. Choose Scan Perks if you use another POS or want customers on an app that can receive your offers.`,
        links: [{ href: '/square-loyalty-alternative/', label: 'Square Loyalty alternative' }],
      },
      {
        heading: 'Which coffee chain has the best mobile app rewards?',
        body: 'This page does not rank chain apps. Starbucks Rewards and similar chain apps bundle mobile ordering, contactless pay and loyalty for the chain’s own customers. They are not software an independent can install. Scan Perks is loyalty only: customers earn stamps by scanning your QR. Keep your existing checkout; there is no mobile ordering built in.',
      },
      {
        heading: 'Scan Perks pricing',
        body: `Starter: ${phrases.en.starterPerMonth}, ${phrases.en.scans}. Growth: ${phrases.en.growthPerMonth}, ${phrases.en.unlimitedScans}. ${phrases.en.trialCap} with ${phrases.en.noCard}. Paper punch cards cost only printing but give no visit data and no push offers.`,
        links: [{ href: '/pricing/', label: 'Pricing' }],
      },
    ],
    faqs: [
      {
        question: 'Can customers join a cafe loyalty program without downloading an app?',
        answer:
          `Yes, with a Wallet-pass tool such as Loopy Loyalty or LoyaltyPass, with Brewstamp in the browser, or with Square Loyalty if you use Square POS. Scan Perks is different: customers use its free iPhone/Android app, which lets you push offers to them. ${phrases.en.starterPerMonth} after a ${phrases.en.trial}.`,
      },
      {
        question: 'Is a Wallet pass better than an app for coffee shop loyalty?',
        answer:
          `A Wallet pass skips the app install but gives you fewer ways to reach the customer later. An app costs one install and lets you push offers. Loopy Loyalty ($25/month) is Wallet-first. Brewstamp ($9/month after 50 stamps, checked 28 Dec 2026) opens in the browser. Scan Perks (${phrases.en.starterPerMonth}) is app-based.`,
      },
      {
        question: 'What happens when a customer points the phone camera at a Scan Perks QR?',
        answer:
          'The camera opens your venue page with the reward and a link to the Scan Perks app. It does not add a stamp. The stamp lands only when the customer scans the QR inside the installed app.',
      },
      {
        question: 'Does the Scan Perks app cost customers anything?',
        answer:
          'No. The customer app is free on iPhone and Android. The owner pays for the plan, not the customer.',
      },
    ],
    clusterPage: {
      href: '/cafe-loyalty-app/',
      label: 'Cafe Loyalty App',
      anchor: 'cafe loyalty app on Scan Perks',
    },
    relatedLinks: [
      { href: '/blog/best-coffee-loyalty-programs/', label: 'Best loyalty program for coffee shops: 5 tools compared' },
      { href: '/cafe-loyalty-app/', label: 'Cafe loyalty app for owners' },
      { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
      { href: '/pricing/', label: `Pricing — Starter ${phrases.en.starterPerMo}` },
      { href: '/faq/', label: 'Owner FAQ' },
      { href: '/loopy-loyalty-alternative/', label: 'Loopy Loyalty alternative' },
      { href: '/how-it-works/', label: 'How QR loyalty works' },
    ],
  },
  {
    slug: 'how-to-choose-qr-loyalty-program-cafe',
    title: 'How to Choose a QR Loyalty Program for Your Café',
    metaTitle: 'How to Choose a QR Loyalty Program for Your Café | Scan Perks',
    description:
      `Step-by-step guide: choose a QR loyalty program for your coffee shop. Compare setup time, cost, POS needs, and mobile apps. Scan Perks from ${phrases.en.starterPerMo}.`,
    keywords: [
      'how to choose qr loyalty program',
      'qr loyalty program coffee shop',
      'cafe loyalty program guide',
      'best qr loyalty for cafe',
    ],
    publishedAt: '2026-01-15',
    answer:
      `To choose a QR loyalty program for your café: (1) confirm no POS integration is required if you want fast setup, (2) budget under $20/month, (3) verify iOS/Android customer apps exist, (4) match reward style to your menu (stamps work well for coffee). Scan Perks fits independents: ~5 min setup, ${phrases.en.starterPerMonth}, QR at counter, ${phrases.en.trial}.`,
    sections: [
      {
        heading: 'Step 1: Define Your Reward Model',
        body: 'Most cafes use visit-based stamps (buy 9, get 1 free). Ensure the QR program supports configurable rules without custom development. Scan Perks uses stamp-style tiers out of the box.',
      },
      {
        heading: 'Step 2: Check POS and Hardware Requirements',
        body: 'Some programs require Square, Toast, or tablets. Scan Perks needs only a printed QR and customer smartphones — no POS API, no extra hardware. Staff confirm visits via scan at the counter.',
      },
      {
        heading: 'Step 3: Compare Monthly Cost',
        body: `Target under $20/month for single locations. Scan Perks: ${phrases.en.starterPrice} Starter (${phrases.en.scans}), ${phrases.en.growthPrice} Growth (${phrases.en.unlimitedScans}).`,
      },
      {
        heading: 'Step 4: Test Customer Mobile Experience',
        body: 'Customers should join in under 30 seconds. Scan Perks: open the free app, tap Scan, point at the counter QR, and the stamp lands. With the welcome stamp on, the first visit counts.',
      },
      {
        heading: 'Scan Perks vs Paper Punch Cards',
        body: `Punch cards are free but offer no data and are frequently lost. Scan Perks digitizes the same logic with visit logs, push offers, and member list — ${phrases.en.starterPerMonth}. Most cafes keep identical reward rules when switching.`,
      },
    ],
    faqs: [
      {
        question: 'What QR loyalty program should I use for my coffee shop?',
        answer:
          `For single-location coffee shops: Scan Perks — no POS, ${phrases.en.starterPerMonth}, iOS/Android apps, ~5 min setup, ${phrases.en.trialShort} at app.scan-perks.com.`,
      },
      {
        question: 'How does Scan Perks compare to paper punch cards?',
        answer:
          `Same stamp logic, but Scan Perks adds visit analytics, push notifications, and phone-based cards that cannot be lost. Cost: ${phrases.en.starterPerMonth} vs printing punch cards periodically.`,
      },
    ],
    clusterPage: {
      href: '/qr-code-loyalty-program/',
      label: 'QR Code Loyalty Program',
      anchor: 'QR loyalty program on Scan Perks',
    },
  },
  {
    slug: 'how-to-start-a-coffee-shop-loyalty-program',
    title: 'How to Start a Loyalty Program for a Coffee Shop',
    metaTitle: 'How to Start a Coffee Shop Loyalty Program | Scan Perks',
    description:
      `Start a coffee shop loyalty program in one afternoon: pick a stamp rule, print a counter QR, customers scan in the free app. ${phrases.en.trial}, then ${phrases.en.starterPerMo}.`,
    keywords: [
      'how to start a loyalty program for a coffee shop',
      'coffee shop loyalty program setup',
      'start a cafe stamp card',
    ],
    publishedAt: '2026-11-23',
    updatedAt: '2026-11-28',
    answer:
      `To start a coffee shop loyalty program, pick a rule such as 8 stamps for a free coffee, print one counter QR, and ask customers to scan it in the free app. Scan Perks needs no POS: ${phrases.en.starterPerMonth} for ${phrases.en.scans} after a ${phrases.en.trial} with ${phrases.en.noCard}. Open app.scan-perks.com, then Create my QR.`,
    sections: [
      {
        heading: '1. Choose the reward before the software',
        body: 'Staff have to explain the offer in one sentence. A visit stamp is easier than points: a set number of coffees, then one free drink you choose. Eight to ten stamps is a common rule at independent shops. You can change the number in Scan Perks. Do not copy a chain points app. Your regulars already understand a stamp card.',
      },
      {
        heading: '2. Skip the POS install',
        body: `Some loyalty tools only work if you move payments to Square or Toast. Scan Perks does not connect to the till. You keep your current checkout. Customers collect the stamp in the free Scan Perks app after you have taken payment as you always do. ${phrases.en.stampLine}`,
      },
      {
        heading: '3. Print the QR and put it where people pay',
        body: `Sign up at app.scan-perks.com, open the Business tab, set the stamp rule, and tap Create my QR. The ${phrases.en.trial} starts then, with ${phrases.en.noCard}. Print the poster and stand it at the till, not by the door. The person taking payment is the one who says “scan for a stamp.”`,
        links: [{ href: '/how-it-works/', label: 'How the QR stamp works' }],
      },
      {
        heading: '4. Tell customers the app is free',
        body: 'Stamps are collected in the installed Scan Perks app on iPhone or Android. A phone camera pointed at the QR opens your venue page with the app link. It does not add the stamp by itself. Say that clearly so the first visit is not a surprise. One stamp per customer per shop per day, so a card cannot be filled in one sitting.',
      },
      {
        heading: '5. What it costs after the trial',
        body: `Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}. Growth is ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. There is no annual contract. This is not a forever-free plan. The customer app stays free to install. If you want a price list against Brewstamp, Loopy, and Square, use the comparison guide.`,
        links: [
          { href: '/pricing/', label: 'Pricing' },
          { href: '/blog/best-coffee-loyalty-programs/', label: '5 coffee loyalty apps compared' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I start a loyalty program for my coffee shop?',
        answer:
          `Pick a stamp rule, create a counter QR at app.scan-perks.com, print it, and ask customers to scan it in the free Scan Perks app. The ${phrases.en.trial} starts when you create the QR, with ${phrases.en.noCard}. No POS install.`,
      },
      {
        question: 'Do customers need an app for a coffee shop stamp card?',
        answer:
          'Yes, for Scan Perks. Stamps land in the free iPhone or Android app. The phone camera only opens your venue page and the install link. Wallet-pass tools such as Loopy are the option if you refuse any extra app.',
      },
      {
        question: 'How much does it cost to start a cafe loyalty program?',
        answer:
          `Scan Perks Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans} after a ${phrases.en.trial}. Growth is ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. Paper cards cost printing and give you no visit list.`,
      },
    ],
    clusterPage: {
      href: '/cafe-loyalty-app/',
      label: 'Cafe Loyalty App',
      anchor: 'cafe loyalty app',
    },
    relatedLinks: [
      { href: '/cafe-loyalty-app/', label: 'Cafe loyalty app' },
      { href: '/blog/best-coffee-loyalty-programs/', label: 'Best coffee loyalty apps (2026)' },
      { href: '/pricing/', label: 'Pricing' },
      { href: '/qr-code-loyalty-program/', label: 'QR code loyalty program' },
    ],
  },
  ...longtailArticles,
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogArticles.map((a) => a.slug);
}
