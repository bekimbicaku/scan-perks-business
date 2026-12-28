import type { BlogArticle } from './blogArticles';
import { phrases } from './site-facts';

const p = phrases.en;

const TRIAL_URL = 'https://app.scan-perks.com/business/start';

export const longtailArticles: BlogArticle[] = [
  {
    slug: 'how-much-does-a-cafe-loyalty-program-cost',
    title: 'How Much Does a Cafe Loyalty Program Cost?',
    metaTitle: 'How Much Does a Cafe Loyalty Program Cost? | Scan Perks',
    description: `A cafe loyalty program has two costs: the tool and the free coffees. Worked example, plan limits, and Scan Perks from ${p.starterPerMo} after a ${p.trialShort}.`,
    keywords: ['how much does a cafe loyalty program cost', 'cafe loyalty program cost', 'loyalty program cost for small business'],
    publishedAt: '2026-11-28',
    answer: `A cafe loyalty program has two costs: the tool and the free drinks. Paper cards cost only printing. Scan Perks is ${p.orMonth}; Square Loyalty comes with Square Plus at ${p.squarePerMonthLocation} (checked ${p.checkedOn}). The free drinks are usually the smaller cost: about 3% of spend on an 8-stamp card in the example below.`,
    sections: [
      {
        heading: 'The two costs',
        body: 'Owners usually price only the software. The reward is a real cost too, and it grows with every regular you sign up.',
        bullets: [
          'The tool: printing paper cards, or a monthly fee for software.',
          'The reward: the free coffee you give away, counted at what it costs you to make, not at the menu price.',
          'Your time: telling every customer about the card. This is the cost owners forget.',
        ],
      },
      {
        heading: 'What the tool costs',
        body: 'These are the options for one cafe. Other stamp-card apps list their own prices and free tiers, which change; the five-tool comparison has them with a checked date.',
        table: {
          headers: ['Option', 'Monthly cost', 'What else you pay'],
          rows: [
            ['Paper punch cards', 'Printing only. Your number.', 'Reprints, staff time, no visit list'],
            ['Scan Perks Starter', `${p.starterPerMonth}`, `${p.scansUpToCap}; ${p.oneVenuePerLogin}`],
            ['Scan Perks Growth', `${p.growthPerMonth}`, `${p.unlimitedScansCap}`],
            ['Square Loyalty', `Included in Square Plus, ${p.squarePerMonthLocation} (checked ${p.checkedOn})`, 'Needs Square at checkout'],
          ],
        },
        links: [
          { href: '/blog/best-coffee-loyalty-programs/', label: 'Five coffee loyalty tools compared' },
          { href: '/pricing/', label: 'Scan Perks pricing' },
        ],
      },
      {
        heading: 'What the free coffee costs',
        body: 'Use your own prices. This example uses a $4 coffee that costs you $1 to make. The right-hand column is the worst case, where the customer would have bought that coffee anyway, so you give up the full $4.',
        table: {
          headers: ['Stamps for a reward', 'Customer spends', 'Free coffee costs you', 'Share of spend', 'Worst case (lose the $4 sale)'],
          rows: [
            ['6', '$24', '$1', '4.2%', '16.7%'],
            ['8', '$32', '$1', '3.1%', '12.5%'],
            ['10', '$40', '$1', '2.5%', '10.0%'],
          ],
        },
        links: [{ href: '/tools/stamp-card-cost/', label: 'Run this with your own numbers' }],
      },
      {
        heading: 'Which Scan Perks plan a cafe needs',
        body: `Starter allows ${p.scans}. Customers get one stamp per venue per day, so one scan is one customer-visit. 500 scans over 30 days is about 16 stamped visits a day. If you have 60 regulars who each come 10 times a month, that is 600 scans and you need Growth (${p.unlimitedScans}). Those numbers are an illustration, not a measured result.`,
      },
      {
        heading: 'How to try it without paying first',
        body: `The ${p.trial} starts when you create your counter QR at app.scan-perks.com, with ${p.noCard}. After that it is monthly, with no annual contract. It is not a forever-free plan.`,
      },
    ],
    faqs: [
      {
        question: 'Is there a free loyalty program for a small cafe?',
        answer: `Paper punch cards cost only printing. Some software tools list a free tier capped by stamps or members, so read each vendor's page. Scan Perks has a ${p.trial} with ${p.noCard}, then ${p.starterPerMonth}. It is not a forever-free plan.`,
      },
      {
        question: 'Does a longer stamp card cost less?',
        answer: 'Per sale, yes. In the example above, a 10-stamp card gives away 2.5% of spend and a 6-stamp card gives away 4.2%. A longer card also takes regulars longer to finish, so some never reach it.',
      },
      {
        question: 'Do I pay per customer or per stamp?',
        answer: `Scan Perks Starter is ${p.starterPerMonth} for ${p.scans}; Growth is ${p.growthPerMonth} with ${p.unlimitedScans}. Plans are priced by scans, not by member.`,
      },
      {
        question: 'Is there a contract?',
        answer: 'No annual contract. The plan is month-to-month and you can cancel anytime.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'How many stamps for a free coffee' },
      { href: '/blog/paper-punch-card-vs-digital-stamp-card-coffee-shop/', label: 'Paper punch card vs digital stamp card' },
      { href: '/pricing/', label: 'Pricing' },
    ],
  },

  {
    slug: 'paper-punch-card-vs-digital-stamp-card-coffee-shop',
    title: 'Paper Punch Card vs Digital Stamp Card for a Coffee Shop',
    metaTitle: 'Paper Punch Card vs Digital Stamp Card for Coffee Shops',
    description: `Paper is free and instant. Digital shows you who your regulars are. When each wins for a coffee shop, plus Scan Perks at ${p.starterPerMo} after a ${p.trialShort}.`,
    keywords: ['paper punch card vs digital stamp card', 'paper vs digital loyalty card coffee shop', 'digital stamp card coffee shop'],
    publishedAt: '2026-11-28',
    answer: `Paper punch cards win when you want to start today for the price of printing and know your regulars by name. A digital stamp card wins when you want to see who your regulars are and stop reprinting. Scan Perks is the digital kind: ${p.starterPerMonth} after a ${p.trial}. The main cost is that some regulars will not install an app.`,
    sections: [
      {
        heading: 'When paper is the right call',
        bullets: [
          'You are starting this week and want to spend only what printing costs.',
          'You serve a few dozen regulars and already know them by name.',
          'A large share of your customers will not install an app for one cafe.',
        ],
      },
      {
        heading: 'Where paper breaks down',
        bullets: [
          'Customers lose cards or leave them at home. The stamps go with them.',
          'You cannot tell who your regulars are, or notice when one stops coming.',
          'A rubber stamp can be bought online, and cards can be topped up with a pen.',
          'You reprint, and you count returned cards by hand to see what the card costs you.',
        ],
      },
      {
        heading: 'What a digital card changes',
        body: `With Scan Perks, you print one counter QR. The customer opens the free app, taps Scan, and points at it. ${p.stampsInInstalledAppCap}. Each customer gets one stamp per venue per day. A full card makes a single-use reward QR that only your venue login can scan. You see members and visits at app.scan-perks.com.`,
        links: [{ href: '/how-it-works/', label: 'How the counter QR works' }],
      },
      {
        heading: 'Side by side',
        table: {
          headers: ['', 'Paper punch card', 'Scan Perks'],
          rows: [
            ['Cost', 'Printing', `${p.starterPerMonth} or ${p.growthPerMonth}`],
            ['Start', 'Same day', `About 5 minutes, then a ${p.trialShort}`],
            ['Lost card', 'Stamps lost', 'Stamps stay in the customer’s app'],
            ['Stamps per customer per day', 'Whatever staff allow', 'One per venue'],
            ['Visit list', 'None', 'Members and visits in the dashboard'],
            ['Customer effort', 'Carry a card', 'Install the free app once'],
            ['Reward', 'Hand over the full card', 'Single-use reward QR, scanned once'],
          ],
        },
      },
      {
        heading: 'If you switch',
        body: 'Run both for a few weeks. Tell customers the date paper stops, and honour any card that is already part-filled. Keep the same stamp count and the same reward so nobody has to learn a new rule.',
        links: [
          { href: '/tools/printable-stamp-card/', label: 'Print a free paper stamp card' },
          { href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'Choosing the stamp count' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Do customers have to download an app for a digital stamp card?',
        answer: 'For Scan Perks, yes. Stamps are collected in the free Scan Perks app on iPhone or Android. A phone camera pointed at the poster opens your venue page and the install link but does not add a stamp. Wallet-pass tools are the alternative if you want no app at all.',
      },
      {
        question: 'Are digital stamp cards harder to cheat than paper?',
        answer: 'Some tricks go away, such as copied rubber stamps and pen top-ups. Scan Perks also caps each customer at one stamp per venue per day. See the guide on fake stamps for what is and is not covered.',
      },
      {
        question: 'Can I run paper and digital cards at once?',
        answer: 'Yes, and it is a sensible way to switch. Pick an end date for paper and honour part-filled cards.',
      },
      {
        question: 'Is a digital stamp card worth the monthly fee for a small cafe?',
        answer: `It depends on whether you will use the visit list. If you never look at who your regulars are, paper costs less. Start with the ${p.trial} (${p.noCard}) and judge after a few weeks.`,
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-much-does-a-cafe-loyalty-program-cost/', label: 'What a cafe loyalty program costs' },
      { href: '/blog/stop-fake-stamps-stamp-card-fraud/', label: 'How to stop fake stamps' },
      { href: '/blog/qr-code-vs-punch-cards/', label: 'Points vs punch card vs QR loyalty' },
    ],
  },

  {
    slug: 'how-many-stamps-for-a-free-coffee',
    title: 'How Many Stamps Should a Free Coffee Take?',
    metaTitle: 'How Many Stamps for a Free Coffee? 6–10 Stamp Guide',
    description: `How many stamps for a free coffee: 6, 8 or 10 from how often regulars visit. Weeks-to-reward table and cost. Scan Perks: one stamp a day, ${p.trial}.`,
    keywords: ['how many stamps for a free coffee', 'coffee loyalty card how many stamps', 'stamp card reward math'],
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-28',
    answer: `Use 6 stamps for weekly regulars, 8 for two or three visits a week, and 10 only for near-daily visitors. Divide stamps by visits per week to get the wait: 8 stamps at 2 visits a week is 4 weeks. Past about 8 weeks, many customers forget the card. Scan Perks gives at most one stamp per venue per day.`,
    sections: [
      {
        heading: 'How many stamps should a free coffee take?',
        body: 'Weeks to reward = stamps ÷ visits per week. This table uses that formula only; the visit rates are examples.',
        table: {
          headers: ['Visits per week', '6 stamps', '8 stamps', '10 stamps'],
          rows: [
            ['5 (most weekdays)', '1.2 weeks', '1.6 weeks', '2 weeks'],
            ['3', '2 weeks', '2.7 weeks', '3.3 weeks'],
            ['2', '3 weeks', '4 weeks', '5 weeks'],
            ['1 (weekly regular)', '6 weeks', '8 weeks', '10 weeks'],
          ],
        },
      },
      {
        heading: 'What the market does',
        body: 'Caffè Nero’s paper card gives a free drink once nine stamps are collected, so the tenth drink is free. Brewstamp’s FAQ says most cafes land between 6 and 10 stamps and sets 8 by default. These are two examples, not a rule.',
        links: [
          { href: 'https://www.caffenero.com/uk/paper-loyalty-terms', label: 'Caffè Nero paper card terms' },
          { href: 'https://brewstamp.app/faq', label: 'Brewstamp FAQ' },
        ],
      },
      {
        heading: 'What the free coffee costs you',
        body: 'The cost is the drink, not the menu price. At a $4 coffee that costs $1 to make, an 8-stamp card gives away $1 for every $32 spent, about 3.1%. A 6-stamp card is 4.2% and a 10-stamp card 2.5%. If the sale would have happened anyway, you also give up the $4. The full table is in the cost guide.',
        links: [
          { href: '/blog/how-much-does-a-cafe-loyalty-program-cost/', label: 'Full cost table' },
          { href: '/tools/stamp-card-cost/', label: 'Stamp card cost calculator' },
        ],
      },
      {
        heading: 'How Scan Perks counts stamps',
        body: `A stamp is a scan of your counter QR in the Scan Perks app, and each customer gets one per venue per day. That keeps the rule simple at the till: one visit, one stamp. It also means the stamp count is a number of days. A customer on an 8-stamp card needs 8 different days. You set the count and the reward text at app.scan-perks.com.`,
      },
      {
        heading: 'A quick way to choose',
        steps: [
          'Write down how often your best ten regulars come in each week.',
          'Take the lowest of those. That is your slowest regular who still matters.',
          'Divide stamps by that number. Aim for 6 weeks or fewer.',
          'Check the cost: stamps × price paid, against what the free coffee costs you to make.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should the free coffee earn a stamp?',
        answer: 'Most card rules say no: the reward is the free drink, and only paid drinks earn. In Scan Perks the reward is redeemed from a separate single-use reward QR, and a stamp comes from scanning your poster once per day. Tell staff to point customers at the poster after they pay.',
      },
      {
        question: 'Is 10 stamps too many?',
        answer: 'For a weekly regular, 10 stamps is 10 weeks, which is long. It suits customers who come most days. If your regulars come once or twice a week, use 6 or 8.',
      },
      {
        question: 'Can I give two stamps for a big order?',
        answer: 'Scan Perks gives one stamp per customer per venue per day, whatever the order. If a friend pays for the group, they get the stamp. Each person who scans on their own phone gets their own.',
      },
      {
        question: 'Can I change the stamp count after launch?',
        answer: 'Check the dashboard for what you can edit after launch. Whatever you change, tell regulars first and decide whether part-filled cards keep their stamps.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-to-start-a-coffee-shop-loyalty-program/', label: 'How to start a coffee shop loyalty program' },
      { href: '/blog/coffee-shop-loyalty-reward-ideas/', label: 'Reward ideas that are not a free drink' },
      { href: '/tools/printable-stamp-card/', label: 'Free printable stamp card' },
    ],
  },

  {
    slug: 'pub-loyalty-scheme-ideas',
    title: 'Pub Loyalty Scheme Ideas for UK Pubs',
    metaTitle: 'UK Quiet-Night Pub Loyalty Scheme Ideas | Scan Perks',
    description: `Pub loyalty scheme ideas for UK pubs: stamp the visit, not the round. Quiz nights, food rewards, one stamp a day. ${p.trial}, then ${p.starterPerMo}.`,
    keywords: ['pub loyalty scheme ideas', 'pub loyalty ideas', 'pub rewards ideas', 'loyalty scheme for pubs'],
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-28',
    answer: `The best pub loyalty scheme ideas reward the trip to the pub, not the size of the round. Give food, a soft drink, or a quiz entry as the reward, set one stamp per visit, and aim it at quiet nights. Scan Perks runs it from one bar QR: ${p.starterPerMonth} after a ${p.trial} with ${p.noCard}.`,
    sections: [
      {
        heading: 'Why not a standing discount',
        body: 'Ten percent off for card holders pays out in proportion to how much someone already drinks. Your regulars notice when the price goes back up. A reward at the end of a run of visits keeps the full price on the board.',
      },
      {
        heading: 'What are good pub loyalty scheme ideas?',
        steps: [
          'Food as the reward. A starter or a side on the sixth visit. The kitchen cost is lower than the menu price, and it turns a drink visit into a meal visit.',
          'Quiz or event stamps. If you run a Tuesday quiz, make that night count. One stamp per visit means a card cannot be filled in one night.',
          'A soft drink or coffee reward. It gives the driver in every group a reason to carry your card.',
          'First look. First pour of a new cask, a held table for the big match, or a seat at a tasting. It costs little and reads as belonging.',
          'A weekly fixture. Same event, same night, every week, so it becomes a plan rather than a promotion.',
          'A win-back. Someone who came weekly and has not been in for a month gets one message with a reason to return, then you leave them alone.',
        ],
      },
      {
        heading: 'Cost it before you print it',
        body: 'Work out what the reward costs you, not what it sells for. Example numbers, replace with yours: a starter that sells at £7 and costs you £2.20, given after 6 visits. The card gives away £2.20 for every six visits, however much those visits spend. Check the maths with the calculator.',
        links: [{ href: '/tools/stamp-card-cost/', label: 'Stamp card cost calculator' }],
      },
      {
        heading: 'Check your licence before giving away drinks',
        body: 'Rules on free or discounted alcohol differ by country and by licence. If you plan to give a free drink as the reward, check your licensing authority’s guidance first. Food and soft-drink rewards avoid the question.',
      },
      {
        heading: 'How it runs on Scan Perks',
        body: `Print one counter QR and put it at the bar where people pay. Regulars open the free Scan Perks app, tap Scan, and point at it. ${p.stampsInInstalledAppCap}. One stamp per customer per venue per day, so rounds do not earn extra stamps. A full card gives a single-use reward QR that you scan from the app signed in as your pub. No POS change.`,
        links: [
          { href: '/pub-loyalty-scheme/', label: 'Pub loyalty scheme for UK pubs' },
          { href: '/pub-loyalty-card/', label: 'Pub loyalty cards for UK pubs' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a good reward for a pub loyalty card?',
        answer: 'Something that brings people in and costs you little: a starter or side, a soft drink or coffee, a quiz entry, or first look at something new. Rewarding the visit keeps the focus off volume of alcohol.',
      },
      {
        question: 'How many stamps should a pub card need?',
        answer: 'Five or six for a food reward is a common range. A pub regular who comes once a week reaches six stamps in six weeks. Pick the count from how often your regulars actually come.',
      },
      {
        question: 'Can a pub run a loyalty scheme without paper cards?',
        answer: `Yes. Scan Perks is a stamp card in the free customer app, run from one counter QR. There is no POS install. ${p.trial} with ${p.noCard}, then ${p.starterPerMonth}.`,
      },
      {
        question: 'Do regulars have to install an app?',
        answer: 'For Scan Perks, yes. Stamps land in the free app on iPhone or Android. A regular who will not install it cannot collect stamps there.',
      },
      {
        question: 'Can I stamp each round?',
        answer: 'No. Scan Perks gives one stamp per customer per venue per day. That suits a pub, because the card rewards visits rather than rounds.',
      },
    ],
    clusterPage: { href: '/pub-loyalty-scheme/', label: 'Pub Loyalty Scheme', anchor: 'pub loyalty scheme on Scan Perks' },
    relatedLinks: [
      { href: '/blog/bar-loyalty-program-ideas/', label: 'Bar loyalty program ideas' },
      { href: '/blog/bar-customer-retention-tips/', label: 'Bar customer retention tips' },
      { href: '/pub-loyalty-card/', label: 'Pub loyalty cards' },
    ],
  },

  {
    slug: 'bar-loyalty-program-ideas',
    title: 'Bar Loyalty Program Ideas for Cocktail Bars and Taprooms',
    metaTitle: 'Bar Loyalty Program Ideas for Cocktail Bars & Taprooms',
    description: `Bar loyalty ideas by venue: cocktail bar, taproom, sports bar. Reward the visit, not the round. One stamp a day, no POS. ${p.trial}, then ${p.starterPerMo}.`,
    keywords: ['bar loyalty program ideas', 'bar rewards ideas', 'taproom loyalty program', 'cocktail bar loyalty'],
    publishedAt: '2026-11-28',
    answer: `A bar loyalty program works best when it rewards coming in, not how much someone drinks: one stamp per visit, and a reward such as food, an alcohol-free drink, or access to something. The right reward depends on whether you run a cocktail bar, taproom, or sports bar. Scan Perks costs ${p.starterPerMonth} after a ${p.trial}.`,
    sections: [
      {
        heading: 'Rewards by type of bar',
        table: {
          headers: ['Venue', 'Reward that fits', 'Why'],
          rows: [
            ['Cocktail bar', 'A small plate, or a zero-proof house drink', 'Keeps the card from rewarding volume'],
            ['Taproom or brewery', 'A tasting flight or first pour of a new batch', 'Regulars come for the beer itself'],
            ['Sports bar', 'A held table for a big match', 'Costs nothing and matters on match day'],
            ['Wine bar', 'A seat at a tasting', 'Rewards curiosity, not bottles'],
            ['Neighbourhood bar', 'A snack or a coffee', 'Easy for staff to say and to give'],
          ],
        },
      },
      {
        heading: 'Stamp per visit, not per drink',
        body: 'A stamp for every drink pays more stamps for more drinking. A stamp for the visit does not. Scan Perks gives one stamp per customer per venue per day, so a round does not earn extra stamps and a card cannot be filled in one evening.',
      },
      {
        heading: 'Give the quiet nights a reason',
        body: 'Pick the night you want to fill and tie the reward text to it, for example a held table or a snack for members on that night. Keep it to one night so it stays clear. Offers on every night stop feeling like offers.',
      },
      {
        heading: 'Alcohol rules',
        body: 'Rules on free or discounted drinks differ by state, country and licence. Check with your licensing authority before you make a free drink the reward. Food, soft drinks and access rewards sidestep the question.',
      },
      {
        heading: 'Set it up in an afternoon',
        steps: [
          'Create your counter QR at app.scan-perks.com and set the stamp rule and reward text.',
          'Print the poster and stand it where people pay, not by the door.',
          'Ask each new regular once: “Scan for a stamp toward a free snack.”',
          'Look at members and visits in the dashboard after a few weeks.',
        ],
        links: [
          { href: '/bar-loyalty-program/', label: 'Bar loyalty programs on Scan Perks' },
          { href: TRIAL_URL, label: 'Start free trial' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What reward works best for a bar loyalty card?',
        answer: 'One that is cheap for you and clear to a regular: a snack, a coffee, an alcohol-free drink, or a held table. Match it to what your regulars come for.',
      },
      {
        question: 'How many visits should a bar card need?',
        answer: 'Five or six visits is a common range for a small reward. A regular who comes once a week gets there in about six weeks. Choose from how often your own regulars come.',
      },
      {
        question: 'Does a bar need a POS integration for loyalty?',
        answer: 'Not for a stamp card. Scan Perks works from a counter QR beside your till, so you keep your POS and card processor.',
      },
      {
        question: 'Does Scan Perks work for more than one bar?',
        answer: `Each login covers ${p.oneVenuePerLogin}. A second bar needs its own login.`,
      },
    ],
    clusterPage: { href: '/bar-loyalty-program/', label: 'Bar Loyalty Program', anchor: 'bar loyalty program on Scan Perks' },
    relatedLinks: [
      { href: '/blog/pub-loyalty-scheme-ideas/', label: 'Pub loyalty ideas' },
      { href: '/blog/bar-customer-retention-tips/', label: 'Bar customer retention tips' },
      { href: '/pricing/', label: 'Pricing' },
    ],
  },

  {
    slug: 'stop-fake-stamps-stamp-card-fraud',
    title: 'How to Stop Fake Stamps and Stamp Card Fraud',
    metaTitle: 'How to Stop Fake Stamps on a Loyalty Card | Scan Perks',
    description: `Copied stamps, pen top-ups, free extras from staff: the weak spots in paper and digital stamp cards, a weekly check, and what Scan Perks does and does not stop.`,
    keywords: ['how to stop fake stamps', 'stamp card fraud', 'loyalty card fraud cafe', 'stop loyalty card cheating'],
    publishedAt: '2026-11-28',
    answer: `Stop fake stamps by keeping the stamp or QR where only staff control it, allowing one stamp per customer per day, and checking weekly that rewards match visits. Paper fails on copied and extra stamps; digital fails on photographed codes. Scan Perks caps each customer at one stamp per venue per day and makes each reward QR single-use.`,
    sections: [
      {
        heading: 'How paper cards get cheated',
        bullets: [
          'A rubber stamp that looks close enough is cheap to buy.',
          'A pen top-up on a card that is nearly full.',
          'Pooled cards: a group hands a few part-filled cards to one person.',
          'Staff kindness: an extra stamp or two for a friend.',
        ],
      },
      {
        heading: 'Rules that fix most paper problems',
        steps: [
          'Keep the stamp behind the counter and put it away at close.',
          'Give a stamp at payment only. No stamps for next time.',
          'Staff never stamp their own cards. Give them a staff perk instead.',
          'Initial and date each stamp so a bare one stands out.',
        ],
      },
      {
        heading: 'A weekly check that works for paper and digital',
        body: 'On an 8-stamp card, rewards given cannot honestly exceed one eighth of stamped visits. If you gave 20 rewards in a week when your stamped visits would only cover 12, look at who was on shift and what was stamped. This is arithmetic, not an audit tool, but it catches the pattern early.',
      },
      {
        heading: 'What Scan Perks does',
        bullets: [
          'One stamp per customer per venue per day. A repeated scan the same day adds nothing.',
          'Stamps are only collected in the installed app. A phone camera pointed at the poster opens your venue page and does not add a stamp.',
          'A full card makes a reward QR that works once, so a screenshot does not give a second reward.',
          'Only your venue login can scan a reward QR, from the Scan Perks app signed in as your venue.',
        ],
      },
      {
        heading: 'What it does not do',
        body: 'The poster is a printed code. Assume someone can photograph it and scan the photo, and that one person can make a second account. The daily cap limits the damage to one stamp a day per account. The app does not know whether a customer bought anything; it knows who scanned today. So put the poster at the till, ask customers to scan after they pay, and compare your dashboard visits to your till sales every week.',
      },
    ],
    faqs: [
      {
        question: 'Can someone scan a photo of the QR code?',
        answer: 'Treat a printed poster as something that can be photographed. Scan Perks caps each customer at one stamp per venue per day, so a photo earns at most one stamp a day per account. Put the poster at the till rather than the window.',
      },
      {
        question: 'How do I know if staff are giving away stamps?',
        answer: 'Compare stamped visits in your dashboard to what the till sold, week to week. Rewards given should not be more than visits divided by your stamp count.',
      },
      {
        question: 'Can a customer redeem a reward twice?',
        answer: 'No. Each reward QR works once, and only your venue login can scan it.',
      },
      {
        question: 'Does a stamp prove a purchase?',
        answer: 'No. A Scan Perks stamp is a scan of your counter QR, not a till receipt. That is why the poster should be at the point of payment.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/paper-punch-card-vs-digital-stamp-card-coffee-shop/', label: 'Paper punch card vs digital stamp card' },
      { href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'How many stamps for a free coffee' },
      { href: '/how-it-works/', label: 'How the stamp works' },
    ],
  },

  {
    slug: 'do-loyalty-programs-work-for-small-cafes',
    title: 'Do Loyalty Programs Work for Small Cafes?',
    metaTitle: 'Do Loyalty Programs Work for Small Cafes? | Scan Perks',
    description: `Sometimes. A loyalty card helps cafes with many repeat buyers and costs little to try. Break-even sum and an 8-week test with your own numbers.`,
    keywords: ['do loyalty programs work for small cafes', 'are loyalty programs worth it coffee shop', 'does a stamp card increase repeat customers'],
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-28',
    answer: `Sometimes. A stamp card helps a cafe with nearby repeat buyers and little reason to pick you over the next place. It does little for a cafe that mostly serves visitors, or one whose regulars would come anyway. Scan Perks publishes no measured lift. Test it for eight weeks and count members, stamped visits, and rewards given.`,
    sections: [
      {
        heading: 'Do loyalty programs work for small cafes?',
        bullets: [
          'A neighbourhood with people who could buy coffee from you several times a week.',
          'Regulars who split their visits between you and a competitor.',
          'A menu where a free drink costs you little to make.',
        ],
      },
      {
        heading: 'When it tends not to',
        bullets: [
          'Most customers are tourists or one-off visitors.',
          'Your regulars already come daily and would not come more often.',
          'The reward is hard to reach. A card that takes months to fill is forgotten.',
        ],
        body: 'Owners disagree. In one r/Coffee_Shop thread, a UK cafe owner says they skipped paper cards because the card mostly gives a free drink to people who would have come back anyway. Customers in the same thread split between paper cards, Wallet cards and apps.',
        links: [{ href: 'https://www.reddit.com/r/Coffee_Shop/comments/1lwdxje/coffee_loyalty_programs_over_hyped/', label: 'The r/Coffee_Shop thread' }],
      },
      {
        heading: 'The break-even sum',
        body: 'Example numbers, use yours. A $4 coffee that costs $1 leaves $3 margin. A free coffee costs you $1. So one extra visit pays for three free coffees. If your card brings one extra visit for every three rewards you give, it breaks even before the monthly fee. The fee is the second thing to cover.',
      },
      {
        heading: 'An eight-week test',
        steps: [
          'Before you start, write down how many times your ten best regulars visit in a normal week.',
          'Launch one simple card: one reward, a stamp count that takes about 4 weeks for a regular.',
          'Each week, note members, stamped visits, and rewards given. The dashboard shows members and visits.',
          'After eight weeks, compare the same regulars’ visits to before. If they are the same, the card is a discount. If they are higher, count the extra visits against the rewards and the fee.',
        ],
      },
      {
        heading: 'What it costs to find out',
        body: `${p.trial} with ${p.noCard}, then ${p.starterPerMonth} for ${p.scans}. One venue per login. Stamps are collected in the free Scan Perks app, so some regulars will not join.`,
        links: [
          { href: '/blog/how-much-does-a-cafe-loyalty-program-cost/', label: 'What a cafe loyalty program costs' },
          { href: TRIAL_URL, label: 'Start free trial' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How long before I know if a cafe loyalty card works?',
        answer: 'Eight weeks is a fair first test if the card takes a regular about four weeks to fill. Compare your regulars’ weekly visits before and after.',
      },
      {
        question: 'Will a loyalty card just discount drinks I would have sold anyway?',
        answer: 'For regulars who already come daily, mostly yes. The card pays when it brings extra visits from people who split their coffee between you and others.',
      },
      {
        question: 'What should I measure?',
        answer: 'Members, stamped visits per member per month, and rewards given. Sign-ups alone do not tell you whether people come back.',
      },
      {
        question: 'Do I need software, or is paper enough?',
        answer: 'Paper is enough to test the idea if you have few regulars. Software helps when you want a visit list and want to stop reprinting.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'How many stamps for a free coffee' },
      { href: '/blog/how-to-start-a-coffee-shop-loyalty-program/', label: 'How to start a coffee shop loyalty program' },
      { href: '/tools/stamp-card-cost/', label: 'Stamp card cost calculator' },
    ],
  },

  {
    slug: 'loyalty-program-without-pos-integration',
    title: 'Loyalty Program Without POS Integration: What You Keep and Give Up',
    metaTitle: 'Loyalty Program Without POS Integration | Scan Perks',
    description: `A stamp card that runs beside your till, not inside it. What you keep, what you give up, and when a POS-native add-on is the better choice.`,
    keywords: ['loyalty program without pos integration', 'loyalty app no pos', 'stamp card no pos required', 'loyalty program that works with any pos'],
    publishedAt: '2026-11-28',
    answer: `A loyalty program without POS integration is a stamp card that runs beside your till. You keep your POS and card processor as they are, and the customer earns the stamp by scanning a QR, not from the sale. Scan Perks works this way: one counter QR, ${p.starterPerMonth} after a ${p.trial}. You give up automatic stamping from the sale.`,
    sections: [
      {
        heading: 'What you keep',
        bullets: [
          'Your POS, your card processor and your payment fees. Nothing to migrate.',
          'The way staff already take payment. The loyalty step comes after.',
          'Freedom to change POS later without rebuilding your loyalty card.',
        ],
      },
      {
        heading: 'What you give up',
        bullets: [
          'Automatic stamps or points from the sale. Customers scan the poster themselves.',
          'Rules by spend or by item. The stamp is one per customer per venue per day.',
          'Refunds that reverse a stamp. The scan has no link to the receipt.',
        ],
      },
      {
        heading: 'When a POS-native add-on is better',
        body: `If every payment already goes through Square and you want points that follow spend, Square Loyalty is the least extra work. It is included in Square Plus at ${p.squarePerMonthLocation} (checked ${p.checkedOn}). If you use another till, or want one tool for a cafe and a bar, a stamp card beside the till is simpler.`,
        links: [{ href: '/square-loyalty-alternative/', label: 'Square Loyalty alternative' }],
      },
      {
        heading: 'Side by side',
        table: {
          headers: ['You want', 'Inside the POS', 'Beside the till (Scan Perks)'],
          rows: [
            ['Stamp from the sale automatically', 'Yes, if the POS supports it', 'No, customer scans a QR'],
            ['Works if you change POS', 'No, tied to that POS', 'Yes'],
            ['Setup', 'Depends on the POS', 'About 5 minutes'],
            ['Rules by spend or item', 'Often', `No, ${p.stampsInInstalledApp}`],
            ['Cost', 'Depends on the POS plan', `${p.starterPerMonth} or ${p.growthPerMonth}`],
          ],
        },
      },
      {
        heading: 'How it runs at the till',
        steps: [
          'Create your counter QR at app.scan-perks.com. The trial starts then.',
          'Print the poster and stand it beside the card reader.',
          'After payment, staff say: “Open Scan Perks, tap Scan, point it at this.”',
          'When a card is full, the customer shows a reward QR and you scan it from the Scan Perks app signed in as your venue.',
        ],
        links: [
          { href: '/qr-code-loyalty-program/', label: 'QR code loyalty program' },
          { href: TRIAL_URL, label: 'Start free trial' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Scan Perks work with my POS?',
        answer: 'It does not connect to any POS, so it works beside whichever till you use. It does not read your sales.',
      },
      {
        question: 'Can I stop people claiming stamps without buying anything?',
        answer: 'Not by software. The stamp is a scan of your poster, not a receipt. Keep the poster at the till and ask customers to scan after they pay. See the guide on fake stamps.',
      },
      {
        question: 'Is a no-POS loyalty program cheaper?',
        answer: `Not always. Scan Perks is ${p.starterPerMonth}. A POS add-on can cost more or less, depending on the plan. Compare against what your POS lists.`,
      },
      {
        question: 'Can I use it for a bar, a pub or a bakery too?',
        answer: 'Yes. It is a stamp card with one reward, so any counter where people pay in person can use it.',
      },
    ],
    clusterPage: { href: '/qr-code-loyalty-program/', label: 'QR Code Loyalty Program', anchor: 'QR code loyalty program on Scan Perks' },
    relatedLinks: [
      { href: '/blog/best-coffee-loyalty-programs/', label: 'Five coffee loyalty tools compared' },
      { href: '/blog/stop-fake-stamps-stamp-card-fraud/', label: 'How to stop fake stamps' },
      { href: '/pricing/', label: 'Pricing' },
    ],
  },

  {
    slug: 'stamp-card-terms-and-conditions-template',
    title: 'Stamp Card Terms and Conditions Template for a Cafe or Pub',
    metaTitle: 'Stamp Card Terms and Conditions Template | Scan Perks',
    description: `A copy-and-edit terms template for a stamp card: earning, reward, expiry, changes, misuse. Notes for Scan Perks users. Not legal advice.`,
    keywords: ['loyalty card terms and conditions template', 'stamp card terms and conditions', 'cafe loyalty card terms', 'loyalty program rules template'],
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-28',
    answer: `A stamp card needs eight short rules in writing: who runs it, what earns a stamp, how many stamps per visit, the reward, expiry, changes, misuse, and who to ask. Copy the template below and replace the brackets. This is a starting point, not legal advice. Consumer and promotion rules differ by country.`,
    sections: [
      {
        heading: 'What should stamp card terms and conditions include?',
        body: 'Replace everything in square brackets. Delete any line you do not use.',
        steps: [
          '[Shop name] Stamp Card is run by [business name], [address]. Questions: [email or phone].',
          'You collect one stamp per visit when you scan our QR code at the counter. [One stamp per customer per day.]',
          'Stamps are for in-person purchases. [Delivery and online orders do not earn stamps.]',
          '[8] stamps earn [one coffee of your choice up to a regular size]. A reward has no cash value and cannot be exchanged for cash.',
          '[Stamps do not expire.] OR [Stamps expire after 12 months without a visit.] A reward expires [30] days after it is earned.',
          'The card is personal and cannot be sold or transferred.',
          'We may change the reward or these terms. We will give [14] days notice at the counter and on [website or social page]. Stamps already earned will still count.',
          'We may remove stamps or rewards given by mistake or by misuse, such as scanning without a visit.',
        ],
      },
      {
        heading: 'Four choices to make before you publish',
        bullets: [
          'What earns a stamp: any purchase, or a qualifying drink. “Any purchase” is the easier rule for staff to apply.',
          'Whether the free drink earns a stamp. Most cafes say no.',
          'What the free drink includes: which drinks, which size, and whether extras cost extra.',
          'Expiry. Pick one rule, write it down, and apply it the same way every time.',
        ],
      },
      {
        heading: 'If you run it on Scan Perks',
        body: `Match your terms to how the app works. Stamps are collected in the installed Scan Perks app, one per customer per venue per day. A full card makes a single-use reward QR that your venue login scans. A reward is stored with an expiry date in the app, so write your reward expiry line to match what the app shows. Prices and plans are on the pricing page; the terms are about your customers, not your subscription.`,
        links: [{ href: '/how-it-works/', label: 'How the stamp and reward QR work' }],
      },
      {
        heading: 'Where to put it',
        body: 'Print the short version on the counter sign or card and keep the full version on your website or at the till. Give staff the same wording so a regular gets the same answer from everyone.',
        links: [{ href: '/tools/printable-stamp-card/', label: 'Print a free stamp card' }],
      },
    ],
    faqs: [
      {
        question: 'Do I need terms and conditions for a loyalty stamp card?',
        answer: 'It is a good idea. Written rules settle disputes at the counter. Whether they are legally required depends on your country, so ask a local adviser to check your final version.',
      },
      {
        question: 'Should loyalty stamps expire?',
        answer: 'It is your choice. Stamps that never expire are simplest to explain. An expiry such as 12 months without a visit keeps old balances from piling up. State whichever you choose.',
      },
      {
        question: 'What if I change the stamp count later?',
        answer: 'Give notice, and let part-filled cards keep the stamps they have. Changing the rule without notice is the quickest way to lose a regular.',
      },
      {
        question: 'Is this template legal advice?',
        answer: 'No. It is a starting point. Promotion, consumer and privacy rules differ by country and state.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'How many stamps for a free coffee' },
      { href: '/blog/stop-fake-stamps-stamp-card-fraud/', label: 'How to stop fake stamps' },
      { href: '/privacy/', label: 'Scan Perks privacy page' },
    ],
  },

  {
    slug: 'bubble-tea-shop-loyalty-card-ideas',
    title: 'Bubble Tea Shop Loyalty Card Ideas and Stamp Rules',
    metaTitle: 'Bubble Tea Shop Loyalty Card Ideas & Stamp Rules',
    description: `Stamp rules that fit bubble tea queues and group orders: visits not drinks, reward ideas, and a counter script. QR stamp card from ${p.starterPerMo} after a ${p.trialShort}.`,
    keywords: ['bubble tea loyalty card', 'bubble tea shop loyalty program', 'boba shop loyalty card ideas'],
    publishedAt: '2026-11-28',
    answer: `For a bubble tea shop, choose one stamp rule your team can say in one breath, and decide what a group order earns before you launch. Scan Perks gives one stamp per customer per venue per day, so it counts visits, not drinks. That suits a shop where a friend pays for five cups: each person who scans on their own phone gets their own stamp. ${p.starterPerMonth} after a ${p.trial}.`,
    sections: [
      {
        heading: 'Visits or drinks',
        body: 'Some shops give a stamp per drink, which rewards group orders. Others give one per visit, which ties the reward to coming back on another day. A stamp per drink lets one big order fill a card. A stamp per visit does not. Scan Perks works per visit, one stamp per customer per day.',
      },
      {
        heading: 'What a group order earns',
        table: {
          headers: ['Situation', 'Stamps in Scan Perks'],
          rows: [
            ['One customer pays for five drinks and scans', 'One stamp'],
            ['Five friends each scan on their own phone', 'One stamp each'],
            ['Same customer scans twice in a day', 'One stamp'],
            ['Customer comes back the next day', 'A second stamp'],
          ],
        },
      },
      {
        heading: 'Reward ideas for a drinks shop',
        bullets: [
          'A free regular drink. Simple, and the cost is the ingredients.',
          'A free topping or a size upgrade. Less cost than a full drink, and easy to explain.',
          'A reward for the quiet part of the day: say it in the reward text.',
          'Pick one reward for the card. A second offer can run on the counter sign instead.',
        ],
      },
      {
        heading: 'Choose the stamp count from your rush',
        body: 'A student customer who comes three times a week reaches 8 stamps in about 2.7 weeks. A weekend visitor who comes once a fortnight takes 16 weeks. Pick a count the typical regular can finish in about six weeks or less.',
        links: [{ href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'Weeks-to-reward table' }],
      },
      {
        heading: 'Do not slow the queue',
        steps: [
          'Put the QR where people wait as well as where they pay.',
          'Ask after payment: “Scan for a stamp toward a free drink.”',
          'In a rush, skip the ask and let the poster do the work.',
          'Say once that the app is free and the camera alone does not add a stamp.',
        ],
        links: [{ href: TRIAL_URL, label: 'Start free trial' }],
      },
    ],
    faqs: [
      {
        question: 'Can a bubble tea shop give a stamp per cup?',
        answer: 'Not in Scan Perks. It gives one stamp per customer per venue per day. If you want a stamp per cup, you need a tool with that rule.',
      },
      {
        question: 'Do bubble tea customers need to download an app?',
        answer: 'For Scan Perks, yes. It is the free Scan Perks app on iPhone or Android. A camera pointed at the QR opens your venue page with the install link.',
      },
      {
        question: 'How many stamps should a bubble tea card have?',
        answer: 'Eight is a reasonable start. For regulars who come three times a week it takes under three weeks. If most of your customers visit once a fortnight, use fewer.',
      },
      {
        question: 'Can I run it for more than one shop?',
        answer: `Each login covers ${p.oneVenuePerLogin}. A second shop needs its own login.`,
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-to-get-customers-to-join-your-cafe-loyalty-program/', label: 'How to get customers to join' },
      { href: '/blog/coffee-shop-loyalty-reward-ideas/', label: 'Loyalty reward ideas' },
      { href: '/pricing/', label: 'Pricing' },
    ],
  },

  {
    slug: 'how-to-get-customers-to-join-your-cafe-loyalty-program',
    title: 'How to Get Customers to Join Your Cafe Loyalty Program',
    metaTitle: 'How to Get Customers to Join Your Cafe Loyalty Program',
    description: `One line to say at the till, where to put the QR, and how to answer “I don’t want another app.” Practical scripts for a stamp card in a free app.`,
    keywords: ['how to get customers to join loyalty program', 'cafe loyalty program sign up', 'get customers to use loyalty app'],
    publishedAt: '2026-11-28',
    answer: `Ask every new customer at the till, after payment, in one sentence that names the reward: “Scan this for a stamp, eighth coffee is free.” Put the QR where people look while paying, not by the door. Give someone the job of asking. Be honest that the app is free and that the camera alone does not add a stamp, because the first scan is where people drop off.`,
    sections: [
      {
        heading: 'The one-line ask',
        body: 'Name the reward, name the effort, end on a yes or no.',
        bullets: [
          'New customer: “Want a free coffee on the eighth? Scan this and open the Scan Perks app, it’s free.”',
          'Regular who is not on yet: “You’re in here enough that you should be getting free ones. Takes a minute, I’ll show you.”',
          'Someone says no: “No problem, thanks for coming in.” Stop there.',
        ],
      },
      {
        heading: 'Where to put the QR',
        body: 'At the till, at eye level, next to the card reader. A poster by the door is where people are already leaving. If you have a queue, a second poster where they wait helps.',
        links: [{ href: '/tools/scan-for-stamps/', label: 'Print a Scan for Stamps poster' }],
      },
      {
        heading: 'Give the ask an owner',
        body: 'Pick who asks and when: whoever runs the till, after payment, for every customer they do not recognise. “We should mention it” fades in a week. A named person and a fixed moment lasts.',
      },
      {
        heading: 'Be straight about the app',
        body: `Scan Perks stamps are collected in the installed Scan Perks app. A phone camera opens your venue page with an install link but does not add a stamp. Say that once, plainly, so the first visit is not a surprise. Some customers will not install an app; accept that and do not push.`,
      },
      {
        heading: 'Check it is working',
        steps: [
          'Open the dashboard weekly and note the number of members.',
          'Compare it to the number of regulars you could name on day one.',
          'If sign-ups stall, change the line you say or move the poster, one at a time.',
        ],
        links: [{ href: TRIAL_URL, label: 'Start free trial' }],
      },
    ],
    faqs: [
      {
        question: 'What should staff say to get customers to join?',
        answer: 'Name the reward and the effort in one sentence, after payment: “Scan this for a stamp, the eighth coffee is free.” Do not say “loyalty program.”',
      },
      {
        question: 'Should I push customers who say no?',
        answer: 'No. Say “No problem” and move on. A pushed customer is worth less than the sign-up.',
      },
      {
        question: 'How do I get regulars on a new card?',
        answer: 'Tell them they have been coming in long enough to be earning. Consider telling them the launch date so they start together.',
      },
      {
        question: 'Do I need a poster?',
        answer: 'Yes. The counter QR is the stamp. Print it from your dashboard and put it at the till.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-to-start-a-coffee-shop-loyalty-program/', label: 'How to start a coffee shop loyalty program' },
      { href: '/tools/scan-for-stamps/', label: 'Scan for Stamps poster' },
      { href: '/blog/do-loyalty-programs-work-for-small-cafes/', label: 'Do loyalty programs work for small cafes?' },
    ],
  },

  {
    slug: 'coffee-cart-loyalty-card',
    title: 'Loyalty Card for a Coffee Cart or Window Counter',
    metaTitle: 'Loyalty Card for a Coffee Cart or Coffee Truck',
    description: `Running a coffee cart? How a QR stamp card works from a window: poster spot, scan after payment, one venue per login. From ${p.starterPerMo}.`,
    keywords: ['coffee cart rewards', 'coffee cart loyalty card', 'coffee truck loyalty program', 'mobile coffee loyalty'],
    publishedAt: '2026-11-28',
    answer: `A coffee cart can run a stamp card from a single QR on the window: customers scan it in the Scan Perks app after they pay and keep a stamp toward your reward. It needs no POS and no tablet. Each login covers ${p.oneVenuePerLogin}, so a second cart needs its own login. ${p.starterPerMonth} after a ${p.trial}.`,
    sections: [
      {
        heading: 'Why a cart is different from a cafe',
        bullets: [
          'The line moves fast and staff have their hands full.',
          'There is no counter to stand a poster on.',
          'The customer is holding a cup and a phone.',
          'Weather and signal can get in the way.',
        ],
      },
      {
        heading: 'Set it up',
        steps: [
          'Create your QR at app.scan-perks.com and set the stamp rule and reward.',
          'Print the poster in a weather-proof sleeve, or laminate it.',
          'Fix it to the window or an A-frame at head height.',
          'Say after payment: “Scan for a stamp while I make that.”',
        ],
      },
      {
        heading: 'Test it where you trade',
        body: 'Scan your own poster at your usual pitch before you rely on it, in case signal is weak. If you move between pitches, test each one once.',
      },
      {
        heading: 'Plan limits for a cart',
        body: `One stamp per customer per venue per day, so a cart that sells 40 coffees a day stamps at most 40 people a day. Starter covers ${p.scans}, about 16 stamped visits a day over 30 days. A busy cart needs Growth, ${p.growthPerMonth} for ${p.unlimitedScans}.`,
        links: [{ href: '/pricing/', label: 'Pricing' }],
      },
      {
        heading: 'Stamp count for a cart',
        body: 'Carts get regulars who come most workdays. Eight stamps can be done in under two weeks at five visits a week. Consider a higher count, or a better reward, if cost matters.',
        links: [{ href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'Weeks-to-reward table' }],
      },
    ],
    faqs: [
      {
        question: 'Do I need a tablet or a POS for a coffee cart loyalty card?',
        answer: 'No. The poster is the stamp point. Customers scan it in their own phone; you do not connect to a till.',
      },
      {
        question: 'Can one account cover two carts?',
        answer: `No. ${p.oneVenuePerLoginCap}. A second cart needs its own login; check the pricing page for what that costs.`,
      },
      {
        question: 'Do customers have to install an app at a coffee cart?',
        answer: 'For Scan Perks, yes. It is the free Scan Perks app on iPhone or Android. The camera alone opens your venue page but does not add a stamp.',
      },
      {
        question: 'What if there is no signal at my pitch?',
        answer: 'Test the scan at your usual pitch before you rely on it. If it fails there, a paper card may be the safer choice for that spot.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/tools/printable-stamp-card/', label: 'Free printable stamp card' },
      { href: '/blog/how-to-get-customers-to-join-your-cafe-loyalty-program/', label: 'How to get customers to join' },
      { href: '/loyalty-program-for-food-trucks/', label: 'Loyalty program for food trucks' },
    ],
  },

  {
    slug: 'coffee-shop-loyalty-reward-ideas',
    title: 'Coffee Shop Loyalty Reward Ideas Beyond a Free Drink',
    metaTitle: 'Coffee Shop Loyalty Reward Ideas Beyond a Free Drink',
    description: `Eight reward ideas for a coffee shop stamp card, from a free drink to a bag of beans, with what each costs you. Example numbers only.`,
    keywords: ['coffee shop loyalty reward ideas', 'coffee loyalty card rewards', 'what to give on a loyalty card'],
    publishedAt: '2026-11-28',
    answer: `The best coffee shop loyalty reward is one that costs you little to make and is clear to a regular: a free drink, a pastry, a size upgrade or a bag of beans. Count the cost of making it, not the menu price. A free coffee that costs $1 to make is cheaper to give than a $4 discount on a sandwich. Pick one reward per card and write it as one sentence.`,
    sections: [
      {
        heading: 'Eight rewards and what they cost',
        body: 'Example numbers. Replace each with your own.',
        table: {
          headers: ['Reward', 'Menu price', 'Cost to you', 'Note'],
          rows: [
            ['Free regular coffee', '$4.00', '$1.00', 'Clear and familiar'],
            ['Free pastry', '$3.50', '$1.20', 'Moves stock at close'],
            ['Size upgrade', '$0.80', '$0.20', 'Cheap, but weak on its own'],
            ['Any drink up to a set price', '$5.00', '$1.30', 'Say the cap on the card'],
            ['Bag of beans after more stamps', '$14.00', '$7.00', 'For long cards only'],
            ['Free drink for a friend', '$4.00', '$1.00', 'Brings in a new customer'],
            ['Reusable cup', '$12.00', '$6.00', 'Stays in their hands'],
            ['First taste of a seasonal drink', '$4.50', '$1.20', 'Costs little and feels exclusive'],
          ],
        },
      },
      {
        heading: 'Rules for choosing',
        bullets: [
          'Name the drink and the size on the card. “A free drink” turns into your most expensive one.',
          'Say what extras cost. Oat milk and shots are usually extra.',
          'Match the reward to the length of the card: a small reward for 6 stamps, a bigger one for 10.',
          'Keep it to one reward per card so staff can say it in one sentence.',
        ],
      },
      {
        heading: 'Check the numbers',
        body: 'The free reward costs you the cost column, not the menu price. A card for the $1.00 coffee at 8 stamps gives away about 3% of spend. A card for the bag of beans at 12 stamps gives away $7.00 against about $48 of spend, roughly 15%, so only run it if the margin supports that.',
        links: [{ href: '/tools/stamp-card-cost/', label: 'Stamp card cost calculator' }],
      },
      {
        heading: 'Set the reward in Scan Perks',
        body: `You enter the stamp count and the reward text at app.scan-perks.com. A full card gives the customer a single-use reward QR in the app, and you scan it from the Scan Perks app signed in as your venue. ${p.trial} with ${p.noCard}, then ${p.starterPerMonth}.`,
        links: [{ href: TRIAL_URL, label: 'Start free trial' }],
      },
    ],
    faqs: [
      {
        question: 'What is the best reward for a coffee shop loyalty card?',
        answer: 'A free regular drink, because it costs you the ingredients and every regular understands it. Use a bigger reward only on a longer card.',
      },
      {
        question: 'Should a loyalty reward be a discount or a free item?',
        answer: 'A free item costs you what it takes to make. A discount costs the full price you gave up. A free item usually costs less and feels more generous.',
      },
      {
        question: 'Can I offer two rewards on one card?',
        answer: 'Pick one reward per card. Two offers on the same card are harder for staff to explain. Run a second offer on the counter sign if you want one.',
      },
      {
        question: 'How do I stop the reward costing too much?',
        answer: 'Cap it in writing: a set drink, a size, and extras at normal price. Then check the cost against the spend needed to earn it.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'How many stamps for a free coffee' },
      { href: '/blog/how-much-does-a-cafe-loyalty-program-cost/', label: 'What a cafe loyalty program costs' },
      { href: '/coffee-shop-loyalty-programs/', label: 'Coffee shop loyalty programs' },
    ],
  },
  {
    slug: 'what-is-a-digital-stamp-card',
    title: 'What Is a Digital Stamp Card? How It Works for Cafes and Bars',
    metaTitle: 'What Is a Digital Stamp Card? How It Works | Scan Perks',
    description: `A digital stamp card is a loyalty card kept on a phone. How a counter QR adds stamps, what it replaces, and what it costs a venue. Scan Perks from ${p.starterPerMo}.`,
    keywords: ['what is a digital stamp card', 'digital stamp card meaning', 'how does a digital stamp card work', 'digital loyalty stamp card'],
    publishedAt: '2026-11-28',
    answer: `A digital stamp card is a loyalty card that lives on the customer's phone instead of in their wallet. Each visit adds one stamp, and a full card earns a reward the venue sets. With Scan Perks the venue prints one counter QR and customers scan it in the free app. Plans start at ${p.starterPerMonth} after a ${p.trial} with ${p.noCard}.`,
    sections: [
      {
        heading: 'What a digital stamp card is',
        body: 'It is the paper punch card, moved to the phone. The rule stays the same: a set number of visits earns one reward, such as 8 stamps for a free coffee. What changes is where the card is kept and who can see it. The customer cannot lose it, and the venue sees members and visits.',
      },
      {
        heading: 'How a digital stamp card works with Scan Perks',
        steps: [
          `The owner sets a stamp rule and a reward at app.scan-perks.com, then taps Create my QR. The ${p.trial} starts, with ${p.noCard}.`,
          'The owner prints the QR and puts it by the till or on the bar.',
          'The customer installs the free Scan Perks app once, taps Scan, and points the camera at the QR.',
          `One stamp lands on that venue's card. ${p.stampsInInstalledAppCap}, and a customer earns at most one stamp per venue per day.`,
          'When the card is full, the app shows a single-use reward QR. Staff scan it from the Scan Perks app signed in as the venue.',
        ],
        links: [{ href: '/how-it-works/', label: 'How the counter QR works' }],
      },
      {
        heading: 'Digital stamp card, paper punch card, and points',
        table: {
          headers: ['', 'Digital stamp card', 'Paper punch card', 'Points program'],
          rows: [
            ['What it counts', 'Visits', 'Visits', 'Spend'],
            ['Where it lives', 'Customer phone', 'Customer wallet', 'App or account'],
            ['Lost card', 'Stamps stay in the app', 'Stamps lost', 'Balance stays'],
            ['Visit list for the owner', 'Yes', 'No', 'Yes'],
            ['Customer must install an app', 'Yes, for Scan Perks', 'No', 'Usually yes'],
          ],
        },
        links: [
          { href: '/blog/paper-punch-card-vs-digital-stamp-card-coffee-shop/', label: 'Paper vs digital: which wins for a coffee shop' },
          { href: '/blog/qr-code-vs-punch-cards/', label: 'Points vs punch card vs QR loyalty' },
        ],
      },
      {
        heading: 'What a digital stamp card costs',
        body: `Scan Perks Starter is ${p.starterPerMonth} for ${p.scans}. Growth is ${p.growthPerMonth} for ${p.unlimitedScans}. ${p.oneVenuePerLoginCap}. The free drinks you give as rewards are a separate cost; the cost guide works through an example.`,
        links: [
          { href: '/pricing/', label: 'Pricing' },
          { href: '/blog/how-much-does-a-cafe-loyalty-program-cost/', label: 'What a cafe loyalty program costs' },
        ],
      },
      {
        heading: 'What a digital stamp card does not do',
        bullets: [
          'It does not take payment or connect to your POS. The stamp comes from the customer’s scan, not from the sale.',
          'The browser and the phone camera app do not add a stamp. The scan has to happen inside the Scan Perks app.',
          'It is not a points balance. Scan Perks counts visits, one stamp per customer per day.',
        ],
        links: [{ href: '/blog/loyalty-program-without-pos-integration/', label: 'Loyalty program without POS integration' }],
      },
    ],
    faqs: [
      {
        question: 'Is a digital stamp card the same as a loyalty app?',
        answer: 'A digital stamp card is one kind of loyalty program, the visit-counting kind. A loyalty app is the software that holds it. Scan Perks is a stamp card: customers use the free Scan Perks app, and the venue runs the program from a web dashboard.',
      },
      {
        question: 'Do customers need to download an app for a digital stamp card?',
        answer: 'For Scan Perks, yes. Stamps are collected in the free Scan Perks app on iPhone or Android. Some other tools use a Wallet pass instead, which needs no extra app.',
      },
      {
        question: 'How much does a digital stamp card cost a small business?',
        answer: `For one venue, Scan Perks Starter is ${p.starterPerMonth} and Growth is ${p.growthPerMonth}, after a ${p.trial} with ${p.noCard}. Reward costs come on top.`,
      },
      {
        question: 'Can a digital stamp card work without a POS?',
        answer: 'Yes. Scan Perks runs beside the till. You print a QR, customers scan it in the app, and nothing connects to your POS or card reader.',
      },
    ],
    clusterPage: { href: '/cafe-loyalty-app/', label: 'Cafe Loyalty App', anchor: 'cafe loyalty app on Scan Perks' },
    relatedLinks: [
      { href: '/blog/how-many-stamps-for-a-free-coffee/', label: 'How many stamps for a free coffee' },
      { href: '/blog/stop-fake-stamps-stamp-card-fraud/', label: 'How to stop fake stamps' },
      { href: '/qr-code-loyalty-program/', label: 'QR code loyalty program' },
    ],
  },
];
