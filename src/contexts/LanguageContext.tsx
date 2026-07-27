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
    'hero.taglineLead': 'For Quebec carriers and distributors',
    'hero.headline': 'Turn completed deliveries into invoices automatically',
    'hero.subheadline': 'Procol captures PODs from email, your TMS, paper, portals, and more—so you bill faster with less manual work between delivery and payment.',
    'hero.proof1': '95% of invoices auto-cleared',
    'hero.proof2': 'Go from delivery to invoice in hours, not days',
    'hero.proof3': 'Works with your existing tools',
    'hero.proof4': 'Quebec company since 1978 — data hosted in Canada',
    'hero.cta.primary': 'See how much you lose every month',
    'hero.cta.secondary': 'Book a free audit',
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
    // Dirty Data Section
    'dirtydata.headline': 'How Procol handles your documents',
    'dirtydata.subtext': 'Generic OCR fails on logistics documents. Procol is trained on millions of "messy" LTL manifests.',
    'dirtydata.step1.title': 'Capture from anywhere',
    'dirtydata.step1.body': 'Ingest PODs from email inboxes, TMS workflows, partner portals, EDI, mobile uploads, or scans—one pipeline, no chasing every attachment by hand.',
    'dirtydata.step2.title': 'Extract and validate data',
    'dirtydata.step2.body': 'We read your documents and check that everything is complete and correct.',
    'dirtydata.step3.title': 'Send to your systems automatically',
    'dirtydata.step3.body': 'Clean data and documents are sent to your TMS, ERP, or customers.',
    'dirtydata.before': 'Before: Unreadable manifest',
    'dirtydata.after': 'After: Data extracted',
    'dirtydata.extractedBadge': 'Data extracted — ready for TruckMate/TMW',
    'dirtydata.cta': 'Automate your POD workflow',
    'dirtydata.dragHint': 'Drag to compare',
    'dirtydata.invoiceSoldTo': 'Sold to',
    'dirtydata.invoiceDeliveredTo': 'Delivered to',
    'dirtydata.invoiceOrder': 'Order',

    // Multi-source capture diagram
    'multiSource.title': 'Multi-channel capture',
    'multiSource.subtitle': 'PODs and delivery proof from every channel you already use',
    'multiSource.email': 'Email',
    'multiSource.tms': 'TMS',
    'multiSource.portal': 'Portals',
    'multiSource.edi': 'EDI',
    'multiSource.mobile': 'Driver apps',
    'multiSource.scan': 'Scans & photos',
    'multiSource.hub': 'Procol',
    'multiSource.hubTagline': 'One pipeline for every source',
    'multiSource.output': 'TMS · ERP · Billing',

    // Stats bar
    'stats.invoicesCleared': '95%',
    'stats.invoicesClearedLabel': 'invoices auto-cleared',
    'stats.toInvoice': 'Hours',
    'stats.toInvoiceLabel': 'delivery to invoice',
    'stats.unlocked': '$2M+',
    'stats.unlockedLabel': 'unlocked for carriers',
    'stats.podsDigitized': '1M+',
    'stats.podsDigitizedLabel': 'PODs digitized',

    'socialProof.headline': 'Trusted by teams across transport and distribution',

    'whoFor.headline': 'Built for teams that can\'t invoice without PODs',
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

    'cases.headline': 'From delayed invoices to same-day billing',
    'cases.subtext': 'Some real situations we see every day.',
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
    'faq.q7': 'Can Procol capture PODs that arrive in different places?',
    'faq.a7': 'Yes. We ingest proofs of delivery from email, TMS exports and workflows, customer portals, EDI, driver apps, and scans—so billing does not depend on a single inbox or system.',

    // Common labels
    'common.line': 'Line',
    'common.total': 'Total',
    'common.days': 'days',

    // Integrations
    'integrations.headline': 'We overlay your existing software. We don\'t replace it.',
    'integrations.tagline': 'Bi-directional sync. We can develop integration layers with all ERPs and third-party transport and billing software.',
    'integrations.cta': 'Automate your POD workflow',
    'integrations.driver': 'Transport systems',
    'integrations.logic': 'Procol Logic',
    'integrations.erp': 'Your ERP',

    // Manual task reduction
    'manual.headline': 'Less manual work, more impact.',
    'manual.subtext': 'Automation doesn’t replace your team — it frees them to focus on what matters.',
    'manual.benefit1': 'Whether PODs arrive by email, TMS, or another channel, our AI pulls them into one flow and matches and validates them for you.',
    'manual.benefit2': 'Your staff only handles the few exceptions that need human judgment, not the 95% that clear automatically.',
    'manual.benefit3': 'Faster invoicing means faster payment and less time spent on administrative back-and-forth.',
    'manual.ctaLead': 'Ready to capture PODs from every channel you already use?',
    'manual.cta': 'Automate your POD workflow',

    // Dashboard
    'dashboard.headline': 'See your cash flow in real time',
    'dashboard.subtext': 'See exactly what\'s missing, fix it fast, and keep cash moving.',
    'dashboard.imageAlt': 'Procol dashboard showing cash flow monitoring and exception handling',

    // CTAs
    'cta.demo': 'Book a free audit',
    'cta.audit': 'Estimate your impact',
    'cta.contact': 'Contact us',
    'cta.riskReversal': 'Result in 2 minutes. No commitment.',
    'dashboard.cta.secondary': 'Estimate your ROI',
    'sticky.copy': 'Estimate what your document workflow is costing you.',
    'sticky.copyDemo': 'Want to see how Procol removes this cost?',
    'sticky.cta.primary': 'Calculate your manual entry cost',
    'sticky.cta.demo': 'See a 15-minute demo',
    'calculator.trustLine': '15-minute intro call. No commitment.',
    'footer.ctaTitle': 'See what Procol can unlock in your workflow.',
    'footer.ctaLine': 'Book a short call to review your current process.',

    // Calculator
    'calculator.headline': 'How much is your document workflow costing you?',
    'calculator.subtext': 'Use both calculators to see your cash and admin impact in minutes.',
    'calculator.mode.treasury': 'Cash flow',
    'calculator.mode.manual': 'Manual entry',
    'calculator.treasury.title': 'Cash flow calculator',
    'calculator.treasury.description': 'Measure the impact of document processing delays on liquidity and financing costs.',
    'calculator.treasury.inputs.monthlyRevenue': 'Monthly revenue',
    'calculator.treasury.inputs.processingDelayDays': 'Document processing delay before billing (days)',
    'calculator.treasury.inputs.problematicRate': '% of documents with issues',
    'calculator.treasury.inputs.financingRate': 'Financing rate (cost of capital)',
    'calculator.treasury.results.immobilizedCash': 'Cash immobilized per month',
    'calculator.treasury.results.immobilizedCashValue': '/ month',
    'calculator.treasury.results.financingCost': 'Annual financing cost',
    'calculator.treasury.results.financingCostValue': '/ year',
    'calculator.treasury.results.billingDaysLost': 'Billing days lost per year',
    'calculator.treasury.results.billingDaysLostValue': 'days / year',
    'calculator.treasury.revealCta': 'Receive my treasury report',
    'calculator.manual.title': 'Manual processing calculator',
    'calculator.manual.description': 'Measure direct administrative effort and annual manual processing cost.',
    'calculator.inputs.drivers': 'Number of operators',
    'calculator.inputs.deliveries': 'Documents processed per operator / day',
    'calculator.inputs.minutes': 'Minutes of manual handling per document',
    'calculator.inputs.hourlyRate': 'Avg. hourly rate (admin staff, CAD$)',
    'calculator.results.hoursPerWeek': 'Admin time lost',
    'calculator.results.hoursPerWeekValue': 'h / week',
    'calculator.results.annualCost': 'Direct manual processing cost',
    'calculator.results.annualCostValue': '/ year',
    'calculator.results.fte': 'Employees assigned to document processing',
    'calculator.results.fteValue': 'FTE',
    'calculator.stateHint': 'Adjust the sliders to match your workflow.',
    'calculator.context.low': 'Even at this volume, automation removes errors and speeds up invoicing.',
    'calculator.context.mid': 'This is the equivalent of a part-time employee dedicated only to paperwork.',
    'calculator.context.high': 'At this scale, manual processing likely costs more than automating it.',
    'calculator.revealCta': 'Receive my detailed report',
    'calculator.form.firstName': 'First name',
    'calculator.form.email': 'Email',
    'calculator.form.company': 'Company name',
    'calculator.form.submit': 'Receive my detailed report',
    'calculator.form.trust': 'Your data stays in Quebec. No spam. One email with your report.',
    'calculator.form.privacy': 'Privacy policy applies.',
    'calculator.form.success': 'Report sent. Want to see how Procol removes this cost?',
    'calculator.form.demoCta': 'See a 15-minute demo',

    // Footer
    'footer.driver': 'Transport workflow',
    'footer.login': 'Client access',
    'footer.privacy': 'Privacy',
    'footer.copyright': '© 2026 Procol Transport Inc.',
    'footer.address': 'Montreal, QC',
    'footer.parentCompany': 'Procol Transport is a solution from Procol Inc.',
    'footer.parentTagline': 'Quebec document-processing company since 1978.',
    'footer.parentLink': 'procol.qc.ca',

    // Nav
    'nav.dirtydata': 'How it works',
    'nav.integrations': 'Integrations',
    'nav.manual': 'Less manual work',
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
    'whitepaper.emailHint': 'Enter your email to get the guide instantly',
    'whitepaper.emailPlaceholder': 'you@company.com',
    'whitepaper.trust': 'We\'ll only send you this guide',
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
    'hero.taglineLead': 'Pour les transporteurs et distributeurs québécois',
    'hero.headline': 'Transformez les livraisons complétées en factures automatiquement',
    'hero.subheadline': 'Procol capte les POD depuis le courriel, le TMS, le papier, les portails et ailleurs—pour facturer plus vite avec moins de travail manuel entre la livraison et le paiement.',
    'hero.proof1': '95 % des factures validées automatiquement',
    'hero.proof2': 'De la livraison à la facture en heures, pas en jours',
    'hero.proof3': 'Fonctionne avec vos outils existants',
    'hero.proof4': 'Entreprise québécoise depuis 1978 — données hébergées au Canada',
    'hero.cta.primary': 'Voyez combien vous perdez chaque mois',
    'hero.cta.secondary': 'Réserver un audit gratuit',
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
    // Nav
    'nav.dirtydata': 'Comment ça marche',
    'nav.integrations': 'Intégrations',
    'nav.manual': 'Moins de manuel',
    'nav.dashboard': 'Tableau de bord',
    'nav.calculator': 'Calculateur',
    'nav.about': 'À propos',
    'nav.menu': 'Menu',
    
    // Dirty Data Section
    'dirtydata.headline': 'Comment Procol traite vos documents',
    'dirtydata.subtext': 'L\'OCR générique échoue sur les documents logistiques. Procol est entraîné sur des millions de manifestes LTL "désordonnés".',
    'dirtydata.step1.title': 'Capturer partout',
    'dirtydata.step1.body': 'Intégrez les POD depuis la boîte courriel, les flux TMS, les portails partenaires, l’EDI, les envois mobiles ou les numérisations—un seul pipeline, sans courir après chaque pièce jointe à la main.',
    'dirtydata.step2.title': 'Extraction et validation des données',
    'dirtydata.step2.body': 'Nous lisons vos documents et vérifions que tout est complet et exact.',
    'dirtydata.step3.title': 'Envoi automatique vers vos systèmes',
    'dirtydata.step3.body': 'Des données et documents propres sont acheminés vers votre TMS, ERP ou vos clients.',
    'dirtydata.before': 'Avant: Manifeste illisible',
    'dirtydata.after': 'Après: Données extraites',
    'dirtydata.extractedBadge': 'Données extraites — prêtes pour TruckMate/TMW',
    'dirtydata.cta': 'Automatisez votre flux de POD',
    'dirtydata.dragHint': 'Glissez pour comparer',
    'dirtydata.invoiceSoldTo': 'Vendu à',
    'dirtydata.invoiceDeliveredTo': 'Livré à',
    'dirtydata.invoiceOrder': 'Commande',

    // Multi-source capture diagram
    'multiSource.title': 'Capture multi-canal',
    'multiSource.subtitle': 'POD et preuves de livraison depuis chaque canal que vous utilisez déjà',
    'multiSource.email': 'Courriel',
    'multiSource.tms': 'TMS',
    'multiSource.portal': 'Portails',
    'multiSource.edi': 'EDI',
    'multiSource.mobile': 'Apps chauffeur',
    'multiSource.scan': 'Numérisations & photos',
    'multiSource.hub': 'Procol',
    'multiSource.hubTagline': 'Un pipeline pour toutes les sources',
    'multiSource.output': 'TMS · ERP · Facturation',

    // Stats bar
    'stats.invoicesCleared': '95 %',
    'stats.invoicesClearedLabel': 'factures validées auto',
    'stats.toInvoice': 'Heures',
    'stats.toInvoiceLabel': 'livraison à facture',
    'stats.unlocked': '2 M$+',
    'stats.unlockedLabel': 'débloqués pour les transporteurs',
    'stats.podsDigitized': '1 M+',
    'stats.podsDigitizedLabel': 'POD numérisés',

    'socialProof.headline': 'Une solution adoptée par des équipes du transport et de la distribution',

    'whoFor.headline': 'Conçu pour les équipes qui ne peuvent pas facturer sans POD',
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

    'cases.headline': 'Des factures retardées à la facturation le jour même',
    'cases.subtext': 'Quelques situations réelles que nous voyons au quotidien.',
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
    'faq.q7': 'Procol peut-il capter des POD qui arrivent à des endroits différents?',
    'faq.a7': 'Oui. Nous intégrons les preuves de livraison depuis le courriel, les exports et flux TMS, les portails clients, l’EDI, les applications chauffeur et les numérisations—la facturation ne repose plus sur une seule boîte de réception ni un seul système.',

    // Common labels
    'common.line': 'Ligne',
    'common.total': 'Total',
    'common.days': 'jours',

    // Integrations
    'integrations.headline': 'Nous nous superposons à vos logiciels existants. Nous ne les remplaçons pas.',
    'integrations.tagline': 'Synchronisation bidirectionnelle. Nous pouvons développer des couches d\'intégration avec tous les ERP et les logiciels de transport et de facturation tierces.',
    'integrations.cta': 'Automatisez votre flux de POD',
    'integrations.driver': 'Outils transport',
    'integrations.logic': 'Logique Procol',
    'integrations.erp': 'Votre ERP',

    // Manual task reduction
    'manual.headline': 'Moins de travail manuel, plus d\'impact.',
    'manual.subtext': 'L\'automatisation ne remplace pas votre équipe — elle la libère pour se concentrer sur l\'essentiel.',
    'manual.benefit1': 'Que les POD arrivent par courriel, TMS ou autre canal, notre IA les regroupe dans un même flux et en fait la correspondance et la validation pour vous.',
    'manual.benefit2': 'Votre personnel ne traite que les quelques exceptions qui demandent un jugement humain, pas les 95 % qui passent automatiquement.',
    'manual.benefit3': 'Facturer plus vite, c’est être payé plus vite et passer moins de temps en administration.',
    'manual.ctaLead': 'Prêt à capter les POD sur tous les canaux que vous utilisez déjà?',
    'manual.cta': 'Automatisez votre flux de POD',

    // Dashboard
    'dashboard.headline': 'Visualisez votre trésorerie en temps réel',
    'dashboard.subtext': 'Voyez exactement ce qui manque, corrigez vite et gardez la trésorerie en mouvement.',
    'dashboard.imageAlt': 'Tableau de bord Procol montrant le suivi de trésorerie et la gestion des exceptions',
    
    // CTAs
    'cta.demo': 'Réserver un audit gratuit',
    'cta.audit': 'Estimer votre impact',
    'cta.contact': 'Nous contacter',
    'cta.riskReversal': 'Résultat en 2 minutes. Aucun engagement.',
    'dashboard.cta.secondary': 'Estimer votre ROI',
    'sticky.copy': 'Estimez ce que votre flux documentaire vous coûte.',
    'sticky.copyDemo': 'Voulez-vous voir comment Procol élimine ce coût?',
    'sticky.cta.primary': 'Calculez votre coût de saisie',
    'sticky.cta.demo': 'Voir une démo de 15 minutes',
    'calculator.trustLine': 'Appel exploratoire de 15 min. Sans engagement.',
    'footer.ctaTitle': 'Voyez ce que Procol peut débloquer dans votre processus.',
    'footer.ctaLine': 'Réservez un court appel pour revoir votre fonctionnement actuel.',

    // Calculator
    'calculator.headline': 'Combien votre flux documentaire vous coûte-t-il ?',
    'calculator.subtext': 'Utilisez les deux calculateurs pour estimer votre impact trésorerie et administratif.',
    'calculator.mode.treasury': 'Trésorerie',
    'calculator.mode.manual': 'Saisie manuelle',
    'calculator.treasury.title': 'Calculateur de trésorerie',
    'calculator.treasury.description': 'Mesurez l’impact des retards de traitement documentaire sur la trésorerie et le coût du financement.',
    'calculator.treasury.inputs.monthlyRevenue': 'Chiffre d’affaires mensuel',
    'calculator.treasury.inputs.processingDelayDays': 'Délai de traitement des documents avant facturation (jours)',
    'calculator.treasury.inputs.problematicRate': '% de documents avec problème',
    'calculator.treasury.inputs.financingRate': 'Taux de financement (coût du capital)',
    'calculator.treasury.results.immobilizedCash': 'Trésorerie immobilisée par mois',
    'calculator.treasury.results.immobilizedCashValue': '/ mois',
    'calculator.treasury.results.financingCost': 'Coût financier annuel',
    'calculator.treasury.results.financingCostValue': '/ an',
    'calculator.treasury.results.billingDaysLost': 'Jours de facturation perdus par an',
    'calculator.treasury.results.billingDaysLostValue': 'jours / an',
    'calculator.treasury.revealCta': 'Recevoir mon rapport trésorerie',
    'calculator.manual.title': 'Calculateur de traitement manuel',
    'calculator.manual.description': 'Mesurez la charge administrative et le coût annuel du traitement manuel.',
    'calculator.inputs.drivers': 'Nombre d’opérateurs',
    'calculator.inputs.deliveries': 'Documents traités par opérateur / jour',
    'calculator.inputs.minutes': 'Minutes de traitement manuel par document',
    'calculator.inputs.hourlyRate': 'Taux horaire moyen (administration, CAD$)',
    'calculator.results.hoursPerWeek': 'Temps d’administration perdu',
    'calculator.results.hoursPerWeekValue': 'h / semaine',
    'calculator.results.annualCost': 'Coût direct du traitement manuel',
    'calculator.results.annualCostValue': '/ an',
    'calculator.results.fte': 'Employés dédiés au traitement documentaire',
    'calculator.results.fteValue': 'ETP',
    'calculator.stateHint': 'Ajustez les curseurs selon votre flux.',
    'calculator.context.low': 'Même à ce volume, l\'automatisation élimine les erreurs et accélère votre facturation.',
    'calculator.context.mid': 'C’est l’équivalent d’un employé à temps partiel dédié uniquement à la paperasse.',
    'calculator.context.high': 'À ce volume, le coût du traitement manuel dépasse probablement le coût de son automatisation.',
    'calculator.revealCta': 'Recevoir mon rapport détaillé',
    'calculator.form.firstName': 'Prénom',
    'calculator.form.email': 'Courriel',
    'calculator.form.company': 'Nom de l’entreprise',
    'calculator.form.submit': 'Recevoir mon rapport détaillé',
    'calculator.form.trust': 'Vos données restent au Québec. Aucun spam. Un seul email avec votre rapport.',
    'calculator.form.privacy': 'Politique de confidentialité applicable.',
    'calculator.form.success': 'Rapport envoyé. Voulez-vous voir comment Procol élimine ce coût?',
    'calculator.form.demoCta': 'Voir une démo de 15 minutes',

    // Footer
    'footer.driver': 'Flux transport',
    'footer.login': 'Accès client',
    'footer.privacy': 'Confidentialité',
    'footer.copyright': '© 2026 Procol Transport Inc.',
    'footer.address': 'Montréal, QC',
    'footer.parentCompany': 'Procol Transport est une solution de Procol Inc.',
    'footer.parentTagline': 'Entreprise québécoise de traitement documentaire depuis 1978.',
    'footer.parentLink': 'procol.qc.ca',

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
    'whitepaper.emailHint': 'Entrez votre courriel pour recevoir le guide instantanément',
    'whitepaper.emailPlaceholder': 'vous@entreprise.com',
    'whitepaper.trust': 'Nous ne vous enverrons que ce guide',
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
    return translations[language][key] ?? key;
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
