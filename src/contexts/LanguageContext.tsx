import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const META = {
  fr: {
    title: 'Procol — Facturation automatique pour distributeurs alimentaires et transporteurs québécois',
    description:
      'Procol automatise le cycle complet — bons de livraison capturés, factures EDI transmises chez Metro le soir même. 6 à 8 heures de saisie éliminées par semaine. Données hébergées au Canada.',
    ogDescription:
      '6 à 8 heures de saisie éliminées par semaine. BOL → facture EDI Metro le soir même. Données au Canada. Entreprise québécoise.',
  },
  en: {
    title: 'Procol — Automated invoicing for Quebec food distributors and carriers',
    description:
      'Procol automates the full cycle — delivery notes captured, EDI invoices sent to Metro the same evening. 6 to 8 hours of data entry eliminated per week. Data hosted in Canada.',
    ogDescription:
      '6–8 hours of data entry eliminated per week. BOL → Metro EDI invoice the same evening. Data in Canada. Quebec company.',
  },
} as const;

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function syncDocumentMeta(language: Language) {
  const meta = META[language];
  document.documentElement.lang = language;
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.ogDescription);
  setMetaTag('name', 'theme-color', '#2d5a9e');
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Hero
    'hero.taglineLead': 'For Quebec carriers and food distributors',
    'hero.headline': 'Your delivery notes become invoices — the same evening as the delivery.',
    'hero.subheadline':
      'Procol captures your delivery notes, reads them automatically, and sends the EDI invoice to Metro, Loblaw, or IGA the same evening. No re-entry. In French.',
    'hero.stat1': '-7h / week',
    'hero.stat1Label': 'manual data entry',
    'hero.stat2': 'Same day',
    'hero.stat2Label': 'delivery → EDI',
    'hero.stat3': '0',
    'hero.stat3Label': 're-keying',
    'hero.cta.primary': 'Get a free audit — 48h on your own delivery notes',
    'hero.cta.secondary': 'Talk to the team',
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

    // Found money
    'foundMoney.banner': 'This month, our clients recovered {amount} in unbilled deliveries.',
    'foundMoney.link': 'Calculate your amount →',
    'foundMoney.title': 'How much are you leaving on the table?',
    'foundMoney.deliveries': 'Deliveries per month',
    'foundMoney.avgValue': 'Average delivery value ($)',
    'foundMoney.result': 'You could be losing {amount}/year',
    'foundMoney.cta': 'Verify on your own delivery notes →',
    'foundMoney.close': 'Close',

    // How it works
    'howItWorks.headline': 'From delivery to EDI invoice — the same evening',
    'howItWorks.time': '< 1 hour',
    'howItWorks.step1.title': 'Delivery note received',
    'howItWorks.step1.body': 'Email, scan, photo, or WhatsApp',
    'howItWorks.step2.title': 'Procol reads it',
    'howItWorks.step2.body': 'Printed and handwritten',
    'howItWorks.step3.title': 'Data verified',
    'howItWorks.step3.body': 'Checked automatically',
    'howItWorks.step4.title': 'EDI invoice sent',
    'howItWorks.step4.body': 'Transmitted to Metro',

    // Dirty Data Section
    'dirtydata.headline': 'How Procol handles your documents',
    'dirtydata.subtext':
      'Generic OCR fails on logistics documents. Procol is trained on millions of messy delivery notes.',
    'dirtydata.step1.title': 'Capture from anywhere',
    'dirtydata.step1.body':
      'Ingest delivery notes from email, your current systems, partner portals, EDI, mobile uploads, or scans—one pipeline, no chasing every attachment by hand.',
    'dirtydata.step2.title': 'Extract and validate data',
    'dirtydata.step2.body': 'We read your documents and check that everything is complete and correct.',
    'dirtydata.step3.title': 'Send to your systems automatically',
    'dirtydata.step3.body': 'Clean data and documents are sent to your current systems or customers.',
    'dirtydata.before': 'Before: Unreadable delivery note',
    'dirtydata.after': 'After: Data extracted',
    'dirtydata.extractedBadge': 'Data extracted — ready for your systems',
    'dirtydata.cta': 'Automate your delivery notes',
    'dirtydata.dragHint': 'Drag to compare',
    'dirtydata.invoiceSoldTo': 'Sold to',
    'dirtydata.invoiceDeliveredTo': 'Delivered to',
    'dirtydata.invoiceOrder': 'Order',

    // Multi-source capture diagram
    'multiSource.title': 'Multi-channel capture',
    'multiSource.subtitle': 'Delivery notes and proof of delivery from every channel you already use',
    'multiSource.email': 'Email',
    'multiSource.tms': 'Your systems',
    'multiSource.portal': 'Portals',
    'multiSource.edi': 'EDI',
    'multiSource.mobile': 'Driver apps',
    'multiSource.scan': 'Scans & photos',
    'multiSource.hub': 'Procol',
    'multiSource.hubTagline': 'One pipeline for every source',
    'multiSource.output': 'Billing · Accounting · EDI',

    // Stats bar
    'stats.stat1': '-7h / week',
    'stats.stat1Label': 'manual data entry',
    'stats.stat2': 'Same day',
    'stats.stat2Label': 'delivery → EDI',
    'stats.stat3': '0',
    'stats.stat3Label': 're-keying',

    'socialProof.headline': 'Trusted by teams across transport and distribution',

    'whoFor.headline': 'Built for Quebec food distributors and carriers',
    'whoFor.subtext':
      'Built for operations and finance leaders who need clean proof of delivery and faster billing.',
    'whoFor.card1.title': 'Quebec carriers',
    'whoFor.card1.b1': 'Your drivers come back with paper delivery notes — Procol reads them automatically',
    'whoFor.card1.b2': 'Invoice generated in under an hour after delivery',
    'whoFor.card1.b3': 'Grow without hiring just to manage the paperwork',
    'whoFor.card2.title': 'Food distributors — Metro · Loblaw · IGA',
    'whoFor.card2.b1': 'Delivery notes captured and EDI sent the same evening',
    'whoFor.card2.b2': '1.4% of deliveries are never invoiced — Procol detects them',
    'whoFor.card2.b3': 'Orders by phone, email, or WhatsApp processed automatically',
    'whoFor.card3.title': 'Billing and collections team',
    'whoFor.card3.b1': '80% of delivery notes processed automatically — only exceptions to validate',
    'whoFor.card3.b2': 'Proof of delivery found in 30 seconds during a customer dispute',
    'whoFor.card3.b3': 'Data hosted in Canada — Law 25 compliance',

    // Why Quebec
    'whyQuebec.headline': 'The only tool built for Quebec reality',
    'whyQuebec.p1.title': 'Data hosted in Canada',
    'whyQuebec.p1.body': 'AWS ca-central-1 · Native Law 25 compliance',
    'whyQuebec.p2.title': 'Native French',
    'whyQuebec.p2.body':
      'Driver annotations in Quebec French understood. Francophone support. FR/EN interface.',
    'whyQuebec.p3.title': 'Certified Canadian EDI',
    'whyQuebec.p3.body':
      'Metro · Loblaw · IGA · Jean Coutu via EDI Gateway Montreal. 7,000+ trading partner connections.',
    'whyQuebec.p4.title': 'Since 1978',
    'whyQuebec.p4.body':
      'Procol Inc. has processed documents for the Quebec government, hospitals, and insurers for 47 years.',

    'cases.headline': 'From delayed invoices to same-day billing',
    'cases.subtext': 'Some real situations we see every day.',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Resolution',
    'cases.study1.situation':
      'Quebec carrier — 300 deliveries per week, drivers returning with paper delivery notes in the evening.',
    'cases.study1.complication':
      '7 hours per week of manual re-entry. Average 4-day delay between delivery and invoice. Cash constantly tied up.',
    'cases.study1.resolution':
      'Delivery notes read automatically on receipt. Invoices generated in under an hour. 0 hours of re-keying.',
    'cases.study2.situation':
      'Quebec food distributor — daily deliveries to Metro, Loblaw, and IGA.',
    'cases.study2.complication':
      'Manual re-entry of delivery notes into the EDI system. 6 to 7 hours per week. Invoice sent 3 to 4 days after delivery.',
    'cases.study2.resolution':
      'Delivery note captured, 810 EDI sent to Metro the same evening. 1.4% of unbilled deliveries detected and recovered automatically.',
    'cases.study3.situation':
      'Controller at a food distributor — responsible for invoicing and collections.',
    'cases.study3.complication':
      'Impossible to know in real time if all deliveries of the week were invoiced. Manual monthly reconciliation.',
    'cases.study3.resolution':
      'Real-time dashboard: completed deliveries, invoices issued, gaps detected. Found money counter visible every morning.',
    'cases.cta': 'See if Procol matches your reality →',

    'faq.headline': 'Frequently asked questions',
    'faq.q1': 'What types of delivery notes can Procol read?',
    'faq.a1':
      'Procol reads all formats of delivery notes and proofs of receipt — scanned paper, driver photos, PDF, email. It handles printed documents AND handwritten annotations. Crumpled notes, illegible stamps, signatures across the text — that is exactly what we were built for.',
    'faq.q2': 'Does Procol replace my accounting system?',
    'faq.a2':
      'No. Procol integrates alongside what you already use — QuickBooks, Sage, Acomba, Faxinating, or your internal system. Extracted data goes straight into your current system. You change nothing about how you work.',
    'faq.q3': 'How soon can we get started?',
    'faq.a3':
      'First results in 5 days. You send us your usual delivery notes, we configure Procol for your specific reality, and you see the first note processed automatically within the week. No 3-month implementation project.',
    'faq.q4': 'How much does it cost?',
    'faq.a4':
      'From $500/month for the delivery notes module. The inbound orders module (phone, email, WhatsApp) adds $300/month. Most of our clients start with a free audit of their notes to see if the investment makes sense — no commitment.',
    'faq.q5': 'Where is my data stored?',
    'faq.a5':
      'Exclusively in Canada — AWS servers in Montreal (ca-central-1). Your data never leaves the country. Native Law 25 compliance. NDA available before you start. Quebec company since 1978 — we understand local market requirements.',
    'faq.q6': 'Does Procol work in French?',
    'faq.a6':
      'Yes — Procol was built for the Quebec francophone market. Notes annotated by drivers in French are read and understood natively. Our support team is francophone. The interface is available in French and English.',
    'faq.q7':
      'My delivery notes arrive by email, scan, and photo — can Procol handle everything at once?',
    'faq.a7':
      'Yes. Procol automatically consolidates all your delivery notes regardless of channel — driver email, office scan, WhatsApp photo, S3, portal. Everything lands in the same unified flow and is processed the same way.',
    'faq.q8': 'Can Procol receive orders from my restaurant customers?',
    'faq.a8':
      'Yes — that is the Order Entry Module. Your customers can order by phone, email, SMS, or WhatsApp. Procol transcribes the order, validates it against your catalog, creates the quote automatically, and sends a confirmation to the restaurant in under 5 minutes. Without your team picking up the phone.',
    'faq.q9': 'Can Procol send EDI invoices directly to Metro or Loblaw?',
    'faq.a9':
      'Yes. We are certified via EDI Gateway Montreal — the local EDI network with 7,000+ trading partner connections including Metro, Loblaw, and IGA. The 810 EDI goes out automatically the same evening as the validated delivery. You no longer need to go through Faxinating manually.',

    'common.line': 'Line',
    'common.total': 'Total',
    'common.days': 'days',

    // Integrations
    'integrations.headline': "We integrate with what you already use. We don't replace it.",
    'integrations.tagline':
      'QuickBooks · Sage · Acomba · Faxinating · EDI Gateway · Your TMS · Your ERP — Procol connects to all of them. Structured data goes where it needs to go, automatically.',
    'integrations.cta': 'See how it works on your delivery notes →',
    'integrations.driver': 'Your systems',
    'integrations.logic': 'Procol Logic',
    'integrations.erp': 'Billing & accounting',

    // Manual task reduction
    'manual.headline': '6 to 8 hours recovered per week. The invoice goes out the same day as the delivery.',
    'manual.subtext': 'Your team handles exceptions. Procol handles the rest — automatically.',
    'manual.benefit1':
      'Delivery notes received by email, scan, driver photo, or WhatsApp — Procol reads them all and validates them automatically. Any format, any channel.',
    'manual.benefit2':
      'Your team only sees deliveries that need a decision — missing quantity, driver refusal, missing signature. Everything else passes without intervention.',
    'manual.benefit3':
      'Current average delay: 3 to 5 days between delivery and invoice. With Procol: same day. Cash freed faster, without changing your accountant or your system.',
    'manual.ctaLead': 'Ready to see it on your own documents?',
    'manual.cta': 'See how it works on your delivery notes →',

    // Dashboard
    'dashboard.headline': 'See your cash flow in real time',
    'dashboard.subtext': "See exactly what's missing, fix it fast, and keep cash moving.",
    'dashboard.imageAlt': 'Procol dashboard showing cash flow monitoring and exception handling',

    // CTAs
    'cta.demo': 'Start the free audit →',
    'cta.audit': 'Estimate your impact',
    'cta.contact': 'Talk to the team',
    'cta.riskReversal': 'Result in 48 hours. No commitment.',
    'dashboard.cta.secondary': 'Estimate your ROI',
    'sticky.copy': 'Estimate what your document workflow is costing you.',
    'sticky.copyDemo': 'Want to see how Procol removes this cost?',
    'sticky.cta.primary': 'Calculate your manual entry cost',
    'sticky.cta.demo': 'Get a free audit',
    'calculator.trustLine': '15-minute intro call. No commitment.',
    'footer.ctaTitle': 'See how much you leave on the table every month.',
    'footer.ctaLine':
      'Send us 10 of your recent delivery notes. We tell you exactly what we can automate — on your own documents, in 48 hours. Free.',

    // Calculator
    'calculator.headline': 'How much is your document workflow costing you?',
    'calculator.subtext': 'Use both calculators to see your cash and admin impact in minutes.',
    'calculator.mode.treasury': 'Cash flow',
    'calculator.mode.manual': 'Manual entry',
    'calculator.treasury.title': 'Cash flow calculator',
    'calculator.treasury.description':
      'Measure the impact of document processing delays on liquidity and financing costs.',
    'calculator.treasury.inputs.monthlyRevenue': 'Monthly revenue',
    'calculator.treasury.inputs.processingDelayDays':
      'Document processing delay before billing (days)',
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
    'calculator.manual.description':
      'Measure direct administrative effort and annual manual processing cost.',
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
    'calculator.context.low':
      'Even at this volume, automation removes errors and speeds up invoicing.',
    'calculator.context.mid':
      'This is the equivalent of a part-time employee dedicated only to paperwork.',
    'calculator.context.high':
      'At this scale, manual processing likely costs more than automating it.',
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
    'footer.compliance': 'Data hosted in Canada · Law 25 compliance',
    'footer.segments': 'Food distribution · Road transport · Quebec',
    'footer.site': 'procoltransport.com',
    'footer.navCarriers': 'Carriers',
    'footer.navDistributors': 'Food distributors',

    // Nav
    'nav.dirtydata': 'How it works',
    'nav.integrations': 'Integrations',
    'nav.manual': 'Less manual work',
    'nav.dashboard': 'Dashboard',
    'nav.calculator': 'Calculator',
    'nav.about': 'About',
    'nav.carriers': 'Carriers',
    'nav.distributors': 'Food distributors',
    'nav.menu': 'Menu',

    // About page
    'about.title': 'About Procol',
    'about.intro':
      'Since 1978, Procol has offered electronic document and business process management solutions. The company has received several innovation awards for its research and development work on critical organizational process management solutions.',
    'about.historique': 'History',
    'about.history1':
      'PROCOL Inc. was founded in 1978 by Pierre Boulay, B. A. M. SC, with the goal of offering IT consulting services, while continuing in research and development to create an IT tool allowing users to shape the solution to their problems themselves.',
    'about.history2':
      'In this regard, PROCOL won, in 1985-86, the "Canadian Software AWARD", a reward from "The Canadian Directory of Software award is presented for outstanding software performance in Canada as evaluated by software users in Canada".',
    'about.history3':
      'Then, in the early 1990s, PROCOL developed document management systems. The first ones were used to manage "paper" files and were aimed at archivists, whereas today the company specializes in electronic document management under Windows, with an open solution for all businesses and organizations, incorporating the latest technologies.',
    'about.history4':
      'Since the mid-2000s, the emphasis has been on collaborative business process management, and since then, several companies have taken advantage of our solution to meet needs as diverse as: minimizing the risk of errors and omissions; increasing productivity while facilitating knowledge transfer; maintaining traceability of the entire history of interventions, communications, and all relevant documents related to the processing of each transaction, as well as several other reasons that PROCOL will help you clarify.',
    'about.history5':
      'Since 2014, PROCOL has adapted part of its document management and collaborative business process management technology for the web and mobile devices (tablets and phones).',
    'about.missionTitle': 'Our mission',
    'about.mission':
      'For each application development in a very specific domain, the team is surrounded by people in the industry to ensure that our solution meets the needs of our clients. When new needs arise, we make sure to modify the software in collaboration with our clients, so that it continues to respond to the new reality and never becomes obsolete.',
    'about.servicesTitle': 'Our services',
    'about.service1': 'Needs analysis',
    'about.service2': 'Recommendation of the appropriate solution',
    'about.service3': 'Installation of hardware and software components',
    'about.service4': 'User training',
    'about.service5': 'Continuous technical support',
    'about.approachTitle': 'Our approach',
    'about.approach':
      'It is thanks to this collaboration and continuous improvement that Procol applications are highly valued by businesses and organizations of all kinds. Continuous technical support is provided by a team of specialists and experts in their fields.',
    'about.recognitionTitle': 'Recognition and innovation',
    'about.recognition':
      'Since 1978, Procol has offered electronic document and business process management solutions. The company has received several innovation awards for its research and development work on critical organizational process management solutions.',
    'about.contactTitle': 'Contact us',
    'about.email': 'Email',
    'about.phone': 'Phone',
    'about.tollFree': 'Toll-free',

    // Whitepaper / free audit
    'whitepaper.headline': 'Free report on your own delivery notes',
    'whitepaper.subtext':
      'Send us 10 of your most complex delivery notes. In 48 hours, we show you what Procol extracts — on your own documents, not a generic sample.',
    'whitepaper.bullet1': 'What Procol extracts from your real delivery notes',
    'whitepaper.bullet2': 'How same-day EDI invoicing works for Metro, Loblaw, and IGA',
    'whitepaper.bullet3': 'Hours you can recover from manual re-entry each week',
    'whitepaper.cta': 'Get my free audit →',
    'whitepaper.emailLabel': 'Your email address',
    'whitepaper.emailHint': 'Enter your email to receive your report',
    'whitepaper.emailPlaceholder': 'you@company.com',
    'whitepaper.trust': "We'll only send you this report",
    'whitepaper.pill': 'Get a free audit',

    // Thank-you page
    'thankYou.title': 'Thanks for signing up',
    'thankYou.message': 'Your report is ready to download.',
    'thankYou.download': 'Download report',
    'thankYou.inbox': "Check your inbox — we've also sent you the link.",
    'thankYou.back': 'Back to home',

    // NotFound
    'notFound.title': '404',
    'notFound.message': 'Oops! Page not found.',
    'notFound.back': 'Return to Home',

    // Segment — Carriers
    'carriers.headline':
      "When you add trucks, you shouldn't have to add staff to handle the paperwork.",
    'carriers.subheadline':
      'Procol reads your delivery notes automatically — from the note signed by the driver to an invoice ready in under an hour. Zero re-keying.',
    'carriers.stat1': '-7h / week',
    'carriers.stat1Label': 'of data entry',
    'carriers.stat2': '< 1h',
    'carriers.stat2Label': 'delivery note → invoice',
    'carriers.stat3': '0',
    'carriers.stat3Label': 'manual re-keying',
    'carriers.flow1': 'Signed delivery note',
    'carriers.flow2': 'Email / scan / photo',
    'carriers.flow3': 'Procol reads',
    'carriers.flow4': 'Invoice generated',
    'carriers.flow5': 'Accounting export',
    'carriers.painTitle': 'The paperwork trap',
    'carriers.pain':
      'Every extra truck generates delivery notes that must come back to the office, be checked, entered, and reconciled. At some point, you hire a billing clerk. Not to haul more — to manage the paperwork of what you already haul.',
    'carriers.roiTitle': 'The ROI decision takes 30 seconds',
    'carriers.roi':
      'A billing clerk costs $45,000 to $60,000/year. Procol costs $500/month. The decision takes 30 seconds.',
    'carriers.cta': 'Get a free audit — 48h on your own delivery notes',

    // Segment — Food distributors
    'distributors.headline':
      'From the restaurant order to the EDI invoice at Metro — the same evening.',
    'distributors.subheadline':
      'Procol receives orders from your customers (by phone, email, or WhatsApp), processes your delivery notes, and transmits the 810 EDI automatically. No re-keying. In French.',
    'distributors.stat1': 'Same day',
    'distributors.stat1Label': 'delivery → Metro EDI',
    'distributors.stat2': '-7h / week',
    'distributors.stat2Label': 'of EDI data entry',
    'distributors.stat3': '1.4%',
    'distributors.stat3Label': 'unbilled deliveries detected',
    'distributors.flow1': 'Restaurant orders',
    'distributors.flow2': 'Delivery completed',
    'distributors.flow3': 'Delivery note captured',
    'distributors.flow4': 'Metro EDI ✓',
    'distributors.ediTitle': 'Certified Canadian EDI',
    'distributors.edi':
      'Procol is certified via EDI Gateway Montreal — the Quebec EDI network with Metro, Loblaw, IGA, Jean Coutu. The 810 goes out the same evening. Your 3 to 4 days of delay become 0.',
    'distributors.foundTitle': 'Found money',
    'distributors.found':
      'On average, 1.4% of completed deliveries never generate an invoice. On $5M revenue, that is $70,000/year disappearing silently. Procol detects them automatically.',
    'distributors.cta': 'Get a free audit — 48h on your own delivery notes',

    'lang.switch': 'FR',
  },
  fr: {
    // Hero
    'hero.taglineLead': 'Pour les transporteurs et distributeurs alimentaires québécois',
    'hero.headline': 'Vos bons de livraison deviennent des factures — le soir même de la livraison.',
    'hero.subheadline':
      'Procol capture vos bons de livraison, les lit automatiquement et transmet la facture EDI à Metro, Loblaw ou IGA le soir même. Sans ressaisie. En français.',
    'hero.stat1': '-7h / semaine',
    'hero.stat1Label': 'saisie manuelle',
    'hero.stat2': 'Même jour',
    'hero.stat2Label': 'livraison → EDI',
    'hero.stat3': '0',
    'hero.stat3Label': 'ressaisie',
    'hero.cta.primary': 'Obtenir un audit gratuit — 48h sur vos propres bons',
    'hero.cta.secondary': "Parler à l'équipe",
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

    // Found money
    'foundMoney.banner':
      'Ce mois-ci, nos clients ont récupéré {amount} en livraisons non facturées.',
    'foundMoney.link': 'Calculez votre montant →',
    'foundMoney.title': 'Combien laissez-vous sur la table ?',
    'foundMoney.deliveries': 'Livraisons par mois',
    'foundMoney.avgValue': "Valeur moyenne d'une livraison ($)",
    'foundMoney.result': 'Vous perdez potentiellement {amount}/an',
    'foundMoney.cta': 'Vérifier sur vos propres bons →',
    'foundMoney.close': 'Fermer',

    // How it works
    'howItWorks.headline': 'De la livraison à la facture EDI — le soir même',
    'howItWorks.time': '< 1 heure',
    'howItWorks.step1.title': 'Bon reçu',
    'howItWorks.step1.body': 'Courriel, scan, photo ou WhatsApp',
    'howItWorks.step2.title': 'Procol lit',
    'howItWorks.step2.body': 'Imprimé + manuscrit',
    'howItWorks.step3.title': 'Données vérifiées',
    'howItWorks.step3.body': 'Automatiquement',
    'howItWorks.step4.title': 'Facture EDI transmise',
    'howItWorks.step4.body': 'Chez Metro',

    // Nav
    'nav.dirtydata': 'Comment ça marche',
    'nav.integrations': 'Intégrations',
    'nav.manual': 'Moins de manuel',
    'nav.dashboard': 'Tableau de bord',
    'nav.calculator': 'Calculateur',
    'nav.about': 'À propos',
    'nav.carriers': 'Transporteurs',
    'nav.distributors': 'Distributeurs alimentaires',
    'nav.menu': 'Menu',

    // Dirty Data Section
    'dirtydata.headline': 'Comment Procol traite vos documents',
    'dirtydata.subtext':
      "L'OCR générique échoue sur les documents logistiques. Procol est entraîné sur des millions de bons de livraison « désordonnés ».",
    'dirtydata.step1.title': 'Capturer partout',
    'dirtydata.step1.body':
      'Intégrez les bons de livraison depuis la boîte courriel, vos systèmes actuels, les portails partenaires, l’EDI, les envois mobiles ou les numérisations—un seul pipeline, sans courir après chaque pièce jointe à la main.',
    'dirtydata.step2.title': 'Extraction et validation des données',
    'dirtydata.step2.body': 'Nous lisons vos documents et vérifions que tout est complet et exact.',
    'dirtydata.step3.title': 'Envoi automatique vers vos systèmes',
    'dirtydata.step3.body':
      'Des données et documents propres sont acheminés vers vos systèmes actuels ou vos clients.',
    'dirtydata.before': 'Avant: Bon illisible',
    'dirtydata.after': 'Après: Données extraites',
    'dirtydata.extractedBadge': 'Données extraites — prêtes pour vos systèmes',
    'dirtydata.cta': 'Automatisez vos bons de livraison',
    'dirtydata.dragHint': 'Glissez pour comparer',
    'dirtydata.invoiceSoldTo': 'Vendu à',
    'dirtydata.invoiceDeliveredTo': 'Livré à',
    'dirtydata.invoiceOrder': 'Commande',

    // Multi-source capture diagram
    'multiSource.title': 'Capture multi-canal',
    'multiSource.subtitle':
      'Bons de livraison et preuves de livraison depuis chaque canal que vous utilisez déjà',
    'multiSource.email': 'Courriel',
    'multiSource.tms': 'Vos systèmes',
    'multiSource.portal': 'Portails',
    'multiSource.edi': 'EDI',
    'multiSource.mobile': 'Apps chauffeur',
    'multiSource.scan': 'Numérisations & photos',
    'multiSource.hub': 'Procol',
    'multiSource.hubTagline': 'Un pipeline pour toutes les sources',
    'multiSource.output': 'Facturation · Comptabilité · EDI',

    // Stats bar
    'stats.stat1': '-7h / semaine',
    'stats.stat1Label': 'saisie manuelle',
    'stats.stat2': 'Même jour',
    'stats.stat2Label': 'livraison → EDI',
    'stats.stat3': '0',
    'stats.stat3Label': 'ressaisie',

    'socialProof.headline':
      'Une solution adoptée par des équipes du transport et de la distribution',

    'whoFor.headline': 'Conçu pour les distributeurs alimentaires et transporteurs québécois',
    'whoFor.subtext':
      'Pour les opérations et la finance qui ont besoin de preuves de livraison fiables et d’une facturation plus rapide.',
    'whoFor.card1.title': 'Transporteurs québécois',
    'whoFor.card1.b1':
      'Vos chauffeurs reviennent avec des bons papier — Procol les lit automatiquement',
    'whoFor.card1.b2': "Facture générée en moins d'une heure après la livraison",
    'whoFor.card1.b3': 'Croître sans embaucher pour gérer le papier',
    'whoFor.card2.title': 'Distributeurs alimentaires — Metro · Loblaw · IGA',
    'whoFor.card2.b1': 'Bons de livraison capturés et EDI transmis le soir même',
    'whoFor.card2.b2': '1,4% des livraisons ne sont jamais facturées — Procol les détecte',
    'whoFor.card2.b3':
      'Commandes par téléphone, email ou WhatsApp traitées automatiquement',
    'whoFor.card3.title': 'Équipe facturation et recouvrement',
    'whoFor.card3.b1':
      '80% des bons traités automatiquement — seulement les exceptions à valider',
    'whoFor.card3.b2':
      "Preuve de livraison retrouvable en 30 secondes lors d'un litige client",
    'whoFor.card3.b3': 'Données hébergées au Canada — conformité Loi 25',

    // Why Quebec
    'whyQuebec.headline': 'Le seul outil conçu pour la réalité québécoise',
    'whyQuebec.p1.title': 'Données hébergées au Canada',
    'whyQuebec.p1.body': 'AWS ca-central-1 · Conformité Loi 25 native',
    'whyQuebec.p2.title': 'Français natif',
    'whyQuebec.p2.body':
      'Annotations chauffeurs en français québécois comprises. Support francophone. Interface FR/EN.',
    'whyQuebec.p3.title': 'EDI canadien certifié',
    'whyQuebec.p3.body':
      'Metro · Loblaw · IGA · Jean Coutu via EDI Gateway Montréal. 7 000+ connexions trading partner.',
    'whyQuebec.p4.title': 'Depuis 1978',
    'whyQuebec.p4.body':
      'Procol Inc. traite des documents pour le gouvernement du Québec, les hôpitaux et les assureurs depuis 47 ans.',

    'cases.headline': 'Des factures retardées à la facturation le jour même',
    'cases.subtext': 'Quelques situations réelles que nous voyons au quotidien.',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Résolution',
    'cases.study1.situation':
      'Transporteur québécois — 300 livraisons par semaine, chauffeurs qui rentrent avec des bons papier le soir.',
    'cases.study1.complication':
      '7 heures par semaine de ressaisie manuelle. Délai moyen de 4 jours entre livraison et facture. Cash immobilisé constamment.',
    'cases.study1.resolution':
      "Bons lus automatiquement dès réception. Factures générées en moins d'une heure. 0 heure de ressaisie.",
    'cases.study2.situation':
      'Distributeur alimentaire québécois — livraisons quotidiennes à Metro, Loblaw et IGA.',
    'cases.study2.complication':
      'Ressaisie manuelle des bons de livraison dans le système EDI. 6 à 7 heures par semaine. Facture qui part 3 à 4 jours après la livraison.',
    'cases.study2.resolution':
      'BOL capturé, 810 EDI transmis à Metro le soir même. 1,4% de livraisons non facturées détectées et récupérées automatiquement.',
    'cases.study3.situation':
      "Contrôleur d'un distributeur alimentaire — responsable de la facturation et du recouvrement.",
    'cases.study3.complication':
      "Impossible de savoir en temps réel si toutes les livraisons de la semaine ont été facturées. Réconciliation manuelle mensuelle.",
    'cases.study3.resolution':
      'Dashboard en temps réel : livraisons complétées, factures émises, écarts détectés. Found money counter visible chaque matin.',
    'cases.cta': 'Voir si Procol correspond à votre réalité →',

    'faq.headline': 'Foire aux questions',
    'faq.q1': 'Quels types de bons de livraison Procol peut-il lire ?',
    'faq.a1':
      "Procol lit tous les formats de bons de livraison et preuves de réception — papier scanné, photo du chauffeur, PDF, email. Il gère les documents imprimés ET les annotations manuscrites. Les bons froissés, les cachets illisibles, les signatures en travers du texte — c'est exactement pour ça qu'on a été conçu.",
    'faq.q2': 'Est-ce que Procol remplace mon système comptable ?',
    'faq.a2':
      "Non. Procol s'intègre à côté de ce que vous utilisez — QuickBooks, Sage, Acomba, Faxinating, ou votre système interne. Les données extraites vont directement dans votre système actuel. Vous ne changez rien à vos habitudes de travail.",
    'faq.q3': "En combien de temps est-ce qu'on peut commencer ?",
    'faq.a3':
      "Les premiers résultats en 5 jours. Vous nous envoyez vos bons de livraison habituels, on configure Procol pour votre réalité spécifique, et vous voyez le premier bon traité automatiquement dans la semaine. Pas de projet d'implémentation de 3 mois.",
    'faq.q4': 'Combien ça coûte ?',
    'faq.a4':
      "À partir de 500$/mois pour le module bons de livraison. Le module commandes entrantes (téléphone, email, WhatsApp) s'ajoute à 300$/mois. La plupart de nos clients commencent par un audit gratuit de leurs bons pour voir si l'investissement fait du sens — sans engagement.",
    'faq.q5': 'Où sont stockées mes données ?',
    'faq.a5':
      "Exclusivement au Canada — serveurs AWS à Montréal (ca-central-1). Vos données ne quittent jamais le pays. Conformité Loi 25 native. Accord de confidentialité signable avant de commencer. Entreprise québécoise depuis 1978 — on comprend les exigences du marché local.",
    'faq.q6': 'Est-ce que Procol fonctionne en français ?',
    'faq.a6':
      "Oui — Procol a été conçu pour le marché québécois francophone. Les bons annotés par les chauffeurs en français sont lus et compris nativement. Notre équipe de support est francophone. L'interface est disponible en français et en anglais.",
    'faq.q7':
      'Mes bons arrivent par email, scan et photo — est-ce que Procol peut tout gérer en même temps ?',
    'faq.a7':
      "Oui. Procol regroupe automatiquement tous vos bons peu importe leur canal d'entrée — email du chauffeur, scan au bureau, photo WhatsApp, S3, portail. Tout arrive dans le même flux unifié et est traité de la même façon.",
    'faq.q8':
      'Est-ce que Procol peut recevoir les commandes de mes clients restaurants ?',
    'faq.a8':
      "Oui — c'est le Module Order Entry. Vos clients peuvent commander par téléphone, email, SMS ou WhatsApp. Procol transcrit la commande, la valide contre votre catalogue, crée le devis automatiquement, et envoie une confirmation au restaurant en moins de 5 minutes. Sans que votre équipe décroche le téléphone.",
    'faq.q9':
      'Procol peut-il envoyer les factures EDI directement à Metro ou Loblaw ?',
    'faq.a9':
      "Oui. On est certifié via EDI Gateway Montréal — le réseau EDI local avec 7 000+ connexions trading partner incluant Metro, Loblaw et IGA. Le 810 EDI part automatiquement le soir même de la livraison validée. Vous n'avez plus besoin de passer par Faxinating manuellement.",

    'common.line': 'Ligne',
    'common.total': 'Total',
    'common.days': 'jours',

    // Integrations
    'integrations.headline': "On s'intègre à ce que vous utilisez déjà. On ne le remplace pas.",
    'integrations.tagline':
      'QuickBooks · Sage · Acomba · Faxinating · EDI Gateway · Votre TMS · Votre ERP — Procol se connecte à tous. Les données structurées vont là où elles doivent aller, automatiquement.',
    'integrations.cta': 'Voir comment ça fonctionne sur vos bons →',
    'integrations.driver': 'Vos systèmes',
    'integrations.logic': 'Logique Procol',
    'integrations.erp': 'Facturation et comptabilité',

    // Manual task reduction
    'manual.headline':
      '6 à 8 heures récupérées par semaine. La facture part le jour même de la livraison.',
    'manual.subtext': 'Votre équipe gère les exceptions. Procol gère le reste — automatiquement.',
    'manual.benefit1':
      'Bons de livraison reçus par email, scan, photo du chauffeur ou WhatsApp — Procol les lit tous et les valide automatiquement. Peu importe le format, peu importe le canal.',
    'manual.benefit2':
      'Votre équipe voit uniquement les livraisons qui nécessitent une décision — quantité manquante, refus chauffeur, signature absente. Tout le reste passe sans intervention.',
    'manual.benefit3':
      'Délai actuel moyen : 3 à 5 jours entre livraison et facture. Avec Procol : même jour. Cash libéré plus rapidement, sans changer votre comptable ni votre système.',
    'manual.ctaLead': 'Prêt à le voir sur vos propres documents ?',
    'manual.cta': 'Voir comment ça fonctionne sur vos bons →',

    // Dashboard
    'dashboard.headline': 'Visualisez votre trésorerie en temps réel',
    'dashboard.subtext':
      'Voyez exactement ce qui manque, corrigez vite et gardez la trésorerie en mouvement.',
    'dashboard.imageAlt':
      'Tableau de bord Procol montrant le suivi de trésorerie et la gestion des exceptions',

    // CTAs
    'cta.demo': "Démarrer l'audit gratuit →",
    'cta.audit': 'Estimer votre impact',
    'cta.contact': "Parler à l'équipe",
    'cta.riskReversal': 'Résultat en 48 heures. Aucun engagement.',
    'dashboard.cta.secondary': 'Estimer votre ROI',
    'sticky.copy': 'Estimez ce que votre flux documentaire vous coûte.',
    'sticky.copyDemo': 'Voulez-vous voir comment Procol élimine ce coût?',
    'sticky.cta.primary': 'Calculez votre coût de saisie',
    'sticky.cta.demo': 'Obtenir un audit gratuit',
    'calculator.trustLine': 'Appel exploratoire de 15 min. Sans engagement.',
    'footer.ctaTitle': 'Voyez combien vous laissez sur la table chaque mois.',
    'footer.ctaLine':
      "Envoyez-nous 10 de vos bons de livraison récents. On vous dit exactement ce qu'on peut automatiser — sur vos propres documents, en 48 heures. Gratuit.",

    // Calculator
    'calculator.headline': 'Combien votre flux documentaire vous coûte-t-il ?',
    'calculator.subtext':
      'Utilisez les deux calculateurs pour estimer votre impact trésorerie et administratif.',
    'calculator.mode.treasury': 'Trésorerie',
    'calculator.mode.manual': 'Saisie manuelle',
    'calculator.treasury.title': 'Calculateur de trésorerie',
    'calculator.treasury.description':
      'Mesurez l’impact des retards de traitement documentaire sur la trésorerie et le coût du financement.',
    'calculator.treasury.inputs.monthlyRevenue': 'Chiffre d’affaires mensuel',
    'calculator.treasury.inputs.processingDelayDays':
      'Délai de traitement des documents avant facturation (jours)',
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
    'calculator.manual.description':
      'Mesurez la charge administrative et le coût annuel du traitement manuel.',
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
    'calculator.context.low':
      "Même à ce volume, l'automatisation élimine les erreurs et accélère votre facturation.",
    'calculator.context.mid':
      'C’est l’équivalent d’un employé à temps partiel dédié uniquement à la paperasse.',
    'calculator.context.high':
      'À ce volume, le coût du traitement manuel dépasse probablement le coût de son automatisation.',
    'calculator.revealCta': 'Recevoir mon rapport détaillé',
    'calculator.form.firstName': 'Prénom',
    'calculator.form.email': 'Courriel',
    'calculator.form.company': 'Nom de l’entreprise',
    'calculator.form.submit': 'Recevoir mon rapport détaillé',
    'calculator.form.trust':
      'Vos données restent au Québec. Aucun spam. Un seul email avec votre rapport.',
    'calculator.form.privacy': 'Politique de confidentialité applicable.',
    'calculator.form.success':
      'Rapport envoyé. Voulez-vous voir comment Procol élimine ce coût?',
    'calculator.form.demoCta': 'Voir une démo de 15 minutes',

    // Footer
    'footer.driver': 'Flux transport',
    'footer.login': 'Accès client',
    'footer.privacy': 'Confidentialité',
    'footer.copyright': '© 2026 Procol Transport Inc.',
    'footer.address': 'Montréal, QC',
    'footer.parentCompany': 'Procol Transport est une solution de Procol Inc.',
    'footer.parentTagline':
      'Entreprise québécoise de traitement documentaire depuis 1978.',
    'footer.parentLink': 'procol.qc.ca',
    'footer.compliance': 'Données hébergées au Canada · Conformité Loi 25',
    'footer.segments': 'Distribution alimentaire · Transport routier · Québec',
    'footer.site': 'procoltransport.com',
    'footer.navCarriers': 'Transporteurs',
    'footer.navDistributors': 'Distributeurs alimentaires',

    // About page
    'about.title': 'À propos de Procol',
    'about.intro':
      "Depuis 1978, Procol propose des solutions de gestion électronique de documents et de processus d'affaires. La société a reçu plusieurs prix d'innovation pour son travail de recherche et développement de solutions de gestion de processus critiques des organisations.",
    'about.historique': 'Historique',
    'about.history1':
      "PROCOL Inc. fut fondée en 1978 par Pierre Boulay, B. A. M. SC, dans le but d'offrir des services de consultation en informatique, tout en poursuivant, dans le domaine de la recherche et du développement, l'élaboration d'un outil informatique permettant aux utilisateurs de façonner eux-mêmes la solution à leurs problèmes.",
    'about.history2':
      'À cet égard, la compagnie PROCOL gagnait, en 1985-86, le prix « Canadian Software AWARD », une récompense de « The Canadian Directory of Software award is presented for outstanding software performance in Canada as evaluated by software users in Canada ».',
    'about.history3':
      "Puis, au début des années 1990, PROCOL développe des systèmes de gestion de documents. Les premiers servaient à gérer des dossiers « papier » et s'adressaient aux archivistes, alors que l'entreprise s'est aujourd'hui spécialisée en gestion électronique de documents sous Windows, avec une solution ouverte pour toutes les entreprises et organisations, incorporant les toutes dernières technologies.",
    'about.history4':
      "Depuis le milieu des années 2000, l'emphase est mise sur la gestion des processus d'affaires en mode collaboratif, et depuis, plusieurs entreprises se sont prévalues de notre solution afin de répondre à des besoins aussi différents que : minimiser les risques d'erreurs et omissions; augmenter la productivité tout en facilitant le transfert des connaissances; garder une traçabilité de tout l'historique des interventions, des communications et de tous les documents pertinents du traitement de chaque transaction, ainsi que plusieurs autres raisons que PROCOL vous aidera à préciser.",
    'about.history5':
      "Depuis 2014, PROCOL adapte une partie de sa technologie de gestion de document et de gestion des processus d'affaire en mode collaboratif pour le web et les équipements mobile (tablettes et téléphones).",
    'about.missionTitle': 'Notre mission',
    'about.mission':
      "Pour chaque développement d'applications dans un domaine très spécifique, l'équipe est entourée par des gens dans l'industrie pour assurer que notre solution est à la hauteur des besoins de nos clients. Lorsque de nouveaux besoins apparaissent, nous nous assurons de modifier le logiciel en collaboration avec nos clients, afin qu'il continue de répondre à la nouvelle réalité et qu'il ne devienne jamais obsolète.",
    'about.servicesTitle': 'Nos services',
    'about.service1': 'Analyse des besoins',
    'about.service2': 'Recommandation de la solution appropriée',
    'about.service3': 'Installation des composants matériels et logiciels',
    'about.service4': 'Formation des utilisateurs',
    'about.service5': 'Support technique en continu',
    'about.approachTitle': 'Notre approche',
    'about.approach':
      "C'est grâce à cette collaboration et cette amélioration continue que les applications Procol sont très appréciées par les entreprises et organismes de toutes sortes. Le support technique en continu est assuré par une équipe de spécialistes et d'experts dans leurs domaines.",
    'about.recognitionTitle': 'Reconnaissance et innovation',
    'about.recognition':
      "Depuis 1978, Procol propose des solutions de gestion électronique de documents et de processus d'affaires. La société a reçu plusieurs prix d'innovation pour son travail de recherche et développement de solutions de gestion de processus critiques des organisations.",
    'about.contactTitle': 'Contactez-nous',
    'about.email': 'Courriel',
    'about.phone': 'Téléphone',
    'about.tollFree': 'Sans frais',

    // Whitepaper / free audit
    'whitepaper.headline': 'Rapport gratuit sur vos propres bons de livraison',
    'whitepaper.subtext':
      "Envoyez-nous 10 de vos bons de livraison les plus complexes. En 48 heures, on vous montre ce que Procol en extrait — sur vos propres documents, pas sur un exemple générique.",
    'whitepaper.bullet1': 'Ce que Procol extrait de vos vrais bons de livraison',
    'whitepaper.bullet2':
      'Comment la facturation EDI le jour même fonctionne pour Metro, Loblaw et IGA',
    'whitepaper.bullet3': 'Les heures que vous pouvez récupérer de la ressaisie chaque semaine',
    'whitepaper.cta': 'Recevoir mon audit gratuit →',
    'whitepaper.emailLabel': 'Votre adresse courriel',
    'whitepaper.emailHint': 'Entrez votre courriel pour recevoir votre rapport',
    'whitepaper.emailPlaceholder': 'votre@courriel.com',
    'whitepaper.trust': 'Nous ne vous enverrons que ce rapport',
    'whitepaper.pill': 'Obtenir un audit gratuit',

    // Thank-you page
    'thankYou.title': 'Merci de vous être inscrit',
    'thankYou.message': 'Votre rapport est prêt à télécharger.',
    'thankYou.download': 'Télécharger le rapport',
    'thankYou.inbox': 'Consultez votre boîte mail — nous vous avons aussi envoyé le lien.',
    'thankYou.back': "Retour à l'accueil",

    // NotFound
    'notFound.title': '404',
    'notFound.message': 'Oups! Page introuvable.',
    'notFound.back': "Retour à l'accueil",

    // Segment — Carriers
    'carriers.headline':
      "Quand vous ajoutez des camions, vous ne devriez pas avoir à ajouter du personnel pour gérer les bons.",
    'carriers.subheadline':
      "Procol lit vos bons de livraison automatiquement — du bon signé par le chauffeur à la facture prête en moins d'une heure. Zéro ressaisie.",
    'carriers.stat1': '-7h / semaine',
    'carriers.stat1Label': 'de saisie',
    'carriers.stat2': '< 1h',
    'carriers.stat2Label': 'bon → facture',
    'carriers.stat3': '0',
    'carriers.stat3Label': 'ressaisie manuelle',
    'carriers.flow1': 'Bon signé',
    'carriers.flow2': 'Courriel / scan / photo',
    'carriers.flow3': 'Procol lit',
    'carriers.flow4': 'Facture générée',
    'carriers.flow5': 'Export comptable',
    'carriers.painTitle': 'Le piège du papier',
    'carriers.pain':
      "Chaque camion supplémentaire génère des bons de livraison qui doivent revenir au bureau, être vérifiés, saisis, et réconciliés. À un moment, on embauche une commis à la facturation. Pas pour transporter plus — pour gérer le papier de ce qu'on transporte déjà.",
    'carriers.roiTitle': 'La décision ROI se fait en 30 secondes',
    'carriers.roi':
      'Une commis à la facturation coûte 45 000 à 60 000 $/an. Procol coûte 500 $/mois. La décision se fait en 30 secondes.',
    'carriers.cta': 'Obtenir un audit gratuit — 48h sur vos propres bons',

    // Segment — Food distributors
    'distributors.headline':
      'De la commande du restaurant à la facture EDI chez Metro — le soir même.',
    'distributors.subheadline':
      'Procol reçoit les commandes de vos clients (par téléphone, email ou WhatsApp), traite vos bons de livraison, et transmet le 810 EDI automatiquement. Sans ressaisie. En français.',
    'distributors.stat1': 'Même jour',
    'distributors.stat1Label': 'livraison → EDI Metro',
    'distributors.stat2': '-7h / semaine',
    'distributors.stat2Label': 'de saisie EDI',
    'distributors.stat3': '1,4%',
    'distributors.stat3Label': 'livraisons non facturées détectées',
    'distributors.flow1': 'Restaurant commande',
    'distributors.flow2': 'Livraison complétée',
    'distributors.flow3': 'Bon capturé',
    'distributors.flow4': 'EDI Metro ✓',
    'distributors.ediTitle': 'EDI canadien certifié',
    'distributors.edi':
      'Procol est certifié via EDI Gateway Montréal — le réseau EDI québécois avec Metro, Loblaw, IGA, Jean Coutu. Le 810 part le soir même. Vos 3 à 4 jours de délai deviennent 0.',
    'distributors.foundTitle': 'Found money',
    'distributors.found':
      "En moyenne, 1,4% des livraisons complétées ne génèrent jamais de facture. Sur 5M$ de CA, c'est 70 000$/an qui disparaissent silencieusement. Procol les détecte automatiquement.",
    'distributors.cta': 'Obtenir un audit gratuit — 48h sur vos propres bons',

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
  return 'fr';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => getStoredLanguage());

  useEffect(() => {
    syncDocumentMeta(language);
  }, [language]);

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
