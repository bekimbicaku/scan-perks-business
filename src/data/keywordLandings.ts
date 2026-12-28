import type { LoyaltyPage } from './loyaltyPages';
import { phrases, siteFacts } from './site-facts';

/** Exact-match URL pages for GSC top queries — target top 10 rankings */
export const keywordLandings: LoyaltyPage[] = [
  {
    slug: 'cafe-loyalty-app',
    title: 'Cafe Loyalty App for Coffee Shop Owners',
    metaTitle: `Cafe Loyalty App for Coffee Shop Owners | Scan Perks`,
    description:
      `Cafe loyalty app for coffee shop owners: counter QR, stamps in the installed Scan Perks app, ${phrases.en.trial} (${phrases.en.noCard}), then ${phrases.en.starterPerMo}. No POS.`,
    primaryKeyword: 'cafe loyalty app',
    heroSeoLine:
      `Print one QR for the counter. Regulars stamp in the Scan Perks app. You pick the reward and run it from a browser.`,
    quickAnswer:
      `A cafe loyalty app replaces the paper punch card with stamps on the customer’s phone. Scan Perks is owner software for your own shop, not a chain rewards account: print one counter QR, customers scan it in the free Scan Perks app, and you pay ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. No POS.`,
    keywordCluster: [
      'cafe loyalty app',
      'coffee loyalty app',
      'coffee shop loyalty app',
      'loyalty app for coffee shop',
      'cafe rewards app',
      'best loyalty app for cafes',
      'best loyalty program for cafes',
      'mobile rewards program for coffee shops',
    ],
    highlights: ['One counter QR', 'Stamps in the installed app', phrases.en.oneVenuePerLogin, 'No POS'],
    featureBullets: [
      'Counter QR scanned in the free customer app (iOS and Android)',
      'Stamp rule you set, for example 8 stamps for a free coffee',
      'Reward QR in the app, scanned once by you to redeem',
      'Member list and visit analytics in the web dashboard',
      'Push offers for slow mornings',
      `Starter ${phrases.en.starterPerMonth} (${phrases.en.scans}) or Growth ${phrases.en.growthPerMonth} (${phrases.en.unlimitedScans})`,
    ],
    sections: [
      {
        heading: 'What is a cafe loyalty app, and how does it work at the till?',
        body: 'This is what staff and customers do on an ordinary morning.',
        steps: [
          'Before opening: the QR poster is on the counter at eye level, with app.scan-perks.com written underneath for anyone who has not installed the app yet.',
          'A regular orders. Staff say one sentence: “Open Scan Perks, tap Scan, point it at this.”',
          'The customer scans in the app and one stamp lands on their card. Scanning again the same day adds nothing, because the limit is one stamp per customer per venue per day.',
          'When the card is full, the app shows a reward QR. You scan it from the Scan Perks app signed in as your venue, and that reward cannot be used twice.',
          'Later, in a browser at app.scan-perks.com: see who your members are and how often they visit, and send an offer when mornings are quiet.',
        ],
      },
      {
        heading: 'Set up your cafe loyalty app in ~5 minutes',
        body: 'Five steps, no POS and no hardware.',
        steps: [
          'Create your venue at app.scan-perks.com and open the Business tab.',
          'Set the stamp rule. Scan Perks suggests 8 stamps for a free coffee.',
          `Tap Create my QR. The ${phrases.en.trial} starts here and needs ${phrases.en.noCard}.`,
          'Print the poster and put it by the till.',
          'Tell staff the one sentence above.',
        ],
        links: [
          { href: '/how-it-works/', label: 'Every setup step' },
          { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
        ],
      },
      {
        heading: 'Cafe loyalty app no download: what Scan Perks does',
        body: `A cafe loyalty app with no download is a Wallet pass or a browser card. Scan Perks is not that. ${phrases.en.stampsInInstalledAppCap}. A phone camera pointed at your QR opens the venue page with an app link and does not add a stamp. The install is the trade-off for push offers. Wallet-pass tools such as Loopy Loyalty skip the install if no-download matters more.`,
        links: [{ href: '/blog/best-mobile-loyalty-apps-coffee-shops-2026/', label: 'Wallet pass vs customer app' }],
      },
      {
        heading: 'How much does a cafe loyalty app cost?',
        bullets: [
          `${phrases.en.trialCap}: ${phrases.en.noCard}. It starts when you tap Create my QR.`,
          `Starter: ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
          `Growth: ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. That means unlimited scans, not unlimited push.`,
          `${phrases.en.oneVenuePerLoginCap}. A second cafe needs its own login.`,
          `If billing does not start after day ${siteFacts.trial.days}, the QR stops adding new stamps. Stamps customers already earned are kept.`,
        ],
        links: [
          { href: '/pricing/', label: 'Starter vs Growth' },
          { href: '/faq/', label: 'Owner FAQ' },
        ],
      },
      {
        heading: 'Cafe loyalty app vs paper punch cards',
        body: 'Same stamp-and-reward idea. The differences are what you can see and what customers must do.',
        bullets: [
          'Paper cards cost only the printing. They get lost, and you never learn who your regulars are or how often they come.',
          'Scan Perks keeps the same rule on the phone: the card cannot be lost, and every scan is logged against a member.',
          'Paper cards can be stamped twice or reused. In Scan Perks the limit is one stamp per venue per day, and each earned reward works once.',
          'Paper needs no install. Scan Perks does. If most of your customers will not install an app, paper or a Wallet card suits you better.',
        ],
      },
      {
        heading: 'How many stamps should a cafe loyalty card have?',
        body: 'Most independent cafes use 8 to 10 stamps for one free drink, and Scan Perks suggests 8 stamps and a free coffee as the starting rule. The cost is small. With a $4 coffee that costs about $1 to make, an 8-stamp card gives back roughly 3% of what that customer spent. Pick one rule and keep it for a few months.',
      },
      {
        heading: 'What a coffee rewards app means for an owner',
        body: `A coffee rewards app is the phone app your regulars use to collect a free drink. Chain apps such as Starbucks Rewards are for the chain’s own customers. They are not software you can install at your shop. Scan Perks is the owner tool behind a stamp card at your counter: you print the QR, customers collect stamps in the Scan Perks app, and you choose the reward.`,
        links: [
          { href: '/blog/how-to-start-a-coffee-shop-loyalty-program/', label: 'How to start a coffee shop loyalty program' },
        ],
      },
      {
        heading: 'Scan Perks vs Brewstamp, Loopy and Square Loyalty',
        body: `Choose Square Loyalty if you already run Square: it is included in Square Plus at ${phrases.en.squarePerMonthLocation}. Choose Loopy Loyalty if you only want an Apple or Google Wallet stamp card ($25/month). Choose Brewstamp for a coffee-only card with no customer app: free for the first 50 stamps, then $9/month (checked 28 Dec 2026). Choose Scan Perks if you also run a pub or bar, or want to push offers to members through an app they installed. Prices checked ${phrases.en.checkedOn}; check each vendor before you buy.`,
        links: [
          { href: '/blog/best-coffee-loyalty-programs/', label: 'Best loyalty program software for a local coffee shop' },
          { href: '/brewstamp-alternative/', label: 'Brewstamp alternative' },
          { href: '/loopy-loyalty-alternative/', label: 'Loopy Loyalty alternative' },
          { href: '/square-loyalty-alternative/', label: 'Square Loyalty alternative' },
        ],
      },
      {
        heading: 'Choosing the best loyalty program for a cafe: a checklist',
        body: 'Five questions to ask any vendor, with the Scan Perks answer.',
        bullets: [
          'Does it need your POS? Scan Perks does not.',
          'Must customers install an app? With Scan Perks, yes.',
          'Can you run it from a browser, without a tablet at the counter? Yes: app.scan-perks.com.',
          `Is the monthly price fixed and published? Starter is ${phrases.en.starterPerMonth}, Growth is ${phrases.en.growthPerMonth}.`,
          'Does it cover a pub or bar you also run? Yes, but each venue needs its own login.',
        ],
        links: [{ href: '/faq/', label: 'FAQ: best loyalty program for cafes' }],
      },
    ],
    comparison: [
      { feature: 'Monthly cost', scanPerks: phrases.en.starterPrice, traditional: 'Print only', enterprise: 'Varies by vendor' },
      { feature: 'Customer join', scanPerks: 'QR in the free app', traditional: 'Paper card', enterprise: 'Usually an app' },
      { feature: 'Mobile app', scanPerks: 'iOS + Android', traditional: 'No', enterprise: 'Varies' },
      { feature: 'Visit analytics', scanPerks: 'Yes', traditional: 'No', enterprise: 'Varies' },
    ],
    faqs: [
      {
        question: 'What is the best cafe loyalty app for coffee shops?',
        answer:
          `It depends on your till. For an independent cafe, pub or bar that wants no POS change, a counter QR and a stamp card, Scan Perks is ${phrases.en.starterPerMonth} after a ${phrases.en.trial}. Square Loyalty fits Square users; Brewstamp and Loopy fit coffee-only or Wallet-only cards.`,
      },
      {
        question: 'How much does a cafe loyalty app cost?',
        answer: `Scan Perks Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}. Growth is ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. Every venue starts with a ${phrases.en.trial} with ${phrases.en.noCard}.`,
      },
      {
        question: 'Do cafe customers need to download an app?',
        answer:
          'Yes, the free Scan Perks app on iPhone or Android. That is where stamps are collected. A phone camera pointed at your QR opens your venue page with an app link, but does not add a stamp. Owners use app.scan-perks.com in a browser.',
      },
      {
        question: 'Does the cafe loyalty app need POS integration?',
        answer: 'No. Scan Perks uses a printed counter QR only, with no Square, Toast or POS connection. If you already run Square, Square Loyalty is the alternative that uses your checkout.',
      },
      {
        question: `What happens after the ${phrases.en.trial}?`,
        answer: `Add a card to continue on Starter at ${phrases.en.starterPerMonth}. Without billing, the QR stops adding new stamps after day ${siteFacts.trial.days}; stamps customers already earned are kept.`,
      },
      {
        question: 'How do customers redeem the free coffee?',
        answer: 'A full card gives the customer a reward QR in the app. You scan it from the Scan Perks app signed in as your venue. Each reward works once, so screenshots and second attempts do not work.',
      },
      {
        question: 'Is there a loyalty app for small cafes with a free starter plan?',
        answer:
          `Scan Perks has no forever-free plan. Every venue starts with a ${phrases.en.trial} with ${phrases.en.noCard}, then Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}. The customer app is free to install.`,
      },
      {
        question: 'Scan Perks vs Brewstamp: which cafe loyalty app?',
        answer:
          `Brewstamp is coffee-only: free for the first 50 stamps, then $9/month (checked 28 Dec 2026), and customers do not install an app. Scan Perks is ${phrases.en.starterPerMonth}, uses a counter QR with no POS, also covers pubs and bars, and needs customers to use the Scan Perks app. See /brewstamp-alternative/.`,
      },
      {
        question: 'How many stamps should a coffee loyalty card have?',
        answer: '8 to 10 stamps for one free drink is the usual range for independent cafes. Scan Perks suggests 8 stamps and a free coffee.',
      },
    ],
    supportingPosts: ['best-coffee-loyalty-programs', 'best-mobile-loyalty-apps-coffee-shops-2026', 'how-much-does-a-cafe-loyalty-program-cost', 'paper-punch-card-vs-digital-stamp-card-coffee-shop', 'how-many-stamps-for-a-free-coffee', 'what-is-a-digital-stamp-card'],
    localMarkets: ['Coffee shops', 'Bakeries', 'Tea houses'],
  },
  {
    slug: 'pub-loyalty-scheme',
    title: 'Set Up a Pub Loyalty Scheme for Your UK Pub',
    metaTitle: `Set Up a Pub Loyalty Scheme for UK Pubs | Scan Perks`,
    description:
      `UK pub loyalty scheme you can set up between shifts: one bar QR, one stamp per visit per day, no POS. ${phrases.en.trial}, ${phrases.en.noCard}, then ${phrases.en.starterPerMo}.`,
    primaryKeyword: 'pub loyalty scheme',
    heroSeoLine:
      `UK pub loyalty scheme: one bar QR, one reward rule, one stamp per visit. Set it up in a browser and print the poster.`,
    quickAnswer:
      `A pub loyalty scheme is the UK offer you give regulars: the reward, the visit count, and how staff redeem it. Scan Perks runs that scheme from one bar QR. Regulars scan in the free Scan Perks app and get at most one stamp per day. Starter is ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}.`,
    keywordCluster: [
      'pub loyalty scheme',
      'pub loyalty program',
      'loyalty scheme for pubs',
      'pub loyalty scheme ideas',
    ],
    highlights: ['Bar QR stamp card', 'One stamp per visit per day', phrases.en.oneVenuePerLogin, 'No POS'],
    featureBullets: [
      'Pub loyalty scheme via one QR scan at the bar',
      'Digital card on the regular’s phone',
      'Free-drink reward you configure',
      'One stamp per customer per venue per day',
      'Offers pushed to members',
      'Visit analytics for your regulars',
    ],
    sections: [
      {
        heading: 'What is a pub loyalty scheme?',
        body: 'Three decisions, and the rest is printing a poster.',
        bullets: [
          'The reward: a free pint or soft drink is the usual UK pub offer.',
          'The threshold: 10 stamps is common. Regulars who come twice a week earn it in about five weeks.',
          'The quiet night: pick one evening and push a happy-hour offer to members.',
        ],
      },
      {
        heading: 'How the scheme runs on a normal night',
        steps: [
          'The bar QR is on the counter. Staff say: “Open Scan Perks, tap Scan, point it at this.”',
          'Each regular gets one stamp per visit. Scanning twice in a day adds nothing.',
          'A full card shows a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and it works once.',
          'On your quiet night, send members a happy-hour offer. Each regular still gets at most one stamp that day.',
        ],
      },
      {
        heading: 'Designing the scheme: threshold, reward, quiet nights',
        body: 'Keep the rule one sentence long. A free pint after 10 stamps is easy for staff to say and for regulars to remember. Use a happy-hour push for quiet nights, for example Tuesday 7–11pm. Each regular still gets at most one stamp per day. Turn on birthday treats for members who add a birthday. Do not change the reward every week.',
      },
      {
        heading: 'Pub loyalty scheme vs paper punch cards',
        bullets: [
          'Paper is free to print, but cards get lost and you learn nothing about who comes in.',
          'A digital scheme logs every visit, ends “I lost my card” arguments, and lets you push a midweek offer.',
          'The trade-off: regulars must install the free Scan Perks app. Stamps are collected only there. A phone camera just opens your pub’s page.',
        ],
        links: [
          { href: '/pub-loyalty-card/', label: 'Pub loyalty cards for UK pubs' },
          { href: '/blog/pub-loyalty-scheme-ideas/', label: 'Pub loyalty scheme ideas' },
        ],
      },
      {
        heading: 'Pub loyalty schemes and UK licensing',
        body: 'Under the Licensing Act 2003 mandatory conditions, premises must not run irresponsible drinks promotions. A visit-based scheme fits that better than a per-drink one: Scan Perks gives one stamp per visit per day, so it rewards coming back, not drinking more in one sitting. Check your own premises licence and local guidance before launch; this is not legal advice.',
      },
      {
        heading: 'How do I set up a pub loyalty scheme between shifts?',
        steps: [
          'Sign up at app.scan-perks.com and open the Business tab.',
          'Set the reward and the number of stamps.',
          `Tap Create my QR. The ${phrases.en.trial} starts, with ${phrases.en.noCard}.`,
          'Print the bar QR poster and put it where people wait to be served.',
          'Tell staff the sentence to say, and write app.scan-perks.com under the poster for anyone without the app.',
        ],
        links: [{ href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' }],
      },
      {
        heading: 'How much does a pub loyalty scheme cost?',
        bullets: [
          `${phrases.en.trialCap}, ${phrases.en.noCard}. Starts when you tap Create my QR.`,
          `Starter: ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
          `Growth: ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans} (not unlimited push).`,
          'Billed in US dollars, month-to-month.',
          `${phrases.en.oneVenuePerLoginCap}.`,
        ],
        links: [
          { href: '/pricing/', label: 'Starter vs Growth' },
          { href: '/faq/', label: 'Owner FAQ' },
        ],
      },
      {
        heading: 'How is a pub loyalty scheme different from a pub loyalty card?',
        body: 'The scheme is the whole UK offer: the rules, the reward, and how staff redeem it. The card is what the regular holds. This page owns scheme searches. Card searches belong on the pub loyalty cards page. US bars should use the bar loyalty program page.',
        links: [
          { href: '/pub-loyalty-card/', label: 'Pub loyalty cards for UK pubs' },
          { href: '/bar-loyalty-program/', label: 'Bar loyalty program for US bars' },
        ],
      },
    ],
    comparison: [
      { feature: 'Pub loyalty card', scanPerks: 'Digital QR', traditional: 'Paper card', enterprise: 'App + card' },
      { feature: 'Happy-hour push offers', scanPerks: 'Included', traditional: 'No', enterprise: 'Varies' },
      { feature: 'Monthly cost', scanPerks: phrases.en.rangeBare, traditional: 'Free', enterprise: 'Varies by vendor' },
      { feature: 'Lost cards', scanPerks: 'Never', traditional: 'Often', enterprise: 'Rare' },
    ],
    faqs: [
      {
        question: 'What is a pub loyalty scheme?',
        answer:
          'A pub loyalty scheme rewards regulars for coming back: a set number of visits earns a free drink. Scan Perks runs it with a bar QR, digital cards in the free app and offers pushed from app.scan-perks.com.',
      },
      {
        question: 'How much does a pub loyalty scheme cost?',
        answer: `Scan Perks: ${phrases.en.starterPerMonth} (${phrases.en.scans}) or ${phrases.en.growthPerMonth} (${phrases.en.unlimitedScans}). ${phrases.en.trial}, ${phrases.en.noCard}.`,
      },
      {
        question: 'What is the best pub loyalty scheme for small pubs?',
        answer:
          `One that staff can explain in a sentence and that needs no new till. Scan Perks is a QR stamp scheme with one stamp per visit per day and no POS, ${phrases.en.starterPerMonth} after a ${phrases.en.trial}.`,
      },
      {
        question: 'Is a pub loyalty scheme allowed under UK licensing rules?',
        answer:
          'Loyalty schemes are common in UK pubs, but promotions must not encourage irresponsible drinking under the Licensing Act 2003 mandatory conditions. Scan Perks stamps once per visit per day, which rewards return visits rather than volume. Check your premises licence; this is not legal advice.',
      },
      {
        question: 'What reward works best for a pub loyalty scheme?',
        answer:
          'A free pint or soft drink after 10 visits is the most common, because staff can explain it in one sentence. On a quiet night, push a happy-hour offer. Each regular still gets one stamp that day.',
      },
      {
        question: 'Can I run a pub loyalty scheme without changing my till?',
        answer: 'Yes. Scan Perks needs no POS: regulars scan a QR at the bar in the Scan Perks app, and you run the scheme from app.scan-perks.com.',
      },
      {
        question: 'Is a pub loyalty scheme the same as a bar loyalty program?',
        answer:
          'The product is the same QR stamp card. This page is for UK scheme searches. US bar searches belong on the bar loyalty program page. Card searches belong on the pub loyalty cards page.',
      },
    ],
    supportingPosts: ['bar-customer-retention-tips', 'pub-loyalty-scheme-ideas'],
    localMarkets: ['Independent UK pubs', 'UK free houses', 'Country pubs', 'Town-centre pubs'],
  },
  {
    slug: 'pub-loyalty-card',
    title: 'Digital Pub Loyalty Cards for UK Pubs',
    metaTitle: `Digital Pub Loyalty Cards for UK Pubs | Scan Perks`,
    description:
      `Pub loyalty cards for UK pubs: replace paper with one bar QR. Regulars stamp in the Scan Perks app. ${phrases.en.trial}, ${phrases.en.noCard}, then ${phrases.en.starterPerMo}.`,
    primaryKeyword: 'pub loyalty card',
    heroSeoLine:
      `Replace paper punch cards with one QR on the bar. Regulars stamp in the Scan Perks app; you pick the free drink.`,
    quickAnswer:
      `Pub loyalty cards are stamp cards that reward UK pub regulars after repeat visits. Scan Perks makes loyalty cards for pubs digital: print one bar QR, regulars scan it in the free Scan Perks app, and one stamp lands per visit. No POS. Starter is ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}.`,
    keywordCluster: [
      'pub loyalty card',
      'pub loyalty cards',
      'digital pub loyalty card',
      'pub loyalty punch card',
    ],
    highlights: ['Bar QR stamp card', 'No plastic cards', phrases.en.oneVenuePerLogin, 'No POS'],
    featureBullets: [
      'Digital pub loyalty card on the regular’s phone (iOS and Android)',
      'One bar QR, no card printing or reordering',
      'Free-drink reward when the stamp threshold is met',
      'One stamp per customer per venue per day',
      'Owner dashboard with a list of regulars',
      `${phrases.en.starterPerMonth} Starter after a ${phrases.en.trial}`,
    ],
    sections: [
      {
        heading: 'How does a pub loyalty card work without a POS?',
        body: 'The routine for a regular on a normal night.',
        steps: [
          'The bar QR sits on the counter where people wait to be served.',
          'The regular orders. Staff say: “Open Scan Perks, tap Scan, point it at this. Ten visits and the pint is on us.”',
          'The first scan opens their card. After that, one stamp per visit; more scans on the same day add nothing.',
          'When the card is full, the regular shows a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and each reward can be used once.',
          'On a quiet Tuesday, you can push a happy-hour offer from app.scan-perks.com. Each regular still gets one stamp that day.',
        ],
      },
      {
        heading: 'What are pub loyalty cards, compared with paper?',
        bullets: [
          'Paper cards cost pennies to print. They get lost, and you have no record of who your regulars are or how often they come.',
          'A digital card cannot be lost, and every scan is logged, so you can see regulars and lapsed regulars.',
          'You can push a midweek offer to cardholders instead of hoping a flyer gets noticed.',
          'The trade-off: regulars have to install the free Scan Perks app. Paper does not need that.',
        ],
      },
      {
        heading: 'Do regulars need to download an app?',
        body: `Yes, the free Scan Perks app on iPhone or Android. ${phrases.en.stampsInInstalledAppCap}. If someone points the phone camera at the QR, it opens your pub’s page with the reward and a link to the app, but no stamp is added. The install is the trade-off for push offers and birthday treats.`,
      },
      {
        heading: 'Pub loyalty card ideas that work',
        bullets: [
          'Free pint (or soft drink) after 10 stamps: the classic, and the easiest for staff to explain.',
          'Quiz night: push a happy-hour offer that evening. Each regular still gets one stamp.',
          'Birthday drink: leave birthday treats on for members who add a birthday.',
          'Pick one reward and keep it for a few months. Changing it weekly confuses regulars.',
        ],
        links: [{ href: '/pub-loyalty-scheme/', label: 'Set up a pub loyalty scheme' }],
      },
      {
        heading: 'Set up the card in one sitting',
        steps: [
          'Create an account at app.scan-perks.com and open the Business tab.',
          'Set the rule, for example 10 stamps for a free pint.',
          `Tap Create my QR. The ${phrases.en.trial} starts, with ${phrases.en.noCard}.`,
          'Print the bar QR and put it on the counter.',
          'Tell staff the one sentence above.',
        ],
        links: [
          { href: '/how-it-works/', label: 'Every setup step' },
          { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
        ],
      },
      {
        heading: 'How much do loyalty cards for pubs cost?',
        bullets: [
          `${phrases.en.trialCap}, ${phrases.en.noCard}.`,
          `Starter: ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
          `Growth: ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans} (unlimited scans, not unlimited push).`,
          'Billed in US dollars. Month-to-month, cancel anytime.',
          `${phrases.en.oneVenuePerLoginCap}: a second pub needs its own login.`,
        ],
        links: [{ href: '/pricing/', label: 'Starter vs Growth' }],
      },
      {
        heading: 'Are bar loyalty cards the same as pub loyalty cards?',
        body: 'This page is for UK pub loyalty cards and loyalty cards for pubs. US owners searching for a bar loyalty card or a bar loyalty app should use the US bar page. The product is the same QR stamp card.',
        links: [
          { href: '/bar-loyalty-program/', label: 'Bar loyalty app for US bars' },
          { href: '/pub-loyalty-scheme/', label: 'Pub loyalty scheme for UK pubs' },
        ],
      },
    ],
    comparison: [
      { feature: 'Card type', scanPerks: 'Phone digital', traditional: 'Paper', enterprise: 'Plastic + app' },
      { feature: 'Analytics', scanPerks: 'Per visit', traditional: 'None', enterprise: 'Varies' },
      { feature: 'Cost', scanPerks: phrases.en.starterPerMo, traditional: 'Printing', enterprise: 'Varies by vendor' },
      { feature: 'Push offers', scanPerks: 'Yes', traditional: 'No', enterprise: 'Varies' },
    ],
    faqs: [
      {
        question: 'What is a pub loyalty card?',
        answer:
          `A pub loyalty card tracks visits toward a free drink. Scan Perks makes it digital: regulars scan your bar QR in the free app and collect one stamp per visit. ${phrases.en.starterPerMonth} after a ${phrases.en.trial}.`,
      },
      {
        question: 'How do I set up a digital pub loyalty card?',
        answer:
          `Sign up at app.scan-perks.com, open the Business tab, set the rule (for example 10 stamps for a free pint), tap Create my QR and print it for the bar. The ${phrases.en.trial} starts then, with ${phrases.en.noCard}.`,
      },
      {
        question: 'What are the best pub loyalty cards for independent pubs?',
        answer:
          `For an independent pub, a card staff can explain in one sentence. Scan Perks is a QR stamp card with analytics and push offers at ${phrases.en.starterPerMonth} after a ${phrases.en.trial}. Paper cards cost less but give no visit data.`,
      },
      {
        question: 'Can quiz night earn extra stamps?',
        answer: 'No. Scan Perks gives at most one stamp per customer per venue per day. On quiz night you can push a happy-hour offer to members.',
      },
      {
        question: 'How do regulars redeem a free pint?',
        answer: 'A full card gives the regular a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and each reward can be used once.',
      },
      {
        question: 'Where should US bars look for bar loyalty cards?',
        answer:
          'Use the bar loyalty program page. This page is written for UK pub loyalty cards and loyalty cards for pubs. The Scan Perks product is the same QR stamp card.',
      },
      {
        question: 'Pub loyalty card vs pub loyalty scheme: what is the difference?',
        answer:
          'The card is what the regular holds. The scheme is the whole offer: the rules, the reward, and how staff redeem it. Card searches stay on this page. Scheme searches belong on the pub loyalty scheme page.',
      },
    ],
    supportingPosts: ['bar-customer-retention-tips', 'pub-loyalty-scheme-ideas'],
    localMarkets: ['UK pubs', 'Independent locals', 'Free houses', 'Town-centre pubs'],
  },
  {
    slug: 'coffee-shop-loyalty-programs',
    title: 'Coffee Shop Loyalty Programs for Independent Cafes',
    metaTitle: `Coffee Shop Loyalty Program, ${phrases.en.trialShort} | Scan Perks`,
    description:
      `Small cafe loyalty program: ${phrases.en.trial}, ${phrases.en.noCard}, then ${phrases.en.starterPerMo}. Stamp card at the till, no POS. Customers use the app. Not forever-free.`,
    primaryKeyword: 'coffee shop loyalty programs',
    heroSeoLine:
      `Owner QR stamp card for coffee shops — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}) after a ${phrases.en.trialShort} with ${phrases.en.noCard}.`,
    quickAnswer:
      `A small cafe can start a loyalty program with a ${phrases.en.trial} and ${phrases.en.noCard}. Scan Perks is not a forever-free plan and has no monthly fee during the trial; after that, Starter is ${phrases.en.starterPerMonth}. Independent coffee shop loyalty programs are stamp cards at your till, not Starbucks Rewards. Customers stamp in the free Scan Perks app.`,
    keywordCluster: [
      'coffee shop loyalty programs',
      'coffee shop loyalty program',
      'loyalty programs for coffee shops',
      'coffee shop rewards programs',
      'coffee loyalty program',
    ],
    highlights: ['Owner stamp card', 'Installed app stamps', phrases.en.oneVenuePerLogin, 'No POS'],
    featureBullets: [
      'Full coffee shop loyalty program via QR',
      'Digital stamp rewards (configurable rules)',
      'Coffee shop loyalty reward app — iOS & Android',
      'Member profiles and visit frequency data',
      'Push notifications for slow periods',
      `${phrases.en.trial} at app.scan-perks.com`,
    ],
    sections: [
      {
        heading: 'Is there a loyalty program for a small café with no monthly fee to start?',
        body: `Scan Perks starts with a ${phrases.en.trial} and ${phrases.en.noCard}. It is not a forever-free plan: after the trial, Starter is ${phrases.en.starterPerMonth}. Most programs are one of four types. For one independent shop, the stamp card is the one to start with.`,
        bullets: [
          'Stamp card: a set number of visits earns a free drink (buy 9, get 1 free). Easy for staff to say and for regulars to remember.',
          'Points: customers earn points per dollar and redeem them later. It needs a POS or another way to know what each customer spent.',
          'Tiers: more spend or visits earn better perks. It needs enough regulars to be worth running.',
          'Subscription: a monthly fee for a set number of drinks. It is a different business decision from loyalty.',
        ],
      },
      {
        heading: 'How a stamp card runs at your till with Scan Perks',
        steps: [
          'Set the rule at app.scan-perks.com, for example 8 stamps for a free coffee, and print the counter QR.',
          'Staff say: “Open Scan Perks, tap Scan, point it at this.”',
          'The customer gets one stamp per day. A full card shows a reward QR in the app.',
          'You scan the reward QR from the Scan Perks app signed in as the venue. Each reward works once.',
        ],
        links: [{ href: '/cafe-loyalty-app/', label: 'Cafe loyalty app for coffee shop owners' }],
      },
      {
        heading: 'How to choose a coffee shop loyalty program',
        bullets: [
          'Does it need your POS? Scan Perks does not. Square Loyalty needs Square.',
          'Must customers install an app? With Scan Perks, yes. Wallet-pass tools and Brewstamp do not need one.',
          'Is the price published and fixed? Scan Perks Starter is ' + phrases.en.starterPerMonth + ' and Growth is ' + phrases.en.growthPerMonth + '.',
          'Will it also cover a pub or bar? Scan Perks does, one venue per login.',
        ],
        links: [{ href: '/blog/best-coffee-loyalty-programs/', label: 'Five owner tools compared, with prices' }],
      },
      {
        heading: 'Coffee shop loyalty programs for owners, not chain apps',
        body: `This page is for owners choosing software. It does not rank chain rewards such as Starbucks Rewards. Independent coffee shop loyalty programs work best as a stamp card that is quick at the counter: one QR, stamps only in the installed Scan Perks app, ${phrases.en.oneVenuePerLogin}, dashboard at app.scan-perks.com.`,
        links: [
          { href: '/brewstamp-alternative/', label: 'Brewstamp alternative' },
        ],
      },
      {
        heading: 'Pricing',
        bullets: [
          `${phrases.en.trialCap}, ${phrases.en.noCard}.`,
          `Starter: ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
          `Growth: ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans} (unlimited scans, not unlimited push).`,
          'Paper punch cards cost only printing, and give no visit data.',
        ],
        links: [
          { href: '/pricing/', label: 'Starter vs Growth' },
          { href: '/faq/', label: 'Owner FAQ' },
          { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
        ],
      },
    ],
    comparison: [
      { feature: 'Program type', scanPerks: 'Digital stamps', traditional: 'Paper', enterprise: 'Points API' },
      { feature: 'Monthly cost', scanPerks: phrases.en.starterPrice, traditional: '$0', enterprise: 'Varies by vendor' },
      { feature: 'Mobile app', scanPerks: 'Yes', traditional: 'No', enterprise: 'Yes' },
      { feature: 'Best for', scanPerks: 'Independents', traditional: 'Tiny ops', enterprise: 'Chains' },
    ],
    faqs: [
      {
        question: 'What are coffee shop loyalty programs?',
        answer:
          `For independent owners, coffee shop loyalty programs are stamp cards that reward repeat visits with a free drink. Scan Perks runs that digitally via a counter QR — Starter ${phrases.en.starterPerMonth} for ${phrases.en.scans} after a ${phrases.en.trial}. Not a chain consumer rewards app.`,
      },
      {
        question: 'What is the best coffee shop loyalty program for small cafes?',
        answer:
          `For small independents: Scan Perks stamp card with iOS/Android apps, analytics, and push offers — Starter ${phrases.en.starterPerMonth} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}.`,
      },
      {
        question: 'How long does it take to launch a coffee shop loyalty program?',
        answer:
          `Most independent coffee shops go live in about 5 minutes at app.scan-perks.com: set an 8-stamp rule, tap Create my QR to start the ${phrases.en.trial}, and print the poster for your counter.`,
      },
      {
        question: 'Do customers have to download an app for a coffee shop loyalty program?',
        answer:
          `With Scan Perks, yes — ${phrases.en.stampsInInstalledApp}. A phone camera opens your cafe page with an app link without adding a stamp. Wallet-pass tools like Loopy Loyalty skip the download at $25/month.`,
      },
      {
        question: 'Does Scan Perks need Square or a POS integration?',
        answer:
          `No. Scan Perks runs independently of your till using one printed counter QR and app.scan-perks.com in any browser. If you already run Square POS, Square Loyalty is built into Square Plus at ${phrases.en.squarePerMonthLocation}.`,
      },
    ],
    supportingPosts: ['best-coffee-loyalty-programs', 'how-to-choose-qr-loyalty-program-cafe', 'coffee-shop-loyalty-reward-ideas', 'do-loyalty-programs-work-for-small-cafes'],
    localMarkets: ['Coffee shops', 'Brunch cafes', 'Bakeries'],
  },
  {
    slug: 'qr-code-loyalty-program',
    title: 'QR Code Loyalty Program: How It Works for Cafe & Bar Owners',
    metaTitle: `QR Code Loyalty Program for Owners — ${phrases.en.starterPerMo}`,
    description:
      `QR code loyalty program at the counter: one printed QR, one stamp per visit per day, no POS. ${phrases.en.trial}, ${phrases.en.noCard}, then ${phrases.en.starterPerMo} for ${phrases.en.scans}.`,
    primaryKeyword: 'qr code loyalty program',
    heroSeoLine:
      `Owner QR stamp program — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}) after a ${phrases.en.trialShort} with ${phrases.en.noCard}.`,
    quickAnswer:
      `A QR code loyalty program is one printed code at the counter. With Scan Perks, customers scan it in the free Scan Perks app and collect one stamp per venue per day. A phone camera opens the venue page and does not add a stamp. Starter is ${phrases.en.starterPerMonth} after a ${phrases.en.trial} with ${phrases.en.noCard}. No POS.`,
    keywordCluster: [
      'qr code loyalty program',
      'qr code loyalty programs',
      'loyalty qr',
      'loyalty program qr code',
      'qr code loyalty card',
      'qr loyalty program',
      'qr code rewards program',
      'loyalty program qr codes',
    ],
    highlights: ['Unique loyalty QR', 'Digital loyalty card', 'No POS', '5-min setup'],
    featureBullets: [
      'QR code loyalty program with unique venue code',
      'Loyalty QR printed on counter posters',
      'Digital QR loyalty card on customer phone',
      'Visit logging and reward redemption',
      'Push notifications and analytics dashboard',
      `${phrases.en.starterPerMonth} — ${phrases.en.trial}`,
    ],
    sections: [
      {
        heading: 'What is a QR code loyalty program?',
        body: 'A QR code loyalty program replaces the paper punch card with one printed code. The customer scans it to collect a stamp, and a full card earns a reward you set.',
        steps: [
          'You print one QR for the venue and put it by the till or on the bar.',
          'The customer opens the Scan Perks app, taps Scan and points the camera at the code.',
          'A stamp lands on their card. The limit is one stamp per customer per venue per day.',
          'A full card shows a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and it works once.',
        ],
      },
      {
        heading: 'Why are QR codes a good option for earning loyalty rewards at checkout?',
        body: `A QR at checkout is fast: one printed code, one stamp per visit, a free item when the card is full. A QR code rewards program, a QR code loyalty card, and a QR code loyalty program are that same counter setup. The code is a link to your venue page. Customers collect the stamp in the free Scan Perks app. ${phrases.en.starterPerMonth} after a ${phrases.en.trial}, no POS.`,
      },
      {
        heading: 'QR Code Loyalty Program vs Traditional Cards',
        body: `Traditional cards cannot track visits or send push offers. A QR code loyalty program logs every scan, builds member profiles, and lets owners re-engage customers on slow nights — from ${phrases.en.starterPerMonth} vs $0 upfront but zero data for paper.`,
      },
      {
        heading: 'How much does a QR code loyalty program cost?',
        body: `Scan Perks Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}. Growth is ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans}. Every venue starts with a ${phrases.en.trial} with ${phrases.en.noCard}. Paper cards cost only printing and give no visit data.`,
        links: [{ href: '/pricing/', label: 'Starter vs Growth pricing' }],
      },
      {
        heading: 'How to Start a QR Code Loyalty Program',
        body: 'Most venues finish in about 5 minutes with no POS.',
        steps: [
          'Create an account at app.scan-perks.com and open the Business tab.',
          'Set the reward rule, for example 8 stamps for a free coffee.',
          `Tap Create my QR — the ${phrases.en.trial} starts, with ${phrases.en.noCard}.`,
          'Share or print the QR poster and place it at the counter.',
          'Tell staff one line: guests scan it inside the free Scan Perks app.',
        ],
        links: [
          { href: '/how-it-works/', label: 'Every setup step' },
          { href: 'https://app.scan-perks.com/business/start', label: 'Start free trial' },
        ],
      },
      {
        heading: 'What Is Inside a Scan Perks Loyalty QR Code?',
        body: 'The printed code is a normal web link to your venue page on app.scan-perks.com. Point a phone camera at it and the page opens with your reward and a link to the Scan Perks app. Scan it from the Scan tab inside the app and a stamp lands on that customer’s card. One code per venue; you never reprint it when the reward changes.',
      },
      {
        heading: 'How a QR Loyalty Program Stops Abuse',
        body: 'Each customer can collect one stamp per venue per day, so scanning the poster ten times does not fill a card. Earned rewards carry their own QR, which only the venue owner’s login can redeem, and each reward works once. That covers the two common tricks with paper cards: extra stamps and reused freebies.',
      },
      {
        heading: 'Where to Put the Loyalty QR',
        body: 'At the till at eye level, where people wait for their order; on the bar for pubs; on a table tent if guests pay at the table. Add one line under it — “Scan in the Scan Perks app for a stamp” — and app.scan-perks.com for anyone who needs the app first. A poster no one mentions gets few scans, so give staff one sentence to say.',
      },
      {
        heading: 'Scan Perks vs Loopy vs Square vs LoyaltyPass',
        body: `Square Loyalty is the right pick if checkout already runs on Square (included in Square Plus at ${phrases.en.squarePerMonthLocation}). Loopy Loyalty is $25/month if you only want an Apple or Google Wallet pass. Brewstamp is coffee-only: free for the first 50 stamps, then $9/month. Scan Perks is ${phrases.en.starterPerMonth} for cafes, pubs, and bars with a counter QR scanned in its customer app. Prices checked ${phrases.en.checkedOn}.`,
        links: [{ href: '/blog/best-coffee-loyalty-programs/', label: 'Full price comparison' }],
      },
    ],
    comparison: [
      { feature: 'Join method', scanPerks: 'QR in the free app', traditional: 'Paper', enterprise: 'Multi-step app' },
      { feature: 'Data', scanPerks: 'Full', traditional: 'None', enterprise: 'Full' },
      { feature: 'Cost', scanPerks: phrases.en.starterPerMo, traditional: 'Print', enterprise: 'Varies by vendor' },
      { feature: 'Setup', scanPerks: '5 min', traditional: 'Instant', enterprise: 'Weeks' },
    ],
    faqs: [
      {
        question: 'What is the best QR code loyalty program for cafes?',
        answer:
          `For independents: Scan Perks — counter QR, digital stamp cards, analytics, push offers from ${phrases.en.starterPerMonth}. Use Square if you already run Square POS; use Loopy for wallet-only stamps. Start free trial at app.scan-perks.com.`,
      },
      {
        question: 'How does a QR code loyalty program work?',
        answer:
          'Customers open the Scan Perks app, tap Scan, and point it at your venue QR; a stamp lands on their digital card. One scan per venue per day. You track visits at app.scan-perks.com — typical setup under 5 minutes, no POS.',
      },
      {
        question: 'Is a QR loyalty program free?',
        answer:
          `Scan Perks offers a ${phrases.en.trial} with ${phrases.en.noCard}. After that, Starter is ${phrases.en.starterPerMonth} (${phrases.en.scans}) or Growth ${phrases.en.growthPerMonth} (${phrases.en.unlimitedScans}). No annual contract.`,
      },
      {
        question: 'Can customers scan the same loyalty QR code twice?',
        answer:
          'They can scan it, but Scan Perks adds only one stamp per venue per day. Rewards also carry their own QR that only the venue owner can redeem, once.',
      },
      {
        question: 'Do customers need an app to scan a loyalty QR code?',
        answer:
          'With Scan Perks, yes: stamps are collected in the free Scan Perks app on iPhone or Android. A phone camera opens your venue page with a link to the app.',
      },
      {
        question: 'What is a QR code loyalty card?',
        answer:
          'It is the digital stamp card a customer holds in the app, filled by scanning your venue QR. The QR code loyalty program is the whole setup: your reward rule, the printed code, and redemption.',
      },
      {
        question: 'What is a QR code rewards program vs a punch card?',
        answer:
          `A QR code rewards program logs every visit digitally and can send push offers; punch cards cannot. Scan Perks keeps the same stamp rules with phone-based cards from ${phrases.en.starterPerMonth}.`,
      },
      {
        question: 'What is a QR code rewards program?',
        answer:
          `The same thing as a QR code loyalty program: customers scan one code and collect stamps toward a reward. With Scan Perks that is a counter QR and the free Scan Perks app, from ${phrases.en.starterPerMonth}, with no POS.`,
      },
    ],
    supportingPosts: ['how-to-choose-qr-loyalty-program-cafe', 'loyalty-program-without-pos-integration', 'what-is-a-digital-stamp-card'],
    localMarkets: ['Cafes', 'Bars', 'Restaurants'],
  },
  {
    slug: 'coffee-loyalty-app',
    title: 'Coffee Loyalty App for Cafe Owners: Counter QR Stamp Card',
    metaTitle: `Coffee Loyalty App for Cafe Owners — ${phrases.en.starterPerMo} Free Trial`,
    description:
      `Coffee loyalty app for independent cafe owners, not a chain rewards account. Counter QR stamp card, no POS. ${phrases.en.trial}, then ${phrases.en.starterPerMo}.`,
    primaryKeyword: 'coffee loyalty app',
    heroSeoLine:
      `The coffee loyalty app on iPhone and Android — customers scan, earn stamps, get free drinks. Cafes go live from ${phrases.en.starterPerMonth}.`,
    quickAnswer:
      `Scan Perks is a coffee loyalty app for iPhone and Android. Customers scan a cafe QR to earn stamp rewards toward free drinks. Coffee shop owners run the program from app.scan-perks.com at ${phrases.en.starterPerMonth} (${phrases.en.scans}) after a ${phrases.en.trial} — no POS, setup in about 5 minutes. It is not Starbucks Rewards; it is the app your local cafe can launch today.`,
    keywordCluster: [
      'coffee loyalty app',
      'coffee shop loyalty app',
      'loyalty app for coffee shop',
      'coffee loyalty',
      'coffee rewards app',
    ],
    highlights: ['iPhone + Android', 'Free for customers', `${phrases.en.starterPerMo} for cafes`, 'No POS'],
    featureBullets: [
      'Coffee loyalty app on the App Store and Google Play',
      'Customers join by scanning the counter QR',
      'Stamp rewards (buy 9, get 1 free)',
      'Owners see visits and send push offers',
      'Works in the US, UK, Canada, and worldwide',
      `${phrases.en.trial} for the cafe — app is free for guests`,
    ],
    sections: [
      {
        heading: 'What a coffee loyalty app does for the owner',
        body: `A coffee loyalty app is the phone app regulars use to collect stamps toward a free drink. Scan Perks is the owner side of it: you print a counter QR, set the reward, and customers collect stamps in the free Scan Perks app. You see members and visits at app.scan-perks.com. Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
      },
      {
        heading: 'Coffee loyalty app vs Starbucks Rewards',
        body: 'Starbucks Rewards is a consumer program run by the chain for its own stores. It is not software a cafe can install. Scan Perks is for independent coffee shops: the stamps stay at your cafe, and the customer app is free.',
      },
      {
        heading: 'Start in two steps',
        steps: [
          'Owners: create a venue at app.scan-perks.com, set the stamp rule and tap Create my QR. The trial starts with no card.',
          'Customers: install the free Scan Perks app, tap Scan and point it at your poster.',
        ],
        links: [{ href: '/cafe-loyalty-app/', label: 'Cafe loyalty app for coffee shop owners' }],
      },
    ],
    comparison: [
      { feature: 'Who it is for', scanPerks: 'Local cafes + guests', traditional: 'Paper only', enterprise: 'Chains' },
      { feature: 'Customer app', scanPerks: 'iPhone + Android', traditional: 'No', enterprise: 'Yes' },
      { feature: 'Owner cost', scanPerks: phrases.en.starterPerMo, traditional: 'Printing', enterprise: 'Varies by vendor' },
      { feature: 'Guest cost', scanPerks: 'Free', traditional: 'Free', enterprise: 'Free' },
    ],
    faqs: [
      {
        question: 'How much does a coffee loyalty app cost?',
        answer:
          `Free for customers. For coffee shop owners: ${phrases.en.starterPerMonth} Starter or ${phrases.en.growthPerMonth} Growth. ${phrases.en.trial}, no annual contract.`,
      },
    ],
    supportingPosts: ['best-mobile-loyalty-apps-coffee-shops-2026', 'best-coffee-loyalty-programs', 'how-to-get-customers-to-join-your-cafe-loyalty-program'],
    localMarkets: ['US coffee shops', 'UK cafes', 'Canadian cafes'],
  },
  {
    slug: 'coffee-shop-loyalty-app',
    title: 'Coffee Shop Loyalty App for Owners & Regulars',
    metaTitle: `Coffee Shop Loyalty App — ${phrases.en.starterPerMo}, ${phrases.en.trialCap}`,
    description:
      `Coffee shop loyalty app for owners: counter QR, stamp rewards, no POS. Guests scan in the free Scan Perks app. ${phrases.en.trial}, then ${phrases.en.starterPerMo}.`,
    primaryKeyword: 'coffee shop loyalty app',
    heroSeoLine:
      'A coffee shop loyalty app that regulars actually use — scan at the counter, stamps on the phone, free drink when the card fills.',
    quickAnswer:
      `A coffee shop loyalty app lets regulars collect stamps on their phone instead of a punch card. Scan Perks is that app: customers scan a counter QR on iPhone or Android; owners set “buy 9 get 1 free,” see visit data, and send slow-morning offers — ${phrases.en.starterPerMonth}, ${phrases.en.trial}, no POS.`,
    keywordCluster: [
      'coffee shop loyalty app',
      'loyalty app for coffee shop',
      'coffee shop loyalty reward app',
      'apps for coffee shop owners',
    ],
    highlights: ['Counter QR', 'iPhone + Android', 'Visit analytics', phrases.en.starterPerMonth],
    featureBullets: [
      'Coffee shop loyalty app for guests and owners',
      'Loyalty app for coffee shop counters — scan, stamp, redeem',
      'Apps for coffee shop owners: dashboard, members, pushes',
      'Works without Square, Toast, or other POS',
      'US, UK, and Canada ready',
    ],
    sections: [
      {
        heading: 'Loyalty App for Coffee Shop Counters',
        body: 'The line cannot wait. Scan Perks is a coffee shop loyalty app built for a 10-second scan: guest opens the Scan Perks app, taps Scan, stamp lands. No extra hardware on the counter.',
      },
      {
        heading: 'Apps for Coffee Shop Owners',
        body: `Owners searching “apps for coffee shop owners” need loyalty, not another POS. Scan Perks sits next to your existing till. You get member lists, visit frequency, and push offers from ${phrases.en.starterPerMonth}.`,
      },
      {
        heading: 'Coffee Shop Loyalty Reward App vs Paper Cards',
        body: 'Paper cards disappear. A coffee shop loyalty reward app keeps the same offer and adds data. Scan Perks prints a poster so you do not reprint punch cards every month.',
      },
    ],
    comparison: [
      { feature: 'Join time', scanPerks: '~10 sec', traditional: 'Write name', enterprise: 'Account + app' },
      { feature: 'Owner apps', scanPerks: 'Web dashboard', traditional: 'None', enterprise: 'Yes' },
      { feature: 'POS required', scanPerks: 'No', traditional: 'No', enterprise: 'Often' },
      { feature: 'Price', scanPerks: phrases.en.starterPerMo, traditional: 'Print', enterprise: 'Varies by vendor' },
    ],
    faqs: [
      {
        question: 'What is the best loyalty app for coffee shop owners?',
        answer:
          `Scan Perks — coffee shop loyalty app with QR stamps, iPhone/Android guest apps, and a ${phrases.en.starterPerMonth} owner plan. ${phrases.en.trial} at app.scan-perks.com.`,
      },
      {
        question: 'Are there apps for coffee shop owners that include loyalty?',
        answer:
          'Yes. Scan Perks is an app for coffee shop owners focused on loyalty: QR program, analytics, and push offers. It does not replace your POS.',
      },
    ],
    supportingPosts: ['best-mobile-loyalty-apps-coffee-shops-2026', 'how-to-choose-qr-loyalty-program-cafe'],
    localMarkets: ['Neighborhood coffee shops', 'US cafes', 'UK independents'],
  },
];
