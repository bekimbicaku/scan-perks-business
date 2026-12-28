import type { Locale } from './config';
import { localePath } from './config';
import { phrases, siteFacts } from '../data/site-facts';

export interface LocalizedFaq {
  question: string;
  answer: string;
}

export interface LocalizedPageContent {
  /** URL slug for this locale (no leading/trailing slash) */
  slug: string;
  metaTitle: string;
  description: string;
  h1: string;
  heroLine: string;
  directAnswer: string;
  bullets: string[];
  sections: { heading: string; body: string }[];
  faqs: LocalizedFaq[];
  keywords: string[];
  relatedLinks?: { href: string; label: string }[];
}

export interface LocalizedPageDef {
  id: string;
  /** English root path when locale is en — maps to existing site URLs where possible */
  enPath: string;
  content: Record<Locale, LocalizedPageContent>;
}

function page(
  id: string,
  enPath: string,
  content: Record<Locale, LocalizedPageContent>
): LocalizedPageDef {
  return { id, enPath, content };
}

/** Core + vertical SEO pages — localized (not machine-mirrored titles) */
export const localizedPages: LocalizedPageDef[] = [
  page('home', '/', {
    en: {
      slug: '',
      metaTitle: `QR Stamp Card for Cafes, Pubs & Bars — ${phrases.en.starterPerMo} | Scan Perks`,
      description:
        `Owner QR stamp card for cafes, pubs and bars. Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trial} with ${phrases.en.noCard}. ${phrases.en.oneVenuePerLoginCap}. ${phrases.en.stampsInInstalledAppCap}. No POS.`,
      h1: 'QR stamp card for cafes, pubs and bars',
      heroLine: `QR stamp card for cafe & bar owners — Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), ${phrases.en.trialShort}.`,
      directAnswer:
        `Scan Perks is a QR stamp card for independent cafe, pub, and bar owners — not a chain consumer rewards app. Starter is ${phrases.en.starterPerMonth} for ${phrases.en.scans} after a ${phrases.en.trial} with ${phrases.en.noCard}. ${phrases.en.oneVenuePerLoginCap}. ${phrases.en.stampsInInstalledAppCap}.`,
      bullets: ['For venue owners', 'QR stamp card', phrases.en.trialShort, `Starter ${phrases.en.starterPerMo}`],
      sections: [],
      faqs: [],
      keywords: ['cafe loyalty app', 'pub loyalty scheme', 'qr code loyalty program'],
    },
    es: {
      slug: '',
      metaTitle: 'Tarjeta de sellos QR para cafeterías, pubs y bares | Scan Perks',
      description:
        `Programa de fidelización QR para cafeterías, bares y restaurantes. Sellos digitales desde ${phrases.es.starterPerMonth}. Prueba ${phrases.es.trialDays} gratis.`,
      h1: 'Tarjeta de sellos QR para cafeterías, pubs y bares',
      heroLine: `Fidelización QR para cafeterías independientes — desde ${phrases.es.starterPerMonth}.`,
      directAnswer:
        `Scan Perks es un programa de fidelización QR para cafeterías, bares y restaurantes independientes. Los clientes escanean un código QR para ganar sellos; el local gestiona recompensas en app.scan-perks.com desde ${phrases.es.starterPerMonth}, sin integrar el TPV.`,
      bullets: ['Sellos digitales QR', 'Apps iOS y Android', 'Sin TPV obligatorio', `Desde ${phrases.es.starterPerMonth}`],
      sections: [
        {
          heading: 'Fidelización pensada para cafeterías',
          body: 'Un programa de fidelización para cafeterías debe ser rápido en barra. Con Scan Perks el cliente escanea el QR, acumula sellos (p. ej. 9 cafés = 1 gratis) y el dueño ve quiénes son los habituales.',
        },
        {
          heading: 'Más barato que las suites enterprise',
          body: `Scan Perks cuesta ${phrases.es.rangePerMonth}, con prueba de ${phrases.es.trialDays} (${phrases.es.noCard}) y sin contrato anual.`,
        },
      ],
      faqs: [
        {
          question: '¿Qué es un programa de fidelización para cafeterías?',
          answer:
            `Es un sistema de recompensas por visitas (sellos, puntos o bebidas gratis). Scan Perks lo digitaliza con QR: ${phrases.es.starterPerMonth}, apps iOS/Android, sin TPV.`,
        },
      ],
      keywords: ['tarjeta de sellos QR para cafeterías, pubs y bares', 'app fidelización café', 'tarjetas fidelización QR'],
    },
    de: {
      slug: '',
      metaTitle: 'Scan Perks Übersicht: QR-Stempelkarte für Betriebe',
      description:
        `Scan Perks ist die Markenübersicht zur QR-Stempelkarte für unabhängige Betriebe. ${phrases.de.trialDays} testen (${phrases.de.noCard}), Starter ${phrases.de.starterPerMonth} (${phrases.de.scans}).`,
      h1: 'Scan Perks: QR-Stempelkarte für unabhängige Betriebe',
      heroLine: `Markenübersicht für Inhaber — Starter ${phrases.de.starterPerMonth} (${phrases.de.scans}), ${phrases.de.trialDays} testen (${phrases.de.noCard}). Café-, Bar- und QR-Seiten stehen darunter.`,
      directAnswer:
        `Scan Perks ist eine QR-Stempelkarte für unabhängige Betriebe. Gäste sammeln Stempel in der kostenlosen Scan-Perks-App (iOS/Android); Betreiber verwalten alles unter app.scan-perks.com ab ${phrases.de.starterPerMonth} — ohne Kassensystem und 1 Standort pro Login. Café-Suchen gehören auf /de/treueprogramm-cafes/, Pub- und Bar-Suchen auf /de/treueprogramm-bars/, allgemeine QR- und Stempel-Suchen auf /de/qr-treueprogramm/.`,
      bullets: ['Markenübersicht', 'Stempel in der App', '1 Standort pro Login', `Ab ${phrases.de.starterPerMonth}`],
      sections: [
        {
          heading: 'Welche Seite welche Suche bedient',
          body: 'Diese Startseite ist die Übersicht zu Scan Perks. Treueprogramm für Cafés: /de/treueprogramm-cafes/. Pub-Treueprogramm und Bar-Treueprogramm: /de/treueprogramm-bars/. QR-Treueprogramm und Stempelkarte: /de/qr-treueprogramm/.',
        },
        {
          heading: 'Feste monatliche Preise ohne Enterprise-Vertrag',
          body: `Starter kostet ${phrases.de.starterPerMonth} (${phrases.de.scans}), Growth ${phrases.de.growthPerMonth} (${phrases.de.unlimitedScans}, keine unbegrenzten Push-Nachrichten). Vorab ${phrases.de.trialDays} testen, ${phrases.de.noCard}, monatlich kündbar.`,
        },
      ],
      faqs: [
        {
          question: 'Was ist Scan Perks?',
          answer:
            `Scan Perks ist eine QR-Stempelkarte für unabhängige Betriebe. Gäste sammeln Stempel in der App, Inhaber verwalten den Standort im Browser. ${phrases.de.starterPerMonth}, ohne POS-Integration. Café-Details: /de/treueprogramm-cafes/.`,
        },
        {
          question: 'Müssen Gäste für Scan Perks eine App installieren?',
          answer:
            'Ja, die kostenlose Scan-Perks-App für iPhone oder Android. Nur in der installierten App werden Stempel gutgeschrieben; über die App kannst du auch Push-Angebote senden.',
        },
      ],
      keywords: ['Scan Perks', 'QR-Stempelkarte', 'Scan Perks Übersicht'],
      relatedLinks: [
        { href: '/de/treueprogramm-cafes/', label: 'Treueprogramm für Cafés' },
        { href: '/de/treueprogramm-bars/', label: 'Pub-Treueprogramm und Bar-Treueprogramm' },
        { href: '/de/qr-treueprogramm/', label: 'QR-Treueprogramm' },
        { href: '/de/scanbucks/', label: 'Scanbucks' },
      ],
    },
    fr: {
      slug: '',
      metaTitle: `Scan Perks — Programme de fidélité cafés dès ${phrases.fr.starterPerMonth}`,
      description:
        `Fidélité QR pour cafés, bars & restos : tampons dans l’app gratuite. Essai ${phrases.fr.trialDays} (${phrases.fr.noCard}), puis ${phrases.fr.starterPerMonth} (${phrases.fr.scans}).`,
      h1: 'Programme de fidélité numérique pour cafés',
      heroLine: `Fidélité QR pour cafés indépendants — Starter ${phrases.fr.starterPerMonth} (${phrases.fr.scans}), essai ${phrases.fr.trialDays} (${phrases.fr.noCard}).`,
      directAnswer:
        `Scan Perks est une carte à tampons QR pour cafés, bars et restaurants indépendants. Les clients scannent le QR du comptoir dans l’app gratuite Scan Perks (iOS/Android) ; le gérant pilote tout sur app.scan-perks.com dès ${phrases.fr.starterPerMonth} — sans caisse, 1 établissement par compte.`,
      bullets: ['Tampons dans l’app gratuite', '1 établissement par compte', 'Sans caisse obligatoire', `Dès ${phrases.fr.starterPerMonth}`],
      sections: [
        {
          heading: 'Comment ça marche au comptoir',
          body: 'Imprimez un QR pour le comptoir et choisissez votre récompense (ex. 8 tampons = 1 café offert). Le client scanne dans l’app gratuite Scan Perks (1 scan par jour et par lieu) ; l’appareil photo classique ouvre la page du café avec le lien de l’app sans ajouter de tampon.',
        },
        {
          heading: 'Tarifs simples, sans contrat caisse',
          body: `Starter coûte ${phrases.fr.starterPerMonth} (${phrases.fr.scans}) et Growth ${phrases.fr.growthPerMonth} (${phrases.fr.unlimitedScans}, hors notifications push illimitées). Essai ${phrases.fr.trialDays}, ${phrases.fr.noCard}, résiliable à tout moment.`,
        },
      ],
      faqs: [
        {
          question: 'Qu’est-ce qu’un programme de fidélité pour cafés ?',
          answer:
            `Un système de carte à tampons récompensant les visites régulières. Scan Perks le gère avec un QR au comptoir — dès ${phrases.fr.starterPerMonth}, sans intégration caisse.`,
        },
        {
          question: 'Les clients doivent-ils télécharger une application ?',
          answer:
            'Oui, l’app gratuite Scan Perks sur iOS ou Android. Les tampons sont collectés uniquement dans l’app installée, ce qui vous permet aussi d’envoyer des offres push.',
        },
      ],
      keywords: ['programme de fidélité pour cafés', 'fidélité café QR', 'carte de fidélité café'],
    },
    it: {
      slug: '',
      metaTitle: 'Carta a timbri QR per caffè, pub e bar | Scan Perks',
      description:
        `Programma loyalty QR per caffè, bar e ristoranti. Timbri digitali da ${phrases.it.starterPerMonth}. Prova ${phrases.it.trialDays} gratis.`,
      h1: 'Carta a timbri QR per caffè, pub e bar',
      heroLine: `Loyalty QR per locali indipendenti — da ${phrases.it.starterPerMonth}.`,
      directAnswer:
        `Scan Perks è un programma fedeltà QR per caffè, bar e ristoranti indipendenti. I clienti scansionano un QR per guadagnare timbri; il locale gestisce i premi su app.scan-perks.com da ${phrases.it.starterPerMonth}, senza collegare il POS.`,
      bullets: ['Timbri QR', 'App iOS e Android', 'Nessun POS obbligatorio', `Da ${phrases.it.starterPerMonth}`],
      sections: [
        {
          heading: 'Loyalty pensata per il bancone',
          body: 'Il cliente scansiona il QR, accumula timbri (es. 9 caffè = 1 gratis) e il gestore vede i clienti abituali in dashboard.',
        },
      ],
      faqs: [
        {
          question: 'Cos’è un programma fedeltà per bar e caffè?',
          answer:
            `Un sistema di premi per le visite (timbri, punti, bevande gratis). Scan Perks lo digitalizza con QR — da ${phrases.it.starterPerMonth}.`,
        },
      ],
      keywords: ['carta a timbri QR per caffè, pub e bar', 'programma fedeltà caffè', 'carta fedeltà QR'],
    },
  }),

  page('pricing', '/pricing/', {
    en: {
      slug: 'pricing',
      metaTitle: `Owner Loyalty Pricing — Starter ${phrases.en.starterPerMo}, Growth ${phrases.en.growthPerMo}`,
      description:
        `Cafe and pub owner pricing: Starter ${phrases.en.starterPerMo} (${phrases.en.scans}), Growth ${phrases.en.growthPerMo} (${phrases.en.unlimitedScans}). ${phrases.en.trial} with ${phrases.en.noCard}. No POS.`,
      h1: 'Owner loyalty pricing for cafes, pubs & bars',
      heroLine:
        `Starter ${phrases.en.starterPerMo} (${phrases.en.scans}) or Growth ${phrases.en.growthPerMo} (${phrases.en.unlimitedScans}) after a ${phrases.en.trialShort} with ${phrases.en.noCard}.`,
      directAnswer:
        `Scan Perks is self-serve owner pricing: Starter ${phrases.en.starterPerMonth} for ${phrases.en.scans}, Growth ${phrases.en.growthPerMonth} for ${phrases.en.unlimitedScans} (not unlimited push). ${phrases.en.trial} with ${phrases.en.noCard}, no annual contract.`,
      bullets: [`Starter ${phrases.en.starterPerMo}`, `Growth ${phrases.en.growthPerMo}`, phrases.en.trial, 'Cancel anytime'],
      sections: [],
      faqs: [
        {
          question: 'How much does cafe loyalty software cost?',
          answer: `Scan Perks: ${phrases.en.starterPerMonth} Starter (${phrases.en.scans}) or ${phrases.en.growthPerMonth} Growth (${phrases.en.unlimitedScans}) after a ${phrases.en.trial} with ${phrases.en.noCard}.`,
        },
      ],
      keywords: ['cafe loyalty pricing', 'loyalty app cost'],
    },
    es: {
      slug: 'precios',
      metaTitle: `Precios fidelización cafeterías — ${phrases.es.starterPerMonth} | Scan Perks`,
      description: `Programa de fidelización desde ${phrases.es.starterPerMonth}. Prueba ${phrases.es.trialDays}. Sin contratos anuales.`,
      h1: 'Precios simples para cafeterías y bares',
      heroLine: `Starter: ${phrases.es.starterPerMonth}, ${phrases.es.scans}. Growth: ${phrases.es.growthPerMonth}, ${phrases.es.unlimitedScans}.`,
      directAnswer:
        `Scan Perks cuesta ${phrases.es.starterPerMonth} (Starter, ${phrases.es.scans}) o ${phrases.es.growthPerMonth} (Growth, ${phrases.es.unlimitedScans}). Prueba ${phrases.es.trialDays}, ${phrases.es.noCard} para empezar, sin contrato anual.`,
      bullets: [`Starter ${phrases.es.starterPerMonth}`, `Growth ${phrases.es.growthPerMonth}`, `${phrases.es.trialDays} gratis`, 'Cancela cuando quieras'],
      sections: [],
      faqs: [
        {
          question: '¿Cuánto cuesta un programa de fidelización para cafeterías?',
          answer: `Scan Perks: ${phrases.es.starterPerMonth} (${phrases.es.scans}) o ${phrases.es.growthPerMonth} (${phrases.es.unlimitedScans}), con prueba de ${phrases.es.trialDays} y ${phrases.es.noCard}.`,
        },
      ],
      keywords: ['precio programa fidelización cafetería', 'app fidelización coste'],
    },
    de: {
      slug: 'preise',
      metaTitle: `Preise Treueprogramm Cafés — ab ${phrases.de.starterPerMonth} | Scan Perks`,
      description: `Scan Perks Preise für Cafés & Bars: Starter ${phrases.de.starterPerMonth} (${phrases.de.scans}), Growth ${phrases.de.growthPerMonth} (${phrases.de.unlimitedScans}). ${phrases.de.trialDays} testen, ${phrases.de.noCard}.`,
      h1: 'Preise für Cafés & Bars',
      heroLine: `Starter: ${phrases.de.starterPerMonth} (${phrases.de.scans}). Growth: ${phrases.de.growthPerMonth} (${phrases.de.unlimitedScans}).`,
      directAnswer:
        `Scan Perks kostet ${phrases.de.starterPerMonth} (Starter, ${phrases.de.scans}) oder ${phrases.de.growthPerMonth} (Growth, ${phrases.de.unlimitedScans}, nicht unbegrenzte Push-Nachrichten). Jedes Café startet mit ${phrases.de.trialDays} Test (${phrases.de.noCard}). Ein Login gilt für einen Standort, der Tarif ist monatlich kündbar, ein Kassensystem ist nicht nötig.`,
      bullets: [`Starter ${phrases.de.starterPerMonth}`, `Growth ${phrases.de.growthPerMonth}`, `${phrases.de.trialDays} testen`, 'Jederzeit kündbar'],
      sections: [
        {
          heading: 'Starter vs. Growth',
          body: `Starter (${phrases.de.starterPerMonth}) deckt ${phrases.de.scans} ab — genug für die meisten kleinen Cafés. Growth (${phrases.de.growthPerMonth}) bietet ${phrases.de.unlimitedScans} für stark besuchte Theken und Bars (Push-Nachrichten bleiben sinnvoll begrenzt).`,
        },
        {
          heading: `Was nach den ${phrases.de.trialDays} passiert`,
          body: `Die Testphase startet beim Erstellen des QR-Codes auf app.scan-perks.com (${phrases.de.noCard}). Ohne Zahlungsmittel pausiert nach ${siteFacts.trial.days} Tagen die Vergabe neuer Stempel; bereits gesammelte Stempel der Gäste bleiben erhalten.`,
        },
      ],
      faqs: [
        {
          question: 'Was kostet ein Treueprogramm für Cafés?',
          answer: `Scan Perks kostet ${phrases.de.orPerMonth}, inklusive ${phrases.de.trialDays} Test (${phrases.de.noCard}). Für Gäste ist die Scan-Perks-App kostenlos.`,
        },
        {
          question: 'Brauche ich pro Filiale einen eigenen Tarif?',
          answer: 'Ja. Ein Login gilt für einen Standort (1 Standort pro Login). Ein zweites Café erhält ein eigenes Konto.',
        },
        {
          question: 'Sind im Growth-Tarif unbegrenzte Push-Nachrichten enthalten?',
          answer: `Nein. Growth bedeutet ${phrases.de.unlimitedScans}: keine monatliche Grenze für gescannte Stempel an deiner Theke. Die Push-Angebote an Mitglieder bleiben begrenzt.`,
        },
        {
          question: `Was passiert nach den ${phrases.de.trialDays} Test?`,
          answer: `Mit hinterlegter Karte läuft Starter für ${phrases.de.starterPerMonth} weiter. Ohne Karte vergibt der QR keine neuen Stempel mehr; bereits gesammelte Stempel bleiben erhalten.`,
        },
      ],
      keywords: ['Treueprogramm Cafés Preise', 'Treueprogramm Kosten Café', 'Loyalty Software Preis'],
    },
    fr: {
      slug: 'tarifs',
      metaTitle: `Tarifs fidélité : ${phrases.fr.starterPerMonth} ou ${phrases.fr.growthPerMonth} | Scan Perks`,
      description: `Tarifs pour cafés, pubs et bars : carte à tampons QR. Starter ${phrases.fr.starterPerMonth} (${phrases.fr.scans}), Growth ${phrases.fr.growthPerMonth} (${phrases.fr.unlimitedScans}). Essai ${phrases.fr.trialDays}, ${phrases.fr.noCard}.`,
      h1: 'Tarifs pour cafés et bars',
      heroLine: `Starter : ${phrases.fr.starterPerMonth} (${phrases.fr.scans}). Growth : ${phrases.fr.growthPerMonth} (${phrases.fr.unlimitedScans}).`,
      directAnswer:
        `Scan Perks coûte ${phrases.fr.starterPerMonth} (Starter, ${phrases.fr.scans}) ou ${phrases.fr.growthPerMonth} (Growth, ${phrases.fr.unlimitedScans}, hors push illimité). Chaque café commence par un essai de ${phrases.fr.trialDays} (${phrases.fr.noCard}). Un compte correspond à un établissement, sans contrat annuel ni caisse à connecter.`,
      bullets: [`Starter ${phrases.fr.starterPerMonth}`, `Growth ${phrases.fr.growthPerMonth}`, `${phrases.fr.trialDays} gratuits`, 'Résiliable'],
      sections: [
        {
          heading: 'Starter vs Growth',
          body: `Starter (${phrases.fr.starterPerMonth}) inclut ${phrases.fr.scans}, adapté à la majorité des cafés indépendants. Growth (${phrases.fr.growthPerMonth}) offre des ${phrases.fr.unlimitedScans} pour les comptoirs à fort passage (sans notifications push illimitées).`,
        },
        {
          heading: `Après l’essai de ${phrases.fr.trialDays}`,
          body: `L’essai démarre à la création du QR sur app.scan-perks.com (${phrases.fr.noCard}). Sans carte enregistrée après ${siteFacts.trial.days} jours, le QR n’ajoute plus de nouveaux tampons, mais les tampons déjà acquis par vos clients sont conservés.`,
        },
      ],
      faqs: [
        {
          question: 'Combien coûte un programme de fidélité pour cafés ?',
          answer: `Scan Perks coûte ${phrases.fr.orPerMonth}, avec essai ${phrases.fr.trialDays} (${phrases.fr.noCard}). L’app client est gratuite.`,
        },
        {
          question: 'Puis-je gérer plusieurs cafés avec un seul compte ?',
          answer: 'Non, chaque compte correspond à 1 établissement. Un second café nécessite son propre abonnement.',
        },
        {
          question: 'Le forfait Growth inclut-il des notifications push illimitées ?',
          answer: `Non. Growth signifie des ${phrases.fr.unlimitedScans} : aucune limite mensuelle de tampons scannés à votre comptoir. Les offres push envoyées aux membres restent limitées.`,
        },
        {
          question: `Que se passe-t-il après l’essai de ${phrases.fr.trialDays} ?`,
          answer: `Avec une carte enregistrée, Starter continue à ${phrases.fr.starterPerMonth}. Sans carte, le QR n’ajoute plus de tampons ; les tampons déjà acquis sont conservés.`,
        },
      ],
      keywords: ['prix programme fidélité café', 'tarifs fidélité café QR', 'coût logiciel fidélité'],
    },
    it: {
      slug: 'prezzi',
      metaTitle: `Prezzi loyalty bar — da ${phrases.it.starterPerMonth} | Scan Perks`,
      description: `Programma fedeltà da ${phrases.it.starterPerMonth}. Prova ${phrases.it.trialDays}. Nessun contratto annuale.`,
      h1: 'Prezzi per bar e caffè',
      heroLine: `Starter: ${phrases.it.starterPerMonth}, ${phrases.it.scans}. Growth: ${phrases.it.growthPerMonth}, ${phrases.it.unlimitedScans}.`,
      directAnswer:
        `Scan Perks costa ${phrases.it.starterPerMonth} (Starter, ${phrases.it.scans}) o ${phrases.it.growthPerMonth} (Growth, ${phrases.it.unlimitedScans}). Prova ${phrases.it.trialDays}, ${phrases.it.noCard}, senza vincoli annuali.`,
      bullets: [`Starter ${phrases.it.starterPerMonth}`, `Growth ${phrases.it.growthPerMonth}`, `${phrases.it.trialDays} gratis`, 'Disdici quando vuoi'],
      sections: [],
      faqs: [
        {
          question: 'Quanto costa un programma fedeltà per bar?',
          answer: `Scan Perks: ${phrases.it.orPerMonth} dopo una prova di ${phrases.it.trialDays} (${phrases.it.noCard}).`,
        },
      ],
      keywords: ['prezzo programma fedeltà bar', 'costo app loyalty'],
    },
  }),

  page('features', '/features/', {
    en: {
      slug: 'features',
      metaTitle: `Cafe Loyalty App Features — ${phrases.en.starterPerMo} | Scan Perks`,
      description: `QR stamps, push offers, iOS/Android, analytics. Live in 5 min. ${phrases.en.trial}.`,
      h1: 'Cafe Loyalty App & QR Loyalty Features',
      heroLine: 'Everything to launch QR loyalty without enterprise cost.',
      directAnswer:
        'Scan Perks includes QR loyalty, digital stamps, push notifications, analytics, and print-ready posters. No POS. Setup ~5 minutes.',
      bullets: ['QR loyalty', 'Push offers', 'Analytics', 'iOS & Android'],
      sections: [],
      faqs: [],
      keywords: ['cafe loyalty app features', 'qr loyalty features'],
    },
    es: {
      slug: 'funciones',
      metaTitle: 'Funciones app fidelización cafeterías | Scan Perks',
      description: `Sellos QR, notificaciones, analítica, iOS/Android. Listo en 5 min. Prueba ${phrases.es.trialDays}.`,
      h1: 'Funciones de fidelización QR',
      heroLine: 'Todo para lanzar fidelización sin coste enterprise.',
      directAnswer:
        'Scan Perks incluye fidelización QR, sellos digitales, notificaciones push, analítica y carteles listos para imprimir. Sin TPV. Configuración ~5 minutos.',
      bullets: ['Fidelización QR', 'Push', 'Analítica', 'iOS y Android'],
      sections: [],
      faqs: [],
      keywords: ['funciones fidelización café', 'app sellos QR'],
    },
    de: {
      slug: 'funktionen',
      metaTitle: 'Funktionen Treueprogramm Café | Scan Perks',
      description: `QR-Stempel, Push, Analytics, iOS/Android. In 5 Min. live. ${phrases.de.trialDays} testen.`,
      h1: 'Funktionen des QR-Treueprogramms',
      heroLine: 'Alles für Loyalty ohne Enterprise-Kosten.',
      directAnswer:
        'Scan Perks bietet QR-Loyalty, digitale Stempel, Push-Benachrichtigungen, Analytics und druckfertige Poster. Kein POS. Setup ~5 Minuten.',
      bullets: ['QR-Loyalty', 'Push', 'Analytics', 'iOS & Android'],
      sections: [],
      faqs: [],
      keywords: ['Treueprogramm Funktionen', 'QR Stempel App'],
    },
    fr: {
      slug: 'fonctionnalites',
      metaTitle: 'Fonctionnalités fidélité café | Scan Perks',
      description: `Tampons QR, push, analytics, iOS/Android. En ligne en 5 min. Essai ${phrases.fr.trialDays}.`,
      h1: 'Fonctionnalités fidélité QR',
      heroLine: 'Tout pour lancer la fidélité sans coût enterprise.',
      directAnswer:
        'Scan Perks inclut fidélité QR, tampons digitaux, notifications push, analytics et affiches prêtes à imprimer. Sans caisse. Setup ~5 minutes.',
      bullets: ['Fidélité QR', 'Push', 'Analytics', 'iOS & Android'],
      sections: [],
      faqs: [],
      keywords: ['fonctionnalités fidélité café', 'app tampons QR'],
    },
    it: {
      slug: 'funzioni',
      metaTitle: 'Funzioni app loyalty bar | Scan Perks',
      description: `Timbri QR, push, analytics, iOS/Android. Online in 5 min. Prova ${phrases.it.trialDays}.`,
      h1: 'Funzioni loyalty QR',
      heroLine: 'Tutto per lanciare la loyalty senza costi enterprise.',
      directAnswer:
        'Scan Perks include loyalty QR, timbri digitali, push, analytics e poster pronti da stampare. Nessun POS. Setup ~5 minuti.',
      bullets: ['Loyalty QR', 'Push', 'Analytics', 'iOS e Android'],
      sections: [],
      faqs: [],
      keywords: ['funzioni loyalty bar', 'app timbri QR'],
    },
  }),
];
