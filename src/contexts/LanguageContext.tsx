import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Hero
    'hero.headline1': 'Eliminate manual document management tasks.',
    'hero.headline2': 'Automate the transition from delivery to invoicing in 24 hours.',
    'hero.subheadline': 'No more incomplete delivery files: our AI organizes and validates your documents and unblocks your invoicing.',
    'hero.cta.primary': 'Get your free audit',
    'hero.cta.secondary': 'See how it works',
    'hero.avant': 'Before',
    'hero.apres': 'After',
    'hero.disputeBanner': 'DISPUTE: MISSING DOCUMENT',
    'hero.readyBanner': 'READY TO INVOICE',
    'hero.invoiceDate': 'Date',
    'hero.invoiceNum': 'Invoice #',
    'hero.invoiceDest': 'Recipient',
    'hero.invoiceAddr': 'Address',
    'hero.invoiceEmitter': 'Sender',
    'hero.invoiceSigned': 'Received/Signed by',
    'hero.taglineLead': 'Smart document management',
    'hero.taglineRest': 'for the transport and distribution industries.',
    'hero.proof1': '95% of invoices auto-cleared',
    'hero.proof2': '24h from delivery to invoice',
    'hero.proof3': 'Works with your existing tools',
    // Dirty Data Section
    'dirtydata.headline': 'We read what others cannot.',
    'dirtydata.subtext': 'Generic OCR fails on logistics documents. Procol is trained on millions of "messy" LTL manifests.',
    'dirtydata.before': 'Before: Unreadable manifest',
    'dirtydata.after': 'After: Data extracted',
    'dirtydata.extractedBadge': 'Data extracted — ready for TruckMate/TMW',
    'dirtydata.cta': 'Book a live demo',
    'dirtydata.dragHint': 'Drag to compare',
    'dirtydata.invoiceSoldTo': 'Sold to',
    'dirtydata.invoiceDeliveredTo': 'Delivered to',
    'dirtydata.invoiceOrder': 'Order',

    // Stats bar
    'stats.invoicesCleared': '95%',
    'stats.invoicesClearedLabel': 'invoices auto-cleared',
    'stats.toInvoice': '24h',
    'stats.toInvoiceLabel': 'to invoice',
    'stats.unlocked': '$2M+',
    'stats.unlockedLabel': 'unlocked for carriers',
    'stats.podsDigitized': '1M+',
    'stats.podsDigitizedLabel': 'PODs digitized',

    'socialProof.headline': 'Trusted by teams across transport and distribution',

    'whoFor.headline': 'Who is Procol for?',
    'whoFor.subtext': 'Built for operations and finance leaders who need clean proof of delivery and faster billing.',
    'whoFor.card1.title': 'LTL and truckload carriers',
    'whoFor.card1.b1': 'High volume of BOLs, PODs, and delivery receipts',
    'whoFor.card1.b2': 'Revenue stuck in dispute until documents are complete',
    'whoFor.card2.title': 'Food distribution and logistics',
    'whoFor.card2.b1': 'Strict traceability and HACCP-related documentation',
    'whoFor.card2.b2': 'Need to match delivery proof to billing quickly',
    'whoFor.card3.title': 'Back-office and AR teams',
    'whoFor.card3.b1': 'Tired of manual reconciliation and missing scans',
    'whoFor.card3.b2': 'Want exceptions only—not every line reviewed by hand',

    'cases.headline': 'From paper chaos to cleared invoices',
    'cases.subtext': 'Real patterns we see with carriers and distributors—get the full stories in our whitepaper.',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Resolution',
    'cases.study1.situation': 'Regional carrier with hundreds of weekly deliveries and mixed document quality.',
    'cases.study1.complication': 'Invoices blocked for days while staff chased PODs and re-keyed manifest data.',
    'cases.study1.resolution': 'Automated capture and validation cut time-to-invoice and surfaced only true exceptions.',
    'cases.study2.situation': 'Distributor juggling multiple transport partners and formats.',
    'cases.study2.complication': 'Generic OCR failed on handwritten notes and stamped proofs.',
    'cases.study2.resolution': 'Models trained on logistics documents improved extraction accuracy and trust in the data.',
    'cases.study3.situation': 'Finance team under pressure to improve DSO and subcontractor payouts.',
    'cases.study3.complication': 'Manual matching between loads, PODs, and billing systems.',
    'cases.study3.resolution': 'Structured data synced to existing TMS/ERP workflows without replacing core systems.',
    'cases.cta': 'Get the whitepaper',

    'faq.headline': 'Frequently asked questions',
    'faq.q1': 'What types of documents does Procol process?',
    'faq.a1': 'Invoices, proof of delivery, bills of lading, manifests, delivery receipts, contracts, and any document type—including difficult scans and photos. We also support invoice–contract matching and reconciliation.',
    'faq.q2': 'Do we have to replace our TMS or ERP?',
    'faq.a2': 'No. Procol is designed to overlay your existing stack. We focus on capture, validation, and feeding clean data into the tools you already use.',
    'faq.q3': 'How long does it take to go live?',
    'faq.a3': 'Timelines depend on scope and integrations. Many teams start with a focused workflow and expand. Book a short call and we’ll outline a realistic plan.',
    'faq.q4': 'How does pricing work?',
    'faq.a4': 'Pricing is typically aligned with volume and modules you need. We’ll share a clear proposal after understanding your document flow and systems.',
    'faq.q5': 'Is my data secure?',
    'faq.a5': 'We follow industry-standard security practices. We can discuss retention, regions, and compliance requirements during onboarding.',
    'faq.q6': 'What languages do you support?',
    'faq.a6': 'Our team and product support English and French for North American operations.',

    // Common labels
    'common.line': 'Line',
    'common.total': 'Total',
    'common.days': 'days',

    // Integrations
    'integrations.headline': 'We overlay your existing software. We don\'t replace it.',
    'integrations.tagline': 'Bi-directional sync. We can develop integration layers with all ERPs and third-party transport and billing software.',
    'integrations.driver': 'Transport systems',
    'integrations.logic': 'Procol Logic',
    'integrations.erp': 'Your ERP',

    // Features
    'features.headline': 'The Control Tower',
    'features.exception.title': 'Don\'t review everything.',
    'features.exception.copy': 'Your team only sees the 5% of invoices that don\'t match. We automatically clear the other 95%.',
    'features.diff.title': 'Instant verification.',
    'features.diff.copy': 'Side-by-side view. Click a data field to zoom instantly to the proof on the document.',
    'features.quickpay.title': 'Sub-contractor payouts.',
    'features.quickpay.copy': 'Pay sub-contractors faster when documents are validated sooner. Reduce turnover and demand cleaner data.',

    // Manual task reduction
    'manual.headline': 'Less manual work, more impact.',
    'manual.subtext': 'Automation doesn’t replace your team — it frees them to focus on what matters.',
    'manual.benefit1': 'Stop chasing missing PODs and reconciling by hand; our AI matches and validates documents for you.',
    'manual.benefit2': 'Your staff only handles the few exceptions that need human judgment, not the 95% that clear automatically.',
    'manual.benefit3': 'Faster invoicing means faster payment and less time spent on administrative back-and-forth.',

    // Dashboard
    'dashboard.headline': 'See your cash flow in real time',
    'dashboard.subtext': 'Monitor blocked revenue, resolve exceptions instantly, and keep your billing on track.',
    'dashboard.imageAlt': 'Procol dashboard showing cash flow monitoring and exception handling',

    // CTAs
    'cta.demo': 'Book a demo',
    'cta.audit': 'Get a free audit',
    'cta.contact': 'Contact us',
    'cta.riskReversal': '15-minute intro call. No commitment.',
    'dashboard.cta.secondary': 'Estimate your ROI',
    'sticky.copy': 'See how much revenue you could unblock.',
    'calculator.trustLine': '15-minute intro call. No commitment.',
    'footer.ctaTitle': 'See what Procol can unlock in your workflow.',
    'footer.ctaLine': 'Book a short call to review your current process.',

    // Calculator
    'calculator.headline': 'How much revenue is paperwork blocking?',
    'calculator.subtext': 'Estimate the working capital you could unlock, then book a short audit review.',
    'calculator.revenue': 'Annual revenue',
    'calculator.dso': 'Current days sales outstanding',
    'calculator.subcontractor': '% of sub-contractor freight',
    'calculator.result': 'Estimated working capital unlocked',
    'calculator.result.suffix': 'in working capital immediately.',
    'calculator.cta': 'Book your free audit',
    'calculator.resultCta': 'Review this estimate with a Procol specialist.',

    // Footer
    'footer.driver': 'Transport workflow',
    'footer.login': 'Client access',
    'footer.privacy': 'Privacy',
    'footer.copyright': '© 2025 Procol Transport Inc.',
    'footer.address': 'Montreal, QC',

    // Nav
    'nav.dirtydata': 'Dirty Data',
    'nav.integrations': 'Integrations',
    'nav.controltower': 'Control Tower',
    'nav.dashboard': 'Dashboard',
    'nav.calculator': 'Calculator',
    'nav.about': 'About',
    'nav.menu': 'Menu',
    // About page
    'about.title': 'About Procol',
    'about.intro': 'Since 1978, Procol has offered electronic document and business process management solutions. The company has received several innovation awards for its research and development work on critical organizational process management solutions.',
    'about.historique': 'History',
    'about.history1': 'PROCOL Inc. was founded in 1978 by Pierre Boulay, B. A. M. SC, with the goal of offering IT consulting services, while continuing in research and development to create an IT tool allowing users to shape the solution to their problems themselves.',
    'about.history2': 'In this regard, PROCOL won, in 1985-86, the "Canadian Software AWARD", a reward from "The Canadian Directory of Software award is presented for outstanding software performance in Canada as evaluated by software users in Canada".',
    'about.history3': 'Then, in the early 1990s, PROCOL developed document management systems. The first ones were used to manage "paper" files and were aimed at archivists, whereas today the company specializes in electronic document management under Windows, with an open solution for all businesses and organizations, incorporating the latest technologies.',
    'about.history4': 'Since the mid-2000s, the emphasis has been on collaborative business process management, and since then, several companies have taken advantage of our solution to meet needs as diverse as: minimizing the risk of errors and omissions; increasing productivity while facilitating knowledge transfer; maintaining traceability of the entire history of interventions, communications, and all relevant documents related to the processing of each transaction, as well as several other reasons that PROCOL will help you clarify.',
    'about.history5': 'Since 2014, PROCOL has adapted part of its document management and collaborative business process management technology for the web and mobile devices (tablets and phones).',
    'about.missionTitle': 'Our mission',
    'about.mission': 'For each application development in a very specific domain, the team is surrounded by people in the industry to ensure that our solution meets the needs of our clients. When new needs arise, we make sure to modify the software in collaboration with our clients, so that it continues to respond to the new reality and never becomes obsolete.',
    'about.servicesTitle': 'Our services',
    'about.service1': 'Needs analysis',
    'about.service2': 'Recommendation of the appropriate solution',
    'about.service3': 'Installation of hardware and software components',
    'about.service4': 'User training',
    'about.service5': 'Continuous technical support',
    'about.approachTitle': 'Our approach',
    'about.approach': 'It is thanks to this collaboration and continuous improvement that Procol applications are highly valued by businesses and organizations of all kinds. Continuous technical support is provided by a team of specialists and experts in their fields.',
    'about.recognitionTitle': 'Recognition and innovation',
    'about.recognition': 'Since 1978, Procol has offered electronic document and business process management solutions. The company has received several innovation awards for its research and development work on critical organizational process management solutions.',
    'about.contactTitle': 'Contact us',
    'about.email': 'Email',
    'about.phone': 'Phone',
    'about.tollFree': 'Toll-free',

    // Whitepaper lead magnet
    'whitepaper.headline': 'Get our transport whitepaper',
    'whitepaper.subtext': 'How smart document management unblocks invoicing for carriers.',
    'whitepaper.bullet1': 'Why generic OCR fails on logistics documents',
    'whitepaper.bullet2': 'How AI-trained extraction speeds up delivery-to-invoice',
    'whitepaper.bullet3': 'Practical steps to reduce manual back-office work',
    'whitepaper.cta': 'Send me the whitepaper',
    'whitepaper.emailPlaceholder': 'you@company.com',
    'whitepaper.trust': 'We\'ll only send you this guide and occasional product updates.',
    'whitepaper.pill': 'Get the whitepaper',

    // Thank-you page
    'thankYou.title': 'Thanks for signing up',
    'thankYou.message': 'Your whitepaper is ready to download.',
    'thankYou.download': 'Download whitepaper',
    'thankYou.inbox': 'Check your inbox — we\'ve also sent you the link.',
    'thankYou.back': 'Back to home',

    // NotFound
    'notFound.title': '404',
    'notFound.message': 'Oops! Page not found.',
    'notFound.back': 'Return to Home',

    // Language toggle
    'lang.switch': 'FR',
  },
  fr: {
    // Hero
    'hero.headline1': 'Éliminez les tâches manuelles de gestion de documents.',
    'hero.headline2': 'Automatisez le passage de la livraison à la facturation en 24h.',
    'hero.subheadline': 'Fini les dossiers de livraison incomplets : notre IA range et valide vos documents et débloque votre facturation.',
    'hero.cta.primary': 'Obtenez votre audit gratuit',
    'hero.cta.secondary': 'Voir comment ça marche',
    'hero.avant': 'Avant',
    'hero.apres': 'Après',
    'hero.disputeBanner': 'LITIGE : DOCUMENT MANQUANT',
    'hero.readyBanner': 'PRÊT À FACTURER',
    'hero.invoiceDate': 'Date',
    'hero.invoiceNum': 'N° Facture',
    'hero.invoiceDest': 'Destinataire',
    'hero.invoiceAddr': 'Adresse',
    'hero.invoiceEmitter': 'Émetteur',
    'hero.invoiceSigned': 'Reçu/Signé par',
    'hero.taglineLead': 'Gestion intelligente des documents',
    'hero.taglineRest': 'pour les industries du transport et de la distribution.',
    'hero.proof1': '95 % des factures validées automatiquement',
    'hero.proof2': '24 h entre la livraison et la facturation',
    'hero.proof3': 'Fonctionne avec vos outils existants',
    // Nav
    'nav.dirtydata': 'Données floues',
    'nav.integrations': 'Intégrations',
    'nav.controltower': 'Tour de contrôle',
    'nav.dashboard': 'Tableau de bord',
    'nav.calculator': 'Calculateur',
    'nav.about': 'À propos',
    'nav.menu': 'Menu',
    
    // Dirty Data Section
    'dirtydata.headline': 'Nous lisons ce que les autres ne peuvent pas.',
    'dirtydata.subtext': 'L\'OCR générique échoue sur les documents logistiques. Procol est entraîné sur des millions de manifestes LTL "désordonnés".',
    'dirtydata.before': 'Avant: Manifeste illisible',
    'dirtydata.after': 'Après: Données extraites',
    'dirtydata.extractedBadge': 'Données extraites — prêtes pour TruckMate/TMW',
    'dirtydata.cta': 'Réserver une démo en direct',
    'dirtydata.dragHint': 'Glissez pour comparer',
    'dirtydata.invoiceSoldTo': 'Vendu à',
    'dirtydata.invoiceDeliveredTo': 'Livré à',
    'dirtydata.invoiceOrder': 'Commande',

    // Stats bar
    'stats.invoicesCleared': '95 %',
    'stats.invoicesClearedLabel': 'factures validées auto',
    'stats.toInvoice': '24 h',
    'stats.toInvoiceLabel': 'pour facturer',
    'stats.unlocked': '2 M$+',
    'stats.unlockedLabel': 'débloqués pour les transporteurs',
    'stats.podsDigitized': '1 M+',
    'stats.podsDigitizedLabel': 'POD numérisés',

    'socialProof.headline': 'Une solution adoptée par des équipes du transport et de la distribution',

    'whoFor.headline': 'À qui s’adresse Procol ?',
    'whoFor.subtext': 'Pour les opérations et la finance qui ont besoin de preuves de livraison fiables et d’une facturation plus rapide.',
    'whoFor.card1.title': 'Transporteurs LTL et longue distance',
    'whoFor.card1.b1': 'Grand volume de connaissements, POD et bons de livraison',
    'whoFor.card1.b2': 'Revenus bloqués tant que les documents sont incomplets',
    'whoFor.card2.title': 'Distribution alimentaire et logistique',
    'whoFor.card2.b1': 'Traçabilité et documentation liée à la conformité',
    'whoFor.card2.b2': 'Besoin d’aligner preuves de livraison et facturation rapidement',
    'whoFor.card3.title': 'Back-office et recouvrement',
    'whoFor.card3.b1': 'Fatigués de la réconciliation manuelle et des numérisations manquantes',
    'whoFor.card3.b2': 'Veulent traiter les exceptions seulement, pas chaque ligne à la main',

    'cases.headline': 'Du papier chaotique aux factures débloquées',
    'cases.subtext': 'Des schémas récurrents chez transporteurs et distributeurs — les histoires complètes dans notre livre blanc.',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Résolution',
    'cases.study1.situation': 'Transporteur régional avec des centaines de livraisons hebdomadaires et des documents hétérogènes.',
    'cases.study1.complication': 'Factures bloquées pendant que l’équipe courait après les POD et ressaisissait les manifestes.',
    'cases.study1.resolution': 'Capture et validation automatisées ont réduit le délai facturation et isolé les vraies exceptions.',
    'cases.study2.situation': 'Distributeur gérant plusieurs partenaires transport et formats.',
    'cases.study2.complication': 'L’OCR générique échouait sur annotations manuscrites et cachets.',
    'cases.study2.resolution': 'Des modèles entraînés sur la logistique ont amélioré l’extraction et la confiance dans les données.',
    'cases.study3.situation': 'Équipe finance sous pression pour le DSO et les paiements sous-traitants.',
    'cases.study3.complication': 'Correspondance manuelle entre chargements, POD et facturation.',
    'cases.study3.resolution': 'Données structurées synchronisées avec TMS/ERP existants sans remplacer le cœur du système.',
    'cases.cta': 'Obtenir le livre blanc',

    'faq.headline': 'Foire aux questions',
    'faq.q1': 'Quels types de documents Procol traite-t-il ?',
    'faq.a1': 'Factures, preuves de livraison, connaissements, manifestes, bons de livraison, contrats et tout type de document — y compris les numérisations et photos difficiles. Nous proposons aussi la réconciliation et le rapprochement facture–contrat.',
    'faq.q2': 'Faut-il remplacer notre TMS ou ERP ?',
    'faq.a2': 'Non. Procol se superpose à votre stack actuelle : capture, validation et alimentation de données propres dans vos outils.',
    'faq.q3': 'Combien de temps pour la mise en service ?',
    'faq.a3': 'Cela dépend du périmètre et des intégrations. Souvent on commence par un flux ciblé. Un court appel permet d’estimer un calendrier réaliste.',
    'faq.q4': 'Comment fonctionne la tarification ?',
    'faq.a4': 'Elle s’aligne en général sur le volume et les modules. Nous proposons une offre claire après analyse de vos flux et systèmes.',
    'faq.q5': 'Mes données sont-elles sécurisées ?',
    'faq.a5': 'Nous suivons les pratiques de sécurité courantes. Rétention, régions et conformité se discutent en onboarding.',
    'faq.q6': 'Quelles langues sont prises en charge ?',
    'faq.a6': 'Équipe et produit en anglais et français pour les opérations en Amérique du Nord.',

    // Common labels
    'common.line': 'Ligne',
    'common.total': 'Total',
    'common.days': 'jours',

    // Integrations
    'integrations.headline': 'Nous nous superposons à vos logiciels existants. Nous ne les remplaçons pas.',
    'integrations.tagline': 'Synchronisation bidirectionnelle. Nous pouvons développer des couches d\'intégration avec tous les ERP et les logiciels de transport et de facturation tierces.',
    'integrations.driver': 'Outils transport',
    'integrations.logic': 'Logique Procol',
    'integrations.erp': 'Votre ERP',
    
    // Features
    'features.headline': 'La Tour de Contrôle',
    'features.exception.title': 'Ne révisez pas tout.',
    'features.exception.copy': 'Votre équipe ne voit que les 5% de factures qui ne correspondent pas. Nous validons automatiquement les 95% restants.',
    'features.diff.title': 'Vérification instantanée.',
    'features.diff.copy': 'Vue côte à côte. Cliquez sur un champ de données pour zoomer instantanément sur la preuve papier.',
    'features.quickpay.title': 'Paiements sous-traitants.',
    'features.quickpay.copy': 'Payez vos sous-traitants plus vite lorsque les documents sont validés plus tôt. Réduisez le roulement et exigez des données plus propres.',

    // Manual task reduction
    'manual.headline': 'Moins de travail manuel, plus d\'impact.',
    'manual.subtext': 'L\'automatisation ne remplace pas votre équipe — elle la libère pour se concentrer sur l\'essentiel.',
    'manual.benefit1': 'Fini la chasse aux preuves de livraison manquantes et la réconciliation à la main : notre IA fait la correspondance et valide les documents pour vous.',
    'manual.benefit2': 'Votre personnel ne traite que les quelques exceptions qui demandent un jugement humain, pas les 95 % qui passent automatiquement.',
    'manual.benefit3': 'Facturer plus vite, c’est être payé plus vite et passer moins de temps en administration.',

    // Dashboard
    'dashboard.headline': 'Visualisez votre trésorerie en temps réel',
    'dashboard.subtext': 'Surveillez les revenus bloqués, résolvez les exceptions instantanément et gardez votre facturation sur les rails.',
    'dashboard.imageAlt': 'Tableau de bord Procol montrant le suivi de trésorerie et la gestion des exceptions',
    
    // CTAs
    'cta.demo': 'Réserver une démo',
    'cta.audit': 'Obtenir un audit gratuit',
    'cta.contact': 'Nous contacter',
    'cta.riskReversal': 'Appel exploratoire de 15 min. Sans engagement.',
    'dashboard.cta.secondary': 'Estimer votre ROI',
    'sticky.copy': 'Voyez combien de revenus vous pourriez débloquer.',
    'calculator.trustLine': 'Appel exploratoire de 15 min. Sans engagement.',
    'footer.ctaTitle': 'Voyez ce que Procol peut débloquer dans votre processus.',
    'footer.ctaLine': 'Réservez un court appel pour revoir votre fonctionnement actuel.',

    // Calculator
    'calculator.headline': 'Combien de revenus votre paperasse bloque-t-elle?',
    'calculator.subtext': 'Estimez les fonds de roulement que vous pourriez débloquer, puis réservez une courte révision avec notre équipe.',
    'calculator.revenue': 'Revenus annuels',
    'calculator.dso': 'Jours de ventes en souffrance actuels',
    'calculator.subcontractor': '% de fret sous-traitant',
    'calculator.result': 'Fonds de roulement estimés débloqués',
    'calculator.result.suffix': 'en fonds de roulement immédiatement.',
    'calculator.cta': 'Réserver votre audit gratuit',
    'calculator.resultCta': 'Révisez cette estimation avec un spécialiste Procol.',

    // Footer
    'footer.driver': 'Flux transport',
    'footer.login': 'Accès client',
    'footer.privacy': 'Confidentialité',
    'footer.copyright': '© 2025 Procol Transport Inc.',
    'footer.address': 'Montréal, QC',

    // About page
    'about.title': 'À propos de Procol',
    'about.intro': 'Depuis 1978, Procol propose des solutions de gestion électronique de documents et de processus d\'affaires. La société a reçu plusieurs prix d\'innovation pour son travail de recherche et développement de solutions de gestion de processus critiques des organisations.',
    'about.historique': 'Historique',
    'about.history1': 'PROCOL Inc. fut fondée en 1978 par Pierre Boulay, B. A. M. SC, dans le but d\'offrir des services de consultation en informatique, tout en poursuivant, dans le domaine de la recherche et du développement, l\'élaboration d\'un outil informatique permettant aux utilisateurs de façonner eux-mêmes la solution à leurs problèmes.',
    'about.history2': 'À cet égard, la compagnie PROCOL gagnait, en 1985-86, le prix « Canadian Software AWARD », une récompense de « The Canadian Directory of Software award is presented for outstanding software performance in Canada as evaluated by software users in Canada ».',
    'about.history3': 'Puis, au début des années 1990, PROCOL développe des systèmes de gestion de documents. Les premiers servaient à gérer des dossiers « papier » et s\'adressaient aux archivistes, alors que l\'entreprise s\'est aujourd\'hui spécialisée en gestion électronique de documents sous Windows, avec une solution ouverte pour toutes les entreprises et organisations, incorporant les toutes dernières technologies.',
    'about.history4': 'Depuis le milieu des années 2000, l\'emphase est mise sur la gestion des processus d\'affaires en mode collaboratif, et depuis, plusieurs entreprises se sont prévalues de notre solution afin de répondre à des besoins aussi différents que : minimiser les risques d\'erreurs et omissions; augmenter la productivité tout en facilitant le transfert des connaissances; garder une traçabilité de tout l\'historique des interventions, des communications et de tous les documents pertinents du traitement de chaque transaction, ainsi que plusieurs autres raisons que PROCOL vous aidera à préciser.',
    'about.history5': 'Depuis 2014, PROCOL adapte une partie de sa technologie de gestion de document et de gestion des processus d\'affaire en mode collaboratif pour le web et les équipements mobile (tablettes et téléphones).',
    'about.missionTitle': 'Notre mission',
    'about.mission': 'Pour chaque développement d\'applications dans un domaine très spécifique, l\'équipe est entourée par des gens dans l\'industrie pour assurer que notre solution est à la hauteur des besoins de nos clients. Lorsque de nouveaux besoins apparaissent, nous nous assurons de modifier le logiciel en collaboration avec nos clients, afin qu\'il continue de répondre à la nouvelle réalité et qu\'il ne devienne jamais obsolète.',
    'about.servicesTitle': 'Nos services',
    'about.service1': 'Analyse des besoins',
    'about.service2': 'Recommandation de la solution appropriée',
    'about.service3': 'Installation des composants matériels et logiciels',
    'about.service4': 'Formation des utilisateurs',
    'about.service5': 'Support technique en continu',
    'about.approachTitle': 'Notre approche',
    'about.approach': 'C\'est grâce à cette collaboration et cette amélioration continue que les applications Procol sont très appréciées par les entreprises et organismes de toutes sortes. Le support technique en continu est assuré par une équipe de spécialistes et d\'experts dans leurs domaines.',
    'about.recognitionTitle': 'Reconnaissance et innovation',
    'about.recognition': 'Depuis 1978, Procol propose des solutions de gestion électronique de documents et de processus d\'affaires. La société a reçu plusieurs prix d\'innovation pour son travail de recherche et développement de solutions de gestion de processus critiques des organisations.',
    'about.contactTitle': 'Contactez-nous',
    'about.email': 'Courriel',
    'about.phone': 'Téléphone',
    'about.tollFree': 'Sans frais',

    // Whitepaper lead magnet
    'whitepaper.headline': 'Téléchargez notre livre blanc transport',
    'whitepaper.subtext': 'Comment la gestion intelligente des documents débloque la facturation pour les transporteurs.',
    'whitepaper.bullet1': 'Pourquoi l\'OCR générique échoue sur les documents logistiques',
    'whitepaper.bullet2': 'Comment l\'extraction entraînée par l\'IA accélère livraison–facturation',
    'whitepaper.bullet3': 'Pistes concrètes pour réduire le travail administratif manuel',
    'whitepaper.cta': 'Envoyez-moi le livre blanc',
    'whitepaper.emailPlaceholder': 'vous@entreprise.com',
    'whitepaper.trust': 'Nous ne vous enverrons que ce guide et occasionnellement des nouvelles produit.',
    'whitepaper.pill': 'Obtenir le livre blanc',

    // Thank-you page
    'thankYou.title': 'Merci de vous être inscrit',
    'thankYou.message': 'Votre livre blanc est prêt à télécharger.',
    'thankYou.download': 'Télécharger le livre blanc',
    'thankYou.inbox': 'Consultez votre boîte mail — nous vous avons aussi envoyé le lien.',
    'thankYou.back': 'Retour à l\'accueil',

    // NotFound
    'notFound.title': '404',
    'notFound.message': 'Oups! Page introuvable.',
    'notFound.back': 'Retour à l\'accueil',

    // Language toggle
    'lang.switch': 'EN',
  },
};

const LANGUAGE_STORAGE_KEY = 'procol-lang';

function getStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'fr') return stored;
  } catch {
    // ignore
  }
  return 'en';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => getStoredLanguage());

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
