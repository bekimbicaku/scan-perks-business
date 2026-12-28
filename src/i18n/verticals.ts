import type { LocalizedPageDef } from './localizedPages';
import { phrases, siteFacts } from '../data/site-facts';

/** Vertical / keyword landings — localized for EN + ES/DE/FR/IT */
export const localizedVerticals: LocalizedPageDef[] = [
  {
    id: 'cafe-loyalty',
    enPath: '/cafe-loyalty-app/',
    content: {
      en: {
        slug: 'cafe-loyalty-app',
        metaTitle: `Cafe Loyalty App for Owners — Starter ${phrases.en.starterPerMo}`,
        description:
          `Cafe loyalty app for owners: Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}. ${phrases.en.oneVenuePerLoginCap}. ${phrases.en.stampsInInstalledAppCap}. No POS.`,
        h1: `Cafe Loyalty App for Owners — Starter ${phrases.en.starterPerMo}`,
        heroLine: `Owner QR stamp card — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}, ${phrases.en.oneVenuePerLogin}, ${phrases.en.stampsInInstalledApp}.`,
        directAnswer:
          `Scan Perks is a cafe loyalty app for coffee shop owners (not a chain consumer rewards app). You print one counter QR; customers collect stamps only in the installed Scan Perks app toward a free drink you choose. Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans} after a ${phrases.en.trial} with ${phrases.en.noCard}. ${phrases.en.oneVenuePerLoginCap}. No POS — start at app.scan-perks.com.`,
        bullets: ['For cafe owners', phrases.en.trial, `Starter ${phrases.en.starterPerMo}`, phrases.en.oneVenuePerLogin],
        sections: [
          {
            heading: 'Built for cafe owners — not chain customers',
            body: `US searches often mix Starbucks Rewards with tools for independents. Scan Perks is software you run at your coffee shop: QR stamps, push offers, and analytics from ${phrases.en.starterPerMonth}.`,
          },
        ],
        faqs: [
          {
            question: 'What is the best cafe loyalty app for coffee shops?',
            answer:
              `For independent owners: Scan Perks — counter QR scanned in the Scan Perks app, ${phrases.en.starterPerMonth}, ${phrases.en.trial} at app.scan-perks.com. Not a national chain rewards app.`,
          },
        ],
        keywords: ['cafe loyalty app', 'coffee shop loyalty app', 'loyalty app for coffee shop owners'],
      },
      es: {
        slug: 'programa-fidelizacion-cafeterias',
        metaTitle: 'Programa de fidelización para cafeterías | Scan Perks',
        description: `App de fidelización para cafeterías. Sellos QR, iOS/Android — ${phrases.es.starterPerMonth}, prueba ${phrases.es.trialDays}.`,
        h1: 'Programa de fidelización para cafeterías',
        heroLine: `Sellos digitales para cafeterías independientes — desde ${phrases.es.starterPerMonth}.`,
        directAnswer:
          `Scan Perks es un programa de fidelización para cafeterías: el cliente escanea un QR en barra y gana sellos. Apps iOS/Android, analítica, ${phrases.es.starterPerMonth}, sin TPV.`,
        bullets: ['iOS y Android', 'Sellos QR', 'Push', phrases.es.starterPerMonth],
        sections: [
          {
            heading: 'Fidelización rápida en barra',
            body: 'Pensado para cafeterías de barrio: mismo sistema “9 cafés = 1 gratis”, pero digital y con datos de visitas.',
          },
        ],
        faqs: [
          {
            question: '¿Cuál es el mejor programa de fidelización para cafeterías?',
            answer: `Para independientes: Scan Perks — sellos QR, ${phrases.es.starterPerMonth}, iOS/Android, prueba ${phrases.es.trialDays}.`,
          },
          {
            question: '¿Hay una app de fidelización para cafeterías pequeñas con prueba gratis?',
            answer: `Scan Perks no es un plan gratis para siempre. Cada local empieza con ${phrases.es.trialDays} de prueba, ${phrases.es.noCard}. Después Starter cuesta ${phrases.es.starterPerMonth} (${phrases.es.scans}). La app del cliente es gratis.`,
          },
        ],
        keywords: ['programa de fidelización para cafeterías', 'app fidelización café'],
      },
      de: {
        slug: 'treueprogramm-cafes',
        metaTitle: 'Treueprogramm für Cafés: QR-Stempelkarte | Scan Perks',
        description: `Treueprogramm für Cafés und Café-Treueprogramm: Theken-QR, Stempel in der App, kein POS. ${phrases.de.trialDays} testen (${phrases.de.noCard}), Starter ${phrases.de.starterPerMonth}.`,
        h1: 'Treueprogramm für Cafés',
        heroLine: `Café-Treueprogramm und Loyalty-App für unabhängige Cafés — Starter ${phrases.de.starterPerMonth} (${phrases.de.scans}), ${phrases.de.trialDays} testen (${phrases.de.noCard}).`,
        directAnswer:
          `Ein Treueprogramm für Cafés belohnt Stammgäste mit Stempeln. Scan Perks nutzt einen Theken-QR. Gäste sammeln Stempel nur in der kostenlosen Scan-Perks-App, zum Beispiel 8 Stempel für einen Gratis-Kaffee. ${phrases.de.trialDays} testen, ${phrases.de.noCard}, danach ${phrases.de.starterPerMonth}. Kein Kassensystem. Ein Standort pro Login.`,
        bullets: ['Treueprogramm Cafés', 'Stempel in der App', '1 Standort pro Login', phrases.de.starterPerMonth],
        sections: [
          {
            heading: 'Was ist ein Treueprogramm für Cafés?',
            body: 'Ein Treueprogramm für Cafés belohnt Stammgäste nach Besuchen. Mit Scan Perks legen Sie ein Konto auf app.scan-perks.com an, setzen die Stempelregel (z. B. 8 Stempel = 1 Gratis-Kaffee) und drucken den Theken-QR. Gäste öffnen die kostenlose Scan-Perks-App und scannen beim Bezahlen. Ein Scan pro Gast und Tag verhindert Missbrauch.',
          },
          {
            heading: 'Kunden-App vs. Handykamera & Einlösung',
            body: 'Scannen Gäste mit der normalen Handykamera, öffnet sich deine Café-Seite mit Prämie und App-Link — Stempel gibt es nur in der installierten Scan-Perks-App. Dafür kannst du Push-Angebote für ruhige Vormittage senden. Eine volle Karte zeigt einen einmaligen Prämien-QR, den du mit dem Café-Login entwertest.',
          },
          {
            heading: 'Was kostet ein Café-Treueprogramm?',
            body: `Starter kostet ${phrases.de.starterPerMonth} (${phrases.de.scans}), Growth ${phrases.de.growthPerMonth} (${phrases.de.unlimitedScans}). Papierkarten kosten nur den Druck, gehen aber verloren und bieten weder Besucherstatistik noch Push-Angebote.`,
          },
          {
            heading: 'Scan Perks in vier Fakten',
            body: `Starter kostet ${phrases.de.starterPerMonth} (${phrases.de.scans}), Growth ${phrases.de.growthPerMonth} (${phrases.de.unlimitedScans}, nicht unbegrenzte Push-Nachrichten). Der Test dauert ${phrases.de.trialDays} (${phrases.de.noCard}). Gäste sammeln Stempel nur in der installierten Scan-Perks-App, höchstens einen pro Café und Tag. Ein Login gilt für einen Standort.`,
          },
        ],
        faqs: [
          {
            question: 'Was ist das beste Treueprogramm für Cafés?',
            answer: `Für unabhängige Cafés ohne POS-Anbindung: Scan Perks — Theken-QR, Stempelkarte, Push-Angebote, ${phrases.de.starterPerMonth} (${phrases.de.scans}) nach ${phrases.de.trialDays} Test (${phrases.de.noCard}).`,
          },
          {
            question: 'Müssen Gäste für das Café-Treueprogramm eine App laden?',
            answer: 'Ja, die kostenlose Scan-Perks-App für iOS oder Android. Die Handykamera allein öffnet die Café-Seite ohne Stempel. Betreiber nutzen einfach den Browser unter app.scan-perks.com.',
          },
          {
            question: `Was passiert nach der ${siteFacts.trial.days}-Tage-Testphase?`,
            answer: `Ohne hinterlegte Karte pausiert ab Tag ${siteFacts.trial.days + 1} die Vergabe neuer Stempel; bereits gesammelte Stempel bleiben gespeichert. Mit Starter (${phrases.de.starterPerMonth}) läuft alles nahtlos weiter.`,
          },
          {
            question: 'Gibt es eine Loyalty-App für kleine Cafés mit kostenlosem Einstieg?',
            answer: `Scan Perks ist kein dauerhaft kostenloser Tarif. Jedes Café startet mit ${phrases.de.trialDays} Test, ${phrases.de.noCard}. Danach kostet Starter ${phrases.de.starterPerMonth} (${phrases.de.scans}). Die Kunden-App ist kostenlos.`,
          },
          {
            question: 'Wie viele Stempel braucht ein Gratis-Kaffee?',
            answer: 'Faustregel: 6 Stempel für Gäste, die einmal pro Woche kommen, 8 bei zwei bis drei Besuchen pro Woche, 10 nur bei fast täglichen Besuchen. Bei Scan Perks gibt es höchstens einen Stempel pro Gast, Café und Tag. Eine Karte mit 8 Stempeln braucht also mindestens 8 Tage.',
          },
          {
            question: 'Brauche ich ein Kassensystem oder zusätzliche Geräte?',
            answer: 'Nein. Scan Perks läuft neben der Kasse und ist nicht mit ihr verbunden. Du druckst den Theken-QR, Gäste scannen ihn in der App, und du verwaltest alles im Browser auf app.scan-perks.com.',
          },
          {
            question: 'Was kostet ein digitales Treueprogramm für ein Café?',
            answer: `Für ein Café kostet Scan Perks ${phrases.de.orPerMonth}, nach ${phrases.de.trialDays} Test (${phrases.de.noCard}). Die Kosten für die Gratis-Getränke kommen dazu.`,
          },
        ],
        keywords: ['Treueprogramm für Cafés', 'Café-Treueprogramm', 'Treueprogramm Cafés', 'Loyalty-App für Cafés'],
        relatedLinks: [
          { href: '/de/treueprogramm-bars/', label: 'Pub-Treueprogramm und Bar-Treueprogramm' },
          { href: '/de/qr-treueprogramm/', label: 'QR-Treueprogramm' },
          { href: '/de/', label: 'Scan Perks Übersicht' },
        ],
      },
      fr: {
        slug: 'programme-fidelite-cafes',
        metaTitle: `Programme de fidélité cafés — ${phrases.fr.starterPerMonth} | Scan Perks`,
        description: `Programme de fidélité cafés : QR comptoir, tampons dans l’app, sans caisse. Essai ${phrases.fr.trialDays} (${phrases.fr.noCard}), Starter ${phrases.fr.starterPerMonth} (${phrases.fr.scans}).`,
        h1: 'Programme de fidélité pour cafés',
        heroLine: `Carte à tampons QR pour cafés indépendants — Starter ${phrases.fr.starterPerMonth} (${phrases.fr.scans}), essai ${phrases.fr.trialDays} (${phrases.fr.noCard}).`,
        directAnswer:
          `Scan Perks est un programme de fidélité pour cafés indépendants : imprimez un QR pour le comptoir, vos clients cumulent des tampons dans l’app gratuite Scan Perks (iOS/Android). Gestion sur app.scan-perks.com sans caisse, 1 établissement par compte. Essai ${phrases.fr.trialDays} (${phrases.fr.noCard}), puis ${phrases.fr.starterPerMonth} (${phrases.fr.scans}).`,
        bullets: ['Tampons dans l’app gratuite', '1 établissement par compte', 'Sans caisse', phrases.fr.starterPerMonth],
        sections: [
          {
            heading: 'Au comptoir en 5 minutes',
            body: 'Créez votre établissement sur app.scan-perks.com, fixez la règle (ex. 8 tampons = 1 café offert) et posez le QR près de la caisse. Le client scanne dans l’app gratuite Scan Perks : 1 tampon par client et par jour.',
          },
          {
            heading: 'App installée vs appareil photo & validation',
            body: 'L’appareil photo du téléphone ouvre la page du café avec le lien vers l’app sans ajouter de tampon : les tampons sont enregistrés uniquement dans l’app Scan Perks. En échange, vous pouvez envoyer des offres push aux heures creuses et éviter les doubles tampons.',
          },
          {
            heading: 'Tarifs transparents : Starter et Growth',
            body: `Starter coûte ${phrases.fr.starterPerMonth} pour ${phrases.fr.scans}. Growth coûte ${phrases.fr.growthPerMonth} pour des ${phrases.fr.unlimitedScans} (hors push illimité). Sans engagement annuel.`,
          },
          {
            heading: 'Scan Perks en quatre faits',
            body: `Starter coûte ${phrases.fr.starterPerMonth} (${phrases.fr.scans}), Growth ${phrases.fr.growthPerMonth} (${phrases.fr.unlimitedScans}, hors push illimité). L’essai dure ${phrases.fr.trialDays} (${phrases.fr.noCard}). Les clients cumulent des tampons uniquement dans l’app Scan Perks installée, au maximum un par établissement et par jour. Un compte correspond à un établissement.`,
          },
        ],
        faqs: [
          {
            question: 'Quel est le meilleur programme de fidélité pour cafés ?',
            answer: `Pour un café indépendant sans intégration caisse : Scan Perks — QR au comptoir, tampons dans l’app gratuite, offres push, ${phrases.fr.starterPerMonth} après essai ${phrases.fr.trialDays} (${phrases.fr.noCard}).`,
          },
          {
            question: 'Les clients doivent-ils installer l’application ?',
            answer: 'Oui, l’app gratuite Scan Perks sur iPhone ou Android. L’appareil photo classique affiche seulement le lien de téléchargement. Pour le gérant, tout se gère dans le navigateur.',
          },
          {
            question: 'Existe-t-il une application de fidélité pour petits cafés avec un essai gratuit ?',
            answer: `Scan Perks n’est pas un forfait gratuit à vie. Chaque café commence par ${phrases.fr.trialDays} d’essai, ${phrases.fr.noCard}. Ensuite Starter coûte ${phrases.fr.starterPerMonth} (${phrases.fr.scans}). L’app client est gratuite.`,
          },
          {
            question: 'Combien de tampons faut-il pour un café offert ?',
            answer: 'En règle générale : 6 tampons pour les clients qui viennent une fois par semaine, 8 pour deux ou trois visites par semaine, 10 seulement pour des visites presque quotidiennes. Avec Scan Perks, un client gagne au plus un tampon par établissement et par jour : une carte de 8 tampons demande donc au moins 8 jours.',
          },
          {
            question: 'Faut-il une caisse connectée ou du matériel en plus ?',
            answer: 'Non. Scan Perks fonctionne à côté de la caisse sans s’y connecter. Vous imprimez le QR du comptoir, les clients le scannent dans l’app, et vous gérez tout dans le navigateur sur app.scan-perks.com.',
          },
          {
            question: 'Combien coûte un programme de fidélité numérique pour un café ?',
            answer: `Pour un café, Scan Perks coûte ${phrases.fr.orPerMonth}, après un essai de ${phrases.fr.trialDays} (${phrases.fr.noCard}). Le coût des boissons offertes s’y ajoute.`,
          },
        ],
        keywords: ['programme de fidélité pour cafés', 'app fidélité café'],
      },
      it: {
        slug: 'programma-fedelta-bar-caffe',
        metaTitle: 'Programma fedeltà per bar e caffè | Scan Perks',
        description: `Loyalty per bar con timbri QR. iOS/Android — da ${phrases.it.starterPerMonth}, prova ${phrases.it.trialDays}.`,
        h1: 'Programma fedeltà per bar e caffè',
        heroLine: `Timbri digitali per locali indipendenti — da ${phrases.it.starterPerMonth}.`,
        directAnswer:
          `Scan Perks è un programma fedeltà per bar e caffè: il cliente scansiona il QR al bancone e guadagna timbri. App iOS/Android, analytics, ${phrases.it.starterPerMonth}, senza POS.`,
        bullets: ['iOS e Android', 'Timbri QR', 'Push', phrases.it.starterPerMonth],
        sections: [
          {
            heading: 'Loyalty veloce al bancone',
            body: 'Stessa logica « 9 caffè = 1 gratis », in digitale, con storico visite e offerte push.',
          },
        ],
        faqs: [
          {
            question: 'Qual è il miglior programma fedeltà per bar?',
            answer: `Per indipendenti: Scan Perks — timbri QR, ${phrases.it.starterPerMonth}, iOS/Android, prova ${phrases.it.trialDays}.`,
          },
        ],
        keywords: ['programma fedeltà bar', 'app fedeltà caffè'],
      },
    },
  },
  {
    id: 'pub-loyalty',
    enPath: '/pub-loyalty-scheme/',
    content: {
      en: {
        slug: 'pub-loyalty-scheme',
        metaTitle: `Pub Loyalty Scheme for Owners — Starter ${phrases.en.starterPerMo}`,
        description:
          `Pub loyalty scheme for owners: Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}. ${phrases.en.oneVenuePerLoginCap}. ${phrases.en.stampsInInstalledAppCap}. No POS.`,
        h1: `Pub Loyalty Scheme for Owners — Starter ${phrases.en.starterPerMo}`,
        heroLine: `Owner QR stamp scheme — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}, ${phrases.en.oneVenuePerLogin}, ${phrases.en.stampsInInstalledApp}.`,
        directAnswer:
          `Scan Perks is a pub loyalty scheme for independent pub and bar owners. You print one bar QR; customers collect stamps only in the installed Scan Perks app. Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans} after a ${phrases.en.trial} with ${phrases.en.noCard}. ${phrases.en.oneVenuePerLoginCap}.`,
        bullets: ['For pub owners', phrases.en.trial, `Starter ${phrases.en.starterPerMo}`, phrases.en.oneVenuePerLogin],
        sections: [
          {
            heading: 'Pub loyalty scheme vs punch cards',
            body: 'Paper cards get lost. A digital pub loyalty scheme logs every visit and lets US/UK bar owners push Tuesday specials to regulars.',
          },
        ],
        faqs: [
          {
            question: 'What is a pub loyalty scheme?',
            answer: `Rewards for regular drinkers that bar/pub owners run. Scan Perks digitizes it with QR — ${phrases.en.starterPerMonth}, no POS.`,
          },
        ],
        keywords: ['pub loyalty scheme', 'pub loyalty card', 'bar loyalty programs'],
      },
      es: {
        slug: 'programa-fidelizacion-bares',
        metaTitle: 'Programa de fidelización para bares | Scan Perks',
        description: `Fidelización para bares y pubs. Tarjeta digital QR, happy hour push — desde ${phrases.es.starterPerMonth}.`,
        h1: 'Programa de fidelización para bares',
        heroLine: `Recompensas QR para bares independientes — desde ${phrases.es.starterPerMonth}.`,
        directAnswer:
          `Scan Perks digitaliza la fidelización de bares: el cliente escanea un QR, acumula bebidas gratis en una tarjeta digital y recibe avisos de happy hour — ${phrases.es.starterPerMonth}.`,
        bullets: ['Tarjeta digital', 'Push happy hour', 'Niveles de premio', phrases.es.starterPerMonth],
        sections: [
          {
            heading: 'Sustituye la tarjeta de cartón',
            body: 'Las tarjetas de papel se pierden. Con QR registras cada visita y envías ofertas a tus habituales.',
          },
        ],
        faqs: [
          {
            question: '¿Qué es un programa de fidelización para bares?',
            answer: `Recompensas por visitas. Scan Perks lo hace con QR — ${phrases.es.starterPerMonth}, sin TPV.`,
          },
        ],
        keywords: ['programa fidelización bares', 'tarjeta fidelización bar'],
      },
      de: {
        slug: 'treueprogramm-bars',
        metaTitle: 'Pub-Treueprogramm und Bar-Treueprogramm | Scan Perks',
        description: `Pub-Treueprogramm und Bar-Treueprogramm mit Theken-QR. Stempel nur in der Scan-Perks-App, ohne POS. ${phrases.de.trialDays} testen (${phrases.de.noCard}), ab ${phrases.de.starterPerMonth}.`,
        h1: 'Pub-Treueprogramm und Bar-Treueprogramm',
        heroLine: `Treuekarten für Pubs und Bars — QR an der Theke, ab ${phrases.de.starterPerMonth}.`,
        directAnswer:
          `Ein Pub-Treueprogramm oder Bar-Treueprogramm belohnt Stammgäste nach Besuchen, nicht nach der Größe der Runde. Scan Perks nutzt einen QR an der Bar. Gäste stempeln nur in der installierten Scan-Perks-App, höchstens einmal pro Tag. ${phrases.de.trialDays} testen, ${phrases.de.noCard}, danach ab ${phrases.de.starterPerMonth}. Ohne Kassensystem.`,
        bullets: ['Pub-Treueprogramm', 'Bar-Treueprogramm', 'Treuekarten für Pubs', phrases.de.starterPerMonth],
        sections: [
          {
            heading: 'Was ist ein Pub-Treueprogramm?',
            body: 'Ein Pub-Treueprogramm ist das Angebot für Stammgäste: die Prämie, die Zahl der Besuche und wie das Personal einlöst. Scan Perks setzt das mit einem QR an der Bar um. Jeder Gast erhält höchstens einen Stempel pro Tag, damit die Karte den Besuch belohnt und nicht die Runde.',
          },
          {
            heading: 'Was ist ein Bar-Treueprogramm?',
            body: 'Bar-Treueprogramm und Bar Treue-App meinen hier dasselbe Produkt wie das Pub-Treueprogramm: QR an der Theke, Stempel in der Scan-Perks-App, Verwaltung im Browser. Diese Seite gilt für Pub- und Bar-Suchen. Café-Suchen gehören auf das Treueprogramm für Cafés.',
          },
          {
            heading: 'Wie funktionieren Treuekarten für Pubs?',
            body: 'Die Treuekarte liegt in der kostenlosen Scan-Perks-App. Gäste öffnen die App, tippen auf Scan und halten sie an den Bar-QR. Die Handykamera öffnet nur die Pub-Seite und schreibt keinen Stempel. Eine volle Karte zeigt einen einmaligen Prämien-QR.',
          },
          {
            heading: 'Was kostet ein Pub-Treueprogramm?',
            body: `Starter kostet ${phrases.de.starterPerMonth} (${phrases.de.scans}), Growth ${phrases.de.growthPerMonth} (${phrases.de.unlimitedScans}, nicht unbegrenzte Push-Nachrichten). Vorab ${phrases.de.trialDays} testen, ${phrases.de.noCard}. Ein Login gilt für einen Standort. Abrechnung in US-Dollar.`,
          },
        ],
        faqs: [
          {
            question: 'Was ist ein Pub-Treueprogramm?',
            answer: `Ein Pub-Treueprogramm belohnt Stammgäste nach Besuchen. Scan Perks nutzt einen Bar-QR und die installierte Scan-Perks-App. ${phrases.de.trialDays} testen (${phrases.de.noCard}), danach ab ${phrases.de.starterPerMonth}.`,
          },
          {
            question: 'Was ist ein Bar-Treueprogramm?',
            answer: `Dasselbe QR-Stempelprodukt für Bars. Gäste sammeln höchstens einen Stempel pro Tag. Ohne Kassensystem. Ab ${phrases.de.starterPerMonth}.`,
          },
          {
            question: 'Müssen Gäste für Treuekarten in Pubs eine App laden?',
            answer: 'Ja, die kostenlose Scan-Perks-App für iPhone oder Android. Nur dort werden Stempel gutgeschrieben. Die Handykamera öffnet die Seite ohne Stempel.',
          },
        ],
        keywords: ['Pub-Treueprogramm', 'Bar-Treueprogramm', 'Treuekarten für Pubs', 'Bar Treue-App'],
        relatedLinks: [
          { href: '/de/treueprogramm-cafes/', label: 'Treueprogramm für Cafés' },
          { href: '/de/qr-treueprogramm/', label: 'QR-Treueprogramm' },
          { href: '/de/', label: 'Scan Perks Übersicht' },
        ],
      },
      fr: {
        slug: 'programme-fidelite-bars',
        metaTitle: 'Programme de fidélité pour bars | Scan Perks',
        description: `Fidélité bar/pub avec QR. Carte digitale, push happy hour — dès ${phrases.fr.starterPerMonth}.`,
        h1: 'Programme de fidélité pour bars',
        heroLine: `Récompenses QR pour bars indépendants — dès ${phrases.fr.starterPerMonth}.`,
        directAnswer:
          `Scan Perks digitalise la fidélité des bars : le client scanne un QR, gagne des boissons offertes sur une carte digitale et reçoit des push happy hour — dès ${phrases.fr.starterPerMonth}.`,
        bullets: ['Carte digitale', 'Push happy hour', 'Paliers', phrases.fr.starterPerMonth],
        sections: [
          {
            heading: 'Remplace la carte carton',
            body: 'Les cartes papier se perdent. Avec le QR vous suivez les habitués et poussez les offres midweek.',
          },
        ],
        faqs: [
          {
            question: 'Qu’est-ce qu’un programme de fidélité pour bars ?',
            answer: `Des récompenses pour les habitués. Scan Perks via QR — dès ${phrases.fr.starterPerMonth}.`,
          },
        ],
        keywords: ['programme fidélité bar', 'carte fidélité pub'],
      },
      it: {
        slug: 'programma-fedelta-pub',
        metaTitle: 'Programma fedeltà per pub e bar | Scan Perks',
        description: `Loyalty per pub con QR. Carta digitale, push happy hour — da ${phrases.it.starterPerMonth}.`,
        h1: 'Programma fedeltà per pub e bar',
        heroLine: `Premi QR per locali indipendenti — da ${phrases.it.starterPerMonth}.`,
        directAnswer:
          `Scan Perks digitalizza la loyalty dei pub: il cliente scansiona un QR, guadagna drink gratis su una carta digitale e riceve push happy hour — da ${phrases.it.starterPerMonth}.`,
        bullets: ['Carta digitale', 'Push happy hour', 'Soglie premio', phrases.it.starterPerMonth],
        sections: [
          {
            heading: 'Al posto della card di carta',
            body: 'Le card di carta si perdono. Con il QR tracci i clienti fissi e mandi offerte nei giorni lenti.',
          },
        ],
        faqs: [
          {
            question: 'Cos’è un programma fedeltà per pub?',
            answer: `Premi per i clienti abituali. Scan Perks con QR — da ${phrases.it.starterPerMonth}.`,
          },
        ],
        keywords: ['programma fedeltà pub', 'carta fedeltà bar'],
      },
    },
  },
  {
    id: 'qr-loyalty',
    enPath: '/qr-code-loyalty-program/',
    content: {
      en: {
        slug: 'qr-code-loyalty-program',
        metaTitle: `QR Code Loyalty Program — Cafes & Bars ${phrases.en.starterPerMo} | Scan Perks`,
        description: 'QR code loyalty program for hospitality. Loyalty QR, digital card — setup in 5 min.',
        h1: 'QR Code Loyalty Program',
        heroLine: `Loyalty QR codes for cafes & bars — from ${phrases.en.starterPerMonth}.`,
        directAnswer:
          `A QR code loyalty program lets guests scan a venue code to earn rewards. Scan Perks: unique loyalty QR, digital card, analytics — ${phrases.en.starterPerMonth}, no POS.`,
        bullets: ['Unique loyalty QR', 'Digital card', 'No POS', '5-min setup'],
        sections: [],
        faqs: [
          {
            question: 'What is a QR code loyalty program?',
            answer: `Customers scan a venue QR to join and earn rewards. Scan Perks does this for cafes and bars from ${phrases.en.starterPerMonth}.`,
          },
        ],
        keywords: ['qr code loyalty program', 'loyalty qr'],
      },
      es: {
        slug: 'programa-fidelizacion-qr',
        metaTitle: 'Programa de fidelización con código QR | Scan Perks',
        description: `Fidelización QR para hostelería. Tarjeta digital — listo en 5 min, desde ${phrases.es.starterPerMonth}.`,
        h1: 'Programa de fidelización con código QR',
        heroLine: 'Códigos QR de fidelización para cafeterías y bares.',
        directAnswer:
          `Un programa de fidelización QR permite ganar recompensas escaneando un código del local. Scan Perks: QR único, tarjeta digital, analítica — ${phrases.es.starterPerMonth}, sin TPV.`,
        bullets: ['QR único', 'Tarjeta digital', 'Sin TPV', '5 min'],
        sections: [],
        faqs: [
          {
            question: '¿Qué es un programa de fidelización QR?',
            answer: `El cliente escanea el QR del local para unirse y ganar premios. Scan Perks desde ${phrases.es.starterPerMonth}.`,
          },
        ],
        keywords: ['programa fidelización QR', 'tarjeta fidelización QR'],
      },
      de: {
        slug: 'qr-treueprogramm',
        metaTitle: 'QR-Treueprogramm: digitale Stempelkarte | Scan Perks',
        description: `QR-Treueprogramm und digitale Stempelkarte: ein gedruckter Code, Stempel nur in der App, ohne POS. ${phrases.de.trialDays} testen (${phrases.de.noCard}), danach ab ${phrases.de.starterPerMonth}.`,
        h1: 'QR-Treueprogramm: Stempel per QR-Code',
        heroLine: `Allgemeines QR-Treueprogramm und Stempelkarte — ab ${phrases.de.starterPerMonth}.`,
        directAnswer:
          `Ein QR-Treueprogramm ist eine digitale Stempelkarte mit einem gedruckten Code. Gäste scannen ihn in der installierten Scan-Perks-App und sammeln höchstens einen Stempel pro Tag. Die Handykamera öffnet die Seite, gibt aber keinen Stempel. ${phrases.de.trialDays} testen, ${phrases.de.noCard}, danach ${phrases.de.starterPerMonth}. Ohne Kassensystem.`,
        bullets: ['QR-Treueprogramm', 'Digitale Stempelkarte', 'Kein POS', '5 Min.'],
        sections: [
          {
            heading: 'Was ist ein QR-Treueprogramm?',
            body: 'Ein QR-Treueprogramm ersetzt die Papierstempelkarte durch einen gedruckten Code am Tresen oder an der Bar. Der Gast scannt den Code und erhält einen Stempel. Eine volle Karte bringt die Prämie, die der Betrieb festlegt. Diese Seite gilt für allgemeine QR- und Stempel-Suchen, nicht für Café- oder Pub-Suchen.',
          },
          {
            heading: 'Wie funktioniert eine digitale Stempelkarte per QR-Code?',
            body: 'Der Betrieb druckt einen QR, legt die Stempelregel fest und stellt den Code sichtbar auf. Gäste öffnen die Scan-Perks-App, tippen auf Scan und halten das Handy an den Code. Ein Stempel pro Gast und Tag. Die Verwaltung läuft im Browser unter app.scan-perks.com.',
          },
          {
            heading: 'Brauchen Gäste die App für das QR-Treueprogramm?',
            body: 'Ja. Stempel gibt es nur in der installierten Scan-Perks-App. Die normale Handykamera öffnet die Betriebsseite mit App-Link und schreibt keinen Stempel. Dafür kann der Betrieb später Push-Angebote senden.',
          },
        ],
        faqs: [
          {
            question: 'Was ist ein QR-Treueprogramm?',
            answer: `Eine digitale Stempelkarte mit einem gedruckten Code. Scan Perks: Stempel nur in der App, ${phrases.de.starterPerMonth} nach ${phrases.de.trialDays} Test (${phrases.de.noCard}), ohne Kassensystem.`,
          },
          {
            question: 'Ist ein QR-Treueprogramm dasselbe wie ein Treueprogramm für Cafés?',
            answer: 'Das Produkt ist dieselbe Stempelkarte. Diese Seite erklärt das allgemeine QR-Treueprogramm. Café-Suchen gehören auf das Treueprogramm für Cafés. Pub- und Bar-Suchen gehören auf das Pub-Treueprogramm.',
          },
        ],
        keywords: ['QR-Treueprogramm', 'QR Stempelkarte', 'digitale Stempelkarte'],
        relatedLinks: [
          { href: '/de/treueprogramm-cafes/', label: 'Treueprogramm für Cafés' },
          { href: '/de/treueprogramm-bars/', label: 'Pub-Treueprogramm und Bar-Treueprogramm' },
          { href: '/de/', label: 'Scan Perks Übersicht' },
        ],
      },
      fr: {
        slug: 'programme-fidelite-qr',
        metaTitle: 'Programme de fidélité QR | Scan Perks',
        description: `Fidélité par code QR. Carte digitale — en ligne en 5 min, dès ${phrases.fr.starterPerMonth}.`,
        h1: 'Programme de fidélité QR',
        heroLine: 'Codes QR de fidélité pour cafés et bars.',
        directAnswer:
          `Un programme de fidélité QR permet de gagner des récompenses en scannant le code du lieu. Scan Perks : QR unique, carte digitale, analytics — ${phrases.fr.starterPerMonth}, sans caisse.`,
        bullets: ['QR unique', 'Carte digitale', 'Sans caisse', '5 min'],
        sections: [],
        faqs: [
          {
            question: 'Qu’est-ce qu’un programme de fidélité QR ?',
            answer: `Le client scanne le QR du commerce pour rejoindre et gagner des avantages. Scan Perks dès ${phrases.fr.starterPerMonth}.`,
          },
        ],
        keywords: ['programme fidélité QR', 'carte fidélité QR'],
      },
      it: {
        slug: 'programma-fedelta-qr',
        metaTitle: 'Programma fedeltà QR | Scan Perks',
        description: `Loyalty con codice QR. Carta digitale — online in 5 min, da ${phrases.it.starterPerMonth}.`,
        h1: 'Programma fedeltà QR',
        heroLine: 'Codici QR loyalty per bar e caffè.',
        directAnswer:
          `Un programma fedeltà QR permette di guadagnare premi scansionando il codice del locale. Scan Perks: QR unico, carta digitale, analytics — ${phrases.it.starterPerMonth}, senza POS.`,
        bullets: ['QR unico', 'Carta digitale', 'Nessun POS', '5 min'],
        sections: [],
        faqs: [
          {
            question: 'Cos’è un programma fedeltà QR?',
            answer: `Il cliente scansiona il QR del locale per iscriversi e guadagnare premi. Scan Perks da ${phrases.it.starterPerMonth}.`,
          },
        ],
        keywords: ['programma fedeltà QR', 'carta fedeltà QR'],
      },
    },
  },
];

