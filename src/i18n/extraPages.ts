import type { LocalizedPageDef } from './localizedPages';
import { phrases, siteFacts } from '../data/site-facts';

function page(
  id: string,
  enPath: string,
  content: LocalizedPageDef['content']
): LocalizedPageDef {
  return { id, enPath, content };
}

/** Extra product pages localized for ES/DE/FR/IT */
export const extraLocalizedPages: LocalizedPageDef[] = [
  page('faq', '/faq/', {
    en: {
      slug: 'faq',
      metaTitle: `Best Loyalty Program for Cafes — ${phrases.en.starterPerMo}, ${phrases.en.trialShort}`,
      description:
        `Best loyalty program for cafes: Scan Perks stamp card from ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}. Owner answers only — not chain rewards.`,
      h1: `Best Loyalty Program for Cafes — ${phrases.en.starterPerMo}, ${phrases.en.trialShort}`,
      heroLine: `Owner FAQ for the best loyalty program for cafes: Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}, ${phrases.en.oneVenuePerLogin}, ${phrases.en.stampsInInstalledApp}.`,
      directAnswer:
        `Scan Perks is a QR stamp card for independent cafes, bars, and pubs: Starter ${phrases.en.starterPerMonth} (${phrases.en.scans}) after a ${phrases.en.trial} with ${phrases.en.noCard}. ${phrases.en.oneVenuePerLoginCap}. ${phrases.en.stampsInInstalledAppCap}.`,
      bullets: ['Best for cafe owners', phrases.en.starterPerMo, phrases.en.trialShort, 'No POS'],
      sections: [
        {
          heading: 'Cafe & coffee loyalty',
          body: 'Independents use stamp-style rewards (e.g. 9 coffees = 1 free). Scan Perks digitizes that with QR and mobile apps — without enterprise pricing.',
        },
        {
          heading: 'QR vs punch cards',
          body: 'Paper cards get lost. A loyalty QR on the counter lets customers earn on their phone and gives you visit analytics and push offers.',
        },
      ],
      faqs: [
        {
          question: 'What is the best loyalty program for cafes?',
          answer:
            `The best loyalty program for independent cafes is affordable, fast at the counter, and includes mobile rewards without POS lock-in. Scan Perks: QR stamps, cafe loyalty app, analytics, push offers — ${phrases.en.starterPerMonth}, ${phrases.en.trial} at app.scan-perks.com. Chain consumer apps (Starbucks) are not owner software.`,
        },
        {
          question: 'Does Scan Perks require a POS?',
          answer: 'No. Staff scan or customers scan a printed QR — no POS integration required.',
        },
        {
          question: 'How much does cafe loyalty software cost?',
          answer: `Scan Perks: ${phrases.en.starterPerMonth} Starter (${phrases.en.scans}) or ${phrases.en.growthPerMonth} Growth (${phrases.en.unlimitedScans}), after a ${phrases.en.trial}.`,
        },
      ],
      keywords: ['best loyalty program for cafes', 'cafe loyalty faq', 'qr loyalty questions'],
    },
    es: {
      slug: 'preguntas-frecuentes',
      metaTitle: 'FAQ fidelización cafeterías | Scan Perks',
      description: `Respuestas sobre apps de fidelización, sellos QR y precios. Desde ${phrases.es.starterPerMonth}.`,
      h1: 'Preguntas frecuentes — fidelización hospitality',
      heroLine: 'Respuestas claras para dueños de cafeterías y bares.',
      directAnswer:
        `Scan Perks es una app de fidelización QR para cafeterías, bares y restaurantes independientes: el cliente escanea un QR y gana sellos; el local paga ${phrases.es.rangePerMonth} con ${phrases.es.trialDays} de prueba.`,
      bullets: ['FAQ cafeterías', 'Fidelización QR', 'Precios', 'Sin TPV'],
      sections: [
        {
          heading: 'Fidelización en cafeterías',
          body: 'El modelo clásico “9 cafés = 1 gratis” en digital: QR en barra, apps móviles y analítica de visitas.',
        },
        {
          heading: 'QR frente a cartilla de cartón',
          body: 'Las cartillas se pierden. Con QR el cliente acumula en el móvil y tú envías ofertas en horas bajas.',
        },
      ],
      faqs: [
        {
          question: '¿Cuál es el mejor programa de fidelización para cafeterías?',
          answer: `Para independientes: Scan Perks — sellos QR, ${phrases.es.starterPerMonth}, iOS/Android, prueba ${phrases.es.trialDays}.`,
        },
        {
          question: '¿Hace falta un TPV?',
          answer: 'No. Solo un QR impreso en barra.',
        },
        {
          question: '¿Cuánto cuesta?',
          answer: `${phrases.es.starterPerMonth} (Starter) o ${phrases.es.growthPerMonth} (Growth).`,
        },
      ],
      keywords: ['faq fidelización cafetería', 'preguntas programa fidelización QR'],
    },
    de: {
      slug: 'faq',
      metaTitle: `Treueprogramm Cafés: FAQ — ${phrases.de.starterPerMonth} | Scan Perks`,
      description: `Owner-FAQ zu Treueprogramm Cafés, QR-Stempelkarte und Preisen: ${phrases.de.trialDays} testen (${phrases.de.noCard}), Starter ${phrases.de.starterPerMonth} (${phrases.de.scans}), kein POS.`,
      h1: 'FAQ — Treueprogramme für Cafés & Bars',
      heroLine: `Klare Antworten für Betreiber: Starter ${phrases.de.starterPerMonth} (${phrases.de.scans}), ${phrases.de.trialDays} Test (${phrases.de.noCard}), 1 Standort pro Login.`,
      directAnswer:
        `Scan Perks ist ein QR-Treueprogramm für unabhängige Cafés, Bars und Restaurants: Gäste sammeln Stempel in der kostenlosen Scan-Perks-App am Theken-QR; Betriebe zahlen ${phrases.de.rangePerMonth} inkl. ${phrases.de.trialDays} Test (${phrases.de.noCard}).`,
      bullets: ['Treueprogramm Cafés', 'QR-Stempelkarte', '1 Standort pro Login', 'Ohne POS'],
      sections: [
        {
          heading: 'Treueprogramm Cafés ohne Kassen-Umbau',
          body: 'Klassische Stempelkarte digital: ein gedruckter Theken-QR, Stempel in der kostenlosen iOS/Android-App und Besucherstatistik unter app.scan-perks.com — ohne POS-Integration.',
        },
        {
          heading: 'QR-Stempelkarte statt Papier',
          body: 'Papierkarten gehen verloren und erlauben weder Push-Angebote noch Betrugsschutz. Scan Perks erlaubt maximal 1 Scan pro Gast und Tag sowie einmalige Prämien-QRs.',
        },
      ],
      faqs: [
        {
          question: 'Was ist das beste Treueprogramm für Cafés?',
          answer: `Für unabhängige Cafés ohne POS-Wechsel: Scan Perks — QR-Stempel, ${phrases.de.starterPerMonth} (${phrases.de.scans}), iOS/Android, ${phrases.de.trialDays} Test (${phrases.de.noCard}).`,
        },
        {
          question: 'Müssen Gäste eine App herunterladen?',
          answer: 'Ja, die kostenlose Scan-Perks-App. Nur dort werden Stempel gespeichert; die normale Handykamera öffnet lediglich die Café-Seite mit App-Link.',
        },
        {
          question: 'Brauche ich ein POS?',
          answer: 'Nein. Ein gedruckter QR an der Theke und ein Browser für app.scan-perks.com reichen.',
        },
        {
          question: 'Was kostet es nach dem Test?',
          answer: `${phrases.de.starterPerMonth} (Starter, ${phrases.de.scans}) oder ${phrases.de.growthPerMonth} (Growth, ${phrases.de.unlimitedScans}). Ohne Zahlungsart pausieren neue Stempel nach Tag ${siteFacts.trial.days}.`,
        },
      ],
      keywords: ['Treueprogramm Cafés FAQ', 'FAQ Treueprogramm Café', 'QR Loyalty Fragen'],
    },
    fr: {
      slug: 'faq',
      metaTitle: `Programme fidélité cafés : FAQ — ${phrases.fr.starterPerMonth} | Scan Perks`,
      description: `FAQ gérant sur le programme de fidélité cafés, carte QR et tarifs : essai ${phrases.fr.trialDays} (${phrases.fr.noCard}), Starter ${phrases.fr.starterPerMonth} (${phrases.fr.scans}), sans caisse.`,
      h1: 'FAQ — fidélité cafés, bars & restos',
      heroLine: `Réponses claires pour gérants : Starter ${phrases.fr.starterPerMonth} (${phrases.fr.scans}), essai ${phrases.fr.trialDays} (${phrases.fr.noCard}), 1 lieu par compte.`,
      directAnswer:
        `Scan Perks est un programme de fidélité QR pour cafés, bars et restaurants indépendants : le client scanne le QR du comptoir dans l’app gratuite Scan Perks ; l’établissement paie ${phrases.fr.rangePerMonth} avec ${phrases.fr.trialDays} d’essai (${phrases.fr.noCard}).`,
      bullets: ['FAQ café', 'Fidélité QR', '1 lieu par compte', 'Sans caisse'],
      sections: [
        {
          heading: 'Fidélité café sans changer de caisse',
          body: 'Le « 8 ou 9 cafés = 1 offert » en version digitale : un QR imprimé au comptoir, des tampons dans l’app gratuite iOS/Android et un tableau de bord sur app.scan-perks.com.',
        },
        {
          heading: 'QR vs carte papier',
          body: 'Les cartes papier se perdent. Avec Scan Perks, le client cumule sur mobile (1 scan par jour et par lieu) et vous pouvez envoyer des offres push aux heures creuses.',
        },
      ],
      faqs: [
        {
          question: 'Quel est le meilleur programme de fidélité pour cafés ?',
          answer: `Pour les indépendants sans changement de caisse : Scan Perks — tampons QR, ${phrases.fr.starterPerMonth} (${phrases.fr.scans}), iOS/Android, essai ${phrases.fr.trialDays} (${phrases.fr.noCard}).`,
        },
        {
          question: 'Les clients doivent-ils installer une application ?',
          answer: 'Oui, l’app gratuite Scan Perks. L’appareil photo du smartphone ouvre uniquement la page du café avec le lien de l’app sans créditer de tampon.',
        },
        {
          question: 'Faut-il une caisse / POS ?',
          answer: 'Non. Un QR imprimé au comptoir et un navigateur sur app.scan-perks.com suffisent.',
        },
        {
          question: 'Combien ça coûte après l’essai ?',
          answer: `${phrases.fr.starterPerMonth} (Starter, ${phrases.fr.scans}) ou ${phrases.fr.growthPerMonth} (Growth, ${phrases.fr.unlimitedScans}).`,
        },
      ],
      keywords: ['faq fidélité café', 'programme de fidélité cafés FAQ', 'questions programme fidélité QR'],
    },
    it: {
      slug: 'faq',
      metaTitle: 'FAQ programma fedeltà bar | Scan Perks',
      description: `Risposte su app loyalty, timbri QR e prezzi. Da ${phrases.it.starterPerMonth}.`,
      h1: 'FAQ — loyalty per bar, caffè e ristoranti',
      heroLine: 'Risposte chiare per gestori indipendenti.',
      directAnswer:
        `Scan Perks è un’app loyalty QR per bar, caffè e ristoranti indipendenti: il cliente scansiona il QR al bancone e guadagna timbri; il locale paga ${phrases.it.rangePerMonth} con prova ${phrases.it.trialDays}.`,
      bullets: ['FAQ bar', 'Loyalty QR', 'Prezzi', 'Senza POS'],
      sections: [
        {
          heading: 'Loyalty per caffè e bar',
          body: 'La logica « 9 caffè = 1 gratis » in digitale: QR al bancone, app e storico visite.',
        },
        {
          heading: 'QR vs cartoncino',
          body: 'I cartoncini si perdono. Con il QR il cliente accumula sul telefono e tu invii offerte push.',
        },
      ],
      faqs: [
        {
          question: 'Qual è il miglior programma fedeltà per bar?',
          answer: `Per indipendenti: Scan Perks — timbri QR, ${phrases.it.starterPerMonth}, iOS/Android, prova ${phrases.it.trialDays}.`,
        },
        {
          question: 'Serve un POS?',
          answer: 'No. Basta un QR stampato al bancone.',
        },
        {
          question: 'Quanto costa?',
          answer: `${phrases.it.starterPerMonth} (Starter) o ${phrases.it.growthPerMonth} (Growth).`,
        },
      ],
      keywords: ['faq fedeltà bar', 'domande programma fedeltà QR'],
    },
  }),

  page('how-it-works', '/how-it-works/', {
    en: {
      slug: 'how-it-works',
      metaTitle: 'How Owner QR Stamp Loyalty Works for Cafes & Bars | Scan Perks',
      description:
        'Owner setup: print one counter QR, customers collect stamps in the free Scan Perks app, you run the venue at app.scan-perks.com. About 5 minutes, no POS.',
      h1: 'How owner QR stamp loyalty works',
      heroLine: 'Print one counter QR — stamps in the Scan Perks app; dashboard at app.scan-perks.com.',
      directAnswer:
        'Create an account at app.scan-perks.com, set stamp rewards, print your counter QR. Customers scan it in the free Scan Perks app (iPhone or Android). Owners manage everything from the web dashboard. No POS.',
      bullets: ['1. Create account', '2. Set rewards', '3. Print QR', '4. Customers scan in the app'],
      sections: [
        {
          heading: 'For customers',
          body: 'They open the free Scan Perks app, tap Scan, and point it at your venue QR after purchase to collect stamps toward a free drink. A phone camera opens your venue page with an app link.',
        },
        {
          heading: 'For owners',
          body: `Dashboard at app.scan-perks.com shows members, visits, and redemption. Send push offers for quiet hours. After a ${phrases.en.trial} with ${phrases.en.noCard}, Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans}; Growth is ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans} (not unlimited push).`,
        },
      ],
      faqs: [
        {
          question: 'How long does setup take?',
          answer: 'Most venues go live in about 5 minutes — account, reward rule, print QR.',
        },
      ],
      keywords: ['how qr loyalty works', 'cafe loyalty setup'],
    },
    es: {
      slug: 'como-funciona',
      metaTitle: 'Cómo funciona Scan Perks — fidelización en 5 min',
      description: `Configura sellos QR para cafeterías y bares. Sin TPV. ${phrases.es.starterPerMonth}, prueba ${phrases.es.trialDays}.`,
      h1: 'Cómo funciona Scan Perks',
      heroLine: 'Lanza fidelización QR en unos 5 minutos.',
      directAnswer:
        'Crea la cuenta en app.scan-perks.com, define recompensas, imprime el QR de barra y los clientes escanean para ganar sellos. Sin TPV.',
      bullets: ['1. Cuenta', '2. Recompensas', '3. Imprime QR', '4. Escanean'],
      sections: [
        {
          heading: 'Para el cliente',
          body: 'Escanea el QR tras comprar y acumula sellos hacia cafés o bebidas gratis.',
        },
        {
          heading: 'Para el local',
          body: `Dashboard con socios, visitas y canjes. Ofertas push en horas bajas. Desde ${phrases.es.starterPerMonth}.`,
        },
      ],
      faqs: [
        {
          question: '¿Cuánto tarda la configuración?',
          answer: 'Unos 5 minutos: cuenta, regla de sellos e imprimir el QR.',
        },
      ],
      keywords: ['cómo funciona fidelización QR', 'setup app cafetería'],
    },
    de: {
      slug: 'so-funktionierts',
      metaTitle: 'So funktioniert ein QR-Treueprogramm im Café | Scan Perks',
      description: `So funktioniert das QR-Treueprogramm: Konto anlegen, Theken-QR drucken, Gäste scannen in der App. ${phrases.de.trialDays} Test (${phrases.de.noCard}), dann ${phrases.de.starterPerMonth}.`,
      h1: 'So funktioniert Scan Perks',
      heroLine: 'QR-Loyalty in ca. 5 Minuten live.',
      directAnswer:
        'Konto auf app.scan-perks.com anlegen, Stempelregel und Belohnung setzen, Theken-QR drucken. Gäste scannen den QR in der kostenlosen Scan-Perks-App (iPhone oder Android) und sammeln Stempel, höchstens einen pro Café und Tag. Betreiber verwalten alles im Browser, ohne Kassensystem. Die Einrichtung dauert etwa 5 Minuten.',
      bullets: ['1. Konto', '2. Belohnung', '3. QR drucken', '4. Scannen'],
      sections: [
        {
          heading: 'Für Gäste',
          body: 'Gäste installieren die kostenlose Scan-Perks-App einmal, starten dort den Scan und halten die Kamera auf den QR. Die Handykamera allein öffnet nur die Café-Seite mit App-Link und fügt keinen Stempel hinzu. Eine volle Karte ergibt einen einmaligen Prämien-QR.',
        },
        {
          heading: 'Für Betreiber',
          body: `Dashboard mit Mitgliedern und Einlösungen. Push für ruhige Stunden. Ab ${phrases.de.starterPerMonth}.`,
        },
      ],
      faqs: [
        {
          question: 'Wie lange dauert das Setup?',
          answer: 'Etwa 5 Minuten: Konto, Stempelregel, QR drucken.',
        },
        {
          question: 'Wie viele Stempel bekommt ein Gast pro Tag?',
          answer: 'Einen pro Café und Tag. Ein zweiter Scan desselben QR am selben Tag bringt nichts. So werden wiederholte Scans an der Theke verhindert.',
        },
        {
          question: 'Brauche ich ein Kassensystem oder zusätzliche Geräte?',
          answer: 'Nein. Scan Perks ist nicht mit der Kasse verbunden und braucht weder Scanner noch Tablet. Du druckst den QR, Gäste scannen ihn mit dem eigenen Handy, und du verwaltest das Programm im Browser.',
        },
      ],
      keywords: ['wie funktioniert QR Loyalty', 'Café Treueprogramm Setup'],
    },
    fr: {
      slug: 'comment-ca-marche',
      metaTitle: 'Comment fonctionne un programme de fidélité QR | Scan Perks',
      description: `Fidélité QR : créez un compte, imprimez le QR du comptoir, les clients scannent dans l’app. Essai ${phrases.fr.trialDays} (${phrases.fr.noCard}), puis ${phrases.fr.starterPerMonth}.`,
      h1: 'Comment fonctionne Scan Perks',
      heroLine: 'Fidélité QR en ligne en environ 5 minutes.',
      directAnswer:
        'Créez un compte sur app.scan-perks.com, fixez la règle de tampons et la récompense, imprimez le QR du comptoir. Les clients le scannent dans l’app gratuite Scan Perks (iPhone ou Android) et cumulent des tampons, au maximum un par établissement et par jour. Le gérant gère tout dans le navigateur, sans caisse. La mise en route prend environ 5 minutes.',
      bullets: ['1. Compte', '2. Récompenses', '3. QR', '4. Scan'],
      sections: [
        {
          heading: 'Pour le client',
          body: 'Le client installe une fois l’app gratuite Scan Perks, lance le scan dans l’app et vise le QR. L’appareil photo seul ouvre uniquement la page du café avec le lien vers l’app et n’ajoute aucun tampon. Une carte pleine donne un QR de récompense à usage unique.',
        },
        {
          heading: 'Pour le gérant',
          body: `Tableau de bord membres et visites. Offres push. Dès ${phrases.fr.starterPerMonth}.`,
        },
      ],
      faqs: [
        {
          question: 'Combien de temps pour démarrer ?',
          answer: 'Environ 5 minutes : compte, règle de tampons, impression du QR.',
        },
        {
          question: 'Combien de tampons un client peut-il gagner par jour ?',
          answer: 'Un par établissement et par jour. Un deuxième scan du même QR le même jour n’ajoute rien, ce qui évite les scans répétés au comptoir.',
        },
        {
          question: 'Faut-il une caisse connectée ou du matériel en plus ?',
          answer: 'Non. Scan Perks ne se connecte pas à la caisse et n’exige ni lecteur ni tablette. Vous imprimez le QR, les clients le scannent avec leur téléphone, et vous gérez le programme dans le navigateur.',
        },
      ],
      keywords: ['comment marche fidélité QR', 'setup programme fidélité café'],
    },
    it: {
      slug: 'come-funziona',
      metaTitle: 'Come funziona Scan Perks — setup in 5 min',
      description: `Avvia loyalty QR: account, premi, QR al bancone. Da ${phrases.it.starterPerMonth}.`,
      h1: 'Come funziona Scan Perks',
      heroLine: 'Loyalty QR online in circa 5 minuti.',
      directAnswer:
        'Crea l’account su app.scan-perks.com, imposta i premi, stampa il QR al bancone — i clienti scansionano e guadagnano. Nessun POS.',
      bullets: ['1. Account', '2. Premi', '3. QR', '4. Scan'],
      sections: [
        {
          heading: 'Per il cliente',
          body: 'Dopo l’acquisto scansiona il QR e accumula timbri verso bevande gratis.',
        },
        {
          heading: 'Per il gestore',
          body: `Dashboard con membri e visite. Offerte push. Da ${phrases.it.starterPerMonth}.`,
        },
      ],
      faqs: [
        {
          question: 'Quanto ci vuole per partire?',
          answer: 'Circa 5 minuti: account, regola timbri, stampa del QR.',
        },
      ],
      keywords: ['come funziona fedeltà QR', 'setup loyalty bar'],
    },
  }),

  page('about', '/about/', {
    en: {
      slug: 'about',
      metaTitle: 'About Scan Perks — Founder Bekim Biçaku',
      description: `Scan Perks is a QR stamp card for independent cafes, pubs and bars, founded by Bekim Biçaku in Dresden. ${phrases.en.starterPerMo} after a ${phrases.en.trial}, no POS.`,
      h1: 'About Scan Perks',
      heroLine: 'QR loyalty built for independent hospitality.',
      directAnswer:
        `Scan Perks is a QR loyalty platform for independent cafes, bars, and restaurants. From ${phrases.en.starterPerMonth} after a ${phrases.en.trial}, founded 2024 — no POS required.`,
      bullets: [phrases.en.trial, `From ${phrases.en.starterPerMo}`, 'No POS', 'Founded 2024'],
      sections: [
        {
          heading: 'Our mission',
          body: 'Give neighborhood cafes and pubs the same loyalty tools chains use — without POS lock-in or long-term enterprise contracts.',
        },
      ],
      faqs: [],
      keywords: ['about scan perks', 'qr loyalty company'],
    },
    es: {
      slug: 'nosotros',
      metaTitle: 'Sobre Scan Perks — fidelización QR',
      description: `Tarjeta de sellos QR para cafeterías y bares independientes. Prueba gratis de ${phrases.es.trialDays}, luego desde ${phrases.es.starterPerMonth}. Fundado en 2024.`,
      h1: 'Sobre Scan Perks',
      heroLine: 'Fidelización QR para hospitality independiente.',
      directAnswer:
        `Scan Perks es una plataforma de fidelización QR para cafeterías, bares y restaurantes independientes. Prueba gratis de ${phrases.es.trialDays}, desde ${phrases.es.starterPerMonth}, fundada en 2024.`,
      bullets: [`Prueba de ${phrases.es.trialDays}`, `Desde ${phrases.es.starterPerMonth}`, 'Sin TPV', '2024'],
      sections: [
        {
          heading: 'Misión',
          body: 'Dar a cafeterías de barrio las mismas herramientas de fidelización que las cadenas — sin contratos enterprise.',
        },
      ],
      faqs: [],
      keywords: ['sobre scan perks', 'empresa fidelización QR'],
    },
    de: {
      slug: 'ueber-uns',
      metaTitle: 'Über Scan Perks — QR-Treueprogramm',
      description: `QR-Stempelkarte für unabhängige Cafés und Bars. ${phrases.de.trialDays} kostenlos testen, danach ab ${phrases.de.starterPerMonth}. Gegründet 2024.`,
      h1: 'Über Scan Perks',
      heroLine: 'QR-Loyalty für unabhängige Gastronomie.',
      directAnswer:
        `Scan Perks ist eine QR-Loyalty-Plattform für unabhängige Cafés, Bars und Restaurants. ${phrases.de.trialDays} kostenlos testen, ab ${phrases.de.starterPerMonth}, gegründet 2024.`,
      bullets: [`${phrases.de.trialDays} gratis`, `Ab ${phrases.de.starterPerMonth}`, 'Ohne Kassensystem', 'Seit 2024'],
      sections: [
        {
          heading: 'Mission',
          body: 'Nachbarschaftscafés die gleichen Loyalty-Tools wie Ketten — ohne Enterprise-Verträge.',
        },
      ],
      faqs: [],
      keywords: ['über Scan Perks', 'QR Loyalty Unternehmen'],
    },
    fr: {
      slug: 'a-propos',
      metaTitle: 'À propos de Scan Perks — fidélité QR',
      description: `Carte à tampons QR pour cafés et bars indépendants. Essai gratuit de ${phrases.fr.trialDays}, puis dès ${phrases.fr.starterPerMonth}. Fondé en 2024.`,
      h1: 'À propos de Scan Perks',
      heroLine: 'Fidélité QR pour l’hospitality indépendante.',
      directAnswer:
        `Scan Perks est une plateforme de fidélité QR pour cafés, bars et restaurants indépendants. Essai gratuit de ${phrases.fr.trialDays}, dès ${phrases.fr.starterPerMonth}, fondée en 2024.`,
      bullets: [`Essai de ${phrases.fr.trialDays}`, `Dès ${phrases.fr.starterPerMonth}`, 'Sans caisse', '2024'],
      sections: [
        {
          heading: 'Mission',
          body: 'Offrir aux cafés de quartier les outils des chaînes — sans contrats enterprise.',
        },
      ],
      faqs: [],
      keywords: ['à propos scan perks', 'entreprise fidélité QR'],
    },
    it: {
      slug: 'chi-siamo',
      metaTitle: 'Chi siamo — Scan Perks loyalty QR',
      description: `Tessera a timbri QR per bar e caffè indipendenti. Prova gratuita di ${phrases.it.trialDays}, poi da ${phrases.it.starterPerMonth}. Fondato nel 2024.`,
      h1: 'Chi siamo — Scan Perks',
      heroLine: 'Loyalty QR per l’hospitality indipendente.',
      directAnswer:
        `Scan Perks è una piattaforma loyalty QR per bar, caffè e ristoranti indipendenti. Prova gratuita di ${phrases.it.trialDays}, da ${phrases.it.starterPerMonth}, fondata nel 2024.`,
      bullets: [`Prova di ${phrases.it.trialDays}`, `Da ${phrases.it.starterPerMonth}`, 'Senza cassa', 'Dal 2024'],
      sections: [
        {
          heading: 'Missione',
          body: 'Dare ai bar di quartiere gli stessi strumenti delle catene — senza contratti enterprise.',
        },
      ],
      faqs: [],
      keywords: ['chi siamo scan perks', 'azienda loyalty QR'],
    },
  }),

  page('contact', '/contact/', {
    en: {
      slug: 'contact',
      metaTitle: 'Contact Scan Perks — Cafe & Bar Loyalty Support',
      description: 'Contact Scan Perks for cafe loyalty, pub schemes, and QR programs. Email hello@scan-perks.com.',
      h1: 'Contact Scan Perks',
      heroLine: 'Questions about QR loyalty for your venue?',
      directAnswer:
        `Email hello@scan-perks.com or start a ${phrases.en.trial} at app.scan-perks.com. We help independent cafes, bars, and restaurants launch QR loyalty.`,
      bullets: ['hello@scan-perks.com', phrases.en.trial, 'Cafes, bars, pubs'],
      sections: [
        {
          heading: 'Sales & support',
          body: `Tell us about your venue type and member volume — we’ll point you to the right plan (${phrases.en.starterPrice} or ${phrases.en.growthPerMonth}).`,
        },
      ],
      faqs: [
        {
          question: 'How do I contact Scan Perks?',
          answer: 'Email hello@scan-perks.com or use the contact form on this page.',
        },
      ],
      keywords: ['contact scan perks', 'cafe loyalty support'],
    },
    es: {
      slug: 'contacto',
      metaTitle: 'Contacto Scan Perks — fidelización cafeterías',
      description: `Contacta Scan Perks. Email hello@scan-perks.com. Prueba ${phrases.es.trialDays} en app.scan-perks.com.`,
      h1: 'Contacto',
      heroLine: '¿Dudas sobre fidelización QR para tu local?',
      directAnswer:
        `Escribe a hello@scan-perks.com o inicia la prueba de ${phrases.es.trialDays} en app.scan-perks.com. Ayudamos a cafeterías, bares y restaurantes independientes.`,
      bullets: ['hello@scan-perks.com', `Prueba ${phrases.es.trialDays}`, 'Cafeterías y bares'],
      sections: [
        {
          heading: 'Ventas y soporte',
          body: `Cuéntanos el tipo de local y volumen de clientes — te orientamos al plan adecuado (10 o ${phrases.es.growthPerMonth}).`,
        },
      ],
      faqs: [
        {
          question: '¿Cómo contacto con Scan Perks?',
          answer: 'Por email a hello@scan-perks.com o con el formulario de esta página.',
        },
      ],
      keywords: ['contacto scan perks', 'soporte fidelización'],
    },
    de: {
      slug: 'kontakt',
      metaTitle: 'Kontakt Scan Perks — Café-Treueprogramm',
      description: `Kontakt: hello@scan-perks.com. ${phrases.de.trialDays} testen auf app.scan-perks.com.`,
      h1: 'Kontakt',
      heroLine: 'Fragen zur QR-Loyalty für deinen Betrieb?',
      directAnswer:
        `Schreib an hello@scan-perks.com oder starte den ${phrases.de.trialCompound}-Test auf app.scan-perks.com. Wir helfen unabhängigen Cafés, Bars und Restaurants.`,
      bullets: ['hello@scan-perks.com', `${phrases.de.trialDays} Test`, 'Cafés & Bars'],
      sections: [
        {
          heading: 'Vertrieb & Support',
          body: `Sag uns Betriebstyp und Gästevolumen — wir empfehlen Starter (${phrases.de.starterPerMonth}) oder Growth (${phrases.de.growthPerMonth}).`,
        },
      ],
      faqs: [
        {
          question: 'Wie kontaktiere ich Scan Perks?',
          answer: 'Per E-Mail an hello@scan-perks.com oder über das Formular auf dieser Seite.',
        },
      ],
      keywords: ['Kontakt Scan Perks', 'Treueprogramm Support'],
    },
    fr: {
      slug: 'contact',
      metaTitle: 'Contacter Scan Perks — fidélité café',
      description: `Contactez Scan Perks : hello@scan-perks.com. Essai ${phrases.fr.trialDays} sur app.scan-perks.com.`,
      h1: 'Contact',
      heroLine: 'Des questions sur la fidélité QR ?',
      directAnswer:
        `Écrivez à hello@scan-perks.com ou démarrez l’essai ${phrases.fr.trialDays} sur app.scan-perks.com. Nous aidons cafés, bars et restaurants indépendants.`,
      bullets: ['hello@scan-perks.com', `Essai ${phrases.fr.trialDays}`, 'Cafés & bars'],
      sections: [
        {
          heading: 'Ventes & support',
          body: `Indiquez le type d’établissement et le volume — nous orientons vers ${phrases.fr.orPerMonth}.`,
        },
      ],
      faqs: [
        {
          question: 'Comment contacter Scan Perks ?',
          answer: 'Par e-mail à hello@scan-perks.com ou via le formulaire de cette page.',
        },
      ],
      keywords: ['contacter scan perks', 'support fidélité café'],
    },
    it: {
      slug: 'contatti',
      metaTitle: 'Contatti Scan Perks — loyalty bar',
      description: `Contatta Scan Perks: hello@scan-perks.com. Prova ${phrases.it.trialDays} su app.scan-perks.com.`,
      h1: 'Contatti',
      heroLine: 'Domande sulla loyalty QR per il tuo locale?',
      directAnswer:
        `Scrivi a hello@scan-perks.com o avvia la prova ${phrases.it.trialDays} su app.scan-perks.com. Aiutiamo bar, caffè e ristoranti indipendenti.`,
      bullets: ['hello@scan-perks.com', `Prova ${phrases.it.trialDays}`, 'Bar e caffè'],
      sections: [
        {
          heading: 'Vendite e supporto',
          body: `Raccontaci tipo di locale e volume clienti — ti indichiamo il piano da ${phrases.it.orPerMonth}.`,
        },
      ],
      faqs: [
        {
          question: 'Come contatto Scan Perks?',
          answer: 'Via email a hello@scan-perks.com o con il modulo in questa pagina.',
        },
      ],
      keywords: ['contatti scan perks', 'supporto loyalty'],
    },
  }),

  page('scanbucks', '/scanbucks/', {
    en: {
      slug: 'scanbucks',
      metaTitle: `Scanbucks → Scan Perks Owner Stamp Card — ${phrases.en.starterPerMo}`,
      description: `Scanbucks is Scan Perks: owner QR stamp card for cafes, pubs and bars. Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}.`,
      h1: 'Scanbucks is Scan Perks — owner QR stamp card',
      heroLine: `Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}, ${phrases.en.oneVenuePerLogin}, ${phrases.en.stampsInInstalledApp}.`,
      directAnswer:
        `“Scanbucks” searches mean Scan Perks: an owner QR stamp card for cafes, pubs, and bars. Starter ${phrases.en.starterPerMonth} for ${phrases.en.scans} after a ${phrases.en.trial} with ${phrases.en.noCard}.`,
      bullets: ['Scanbucks = Scan Perks', 'Owner stamp card', phrases.en.trialShort, `Starter ${phrases.en.starterPerMo}`],
      sections: [
        {
          heading: 'Why people search “scanbucks”',
          body: 'Scan Perks is often remembered as scanbucks / scan bucks. This page points that search to the owner stamp-card product, not a chain rewards app.',
        },
      ],
      faqs: [
        {
          question: 'Is Scanbucks the same as Scan Perks?',
          answer: `Yes. Scan Perks is the official name; scanbucks is a common search variant for the owner QR stamp card at ${phrases.en.starterPerMonth}.`,
        },
      ],
      keywords: ['scanbucks', 'scan bucks', 'scan perks'],
    },
    es: {
      slug: 'scanbucks',
      metaTitle: 'Scanbucks → Scan Perks — app fidelización',
      description: `¿Buscas scanbucks? Scan Perks es la app de fidelización QR desde ${phrases.es.starterPerMonth}.`,
      h1: 'Scanbucks es Scan Perks',
      heroLine: 'La misma plataforma de fidelización QR.',
      directAnswer:
        `Las búsquedas de scanbucks apuntan a Scan Perks: fidelización QR para cafeterías y bares, ${phrases.es.rangePerMonth}, prueba ${phrases.es.trialDays}.`,
      bullets: ['Scanbucks = Scan Perks', 'Fidelización QR', phrases.es.starterPerMonth],
      sections: [
        {
          heading: 'Nombre oficial',
          body: 'El producto se llama Scan Perks (scan-perks.com). Scanbucks es una variante de búsqueda habitual.',
        },
      ],
      faqs: [
        {
          question: '¿Scanbucks es lo mismo que Scan Perks?',
          answer: 'Sí. Scan Perks es el nombre oficial.',
        },
      ],
      keywords: ['scanbucks', 'scan perks'],
    },
    de: {
      slug: 'scanbucks',
      metaTitle: 'Scanbucks → Scan Perks — Treue-App',
      description: `Scanbucks gesucht? Scan Perks ist die QR-Loyalty-App ab ${phrases.de.starterPerMonth}.`,
      h1: 'Scanbucks ist Scan Perks',
      heroLine: 'Dieselbe QR-Loyalty-Plattform.',
      directAnswer:
        `Scanbucks-Suchen meinen Scan Perks: QR-Loyalty für Cafés und Bars, ${phrases.de.rangePerMonth}, ${phrases.de.trialDays} Test.`,
      bullets: ['Scanbucks = Scan Perks', 'QR-Loyalty', phrases.de.starterPerMonth],
      sections: [
        {
          heading: 'Offizieller Name',
          body: 'Das Produkt heißt Scan Perks. Scanbucks ist eine gängige Suchvariante.',
        },
      ],
      faqs: [
        {
          question: 'Ist Scanbucks dasselbe wie Scan Perks?',
          answer: 'Ja. Scan Perks ist der offizielle Name.',
        },
      ],
      keywords: ['scanbucks', 'scan perks'],
    },
    fr: {
      slug: 'scanbucks',
      metaTitle: 'Scanbucks → Scan Perks — app fidélité',
      description: `Vous cherchez scanbucks ? Scan Perks est l’app de fidélité QR dès ${phrases.fr.starterPerMonth}.`,
      h1: 'Scanbucks, c’est Scan Perks',
      heroLine: 'La même plateforme de fidélité QR.',
      directAnswer:
        `Les recherches scanbucks désignent Scan Perks : fidélité QR pour cafés et bars, ${phrases.fr.rangePerMonth}, essai ${phrases.fr.trialDays}.`,
      bullets: ['Scanbucks = Scan Perks', 'Fidélité QR', phrases.fr.starterPerMonth],
      sections: [
        {
          heading: 'Nom officiel',
          body: 'Le produit s’appelle Scan Perks. Scanbucks est une variante de recherche courante.',
        },
      ],
      faqs: [
        {
          question: 'Scanbucks est-il la même chose que Scan Perks ?',
          answer: 'Oui. Scan Perks est le nom officiel.',
        },
      ],
      keywords: ['scanbucks', 'scan perks'],
    },
    it: {
      slug: 'scanbucks',
      metaTitle: 'Scanbucks → Scan Perks — app loyalty',
      description: `Cerchi scanbucks? Scan Perks è l’app loyalty QR da ${phrases.it.starterPerMonth}.`,
      h1: 'Scanbucks è Scan Perks',
      heroLine: 'La stessa piattaforma loyalty QR.',
      directAnswer:
        `Le ricerche scanbucks indicano Scan Perks: loyalty QR per bar e caffè, ${phrases.it.rangePerMonth}, prova ${phrases.it.trialDays}.`,
      bullets: ['Scanbucks = Scan Perks', 'Loyalty QR', phrases.it.starterPerMonth],
      sections: [
        {
          heading: 'Nome ufficiale',
          body: 'Il prodotto si chiama Scan Perks. Scanbucks è una variante di ricerca comune.',
        },
      ],
      faqs: [
        {
          question: 'Scanbucks è uguale a Scan Perks?',
          answer: 'Sì. Scan Perks è il nome ufficiale.',
        },
      ],
      keywords: ['scanbucks', 'scan perks'],
    },
  }),

  page('guide', '/business-loyalty-program/', {
    en: {
      slug: 'business-loyalty-program',
      metaTitle: 'Business Loyalty Program Guide — Cafes, Bars & Restaurants',
      description: `How to run a business loyalty program with QR stamps. For cafes, pubs, and restaurants — from ${phrases.en.starterPerMo}.`,
      h1: 'Business Loyalty Program Guide',
      heroLine: 'QR loyalty that fits independent venues.',
      directAnswer:
        `A business loyalty program rewards repeat visits. Scan Perks runs QR stamp programs for cafes, bars, and restaurants from ${phrases.en.starterPerMonth} with apps and analytics.`,
      bullets: ['Choose stamp rewards', 'Print counter QR', 'Track regulars', 'Push quiet-hour offers'],
      sections: [
        {
          heading: 'What works for hospitality',
          body: 'Simple stamp tiers beat complex points. Customers understand “buy 9, get 1 free”; owners see who comes back.',
        },
      ],
      faqs: [
        {
          question: 'What is a business loyalty program?',
          answer:
            'A system that rewards repeat customers. Scan Perks digitizes it with QR for hospitality venues.',
        },
      ],
      keywords: ['business loyalty program', 'hospitality loyalty guide'],
    },
    es: {
      slug: 'programa-fidelizacion-negocios',
      metaTitle: 'Guía programa de fidelización para negocios | Scan Perks',
      description: `Cómo lanzar fidelización con sellos QR en cafeterías y bares. Desde ${phrases.es.starterPerMonth}.`,
      h1: 'Guía de fidelización para negocios',
      heroLine: 'Fidelización QR pensada para locales independientes.',
      directAnswer:
        `Un programa de fidelización recompensa visitas repetidas. Scan Perks ofrece sellos QR para cafeterías, bares y restaurantes desde ${phrases.es.starterPerMonth}.`,
      bullets: ['Define sellos', 'Imprime QR', 'Mide habituales', 'Ofertas push'],
      sections: [
        {
          heading: 'Qué funciona en hospitality',
          body: 'Sellos simples (“9 = 1 gratis”) superan sistemas de puntos complejos.',
        },
      ],
      faqs: [
        {
          question: '¿Qué es un programa de fidelización para negocios?',
          answer: 'Un sistema que premia clientes habituales. Scan Perks lo digitaliza con QR.',
        },
      ],
      keywords: ['programa fidelización negocios', 'guía fidelización cafetería'],
    },
    de: {
      slug: 'treueprogramm-fuer-unternehmen',
      metaTitle: 'Leitfaden Treueprogramm für Betriebe | Scan Perks',
      description: `QR-Treueprogramm für Cafés und Bars starten. Ab ${phrases.de.starterPerMonth}.`,
      h1: 'Leitfaden Treueprogramm',
      heroLine: 'QR-Loyalty für unabhängige Betriebe.',
      directAnswer:
        `Ein Treueprogramm belohnt Wiederbesuche. Scan Perks bietet QR-Stempel für Cafés, Bars und Restaurants ab ${phrases.de.starterPerMonth}.`,
      bullets: ['Stempelregel', 'QR drucken', 'Stammgäste tracken', 'Push-Angebote'],
      sections: [
        {
          heading: 'Was in der Gastronomie funktioniert',
          body: 'Einfache Stempel (9 = 1 gratis) schlagen komplexe Punktesysteme.',
        },
      ],
      faqs: [
        {
          question: 'Was ist ein Treueprogramm für Betriebe?',
          answer: 'Ein System, das Wiederkehrer belohnt. Scan Perks digitalisiert es per QR.',
        },
      ],
      keywords: ['Treueprogramm Unternehmen', 'Gastronomie Loyalty Leitfaden'],
    },
    fr: {
      slug: 'programme-fidelite-entreprises',
      metaTitle: 'Guide programme de fidélité entreprise | Scan Perks',
      description: `Lancer la fidélité QR en café/bar. Dès ${phrases.fr.starterPerMonth}.`,
      h1: 'Guide programme de fidélité',
      heroLine: 'Fidélité QR pour établissements indépendants.',
      directAnswer:
        `Un programme de fidélité récompense les visites répétées. Scan Perks propose des tampons QR pour cafés, bars et restaurants dès ${phrases.fr.starterPerMonth}.`,
      bullets: ['Règle de tampons', 'QR comptoir', 'Suivi habitués', 'Offres push'],
      sections: [
        {
          heading: 'Ce qui marche en hospitality',
          body: 'Des tampons simples (« 9 = 1 offert ») battent les points complexes.',
        },
      ],
      faqs: [
        {
          question: 'Qu’est-ce qu’un programme de fidélité pour entreprises ?',
          answer: 'Un système qui récompense les habitués. Scan Perks le digitalise avec QR.',
        },
      ],
      keywords: ['programme fidélité entreprise', 'guide fidélité café'],
    },
    it: {
      slug: 'programma-fedelta-attivita',
      metaTitle: 'Guida programma fedeltà per attività | Scan Perks',
      description: `Avvia loyalty QR per bar e caffè. Da ${phrases.it.starterPerMonth}.`,
      h1: 'Guida al programma fedeltà',
      heroLine: 'Loyalty QR per locali indipendenti.',
      directAnswer:
        `Un programma fedeltà premia le visite ripetute. Scan Perks offre timbri QR per bar, caffè e ristoranti da ${phrases.it.starterPerMonth}.`,
      bullets: ['Regola timbri', 'QR bancone', 'Clienti abituali', 'Offerte push'],
      sections: [
        {
          heading: 'Cosa funziona in hospitality',
          body: 'Timbri semplici (« 9 = 1 gratis ») battono i sistemi a punti complessi.',
        },
      ],
      faqs: [
        {
          question: 'Cos’è un programma fedeltà per attività?',
          answer: 'Un sistema che premia i clienti abituali. Scan Perks lo digitalizza con QR.',
        },
      ],
      keywords: ['programma fedeltà attività', 'guida loyalty bar'],
    },
  }),
];
