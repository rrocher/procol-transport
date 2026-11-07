import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const META = {
  fr: {
    title: "Procol : Livré aujourd'hui. Facturé aujourd'hui.",
    description:
      "Pour les distributeurs alimentaires, les producteurs qui livrent et les transporteurs québécois. Chaque commande devient une livraison confirmée, puis une facture le jour même.",
    ogDescription:
      "Livré aujourd'hui. Facturé aujourd'hui.",
  },
  en: {
    title: 'Procol: Delivered today. Invoiced today.',
    description:
      'For Quebec food distributors, producers who deliver, and carriers. Every order becomes a confirmed delivery, then an invoice the same day.',
    ogDescription:
      'Delivered today. Invoiced today.',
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
  setMetaTag('name', 'theme-color', '#007a6e');
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Hero
    'hero.taglineLead': 'Delivered today. Invoiced today.',
    'hero.headline': 'From order to invoice. Automatically.',
    'hero.subheadline':
      'Procol Flow automates order intake, delivery tracking, and invoice sending. Less re-keying, less paper, and faster billing.',
    'hero.audience': 'Built for Quebec distributors, producers, and carriers.',
    'hero.contrast': 'Your system records what happened. Procol makes it happen.',
    'hero.stat1': 'Invoiced the same day',
    'hero.stat2': 'One action for the driver',
    'hero.stat3': 'No hardware',
    'hero.stat4': 'No setup fee',
    'hero.youAre': 'You are:',
    'hero.seg.distributors': 'distributor',
    'hero.seg.producers': 'producer',
    'hero.seg.carriers': 'carrier',
    'hero.cta.primary': 'Start the free audit →',
    'hero.cta.note': 'A 20-minute call, no commitment',
    'hero.cta.secondary': 'See how it works',
    'hero.trust': 'Quebec company since 1978 · Data hosted in Canada · Set up for you in a few days',
    'hero.flow1.time': '8:42 a.m.',
    'hero.flow1.status': 'Order received',
    'hero.flow1.detail': 'Customer email → order created automatically',
    'hero.flow2.time': '2:32 p.m.',
    'hero.flow2.status': 'Delivery confirmed',
    'hero.flow2.detail': 'Validated by the driver',
    'hero.flow3.time': '2:33 p.m.',
    'hero.flow3.status': 'Proof recorded',
    'hero.flow3.detail': 'Signature and documents linked to the order',
    'hero.flow4.time': '2:35 p.m.',
    'hero.flow4.status': 'Invoice sent',
    'hero.flow4.detail': 'Synced with the accounting software',
    'hero.flow.amount': '$1,284.60',
    'hero.flow.company': 'Atelier Boréal',
    'hero.flow.address': '1200, rue des Érables, Québec',
    'hero.flow.invoice': 'FAC-2048',
    'hero.flow.signed': 'A. Lavoie',
    'hero.flow1.label': 'Order',
    'hero.flow2.label': 'Driver’s phone',
    'hero.flow3.label': 'Proof',
    'hero.flow4.label': 'Invoice',
    'paper.headline': 'And when paper is required?',
    'paper.body':
      'Paper is the exception. Procol handles it only when someone still asks for a slip. Confirmation on the driver’s phone stays the rule.',
    'paper.slipLabel': 'Fictional document',
    'paper.slipTitle': 'Delivery slip',
    'paper.slipFrom': 'From',
    'paper.slipTo': 'Delivered to',
    'paper.slipOrder': 'Order',
    'paper.slipLine': 'Maple syrup 12×540 ml × 2',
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
    'foundMoney.cta': 'Estimate it on your own numbers →',
    'foundMoney.close': 'Close',

    // How it works
    'howItWorks.headline': 'From the order to the invoice',
    'howItWorks.time': 'No re-keying, no required paper',
    'howItWorks.step1.title': 'Order captured',
    'howItWorks.step1.body': 'Email, WhatsApp, or a photo',
    'howItWorks.step2.title': 'Prep confirmed by exception',
    'howItWorks.step2.body': 'Your team steps in only when something does not match',
    'howItWorks.step3.title': 'Delivery confirmed',
    'howItWorks.step3.body': 'The recipient confirms on the driver’s phone',
    'howItWorks.step4.title': 'Invoice the same day',
    'howItWorks.step4.body': 'In QuickBooks, or directly in Procol',
    'howItWorks.step5.title': 'Gaps stay visible',
    'howItWorks.step5.body': 'A delivery with no invoice shows up. The team steps in only for that gap.',

    // Dirty Data Section
    'dirtydata.headline': 'Orders and delivery notes, read as they arrive',
    'dirtydata.subtext':
      'Phone, WhatsApp, email, photo, or paper. It all enters the same cycle, through to the invoice.',
    'dirtydata.step1.title': 'Capture from anywhere',
    'dirtydata.step1.body':
      'Orders and delivery notes from phone, email, WhatsApp, your systems, portals, or scans: one pipeline, no chasing every message by hand.',
    'dirtydata.step2.title': 'Extract and validate data',
    'dirtydata.step2.body': 'We read your documents and check that everything is complete and correct.',
    'dirtydata.step3.title': 'Send to your systems automatically',
    'dirtydata.step3.body': 'Clean data and documents are sent to your current systems or customers.',
    'dirtydata.before': 'Before: Unreadable delivery note',
    'dirtydata.after': 'After: Data extracted',
    'dirtydata.extractedBadge': 'Data extracted, ready for your systems',
    'dirtydata.cta': 'See the cycle on your documents',
    'dirtydata.dragHint': 'Drag to compare',
    'dirtydata.invoiceSoldTo': 'Sold to',
    'dirtydata.invoiceDeliveredTo': 'Delivered to',
    'dirtydata.invoiceOrder': 'Order',

    // Multi-source capture diagram
    'multiSource.title': 'Multi-channel capture',
    'multiSource.subtitle': 'Orders, delivery notes, and proof of delivery from the channels you already use',
    'multiSource.email': 'Email',
    'multiSource.tms': 'Your systems',
    'multiSource.portal': 'Portals',
    'multiSource.edi': 'EDI',
    'multiSource.mobile': 'Driver’s phone',
    'multiSource.scan': 'Scans & photos',
    'multiSource.hub': 'Procol',
    'multiSource.hubTagline': 'One pipeline for every source',
    'multiSource.output': 'Billing · Accounting · EDI',

    // Stats bar
    'pillars.headline': 'What changes for you',
    'pillars.contrast':
      'With a classic suite, your people learn the system. With Procol, the system learns your people.',
    'pillars.p1.title': 'Cash',
    'pillars.p1.body': 'Invoiced the day of the delivery.',
    'pillars.p2.title': 'Capacity',
    'pillars.p2.body': 'Grow without hiring a billing clerk.',
    'pillars.p3.title': 'Nothing slips',
    'pillars.p3.body': 'Delivered means invoiced. Proof of receipt comes before the invoice.',
    'pillars.p4.title': 'Nothing to change',
    'pillars.p4.body': 'A few days to go live. No setup fee. No tablet.',

    'socialProof.headline': 'Trusted by teams across transport and distribution',

    'whoFor.headline': 'Same core. Three ways it is set up.',
    'whoFor.subtext':
      'What changes is the line (goods or freight), who pays, and whether a banner needs an 810 EDI.',
    'whoFor.card1.title': 'Food distributors',
    'whoFor.card1.b1': 'Product lines, from the customer order to the delivery',
    'whoFor.card1.b2': 'The buyer of the goods is invoiced the same day',
    'whoFor.card1.b3': '810 EDI when the banner requires it',
    'whoFor.card1.cta': 'See it for distributors',
    'whoFor.card2.title': 'Producers who deliver',
    'whoFor.card2.b1': 'You deliver your own goods and invoice the merchandise',
    'whoFor.card2.b2': 'The customer confirms receipt on the driver’s phone',
    'whoFor.card2.b3': 'The invoice goes out the day of the delivery',
    'whoFor.card2.cta': 'See it for producers',
    'whoFor.card3.title': 'Carriers',
    'whoFor.card3.b1': 'A transport request, confirmed by the recipient',
    'whoFor.card3.b2': 'The shipper is invoiced the same day',
    'whoFor.card3.b3': 'About 3 to 30 trucks, without adding a billing clerk',
    'whoFor.card3.cta': 'See it for carriers',

    // Why Quebec
    'whyQuebec.headline': 'Nothing new for the driver to learn',
    'whyQuebec.p1.title': 'The phone they already have',
    'whyQuebec.p1.body': 'Confirmation happens on the driver’s phone. No tablet to buy or carry.',
    'whyQuebec.p2.title': 'Quebec French',
    'whyQuebec.p2.body':
      'Notes and messages in Quebec French are understood. Francophone support. FR/EN interface.',
    'whyQuebec.p3.title': 'Data in Canada',
    'whyQuebec.p3.body': 'Hosted in Canada. Law 25 compliance. Your documents do not leave the country.',
    'whyQuebec.p4.title': 'A few days, not a project',
    'whyQuebec.p4.body': 'In production in a few days. No setup fee. No months-long rollout.',

    'cases.headline': 'From delayed invoices to same-day billing',
    'cases.subtext': 'Some real situations we see every day.',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Resolution',
    'cases.study1.situation':
      'Quebec carrier: 300 deliveries per week, drivers returning with paper delivery notes in the evening.',
    'cases.study1.complication':
      'Paper comes back in the evening. The invoice waits 3 to 4 days. Cash stays tied up until someone re-keys the note.',
    'cases.study1.resolution':
      'The recipient confirms on the driver’s phone. The shipper is invoiced the same day. Paper only if someone asks for it.',
    'cases.study2.situation':
      'Quebec food distributor: daily deliveries to Metro, Loblaw, and IGA.',
    'cases.study2.complication':
      'Delivery notes are re-keyed into the EDI system. The invoice leaves 3 to 4 days after the delivery.',
    'cases.study2.resolution':
      'Order, confirmed delivery, and 810 EDI the same day. A delivery with no invoice stays visible.',
    'cases.study3.situation':
      'Producer who delivers their own goods: invoicing still starts when the truck is back.',
    'cases.study3.complication':
      'The order lived in a call or a message. The invoice waits until someone rebuilds it from paper.',
    'cases.study3.resolution':
      'The customer confirms receipt. The goods are invoiced the same day. A delivery with no invoice stays visible.',
    'cases.cta': 'See if Procol matches your reality →',

    'faq.headline': 'Frequently asked questions',
    'faq.q1': 'Do we still need paper delivery notes?',
    'faq.a1':
      'Paper is the exception. The recipient confirms on the driver’s phone, and that confirmation is required before the invoice. A paper note exists only when someone still asks for one.',
    'faq.q2': 'Does Procol replace our accounting?',
    'faq.a2':
      'Procol can connect to the accounting you already use, or hold the sales books itself: invoices, receivables, and taxes collected. Payroll, suppliers, and financial statements stay outside the product.',
    'faq.q3': 'How soon can we get started?',
    'faq.a3':
      'The audit of your documents is ready in 48 hours. You are in production in a few days, not a multi-month implementation project.',
    'faq.q4': 'How much does it cost?',
    'faq.a4':
      'The cycle covers order taking and invoicing. From $500/month for deliveries and invoices, plus $300/month for inbound orders (email or WhatsApp). Most clients start with a free audit, no commitment.',
    'faq.q5': 'Where is my data stored?',
    'faq.a5':
      'Exclusively in Canada: AWS servers in Montreal (ca-central-1). Your data never leaves the country. Native Law 25 compliance. NDA available before you start. Quebec company since 1978. We understand local market requirements.',
    'faq.q6': 'Does Procol work in French?',
    'faq.a6':
      'Yes. Procol was built for the Quebec francophone market. Notes annotated by drivers in French are read and understood natively. Our support team is francophone. The interface is available in French and English.',
    'faq.q7':
      'Orders and delivery notes arrive by email, WhatsApp, scan, and photo: can Procol handle everything at once?',
    'faq.a7':
      'Yes. Email, WhatsApp, scan, or photo all land in the same cycle and are processed the same way, through to the invoice.',
    'faq.q8': 'Can Procol receive orders from my restaurant customers?',
    'faq.a8':
      'Yes. Order taking is part of the cycle. Customers order by email or WhatsApp. Procol reads the order, checks it against your catalog, and confirms on the same channel. Your team only steps in for exceptions.',
    'faq.q9': 'Can Procol send EDI invoices directly to Metro or Loblaw?',
    'faq.a9':
      'Yes. We are certified via EDI Gateway Montreal, the local EDI network with 7,000+ trading partner connections including Metro, Loblaw, and IGA. The 810 EDI goes out the same day as the validated delivery. You no longer key it into Faxinating by hand.',

    'common.line': 'Line',
    'common.total': 'Total',
    'common.days': 'days',

    // Integrations
    'integrations.headline': 'Connect to the books you have, or let Procol hold the sales books.',
    'integrations.tagline':
      'QuickBooks · Sage · Acomba · Faxinating · EDI Gateway · Your TMS · Your ERP: possible connections. The invoice still goes out the day of the delivery.',
    'integrations.cta': 'See how it works on your cycle →',
    'integrations.driver': 'Your systems',
    'integrations.logic': 'Procol Logic',
    'integrations.erp': 'Billing & accounting',

    // Manual task reduction
    'manual.headline': 'Invoiced the day of the delivery. Your team only sees what does not match.',
    'manual.subtext': 'Your team handles exceptions. Procol handles the rest, from the order to the invoice.',
    'manual.benefit1':
      'Orders by email or WhatsApp, and delivery notes by scan, photo, or message. Procol reads them and validates them. Any format, any channel.',
    'manual.benefit2':
      'Your team only sees deliveries that need a decision: missing quantity, driver refusal, missing signature. Everything else passes without intervention.',
    'manual.benefit3':
      'Current delay: 3 to 4 days between delivery and invoice. With Procol: the same day, in the books you already use or in Procol.',
    'manual.ctaLead': 'Ready to see it on your own operation?',
    'manual.cta': 'See how it works on your cycle →',

    // Dashboard
    'dashboard.headline': 'See your cash flow in real time',
    'dashboard.subtext': "See exactly what's missing, fix it fast, and keep cash moving.",
    'dashboard.imageAlt': 'Procol dashboard showing cash flow monitoring and exception handling',

    // CTAs
    'cta.demo': 'Start the free audit →',
    'cta.demoShort': 'Free audit →',
    'cta.audit': 'Estimate your impact',
    'cta.contact': 'Talk to the team',
    'cta.riskReversal': 'Result in 48 hours. No commitment.',
    'dashboard.cta.secondary': 'Estimate your ROI',
    'sticky.copy': 'Delivered today. Invoiced today.',
    'sticky.copyDemo': 'Want the cycle on your own documents?',
    'sticky.cta.primary': 'Calculate your hours and cash',
    'sticky.cta.demo': 'Get a free audit',
    'calculator.trustLine': '15-minute intro call. No commitment.',
    'footer.ctaTitle': 'See the cycle on your own documents.',
    'footer.ctaLine':
      'Send us 10 recent documents from your cycle. In 48 hours we show what Procol can automate, on your own operation, not a generic sample. Free.',

    // Calculator
    'calculator.headline': 'How many hours and how much money is your cycle costing you?',
    'calculator.subtext': 'Two calculators: cash tied up by billing delay, and hours lost to manual entry.',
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
    'calculator.form.privacy': 'Data hosted in Canada. Law 25 applies.',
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
    'footer.segments': 'Food distribution · Producers · Road transport · Quebec',
    'footer.site': 'procoltransport.com',
    'footer.navCarriers': 'Carriers',
    'footer.navDistributors': 'Distributors',
    'footer.navProducers': 'Producers',

    // Nav
    'nav.solutions': 'Solutions',
    'nav.dirtydata': 'How it works',
    'nav.integrations': 'Integrations',
    'nav.manual': 'Less manual work',
    'nav.dashboard': 'Dashboard',
    'nav.calculator': 'Calculator',
    'nav.about': 'About',
    'nav.team': 'Team',
    'nav.carriers': 'Carriers',
    'nav.distributors': 'Distributors',
    'nav.producers': 'Producers',
    'nav.menu': 'Menu',

    'team.headline': 'The team',
    'team.subheadline':
      'The people who talk with Quebec distributors and carriers, and who hear the same problem every week.',
    'team.pierre.role': 'Founder',
    'team.pierre.alt': 'Portrait of Pierre Boulay',
    'team.pierre.linkedin': "Pierre Boulay's LinkedIn profile",
    'team.virgo.role': 'Director of business development',
    'team.virgo.alt': 'Portrait of Virgo Edgar',
    'team.virgo.q1':
      'What surprised me most, talking with Quebec food distributors:',
    'team.virgo.q2': 'They know exactly where the problem is.',
    'team.virgo.q3':
      'They know EDI data entry takes too long. They know some deliveries are never invoiced. They know the billing delay ties up cash.',
    'team.virgo.q4': "What they don't know is that the problem is now solved.",
    'team.francois.role': 'Director',
    'team.francois.alt': 'Portrait of François Marceau',
    'team.francois.q1':
      "The real cost of hiring in food distribution is not the driver's wage.",
    'team.francois.q2':
      "It's the billing clerk you add every time you add 30 restaurant customers.",
    'team.francois.q3':
      'You haul more. You deliver more. And you hire someone to manage the paperwork of what you already haul.',
    'team.francois.q4': 'That link should be breakable.',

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
    'whitepaper.headline': 'A free audit of your cycle, on your own documents',
    'whitepaper.subtext':
      'Send us 10 recent orders or delivery notes. In 48 hours we show what Procol automates, on your own documents, not a generic sample.',
    'whitepaper.bullet1': 'What Procol reads from your real orders and delivery notes',
    'whitepaper.bullet2': 'How same-day invoicing works, including EDI for Metro, Loblaw, and IGA',
    'whitepaper.bullet3': 'Same-day invoicing on your own cycle, without a months-long project',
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
    'thankYou.inbox': "Check your inbox. We've also sent you the link.",
    'thankYou.back': 'Back to home',

    // NotFound
    'notFound.title': '404',
    'notFound.message': 'Oops! Page not found.',
    'notFound.back': 'Return to Home',

    // Segment: Carriers
    'carriers.headline': 'The shipper is invoiced the day the delivery is confirmed.',
    'carriers.subheadline':
      'For Quebec carriers with about 3 to 30 trucks. The request comes in by email or WhatsApp. The recipient confirms on the driver’s phone. The shipper is invoiced the same day.',
    'carriers.stat1': 'Same day',
    'carriers.stat1Label': 'confirmed delivery → invoice',
    'carriers.stat2': 'One action',
    'carriers.stat2Label': 'when everything matches',
    'carriers.stat3': 'No tablet',
    'carriers.stat3Label': 'the driver’s phone',
    'carriers.flow1': 'Transport request',
    'carriers.flow2': 'Recipient confirms',
    'carriers.flow3': 'Shipper invoiced',
    'carriers.flow4': 'Gaps stay visible',
    'carriers.block1Title': 'The paperwork trap',
    'carriers.block1':
      'Every extra truck brings notes back to the office to be checked and re-keyed. At some point you hire a billing clerk, not to haul more, but to manage the paper of what you already haul.',
    'carriers.block2Title': 'Grow without that hire',
    'carriers.block2':
      'Deliveries and invoices are $500/month. No setup fee. Your team only steps in when something does not match.',
    'carriers.cta': 'Start the free audit, 48h on your cycle',

    // Segment: Food distributors
    'distributors.headline': 'From the product order to the invoice, the same day.',
    'distributors.subheadline':
      'For Quebec food distributors. The order arrives by email or WhatsApp. The recipient confirms the delivery. The invoice, including an 810 EDI when a banner requires it, goes out the same day.',
    'distributors.stat1': 'Same day',
    'distributors.stat1Label': 'order → invoice',
    'distributors.stat2': '810 EDI',
    'distributors.stat2Label': 'when the banner requires it',
    'distributors.stat3': 'One action',
    'distributors.stat3Label': 'when everything matches',
    'distributors.flow1': 'Product order',
    'distributors.flow2': 'Recipient confirms',
    'distributors.flow3': 'Invoice the same day',
    'distributors.flow4': '810 EDI if required',
    'distributors.block1Title': 'Banners that require an 810',
    'distributors.block1':
      'Metro, Loblaw, IGA, and Jean Coutu through EDI Gateway Montreal. The 810 leaves the day the delivery is confirmed. The 3 to 4 day wait ends.',
    'distributors.block2Title': 'Delivered means invoiced',
    'distributors.block2':
      'A completed delivery with no invoice stays visible. Your team only steps in for the gap. Proof of receipt is required before the invoice.',
    'distributors.cta': 'Start the free audit, 48h on your cycle',

    'producers.headline': 'You deliver what you produce. The invoice leaves the same day.',
    'producers.subheadline':
      'For producers who deliver their own goods and still invoice from messages, paper, and re-keying. The customer confirms receipt. The merchandise is invoiced the same day.',
    'producers.stat1': 'Same day',
    'producers.stat1Label': 'delivery → invoice',
    'producers.stat2': 'Goods',
    'producers.stat2Label': 'you invoice the merchandise',
    'producers.stat3': 'No tablet',
    'producers.stat3Label': 'the driver’s phone',
    'producers.flow1': 'Customer order',
    'producers.flow2': 'You deliver',
    'producers.flow3': 'Customer confirms',
    'producers.flow4': 'Invoice the same day',
    'producers.block1Title': 'The invoice waits for the truck',
    'producers.block1':
      'The order lived in a call or a message. Billing starts when someone rebuilds it from the paper that came back with the driver.',
    'producers.block2Title': 'The buyer of the goods pays',
    'producers.block2':
      'Lines are products, not freight. Deliveries and invoices are $500/month. Inbound orders, when you want them, are $300/month. No setup fee.',
    'producers.cta': 'Start the free audit, 48h on your cycle',

    'lang.switch': 'FR',
  },
  fr: {
    // Hero
    'hero.taglineLead': "Livré aujourd'hui. Facturé aujourd'hui.",
    'hero.headline': 'De la commande à la facture. Automatiquement.',
    'hero.subheadline':
      "Procol Flow automatise la réception des commandes, le suivi des livraisons et l'envoi des factures. Moins de saisie, moins de papier et une facturation plus rapide.",
    'hero.audience':
      'Conçu pour les distributeurs, les producteurs et les transporteurs québécois.',
    'hero.contrast':
      'Votre système enregistre ce qui s’est passé. Procol fait en sorte que ça se passe.',
    'hero.stat1': 'Facturé le jour même',
    'hero.stat2': 'Une action pour le chauffeur',
    'hero.stat3': 'Aucun matériel',
    'hero.stat4': 'Aucuns frais d’installation',
    'hero.youAre': 'Vous êtes :',
    'hero.seg.distributors': 'distributeur',
    'hero.seg.producers': 'producteur',
    'hero.seg.carriers': 'transporteur',
    'hero.cta.primary': "Démarrer l'audit gratuit →",
    'hero.cta.note': 'Appel de 20 minutes, sans engagement',
    'hero.cta.secondary': 'Voir comment ça marche',
    'hero.trust':
      'Entreprise québécoise depuis 1978 · Données hébergées au Canada · Configuré pour vous en quelques jours',
    'hero.flow1.time': '08 h 42',
    'hero.flow1.status': 'Commande reçue',
    'hero.flow1.detail': 'Courriel client → commande créée automatiquement',
    'hero.flow2.time': '14 h 32',
    'hero.flow2.status': 'Livraison confirmée',
    'hero.flow2.detail': 'Livraison validée par le chauffeur',
    'hero.flow3.time': '14 h 33',
    'hero.flow3.status': 'Preuve enregistrée',
    'hero.flow3.detail': 'Signature et documents associés à la commande',
    'hero.flow4.time': '14 h 35',
    'hero.flow4.status': 'Facture envoyée',
    'hero.flow4.detail': 'Synchronisée avec le logiciel comptable',
    'hero.flow.amount': '1 284,60 $',
    'hero.flow.company': 'Atelier Boréal',
    'hero.flow.address': '1200, rue des Érables, Québec',
    'hero.flow.invoice': 'FAC-2048',
    'hero.flow.signed': 'A. Lavoie',
    'hero.flow1.label': 'Commande',
    'hero.flow2.label': 'Téléphone du chauffeur',
    'hero.flow3.label': 'Preuve',
    'hero.flow4.label': 'Facture',
    'paper.headline': 'Et quand le papier est exigé ?',
    'paper.body':
      'Le papier est l’exception. Procol le traite seulement si quelqu’un demande encore un bon. La confirmation sur le téléphone du chauffeur reste la règle.',
    'paper.slipLabel': 'Document fictif',
    'paper.slipTitle': 'Bon de livraison',
    'paper.slipFrom': 'Expéditeur',
    'paper.slipTo': 'Livré à',
    'paper.slipOrder': 'Commande',
    'paper.slipLine': 'Sirop d’érable 12×540 ml × 2',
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
    'foundMoney.cta': 'Estimez-le sur vos chiffres →',
    'foundMoney.close': 'Fermer',

    // How it works
    'howItWorks.headline': 'De la commande à la facture',
    'howItWorks.time': 'Sans ressaisie, sans papier obligatoire',
    'howItWorks.step1.title': 'Commande captée',
    'howItWorks.step1.body': 'Courriel, WhatsApp ou photo',
    'howItWorks.step2.title': 'Préparation confirmée par exception',
    'howItWorks.step2.body': 'L’équipe n’intervient que si quelque chose ne concorde pas',
    'howItWorks.step3.title': 'Livraison confirmée',
    'howItWorks.step3.body': 'Le destinataire confirme sur le téléphone du chauffeur',
    'howItWorks.step4.title': 'Facture le jour même',
    'howItWorks.step4.body': 'Dans QuickBooks ou directement dans Procol',
    'howItWorks.step5.title': 'Les écarts restent visibles',
    'howItWorks.step5.body': 'Une livraison sans facture se voit. L’équipe n’intervient que pour cet écart.',

    // Nav
    'nav.solutions': 'Solutions',
    'nav.dirtydata': 'Comment ça marche',
    'nav.integrations': 'Intégrations',
    'nav.manual': 'Moins de manuel',
    'nav.dashboard': 'Tableau de bord',
    'nav.calculator': 'Calculateur',
    'nav.about': 'À propos',
    'nav.team': 'Équipe',
    'nav.carriers': 'Transporteurs',
    'nav.distributors': 'Distributeurs',
    'nav.producers': 'Producteurs',
    'nav.menu': 'Menu',

    'team.headline': "L'équipe",
    'team.subheadline':
      'Les gens qui parlent aux distributeurs et aux transporteurs québécois, et qui entendent le même problème chaque semaine.',
    'team.pierre.role': 'Fondateur',
    'team.pierre.alt': 'Portrait de Pierre Boulay',
    'team.pierre.linkedin': 'Profil LinkedIn de Pierre Boulay',
    'team.virgo.role': "Directrice de développement d'affaires",
    'team.virgo.alt': 'Portrait de Virgo Edgar',
    'team.virgo.q1':
      "Ce qui m'a le plus surpris en parlant à des distributeurs alimentaires québécois :",
    'team.virgo.q2': 'Ils savent exactement où est leur problème.',
    'team.virgo.q3':
      "Ils savent que la saisie EDI prend trop de temps. Ils savent qu'il y a des livraisons non facturées. Ils savent que le délai de facturation immobilise du cash.",
    'team.virgo.q4':
      "Ce qu'ils ne savent pas, c'est que le problème est maintenant résolu.",
    'team.francois.role': 'Directeur',
    'team.francois.alt': 'Portrait de François Marceau',
    'team.francois.q1':
      "Le vrai coût d'embauche dans la distribution alimentaire n'est pas le salaire du chauffeur.",
    'team.francois.q2':
      "C'est la commis à la facturation qu'on ajoute chaque fois qu'on ajoute 30 clients restaurants.",
    'team.francois.q3':
      'On transporte plus. On livre plus. Et on embauche pour gérer le papier de ce qu’on transporte déjà.',
    'team.francois.q4': 'Ce lien-là devrait pouvoir être brisé.',

    // Dirty Data Section
    'dirtydata.headline': 'Commandes et bons, lus tels qu’ils arrivent',
    'dirtydata.subtext':
      'Appel, WhatsApp, courriel, photo ou bon papier : tout entre dans le même cycle, jusqu’à la facture.',
    'dirtydata.step1.title': 'Capturer partout',
    'dirtydata.step1.body':
      'Commandes et bons depuis le téléphone, le courriel, WhatsApp, vos systèmes, les portails ou les numérisations : un seul pipeline, sans courir après chaque message.',
    'dirtydata.step2.title': 'Extraction et validation des données',
    'dirtydata.step2.body': 'Nous lisons vos documents et vérifions que tout est complet et exact.',
    'dirtydata.step3.title': 'Envoi automatique vers vos systèmes',
    'dirtydata.step3.body':
      'Des données et documents propres sont acheminés vers vos systèmes actuels ou vos clients.',
    'dirtydata.before': 'Avant: Bon illisible',
    'dirtydata.after': 'Après: Données extraites',
    'dirtydata.extractedBadge': 'Données extraites, prêtes pour vos systèmes',
    'dirtydata.cta': 'Voir le cycle sur vos documents',
    'dirtydata.dragHint': 'Glissez pour comparer',
    'dirtydata.invoiceSoldTo': 'Vendu à',
    'dirtydata.invoiceDeliveredTo': 'Livré à',
    'dirtydata.invoiceOrder': 'Commande',

    // Multi-source capture diagram
    'multiSource.title': 'Capture multi-canal',
    'multiSource.subtitle':
      'Commandes, bons et preuves de livraison, depuis les canaux que vous utilisez déjà',
    'multiSource.email': 'Courriel',
    'multiSource.tms': 'Vos systèmes',
    'multiSource.portal': 'Portails',
    'multiSource.edi': 'EDI',
    'multiSource.mobile': 'Téléphone chauffeur',
    'multiSource.scan': 'Numérisations & photos',
    'multiSource.hub': 'Procol',
    'multiSource.hubTagline': 'Un pipeline pour toutes les sources',
    'multiSource.output': 'Facturation · Comptabilité · EDI',

    // Stats bar
    'pillars.headline': 'Ce que ça change pour vous',
    'pillars.contrast':
      'Avec une suite classique, vos gens apprennent le système. Avec Procol, le système apprend vos gens.',
    'pillars.p1.title': 'Trésorerie',
    'pillars.p1.body': 'Facturé le jour de la livraison.',
    'pillars.p2.title': 'Capacité',
    'pillars.p2.body': 'Grandir sans embaucher de commis.',
    'pillars.p3.title': 'Zéro fuite',
    'pillars.p3.body': 'Livré veut dire facturé. La preuve de réception précède la facture.',
    'pillars.p4.title': 'Zéro changement',
    'pillars.p4.body': 'Quelques jours pour être en production. Aucun frais d’installation. Aucune tablette.',

    'socialProof.headline':
      'Une solution adoptée par des équipes du transport et de la distribution',

    'whoFor.headline': 'Le même noyau. Trois façons de le configurer.',
    'whoFor.subtext':
      'Ce qui change : les lignes (produits ou transport), qui paie, et l’EDI 810 quand une bannière l’exige.',
    'whoFor.card1.title': 'Distributeurs alimentaires',
    'whoFor.card1.b1': 'Des lignes de produits, de la commande du client à la livraison',
    'whoFor.card1.b2': 'L’acheteur de la marchandise est facturé le jour même',
    'whoFor.card1.b3': 'EDI 810 quand la bannière l’exige',
    'whoFor.card1.cta': 'Voir pour les distributeurs',
    'whoFor.card2.title': 'Producteurs qui livrent',
    'whoFor.card2.b1': 'Vous livrez votre marchandise et vous la facturez',
    'whoFor.card2.b2': 'Le client confirme la réception sur le téléphone du chauffeur',
    'whoFor.card2.b3': 'La facture part le jour de la livraison',
    'whoFor.card2.cta': 'Voir pour les producteurs',
    'whoFor.card3.title': 'Transporteurs',
    'whoFor.card3.b1': 'Une demande de transport, confirmée par le destinataire',
    'whoFor.card3.b2': 'L’expéditeur est facturé le jour même',
    'whoFor.card3.b3': 'Environ 3 à 30 camions, sans ajouter de commis à la facturation',
    'whoFor.card3.cta': 'Voir pour les transporteurs',

    // Why Quebec
    'whyQuebec.headline': 'Rien de nouveau à apprendre pour le chauffeur',
    'whyQuebec.p1.title': 'Le téléphone qu’il a déjà',
    'whyQuebec.p1.body': 'La confirmation se fait sur le téléphone du chauffeur. Aucune tablette à acheter ni à transporter.',
    'whyQuebec.p2.title': 'Français québécois',
    'whyQuebec.p2.body':
      'Les notes et les messages en français québécois sont compris. Support francophone. Interface FR/EN.',
    'whyQuebec.p3.title': 'Données au Canada',
    'whyQuebec.p3.body': 'Hébergement au Canada. Conformité à la Loi 25. Vos documents ne quittent pas le pays.',
    'whyQuebec.p4.title': 'Quelques jours, pas un projet',
    'whyQuebec.p4.body': 'En production en quelques jours. Aucun frais d’installation. Pas de déploiement de plusieurs mois.',

    'cases.headline': 'Des factures retardées à la facturation le jour même',
    'cases.subtext': 'Quelques situations réelles que nous voyons au quotidien.',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Résolution',
    'cases.study1.situation':
      'Transporteur québécois : 300 livraisons par semaine, chauffeurs qui rentrent avec des bons papier le soir.',
    'cases.study1.complication':
      'Le papier revient le soir. La facture attend 3 à 4 jours. La trésorerie reste immobilisée tant que quelqu’un n’a pas ressaisi le bon.',
    'cases.study1.resolution':
      'Le destinataire confirme sur le téléphone du chauffeur. L’expéditeur est facturé le jour même. Le papier seulement si quelqu’un le demande.',
    'cases.study2.situation':
      'Distributeur alimentaire québécois : livraisons quotidiennes à Metro, Loblaw et IGA.',
    'cases.study2.complication':
      'Les bons sont ressaisis dans le système EDI. La facture part 3 à 4 jours après la livraison.',
    'cases.study2.resolution':
      'Commande, livraison confirmée et EDI 810 le jour même. Une livraison sans facture reste visible.',
    'cases.study3.situation':
      'Producteur qui livre sa marchandise : la facturation commence encore au retour du camion.',
    'cases.study3.complication':
      'La commande a vécu dans un appel ou un message. La facture attend que quelqu’un la reconstruise à partir du papier.',
    'cases.study3.resolution':
      'Le client confirme la réception. La marchandise est facturée le jour même. Une livraison sans facture reste visible.',
    'cases.cta': 'Voir si Procol correspond à votre réalité →',

    'faq.headline': 'Foire aux questions',
    'faq.q1': 'Est-ce qu’on a encore besoin de bons papier ?',
    'faq.a1':
      'Le papier est l’exception. Le destinataire confirme sur le téléphone du chauffeur, et cette confirmation est exigée avant la facture. Un bon papier n’existe que si quelqu’un le demande encore.',
    'faq.q2': 'Est-ce que Procol remplace notre comptabilité ?',
    'faq.a2':
      'Procol peut se brancher à la comptabilité déjà en place, ou tenir lui-même les livres de ventes : factures, comptes clients et taxes perçues. La paie, les fournisseurs et les états financiers restent hors du produit.',
    'faq.q3': "En combien de temps est-ce qu'on peut commencer ?",
    'faq.a3':
      "L'audit de vos documents est prêt en 48 heures. La mise en production se fait en quelques jours, pas un projet de plusieurs mois.",
    'faq.q4': 'Combien ça coûte ?',
    'faq.a4':
      'Le cycle couvre la prise de commande et la facturation. À partir de 500 $/mois pour les livraisons et les factures, plus 300 $/mois pour les commandes entrantes (courriel ou WhatsApp). La plupart des clients commencent par un audit gratuit, sans engagement.',
    'faq.q5': 'Où sont stockées mes données ?',
    'faq.a5':
      "Exclusivement au Canada : serveurs AWS à Montréal (ca-central-1). Vos données ne quittent jamais le pays. Conformité Loi 25 native. Accord de confidentialité signable avant de commencer. Entreprise québécoise depuis 1978. On comprend les exigences du marché local.",
    'faq.q6': 'Est-ce que Procol fonctionne en français ?',
    'faq.a6':
      "Oui. Procol a été conçu pour le marché québécois francophone. Les bons annotés par les chauffeurs en français sont lus et compris nativement. Notre équipe de support est francophone. L'interface est disponible en français et en anglais.",
    'faq.q7':
      'Les commandes et les bons arrivent par courriel, WhatsApp, scan et photo : est-ce que Procol peut tout gérer en même temps ?',
    'faq.a7':
      "Oui. Courriel, WhatsApp, scan ou photo : tout arrive dans le même cycle et est traité de la même façon, jusqu'à la facture.",
    'faq.q8':
      'Est-ce que Procol peut recevoir les commandes de mes clients restaurants ?',
    'faq.a8':
      "Oui. La prise de commande fait partie du cycle. Vos clients commandent par courriel ou WhatsApp. Procol lit la commande, la vérifie contre votre catalogue et confirme sur le même canal. Votre équipe n'intervient que pour les exceptions.",
    'faq.q9':
      'Procol peut-il envoyer les factures EDI directement à Metro ou Loblaw ?',
    'faq.a9':
      "Oui. On est certifié via EDI Gateway Montréal, le réseau EDI local avec 7 000+ connexions trading partner incluant Metro, Loblaw et IGA. Le 810 EDI part le jour même de la livraison validée. Vous n'avez plus à le saisir dans Faxinating à la main.",

    'common.line': 'Ligne',
    'common.total': 'Total',
    'common.days': 'jours',

    // Integrations
    'integrations.headline': 'Branchez-vous à vos livres, ou laissez Procol tenir les livres de ventes.',
    'integrations.tagline':
      'QuickBooks · Sage · Acomba · Faxinating · EDI Gateway · Votre TMS · Votre ERP : des connexions possibles. La facture part quand même le jour de la livraison.',
    'integrations.cta': 'Voir comment ça fonctionne sur votre cycle →',
    'integrations.driver': 'Vos systèmes',
    'integrations.logic': 'Logique Procol',
    'integrations.erp': 'Facturation et comptabilité',

    // Manual task reduction
    'manual.headline':
      'Facturé le jour de la livraison. Votre équipe ne voit que ce qui ne concorde pas.',
    'manual.subtext':
      'Votre équipe gère les exceptions. Procol gère le reste, de la commande à la facture.',
    'manual.benefit1':
      'Commandes par courriel ou WhatsApp, et bons de livraison par scan, photo ou message. Procol les lit et les valide. Peu importe le format, peu importe le canal.',
    'manual.benefit2':
      'Votre équipe voit uniquement les livraisons qui nécessitent une décision : quantité manquante, refus chauffeur, signature absente. Tout le reste passe sans intervention.',
    'manual.benefit3':
      'Délai actuel : 3 à 4 jours entre livraison et facture. Avec Procol : le jour même, dans les livres déjà en place ou dans Procol.',
    'manual.ctaLead': 'Prêt à le voir sur votre cycle ?',
    'manual.cta': 'Voir comment ça fonctionne sur votre cycle →',

    // Dashboard
    'dashboard.headline': 'Visualisez votre trésorerie en temps réel',
    'dashboard.subtext':
      'Voyez exactement ce qui manque, corrigez vite et gardez la trésorerie en mouvement.',
    'dashboard.imageAlt':
      'Tableau de bord Procol montrant le suivi de trésorerie et la gestion des exceptions',

    // CTAs
    'cta.demo': "Démarrer l'audit gratuit →",
    'cta.demoShort': 'Audit gratuit →',
    'cta.audit': 'Estimer votre impact',
    'cta.contact': "Parler à l'équipe",
    'cta.riskReversal': 'Résultat en 48 heures. Aucun engagement.',
    'dashboard.cta.secondary': 'Estimer votre ROI',
    'sticky.copy': 'Livré aujourd’hui. Facturé aujourd’hui.',
    'sticky.copyDemo': 'Vous voulez le cycle sur vos propres documents ?',
    'sticky.cta.primary': 'Calculez vos heures et votre trésorerie',
    'sticky.cta.demo': 'Obtenir un audit gratuit',
    'calculator.trustLine': 'Appel exploratoire de 15 min. Sans engagement.',
    'footer.ctaTitle': 'Voyez le cycle sur vos propres documents.',
    'footer.ctaLine':
      "Envoyez-nous 10 documents récents de votre cycle. En 48 heures, on vous dit ce que Procol peut automatiser, sur votre réalité, pas sur un exemple générique. Gratuit.",

    // Calculator
    'calculator.headline': 'Combien d’heures et d’argent votre cycle vous coûte-t-il ?',
    'calculator.subtext':
      'Deux calculateurs : la trésorerie immobilisée par le délai de facturation, et les heures perdues en saisie.',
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
    'calculator.form.privacy': 'Données hébergées au Canada. Loi 25 applicable.',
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
    'footer.segments': 'Distribution alimentaire · Producteurs · Transport routier · Québec',
    'footer.site': 'procoltransport.com',
    'footer.navCarriers': 'Transporteurs',
    'footer.navDistributors': 'Distributeurs',
    'footer.navProducers': 'Producteurs',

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
    'whitepaper.headline': 'Un audit de votre cycle, sur vos propres documents',
    'whitepaper.subtext':
      'Envoyez-nous 10 commandes ou bons récents. En 48 heures, on vous montre ce que Procol automatise, sur vos documents, pas sur un exemple générique.',
    'whitepaper.bullet1': 'Ce que Procol lit dans vos vraies commandes et vos vrais bons',
    'whitepaper.bullet2':
      'Comment la facturation le jour même fonctionne, y compris l’EDI pour Metro, Loblaw et IGA',
    'whitepaper.bullet3': 'La facturation le jour même, sur votre propre cycle, sans projet de plusieurs mois',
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
    'thankYou.inbox': 'Consultez votre boîte mail. Nous vous avons aussi envoyé le lien.',
    'thankYou.back': "Retour à l'accueil",

    // NotFound
    'notFound.title': '404',
    'notFound.message': 'Oups! Page introuvable.',
    'notFound.back': "Retour à l'accueil",

    // Segment: Carriers
    'carriers.headline': 'L’expéditeur est facturé le jour où la livraison est confirmée.',
    'carriers.subheadline':
      'Pour les transporteurs québécois d’environ 3 à 30 camions. La demande arrive par courriel ou WhatsApp. Le destinataire confirme sur le téléphone du chauffeur. L’expéditeur est facturé le jour même.',
    'carriers.stat1': 'Jour même',
    'carriers.stat1Label': 'livraison confirmée → facture',
    'carriers.stat2': 'Une action',
    'carriers.stat2Label': 'si tout est conforme',
    'carriers.stat3': 'Sans tablette',
    'carriers.stat3Label': 'le téléphone du chauffeur',
    'carriers.flow1': 'Demande de transport',
    'carriers.flow2': 'Le destinataire confirme',
    'carriers.flow3': 'L’expéditeur est facturé',
    'carriers.flow4': 'Les écarts restent visibles',
    'carriers.block1Title': 'Le piège du papier',
    'carriers.block1':
      'Chaque camion de plus ramène des bons au bureau, à vérifier et à ressaisir. À un moment, on embauche une commis à la facturation, pas pour transporter plus, mais pour gérer le papier de ce qu’on transporte déjà.',
    'carriers.block2Title': 'Grandir sans cette embauche',
    'carriers.block2':
      'Les livraisons et les factures : 500 $/mois. Aucun frais d’installation. L’équipe n’intervient que lorsque quelque chose ne concorde pas.',
    'carriers.cta': "Démarrer l'audit gratuit, 48 h sur votre cycle",

    // Segment: Food distributors
    'distributors.headline': 'De la commande de produits à la facture, le jour même.',
    'distributors.subheadline':
      'Pour les distributeurs alimentaires québécois. La commande arrive par courriel ou WhatsApp. Le destinataire confirme la livraison. La facture, y compris un EDI 810 quand une bannière l’exige, part le jour même.',
    'distributors.stat1': 'Jour même',
    'distributors.stat1Label': 'commande → facture',
    'distributors.stat2': 'EDI 810',
    'distributors.stat2Label': 'quand la bannière l’exige',
    'distributors.stat3': 'Une action',
    'distributors.stat3Label': 'si tout est conforme',
    'distributors.flow1': 'Commande de produits',
    'distributors.flow2': 'Le destinataire confirme',
    'distributors.flow3': 'Facture le jour même',
    'distributors.flow4': 'EDI 810 si exigé',
    'distributors.block1Title': 'Les bannières qui exigent un 810',
    'distributors.block1':
      'Metro, Loblaw, IGA et Jean Coutu via EDI Gateway Montréal. Le 810 part le jour où la livraison est confirmée. L’attente de 3 à 4 jours s’arrête.',
    'distributors.block2Title': 'Livré veut dire facturé',
    'distributors.block2':
      'Une livraison complétée sans facture reste visible. L’équipe n’intervient que pour l’écart. La preuve de réception est exigée avant la facture.',
    'distributors.cta': "Démarrer l'audit gratuit, 48 h sur votre cycle",

    'producers.headline': 'Vous livrez ce que vous produisez. La facture part le jour même.',
    'producers.subheadline':
      'Pour les producteurs qui livrent leur marchandise et facturent encore à partir de messages, de papier et de ressaisie. Le client confirme la réception. La marchandise est facturée le jour même.',
    'producers.stat1': 'Jour même',
    'producers.stat1Label': 'livraison → facture',
    'producers.stat2': 'Marchandise',
    'producers.stat2Label': 'vous facturez les produits',
    'producers.stat3': 'Sans tablette',
    'producers.stat3Label': 'le téléphone du chauffeur',
    'producers.flow1': 'Commande du client',
    'producers.flow2': 'Vous livrez',
    'producers.flow3': 'Le client confirme',
    'producers.flow4': 'Facture le jour même',
    'producers.block1Title': 'La facture attend le camion',
    'producers.block1':
      'La commande a vécu dans un appel ou un message. La facturation commence quand quelqu’un la reconstruit à partir du papier revenu avec le chauffeur.',
    'producers.block2Title': 'C’est l’acheteur de la marchandise qui paie',
    'producers.block2':
      'Les lignes sont des produits, pas du transport. Livraisons et factures : 500 $/mois. Les commandes entrantes, si vous les voulez : 300 $/mois. Aucun frais d’installation.',
    'producers.cta': "Démarrer l'audit gratuit, 48 h sur votre cycle",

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