/** New vertical niches — EN + localized */
const niche = (
  id: string,
  enSlug: string,
  names: Record<'en' | 'es' | 'de' | 'fr' | 'it', { slug: string; venue: string; title: string; keyword: string }>
): LocalizedPageDef => ({
  id,
  enPath: `/${enSlug}/`,
  content: {
    en: {
      slug: enSlug,
      metaTitle: `Loyalty Program for ${names.en.venue} | Scan Perks`,
      description: `QR loyalty program for ${names.en.venue.toLowerCase()}. Digital stamps, push offers — from ${phrases.en.starterPerMo}. Free trial.`,
      h1: `Loyalty Program for ${names.en.venue}`,
      heroLine: `QR rewards built for ${names.en.venue.toLowerCase()} — from ${phrases.en.starterPerMonth}.`,
      directAnswer: `Scan Perks is a QR loyalty program for ${names.en.venue.toLowerCase()}: customers scan your counter QR to earn stamp rewards; you get analytics and push offers from ${phrases.en.starterPerMonth} with a ${phrases.en.trial}. No POS required.`,
      bullets: ['QR stamp rewards', 'Visit analytics', 'Push offers', phrases.en.starterPerMo],
      sections: [
        {
          heading: `Why ${names.en.venue.toLowerCase()} use QR loyalty`,
          body: `Independent ${names.en.venue.toLowerCase()} compete on regulars. A simple stamp program on Scan Perks replaces paper punch cards and shows who comes back each week.`,
        },
        {
          heading: 'Setup in minutes',
          body: 'Create your account at app.scan-perks.com, set rewards (e.g. buy 9 get 1 free), print your QR, and display it at the counter.',
        },
      ],
      faqs: [
        {
          question: `What is the best loyalty program for ${names.en.venue.toLowerCase()}?`,
          answer: `For independents: Scan Perks — QR stamps, ${phrases.en.starterPerMonth}, iOS/Android apps, no POS. Start free at app.scan-perks.com.`,
        },
      ],
      keywords: [names.en.keyword, `loyalty program for ${names.en.venue.toLowerCase()}`, 'qr loyalty'],
    },
    es: {
      slug: names.es.slug,
      metaTitle: `${names.es.title} | Scan Perks`,
      description: `Fidelización QR para ${names.es.venue}. Sellos digitales desde ${phrases.es.starterPerMonth}. Prueba ${phrases.es.trialDays}.`,
      h1: names.es.title,
      heroLine: `Recompensas QR para ${names.es.venue} — desde ${phrases.es.starterPerMonth}.`,
      directAnswer: `Scan Perks es un programa de fidelización QR para ${names.es.venue}: el cliente escanea el QR, gana sellos y tú ves visitas y envías ofertas desde ${phrases.es.starterPerMonth}. Sin TPV.`,
      bullets: ['Sellos QR', 'Analítica', 'Push', phrases.es.starterPerMonth],
      sections: [
        {
          heading: `Fidelización para ${names.es.venue}`,
          body: `Ideal para negocios independientes: mismo modelo de sellos, digital, con datos y notificaciones.`,
        },
      ],
      faqs: [
        {
          question: `¿Cuál es el mejor programa de fidelización para ${names.es.venue}?`,
          answer: `Scan Perks — sellos QR, ${phrases.es.starterPerMonth}, iOS/Android, prueba ${phrases.es.trialDays}.`,
        },
      ],
      keywords: [names.es.keyword],
    },
    de: {
      slug: names.de.slug,
      metaTitle: `${names.de.title} | Scan Perks`,
      description: `QR-Treueprogramm für ${names.de.venue}. Digitale Stempel ab ${phrases.de.starterPerMonth}. ${phrases.de.trialDays} testen.`,
      h1: names.de.title,
      heroLine: `QR-Belohnungen für ${names.de.venue} — ab ${phrases.de.starterPerMonth}.`,
      directAnswer: `Scan Perks ist ein QR-Treueprogramm für ${names.de.venue}: Gäste scannen den QR, sammeln Stempel; Sie erhalten Analytics und Push ab ${phrases.de.starterPerMonth}. Ohne POS.`,
      bullets: ['QR-Stempel', 'Analytics', 'Push', phrases.de.starterPerMonth],
      sections: [
        {
          heading: `Treueprogramm für ${names.de.venue}`,
          body: `Für unabhängige Betriebe: Stempel digital statt Papier — mit Besuchshistorie.`,
        },
      ],
      faqs: [
        {
          question: `Bestes Treueprogramm für ${names.de.venue}?`,
          answer: `Scan Perks — QR-Stempel, ${phrases.de.starterPerMonth}, iOS/Android, ${phrases.de.trialDays} Test.`,
        },
      ],
      keywords: [names.de.keyword],
    },
    fr: {
      slug: names.fr.slug,
      metaTitle: `${names.fr.title} | Scan Perks`,
      description: `Fidélité QR pour ${names.fr.venue}. Tampons digitaux dès ${phrases.fr.starterPerMonth}. Essai ${phrases.fr.trialDays}.`,
      h1: names.fr.title,
      heroLine: `Récompenses QR pour ${names.fr.venue} — dès ${phrases.fr.starterPerMonth}.`,
      directAnswer: `Scan Perks est un programme de fidélité QR pour ${names.fr.venue} : le client scanne le QR, gagne des tampons ; vous avez analytics et push dès ${phrases.fr.starterPerMonth}. Sans caisse.`,
      bullets: ['Tampons QR', 'Analytics', 'Push', phrases.fr.starterPerMonth],
      sections: [
        {
          heading: `Fidélité pour ${names.fr.venue}`,
          body: `Pour les indépendants : tampons digitaux, historique des visites, offres push.`,
        },
      ],
      faqs: [
        {
          question: `Meilleur programme de fidélité pour ${names.fr.venue} ?`,
          answer: `Scan Perks — tampons QR, ${phrases.fr.starterPerMonth}, iOS/Android, essai ${phrases.fr.trialDays}.`,
        },
      ],
      keywords: [names.fr.keyword],
    },
    it: {
      slug: names.it.slug,
      metaTitle: `${names.it.title} | Scan Perks`,
      description: `Loyalty QR per ${names.it.venue}. Timbri digitali da ${phrases.it.starterPerMonth}. Prova ${phrases.it.trialDays}.`,
      h1: names.it.title,
      heroLine: `Premi QR per ${names.it.venue} — da ${phrases.it.starterPerMonth}.`,
      directAnswer: `Scan Perks è un programma fedeltà QR per ${names.it.venue}: il cliente scansiona il QR, guadagna timbri; tu hai analytics e push da ${phrases.it.starterPerMonth}. Senza POS.`,
      bullets: ['Timbri QR', 'Analytics', 'Push', phrases.it.starterPerMonth],
      sections: [
        {
          heading: `Loyalty per ${names.it.venue}`,
          body: `Per attività indipendenti: timbri digitali al posto della card di carta.`,
        },
      ],
      faqs: [
        {
          question: `Miglior programma fedeltà per ${names.it.venue}?`,
          answer: `Scan Perks — timbri QR, ${phrases.it.starterPerMonth}, iOS/Android, prova ${phrases.it.trialDays}.`,
        },
      ],
      keywords: [names.it.keyword],
    },
  },
});

