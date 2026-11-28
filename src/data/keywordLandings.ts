import type { LoyaltyPage } from './loyaltyPages';
import { phrases, siteFacts } from './site-facts';

/** Exact-match URL pages for GSC top queries — target top 10 rankings */
export const keywordLandings: LoyaltyPage[] = [
  {
    slug: 'cafe-loyalty-app',
    title: 'Cafe Loyalty App: QR Stamp Card for Coffee Shop Owners',
    metaTitle: `Cafe Loyalty App for Coffee Shops — ${phrases.en.starterPerMo} | Scan Perks`,
    description:
      `Cafe loyalty app for owners: one counter QR, stamps in the free Scan Perks app, ${phrases.en.trial} (${phrases.en.noCard}), then ${phrases.en.starterPerMo} for ${phrases.en.scans}. No POS.`,
    primaryKeyword: 'cafe loyalty app',
    heroSeoLine:
      `Print one QR for the counter. Regulars stamp in the Scan Perks app. You pick the reward and run it from a browser.`,
    quickAnswer:
      `Scan Perks is a cafe loyalty app you run at your own shop. You print one counter QR and choose a reward, for example a free coffee after 8 stamps. Customers open the free Scan Perks app on iPhone or Android, tap Scan, and point the camera at your poster. You manage members and offers at app.scan-perks.com. There is no POS to connect. ${phrases.en.trial} with ${phrases.en.noCard}, then Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}.`,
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
        heading: 'How stamping works at your till',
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
        heading: 'What customers must do: install the free app',
        body: `${phrases.en.stampsInInstalledAppCap}. A customer who points the phone camera at your QR sees your venue page with the reward and a link to the app, but no stamp is added. The install is the cost; the gain is that your cafe appears in Nearby discovery and you can push an offer to members later. Wallet-pass tools such as Loopy Loyalty skip the install, so pick one of those if no-download matters more to you than reaching members by push.`,
        links: [{ href: '/blog/best-mobile-loyalty-apps-coffee-shops-2026/', label: 'Wallet pass vs customer app' }],
      },
      {
        heading: 'Cafe loyalty app pricing',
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
        body: `Choose Square Loyalty if you already run Square: it is included in Square Plus at ${phrases.en.squarePerMonthLocation}. Choose Loopy Loyalty if you only want an Apple or Google Wallet stamp card ($25/month). Choose Brewstamp for a coffee-only card with no customer app: free for the first 50 stamps, then $9/month (as of Nov 2026). Choose Scan Perks if you also run a pub or bar, or want to push offers to members through an app they installed. Prices checked ${phrases.en.checkedOn}; check each vendor before you buy.`,
        links: [
          { href: '/blog/best-coffee-loyalty-programs/', label: 'Best loyalty program for coffee shops (2026)' },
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
          `Brewstamp is coffee-only: free for the first 50 stamps, then $9/month (as of Nov 2026), and customers do not install an app. Scan Perks is ${phrases.en.starterPerMonth}, uses a counter QR with no POS, also covers pubs and bars, and needs customers to use the Scan Perks app. See /brewstamp-alternative/.`,
      },
      {
        question: 'How many stamps should a coffee loyalty card have?',
        answer: '8 to 10 stamps for one free drink is the usual range for independent cafes. Scan Perks suggests 8 stamps and a free coffee.',
      },
    ],
    supportingPosts: ['best-coffee-loyalty-programs', 'best-mobile-loyalty-apps-coffee-shops-2026', 'how-much-does-a-cafe-loyalty-program-cost', 'paper-punch-card-vs-digital-stamp-card-coffee-shop', 'how-many-stamps-for-a-free-coffee'],
    localMarkets: ['Coffee shops', 'Bakeries', 'Tea houses'],
  },
  {
    slug: 'pub-loyalty-scheme',
    title: 'Pub Loyalty Scheme: How to Run a Stamp Scheme for Your Pub',
    metaTitle: `Pub Loyalty Scheme for Owners — ${phrases.en.starterPerMo} QR | Scan Perks`,
    description:
      `Run a pub loyalty scheme from one bar QR: 10-stamp free pint, quiet-night double stamps. ${phrases.en.trial} (${phrases.en.noCard}), then ${phrases.en.starterPerMo} for ${phrases.en.scans}.`,
    primaryKeyword: 'pub loyalty scheme',
    heroSeoLine:
      `One bar QR, one reward rule, double stamps on quiet nights. Set it up in a browser and print the poster.`,
    quickAnswer:
      `A pub loyalty scheme is the whole offer you give regulars: the reward, the number of visits, and how staff hand it over. With Scan Perks you print one bar QR and set the rule, for example a free pint after 10 stamps. Regulars scan it in the free Scan Perks app, and you can turn on double stamps for a quiet night. You run the scheme at app.scan-perks.com, with no POS. ${phrases.en.trial} with ${phrases.en.noCard}, then Starter is ${phrases.en.starterPerMonth}.`,
    keywordCluster: [
      'pub loyalty scheme',
      'pub loyalty program',
      'pub loyalty card',
      'pub loyalty cards',
      'bar loyalty scheme',
      'bar loyalty program',
      'loyalty scheme for pubs',
    ],
    highlights: ['Bar QR stamp card', 'Happy-hour double stamps', phrases.en.oneVenuePerLogin, 'No POS'],
    featureBullets: [
      'Pub loyalty scheme via one QR scan at the bar',
      'Digital card on the regular’s phone',
      'Free-drink reward you configure',
      'Double stamps on the days and hours you choose',
      'Offers pushed to members',
      'Visit analytics for your regulars',
    ],
    sections: [
      {
        heading: 'What a pub loyalty scheme is made of',
        body: 'Three decisions, and the rest is printing a poster.',
        bullets: [
          'The reward: a free pint or soft drink is the usual UK pub offer.',
          'The threshold: 10 stamps is common. Regulars who come twice a week earn it in about five weeks.',
          'The quiet night: pick one evening where every scan counts double.',
        ],
      },
      {
        heading: 'How the scheme runs on a normal night',
        steps: [
          'The bar QR is on the counter. Staff say: “Open Scan Perks, tap Scan, point it at this.”',
          'Each regular gets one stamp per visit. Scanning twice in a day adds nothing.',
          'A full card shows a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and it works once.',
          'On your quiet night, double stamps apply automatically in the hours you set.',
        ],
      },
      {
        heading: 'Designing the scheme: threshold, reward, quiet nights',
        body: 'Keep the rule one sentence long. A free pint after 10 stamps is easy for staff to say and for regulars to remember. Use happy hour for quiet nights: set it to, say, Tuesday 7–11pm and each scan in that window counts double. Turn on birthday treats for members who add a birthday. Do not change the reward every week.',
      },
      {
        heading: 'Pub loyalty scheme vs paper punch cards',
        bullets: [
          'Paper is free to print, but cards get lost and you learn nothing about who comes in.',
          'A digital scheme logs every visit, ends “I lost my card” arguments, and lets you push a midweek offer.',
          'The trade-off: regulars must install the free Scan Perks app. Stamps are collected only there. A phone camera just opens your pub’s page.',
        ],
        links: [{ href: '/pub-loyalty-card/', label: 'The digital pub loyalty card' }],
      },
      {
        heading: 'Pub loyalty schemes and UK licensing',
        body: 'Under the Licensing Act 2003 mandatory conditions, premises must not run irresponsible drinks promotions. A visit-based scheme fits that better than a per-drink one: Scan Perks gives one stamp per visit per day, so it rewards coming back, not drinking more in one sitting. Check your own premises licence and local guidance before launch; this is not legal advice.',
      },
      {
        heading: 'Launch the scheme in a day',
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
        heading: 'Pub loyalty scheme pricing',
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
        heading: 'Pub scheme or bar program: same product',
        body: 'UK owners say “pub loyalty scheme”. US owners often say “bar loyalty program”. It is one product with one setup, and the customer apps work on iPhone and Android.',
        links: [
          { href: '/pub-loyalty-card/', label: 'Pub loyalty card' },
          { href: '/bar-loyalty-program/', label: 'Bar loyalty programs (US)' },
        ],
      },
    ],
    comparison: [
      { feature: 'Pub loyalty card', scanPerks: 'Digital QR', traditional: 'Paper card', enterprise: 'App + card' },
      { feature: 'Happy-hour double stamps', scanPerks: 'Included', traditional: 'No', enterprise: 'Varies' },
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
          `One that staff can explain in a sentence and that needs no new till. Scan Perks is a QR stamp scheme with double-stamp nights and no POS, ${phrases.en.starterPerMonth} after a ${phrases.en.trial}.`,
      },
      {
        question: 'Is a pub loyalty scheme allowed under UK licensing rules?',
        answer:
          'Loyalty schemes are common in UK pubs, but promotions must not encourage irresponsible drinking under the Licensing Act 2003 mandatory conditions. Scan Perks stamps once per visit per day, which rewards return visits rather than volume. Check your premises licence; this is not legal advice.',
      },
      {
        question: 'What reward works best for a pub loyalty scheme?',
        answer:
          'A free pint or soft drink after 10 visits is the most common, because staff can explain it in one sentence. Add double stamps on a quiet night with Scan Perks happy hour.',
      },
      {
        question: 'Can I run a pub loyalty scheme without changing my till?',
        answer: 'Yes. Scan Perks needs no POS: regulars scan a QR at the bar in the Scan Perks app, and you run the scheme from app.scan-perks.com.',
      },
      {
        question: 'Is a pub loyalty scheme the same as a bar loyalty program?',
        answer:
          'For an independent, yes: same QR stamp idea. UK says “pub loyalty scheme”; US often says “bar loyalty program”. See /bar-loyalty-program/ and /pub-loyalty-card/.',
      },
    ],
    supportingPosts: ['bar-customer-retention-tips', 'pub-loyalty-scheme-ideas'],
    localMarkets: ['Independent pubs', 'UK free houses', 'US sports bars', 'Craft beer bars'],
  },
  {
    slug: 'pub-loyalty-card',
    title: 'Pub Loyalty Card: A Digital Stamp Card for Pub Owners',
    metaTitle: `Pub Loyalty Card for Owners — ${phrases.en.starterPerMo} QR Card | Scan Perks`,
    description:
      `Digital pub loyalty card for UK & US pubs: replace paper cards with one bar QR. Regulars stamp in the free app. ${phrases.en.trial}, ${phrases.en.noCard}, then ${phrases.en.starterPerMo}.`,
    primaryKeyword: 'pub loyalty card',
    heroSeoLine:
      `Replace paper punch cards with one QR on the bar. Regulars stamp in the Scan Perks app; you pick the free drink.`,
    quickAnswer:
      `Scan Perks gives a pub a digital loyalty card instead of paper or plastic. You print one bar QR and set the reward, for example a free pint after 10 stamps. Regulars open the free Scan Perks app, tap Scan and point the camera at the QR; one stamp lands per visit. You track regulars and push offers from app.scan-perks.com. There is no POS to connect. ${phrases.en.trial} with ${phrases.en.noCard}, then Starter is ${phrases.en.starterPerMonth}.`,
    keywordCluster: [
      'pub loyalty card',
      'pub loyalty cards',
      'bar loyalty cards',
      'digital pub loyalty card',
      'pub loyalty punch card',
      'bar loyalty card app',
    ],
    highlights: ['Bar QR stamp card', 'No plastic cards', phrases.en.oneVenuePerLogin, 'No POS'],
    featureBullets: [
      'Digital pub loyalty card on the regular’s phone (iOS and Android)',
      'One bar QR, no card printing or reordering',
      'Free-drink reward when the stamp threshold is met',
      'Double stamps on the nights you choose',
      'Owner dashboard with a list of regulars',
      `${phrases.en.starterPerMonth} Starter after a ${phrases.en.trial}`,
    ],
    sections: [
      {
        heading: 'How the card works behind the bar',
        body: 'The routine for a regular on a normal night.',
        steps: [
          'The bar QR sits on the counter where people wait to be served.',
          'The regular orders. Staff say: “Open Scan Perks, tap Scan, point it at this. Ten visits and the pint is on us.”',
          'The first scan opens their card. After that, one stamp per visit; more scans on the same day add nothing.',
          'When the card is full, the regular shows a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and each reward can be used once.',
          'On a quiet Tuesday, you switch on double stamps for that evening from app.scan-perks.com.',
        ],
      },
      {
        heading: 'Paper pub loyalty cards vs a digital card',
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
          'Quiz night: set happy hour to that evening so every scan counts double.',
          'Birthday drink: leave birthday treats on for members who add a birthday.',
          'Pick one reward and keep it for a few months. Changing it weekly confuses regulars.',
        ],
        links: [{ href: '/pub-loyalty-scheme/', label: 'Designing a pub loyalty scheme' }],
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
        heading: 'Pub loyalty card pricing',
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
        heading: 'Bar loyalty cards in the US',
        body: 'US owners say “bar loyalty card” or “bar loyalty program” for the same thing: a stamp card for regulars at the bar. The product is identical. The US-worded guide is the bar loyalty program page.',
        links: [{ href: '/bar-loyalty-program/', label: 'Bar loyalty programs' }],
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
        question: 'Can I give double stamps on quiz night?',
        answer: 'Yes. Scan Perks happy hour lets you choose days and hours; every scan in that window counts double.',
      },
      {
        question: 'How do regulars redeem a free pint?',
        answer: 'A full card gives the regular a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and each reward can be used once.',
      },
      {
        question: 'What are bar loyalty cards?',
        answer:
          `The same idea as a pub loyalty card: a stamp card for regulars at the bar. With Scan Perks the card lives in the free app, guests scan your bar QR, and they get one stamp per day at that bar. ${phrases.en.starterPerMonth} after a ${phrases.en.trial}.`,
      },
      {
        question: 'Pub loyalty card vs pub loyalty scheme: what is the difference?',
        answer:
          'The card is what the regular holds. The scheme is the whole offer: the rules, the reward, the happy-hour nights and how staff redeem it. Scan Perks covers both. See /pub-loyalty-scheme/.',
      },
    ],
    supportingPosts: ['bar-customer-retention-tips', 'pub-loyalty-scheme-ideas'],
    localMarkets: ['UK pubs', 'US sports bars', 'Neighborhood bars', 'Craft beer bars'],
  },
  {
    slug: 'coffee-shop-loyalty-programs',
    title: 'Coffee Shop Loyalty Programs: Stamp Cards for Independent Owners',
    metaTitle: `Coffee Shop Loyalty Programs: Owners — ${phrases.en.starterPerMo} | Scan Perks`,
    description:
      `Coffee shop loyalty programs for independent owners: counter QR stamp card, not chain rewards. ${phrases.en.trial} (${phrases.en.noCard}), then ${phrases.en.starterPerMo} for ${phrases.en.scans}.`,
    primaryKeyword: 'coffee shop loyalty programs',
    heroSeoLine:
      `Owner QR stamp card for coffee shops — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}) after a ${phrases.en.trialShort} with ${phrases.en.noCard}.`,
    quickAnswer:
      `Coffee shop loyalty programs for independent owners are stamp cards you run at your till — not Starbucks Rewards for customers. Scan Perks is a counter QR stamp card: customers collect stamps in the free Scan Perks app toward a free drink you set. Owners manage the program at app.scan-perks.com with no POS change.`,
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
        heading: 'Types of coffee shop loyalty programs',
        body: 'Most programs are one of four types. For one independent shop, the first is the one to start with.',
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
        links: [{ href: '/cafe-loyalty-app/', label: 'Cafe loyalty app: full till workflow' }],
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
    metaTitle: `QR Code Loyalty Program for Owners — ${phrases.en.starterPerMo} | Scan Perks`,
    description:
      `How a QR code loyalty program works at your counter: one printed QR, 1 stamp per visit per day, no POS. ${phrases.en.trial}, ${phrases.en.noCard}, then ${phrases.en.starterPerMo}.`,
    primaryKeyword: 'qr code loyalty program',
    heroSeoLine:
      `Owner QR stamp program — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}) after a ${phrases.en.trialShort} with ${phrases.en.noCard}.`,
    quickAnswer:
      `A QR code loyalty program lets customers scan a venue code to earn rewards on their phone. Scan Perks is a hospitality QR code loyalty program with a unique loyalty QR per location, digital loyalty cards, push offers, and analytics — no POS, setup in ~5 minutes at app.scan-perks.com.`,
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
        heading: 'What a QR code loyalty program is, and how it runs at the counter',
        body: 'A QR code loyalty program replaces the paper punch card with one printed code. The customer scans it to collect a stamp, and a full card earns a reward you set.',
        steps: [
          'You print one QR for the venue and put it by the till or on the bar.',
          'The customer opens the Scan Perks app, taps Scan and points the camera at the code.',
          'A stamp lands on their card. The limit is one stamp per customer per venue per day.',
          'A full card shows a reward QR in the app. You scan it from the Scan Perks app signed in as the venue, and it works once.',
        ],
      },
      {
        heading: 'Is a QR Code Rewards Program the Same Thing?',
        body: `Yes. A QR code rewards program, a QR code loyalty card, and a QR code loyalty program are the same counter setup: one printed code, one stamp per visit, a free item when the card is full. The code is a link to your venue page. Customers collect the stamp in the free Scan Perks app. ${phrases.en.starterPerMonth} after a ${phrases.en.trial}, no POS.`,
      },
      {
        heading: 'QR Code Loyalty Program vs Traditional Cards',
        body: `Traditional cards cannot track visits or send push offers. A QR code loyalty program logs every scan, builds member profiles, and lets owners re-engage customers on slow nights — from ${phrases.en.starterPerMonth} vs $0 upfront but zero data for paper.`,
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
    supportingPosts: ['how-to-choose-qr-loyalty-program-cafe', 'loyalty-program-without-pos-integration'],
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
        links: [{ href: '/cafe-loyalty-app/', label: 'Cafe loyalty app: full till workflow' }],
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