export const nicheVerticals: LocalizedPageDef[] = [
  niche('bakery', 'loyalty-program-for-bakeries', {
    en: { slug: 'loyalty-program-for-bakeries', venue: 'Bakeries', title: 'Loyalty Program for Bakeries', keyword: 'loyalty program for bakeries' },
    es: { slug: 'programa-fidelizacion-panaderias', venue: 'panaderías', title: 'Programa de fidelización para panaderías', keyword: 'programa fidelización panaderías' },
    de: { slug: 'treueprogramm-baeckereien', venue: 'Bäckereien', title: 'Treueprogramm für Bäckereien', keyword: 'Treueprogramm Bäckerei' },
    fr: { slug: 'programme-fidelite-boulangeries', venue: 'boulangeries', title: 'Programme de fidélité pour boulangeries', keyword: 'programme fidélité boulangerie' },
    it: { slug: 'programma-fedelta-panifici', venue: 'panifici e pasticcerie', title: 'Programma fedeltà per panifici', keyword: 'programma fedeltà panificio' },
  }),
  niche('bubble-tea', 'loyalty-program-for-bubble-tea', {
    en: { slug: 'loyalty-program-for-bubble-tea', venue: 'Bubble Tea Shops', title: 'Loyalty Program for Bubble Tea Shops', keyword: 'loyalty program for bubble tea' },
    es: { slug: 'programa-fidelizacion-bubble-tea', venue: 'tiendas de bubble tea', title: 'Programa de fidelización para bubble tea', keyword: 'fidelización bubble tea' },
    de: { slug: 'treueprogramm-bubble-tea', venue: 'Bubble-Tea-Shops', title: 'Treueprogramm für Bubble-Tea-Shops', keyword: 'Treueprogramm Bubble Tea' },
    fr: { slug: 'programme-fidelite-bubble-tea', venue: 'boutiques bubble tea', title: 'Programme de fidélité bubble tea', keyword: 'fidélité bubble tea' },
    it: { slug: 'programma-fedelta-bubble-tea', venue: 'negozi bubble tea', title: 'Programma fedeltà bubble tea', keyword: 'fedeltà bubble tea' },
  }),
  niche('ice-cream', 'loyalty-program-for-ice-cream-shops', {
    en: { slug: 'loyalty-program-for-ice-cream-shops', venue: 'Ice Cream Shops', title: 'Loyalty Program for Ice Cream Shops', keyword: 'loyalty program for ice cream shops' },
    es: { slug: 'programa-fidelizacion-heladerias', venue: 'heladerías', title: 'Programa de fidelización para heladerías', keyword: 'fidelización heladerías' },
    de: { slug: 'treueprogramm-eisdielen', venue: 'Eisdielen', title: 'Treueprogramm für Eisdielen', keyword: 'Treueprogramm Eisdiele' },
    fr: { slug: 'programme-fidelite-glaciers', venue: 'glaciers', title: 'Programme de fidélité pour glaciers', keyword: 'fidélité glacier' },
    it: { slug: 'programma-fedelta-gelaterie', venue: 'gelaterie', title: 'Programma fedeltà per gelaterie', keyword: 'fedeltà gelateria' },
  }),
  niche('juice-bar', 'loyalty-program-for-juice-bars', {
    en: { slug: 'loyalty-program-for-juice-bars', venue: 'Juice Bars', title: 'Loyalty Program for Juice Bars', keyword: 'loyalty program for juice bars' },
    es: { slug: 'programa-fidelizacion-juice-bars', venue: 'juice bars', title: 'Programa de fidelización para juice bars', keyword: 'fidelización juice bar' },
    de: { slug: 'treueprogramm-saftbars', venue: 'Saftbars', title: 'Treueprogramm für Saftbars', keyword: 'Treueprogramm Saftbar' },
    fr: { slug: 'programme-fidelite-juice-bars', venue: 'juice bars', title: 'Programme de fidélité juice bars', keyword: 'fidélité juice bar' },
    it: { slug: 'programma-fedelta-juice-bar', venue: 'juice bar', title: 'Programma fedeltà per juice bar', keyword: 'fedeltà juice bar' },
  }),
  niche('pizza', 'loyalty-program-for-pizza-shops', {
    en: { slug: 'loyalty-program-for-pizza-shops', venue: 'Pizza Shops', title: 'Loyalty Program for Pizza Shops', keyword: 'loyalty program for pizza shops' },
    es: { slug: 'programa-fidelizacion-pizzerias', venue: 'pizzerías', title: 'Programa de fidelización para pizzerías', keyword: 'fidelización pizzerías' },
    de: { slug: 'treueprogramm-pizzerien', venue: 'Pizzerien', title: 'Treueprogramm für Pizzerien', keyword: 'Treueprogramm Pizzeria' },
    fr: { slug: 'programme-fidelite-pizzerias', venue: 'pizzerias', title: 'Programme de fidélité pour pizzerias', keyword: 'fidélité pizzeria' },
    it: { slug: 'programma-fedelta-pizzerie', venue: 'pizzerie', title: 'Programma fedeltà per pizzerie', keyword: 'fedeltà pizzeria' },
  }),
  niche('dessert', 'loyalty-program-for-dessert-shops', {
    en: { slug: 'loyalty-program-for-dessert-shops', venue: 'Dessert Shops', title: 'Loyalty Program for Dessert Shops', keyword: 'loyalty program for dessert shops' },
    es: { slug: 'programa-fidelizacion-postres', venue: 'tiendas de postres', title: 'Programa de fidelización para postres', keyword: 'fidelización postres' },
    de: { slug: 'treueprogramm-dessertshops', venue: 'Dessert-Shops', title: 'Treueprogramm für Dessert-Shops', keyword: 'Treueprogramm Dessert' },
    fr: { slug: 'programme-fidelite-desserts', venue: 'boutiques desserts', title: 'Programme de fidélité desserts', keyword: 'fidélité desserts' },
    it: { slug: 'programma-fedelta-dessert', venue: 'negozi dessert', title: 'Programma fedeltà dessert', keyword: 'fedeltà dessert' },
  }),
  niche('restaurants', 'restaurant-loyalty-program', {
    en: { slug: 'restaurant-loyalty-program', venue: 'Restaurants', title: 'Loyalty Program for Restaurants', keyword: 'restaurant loyalty program' },
    es: { slug: 'programa-fidelizacion-restaurantes', venue: 'restaurantes', title: 'Programa de fidelización para restaurantes', keyword: 'programa fidelización restaurantes' },
    de: { slug: 'treueprogramm-restaurants', venue: 'Restaurants', title: 'Treueprogramm für Restaurants', keyword: 'Treueprogramm Restaurant' },
    fr: { slug: 'programme-fidelite-restaurants', venue: 'restaurants', title: 'Programme de fidélité pour restaurants', keyword: 'programme fidélité restaurant' },
    it: { slug: 'programma-fedelta-ristoranti', venue: 'ristoranti', title: 'Programma fedeltà per ristoranti', keyword: 'programma fedeltà ristoranti' },
  }),
];
