import React, { createContext, useContext, useEffect, useMemo, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import type { Language } from '@/lib/routes';
import { getRouteByPath, getLanguageFromPath } from '@/lib/routes';
import { syncClientDocumentMeta, type PageMetaCatalog } from '@/lib/seo';

export type { Language };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const PAGE_META: PageMetaCatalog = {
  fr: {
    home: {
      title: 'Augmentez vos ventes. Pas vos coûts administratifs. | Procol',
      description:
        'Développez vos ventes, protégez vos marges, accélérez vos encaissements et simplifiez vos opérations avec Procol Flow.',
      ogDescription: 'Augmentez vos ventes. Pas vos coûts administratifs.',
    },
    about: {
      title: 'À propos de Procol | Automatisation documentaire depuis 1978',
      description:
        'Entreprise québécoise de traitement documentaire depuis 1978. Données hébergées au Canada. Découvrez l’équipe derrière Procol.',
    },
    carriers: {
      title: 'Automatisation pour transporteurs québécois | Procol',
      description:
        'Confirmez les livraisons sur le téléphone du chauffeur et facturez le jour même. Conçu pour les flottes de 3 à 30 camions.',
    },
    distributors: {
      title: 'Automatisation pour distributeurs alimentaires | Procol',
      description:
        'Commandes, livraisons et EDI 810 le jour même pour les distributeurs qui livrent Metro, Loblaw et IGA.',
    },
    producers: {
      title: 'Automatisation pour producteurs qui livrent | Procol',
      description:
        'De la commande client à la facture, sans ressaisie. Pour les producteurs québécois qui livrent leur marchandise.',
    },
    privacy: {
      title: 'Confidentialité | Procol',
      description: 'Politique de confidentialité de Procol Transport. Données hébergées au Canada. Conformité à la Loi 25.',
    },
    terms: {
      title: 'Conditions et licence | Procol',
      description: 'Conditions d’utilisation et licence du logiciel Procol.',
    },
    support: {
      title: 'Soutien | Procol',
      description: 'Contactez l’équipe de soutien Procol pour l’automatisation de vos processus.',
    },
    thankYou: {
      title: 'Merci | Procol',
      description: 'Merci. Votre demande a bien été reçue.',
    },
    orders: {
      title: 'Automatisation des commandes clients dans votre ERP | Procol',
      description:
        'Les commandes reçues par courriel, PDF ou EDI sont lues et créées dans votre ERP. Moins de saisie, moins d’erreurs.',
    },
    deliveries: {
      title: 'Automatisation des livraisons et preuves de livraison | Procol',
      description:
        'Confirmations et preuves de livraison sur le téléphone du chauffeur. Facture prête dès la livraison.',
    },
    suppliers: {
      title: 'Automatisation des factures fournisseurs | Procol',
      description:
        'Rapprochement automatique des factures fournisseurs avec vos bons de commande et réceptions.',
    },
  },
  en: {
    home: {
      title: 'Grow your sales. Not your admin costs. | Procol',
      description:
        'Grow sales, protect margins, accelerate collections, and simplify operations with Procol Flow.',
      ogDescription: 'Grow your sales. Not your admin costs.',
    },
    about: {
      title: 'About Procol | Document automation since 1978',
      description:
        'Quebec document-processing company since 1978. Data hosted in Canada. Meet the team behind Procol.',
    },
    carriers: {
      title: 'Automation for Quebec carriers | Procol',
      description:
        'Confirm deliveries on the driver’s phone and invoice the same day. Built for fleets of 3 to 30 trucks.',
    },
    distributors: {
      title: 'Automation for food distributors | Procol',
      description:
        'Orders, deliveries, and 810 EDI the same day for distributors serving Metro, Loblaw, and IGA.',
    },
    producers: {
      title: 'Automation for producers who deliver | Procol',
      description:
        'From customer order to invoice, without re-keying. For Quebec producers who deliver their own goods.',
    },
    privacy: {
      title: 'Privacy | Procol',
      description: 'Procol Transport privacy policy. Data hosted in Canada. Law 25 compliance.',
    },
    terms: {
      title: 'Terms and licence | Procol',
      description: 'Terms of use and software licence for Procol.',
    },
    support: {
      title: 'Support | Procol',
      description: 'Contact the Procol support team for process automation help.',
    },
    thankYou: {
      title: 'Thank you | Procol',
      description: 'Thank you. Your request has been received.',
    },
    orders: {
      title: 'Customer order automation in your ERP | Procol',
      description:
        'Orders received by email, PDF, or EDI are read and created in your ERP. Less data entry, fewer errors.',
    },
    deliveries: {
      title: 'Delivery automation and proof of delivery | Procol',
      description:
        'Confirmations and proof of delivery on the driver’s phone. Invoice ready as soon as it is delivered.',
    },
    suppliers: {
      title: 'Supplier invoice automation | Procol',
      description:
        'Automatic matching of supplier invoices against your purchase orders and receipts.',
    },
  },
};

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Hero
    'hero.taglineLead': 'Delivered today. Invoiced today.',
    'hero.eyebrow': 'The AI platform for manufacturers and distributors',
    'hero.line1': 'Grow your sales.',
    'hero.line2': 'Not your admin costs.',
    'hero.line3': 'Automate more.',
    'hero.headline': 'Grow your sales.',
    'hero.headlineAccent': 'Not your admin costs.',
    'hero.subheadline':
      'The agent that optimizes your sales, purchasing, and invoicing.',
    'hero.cta.erpNote': 'Without replacing your ERP or existing software.',
    'pillars.sales.title': 'Grow your sales',
    'pillars.sales.body': 'Anticipate orders and keep customers coming back.',
    'pillars.margins.title': 'Protect your margins',
    'pillars.margins.body': 'Detect and prevent financial losses.',
    'pillars.cash.title': 'Accelerate collections',
    'pillars.cash.body': 'Invoice faster and automate follow-ups.',
    'pillars.ops.title': 'Simplify operations',
    'pillars.ops.body': 'Eliminate repetitive manual work.',
    'hero.audience': 'Built for Quebec manufacturers, distributors, and carriers.',
    'hero.benefit1.title': 'Less data entry',
    'hero.benefit1.body': 'Free up your teams',
    'hero.benefit2.title': 'Fewer errors',
    'hero.benefit2.body': 'Stay in control of your operations',
    'hero.benefit3.title': 'Faster invoicing',
    'hero.benefit3.body': 'Improve your cash flow',
    'orchestration.title': 'Your operations, connected.',
    'orchestration.active': 'Automation active',
    'orchestration.email': 'Email',
    'orchestration.pdf': 'PDF / EDI',
    'orchestration.erp': 'ERP',
    'orchestration.mobile': 'Mobile',
    'orchestration.hub': 'Procol Flow',
    'orchestration.hubTagline': 'Understands · Checks · Automates',
    'orchestration.orders': 'Orders',
    'orchestration.ordersStatus': 'created',
    'orchestration.deliveries': 'Deliveries',
    'orchestration.deliveriesStatus': 'coordinated',
    'orchestration.invoices': 'Invoices',
    'orchestration.invoicesStatus': 'verified',
    'hero.contrast': 'Your system records what happened. Procol makes it happen.',
    'hero.stat1': 'Invoiced the same day',
    'hero.stat2': 'One action for the driver',
    'hero.stat3': 'No hardware',
    'hero.stat4': 'No setup fee',
    'hero.youAre': 'You are:',
    'hero.seg.distributors': 'distributor',
    'hero.seg.producers': 'producer',
    'hero.seg.carriers': 'carrier',
    'hero.cta.primary': 'Discover my potential',
    'hero.cta.note': '30 minutes · No commitment · On your real processes',
    'hero.cta.secondary': 'Watch the demo',
    'hero.trust': 'Quebec company since 1978 · Data hosted in Canada',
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
    'howItWorks.headline': 'How it works',
    'howItWorks.time': 'Procol plugs into your existing tools. No re-keying.',
    'howItWorks.step1.title': 'Capture',
    'howItWorks.step1.body': 'Emails, PDFs, EDI, or a photo: Procol reads your documents as they arrive',
    'howItWorks.step2.title': 'Check',
    'howItWorks.step2.body': 'Your team steps in only when something does not match',
    'howItWorks.step3.title': 'Automate',
    'howItWorks.step3.body': 'Orders, deliveries, and invoices are created in your systems',
    'howItWorks.step4.title': 'Track',
    'howItWorks.step4.body': 'Every gap stays visible until it is resolved',
    'howItWorks.exampleLabel': 'A real example: one order, from receipt to invoice',

    // Procol Flow map
    'procolFlow.brand': 'Procol',
    'procolFlow.brandAccent': 'Flow',
    'procolFlow.tagline': 'Intelligent business automation',
    'procolFlow.orders.title': 'Order Flow',
    'procolFlow.orders.body': 'From order to invoice',
    'procolFlow.purchases.title': 'Purchase Flow',
    'procolFlow.purchases.body': 'Purchasing and supplier invoices',
    'procolFlow.deliveries.title': 'Delivery Flow',
    'procolFlow.deliveries.body': 'Delivery management',
    'procolFlow.finance.title': 'Financial Intelligence',
    'procolFlow.finance.body': 'Spot financial leakage early',
    'procolFlow.engineTitle': 'Shared AI engine',
    'procolFlow.engineBody': 'Extraction · Reconciliation · Workflows · ERP integrations',

    // Solutions
    'solutions.headline': 'Three solutions, one platform',
    'solutions.subheadline': 'Start with the process that costs you the most. Add the others when you are ready.',
    'solutions.orders.title': 'Order automation',
    'solutions.orders.body': 'Customer orders received by email, PDF, or EDI are read and created in your ERP.',
    'solutions.orders.point1': 'No manual re-keying',
    'solutions.orders.point2': 'Prices and quantities checked',
    'solutions.orders.point3': 'Exceptions flagged to your team',
    'solutions.deliveries.title': 'Delivery automation',
    'solutions.deliveries.body': 'Routes, confirmations, and proof of delivery collected on the driver’s phone.',
    'solutions.deliveries.point1': 'Confirmation in one action',
    'solutions.deliveries.point2': 'Signature and photos linked to the order',
    'solutions.deliveries.point3': 'Invoice ready as soon as it is delivered',
    'solutions.suppliers.title': 'Purchasing and supplier invoice automation',
    'solutions.suppliers.body': 'Supplier invoices matched against your purchase orders and receipts.',
    'solutions.suppliers.point1': 'Automatic three-way matching',
    'solutions.suppliers.point2': 'Discrepancies flagged before payment',
    'solutions.suppliers.point3': 'Synced with your accounting software',
    'solutions.learnMore': 'Learn more',
    'solutionPages.roiLink': 'Estimate my automation gains',
    'solutionPages.integrationsLink': 'See compatible systems',

    'solutionPages.orders.eyebrow': 'Order automation',
    'solutionPages.orders.headline': 'Customer order automation in your ERP',
    'solutionPages.orders.intro':
      'Orders arrive by email, PDF, or EDI. Procol reads them and creates them in the business software you already use. Your team only handles exceptions.',
    'solutionPages.orders.problemTitle': 'The cost of re-keying every order',
    'solutionPages.orders.problemBody':
      'Each order keyed by hand costs time and creates errors. Prices drift, quantities slip, and billing waits until someone finishes the pile.',
    'solutionPages.orders.howTitle': 'How order automation works',
    'solutionPages.orders.step1.title': 'Capture',
    'solutionPages.orders.step1.body': 'Email, PDF, EDI, or photo: Procol reads the order as it arrives.',
    'solutionPages.orders.step2.title': 'Check',
    'solutionPages.orders.step2.body': 'Prices, quantities, and customer data are checked against your catalog.',
    'solutionPages.orders.step3.title': 'Create',
    'solutionPages.orders.step3.body': 'The order is created in your ERP. Exceptions are flagged to your team.',
    'solutionPages.orders.benefitsTitle': 'What you gain',
    'solutionPages.orders.systemsTitle': 'Works with your existing systems',
    'solutionPages.orders.systemsBody':
      'Procol writes into the ERP and accounting tools you already use. No migration, no new software for your team to learn.',
    'solutionPages.orders.faq.headline': 'Questions about order automation',
    'solutionPages.orders.faq.q1': 'Which order formats does Procol read?',
    'solutionPages.orders.faq.a1':
      'Emails, PDFs, EDI, scans, and photos. Every source lands in the same flow and is checked the same way.',
    'solutionPages.orders.faq.q2': 'Do we have to change our ERP?',
    'solutionPages.orders.faq.a2':
      'No. Procol creates orders in the systems you already use. Your team keeps working where it already works.',
    'solutionPages.orders.faq.q3': 'What happens when something does not match?',
    'solutionPages.orders.faq.a3':
      'The exception is flagged. Your team decides. Everything else continues automatically.',

    'solutionPages.deliveries.eyebrow': 'Delivery automation',
    'solutionPages.deliveries.headline': 'Delivery automation and proof of delivery',
    'solutionPages.deliveries.intro':
      'Routes, confirmations, and proof of delivery are collected on the driver’s phone. The invoice is ready as soon as the goods are delivered.',
    'solutionPages.deliveries.problemTitle': 'Paper that comes back too late',
    'solutionPages.deliveries.problemBody':
      'When drivers return with paper notes in the evening, billing waits days. Cash stays tied up and deliveries without invoices stay invisible.',
    'solutionPages.deliveries.howTitle': 'How delivery automation works',
    'solutionPages.deliveries.step1.title': 'Confirm',
    'solutionPages.deliveries.step1.body': 'The recipient confirms on the driver’s phone, in one action.',
    'solutionPages.deliveries.step2.title': 'Record',
    'solutionPages.deliveries.step2.body': 'Signature and photos are linked to the order right away.',
    'solutionPages.deliveries.step3.title': 'Invoice',
    'solutionPages.deliveries.step3.body': 'Proof is complete. The invoice can leave the same day.',
    'solutionPages.deliveries.benefitsTitle': 'What you gain',
    'solutionPages.deliveries.systemsTitle': 'Works with your existing systems',
    'solutionPages.deliveries.systemsBody':
      'Confirmations and proofs sync with your TMS, ERP, and accounting software. Paper stays the exception.',
    'solutionPages.deliveries.faq.headline': 'Questions about delivery automation',
    'solutionPages.deliveries.faq.q1': 'Do drivers need a tablet?',
    'solutionPages.deliveries.faq.a1':
      'No. Confirmation happens on the phone they already carry. No hardware to buy or train on.',
    'solutionPages.deliveries.faq.q2': 'What if a customer still wants a paper slip?',
    'solutionPages.deliveries.faq.a2':
      'Paper remains available when someone asks for it. Phone confirmation stays the rule.',
    'solutionPages.deliveries.faq.q3': 'Can we invoice the same day?',
    'solutionPages.deliveries.faq.a3':
      'Yes. Once the delivery is confirmed and proof is recorded, the invoice can leave the same day.',

    'solutionPages.suppliers.eyebrow': 'Supplier invoice automation',
    'solutionPages.suppliers.headline': 'Purchasing and supplier invoice automation',
    'solutionPages.suppliers.intro':
      'Supplier invoices are matched against your purchase orders and receipts. Discrepancies are flagged before payment.',
    'solutionPages.suppliers.problemTitle': 'Manual matching that delays payment',
    'solutionPages.suppliers.problemBody':
      'When invoices, POs, and receipts live in different places, someone spends hours matching them. Errors slip through and payments stall.',
    'solutionPages.suppliers.howTitle': 'How supplier invoice automation works',
    'solutionPages.suppliers.step1.title': 'Read',
    'solutionPages.suppliers.step1.body': 'Supplier invoices arrive by email or PDF and are read automatically.',
    'solutionPages.suppliers.step2.title': 'Match',
    'solutionPages.suppliers.step2.body': 'Three-way matching against purchase orders and receipts.',
    'solutionPages.suppliers.step3.title': 'Flag',
    'solutionPages.suppliers.step3.body': 'Discrepancies are flagged before payment. Clean invoices sync to accounting.',
    'solutionPages.suppliers.benefitsTitle': 'What you gain',
    'solutionPages.suppliers.systemsTitle': 'Works with your existing systems',
    'solutionPages.suppliers.systemsBody':
      'Matched invoices sync with your accounting software. Your AP team only reviews exceptions.',
    'solutionPages.suppliers.faq.headline': 'Questions about supplier invoice automation',
    'solutionPages.suppliers.faq.q1': 'What is three-way matching?',
    'solutionPages.suppliers.faq.a1':
      'The invoice is checked against the purchase order and the receipt. All three must agree before payment.',
    'solutionPages.suppliers.faq.q2': 'Which invoice formats are supported?',
    'solutionPages.suppliers.faq.a2':
      'Emails and PDFs today, with the same exception flow your team already uses for orders and deliveries.',
    'solutionPages.suppliers.faq.q3': 'Does this replace our accounting software?',
    'solutionPages.suppliers.faq.a3':
      'No. Procol prepares clean, matched invoices and writes them into the tools you already use.',

    // ROI calculator
    'roi.headline': 'What would automation bring you?',
    'roi.subtext': 'Adjust the figures to your operations. The result updates instantly.',
    'roi.inputs.documentsPerMonth': 'Documents processed per month',
    'roi.inputs.minutesPerDocument': 'Minutes per document',
    'roi.inputs.hourlyRate': 'Loaded hourly rate',
    'roi.inputs.automatableShare': 'Automatable share',
    'roi.inputs.monthlyCost': 'Monthly Procol cost',
    'roi.results.hoursFreed': 'Hours freed per month',
    'roi.results.monthlyValue': 'Value of that time per month',
    'roi.results.annualNet': 'Net annual gain',
    'roi.results.annualGross': 'Gross annual value',
    'roi.results.manualCost': 'Manual processing cost per month',
    'roi.results.costAfter': 'Cost after automation per month',
    'roi.disclaimer':
      'Estimate for illustration. Freed time is not a cash saving: it is capacity your team can put back into growth. Integration costs are not included.',
    'roi.form.success': 'Report sent. Book a demo to validate these figures on your real processes.',

    // Demo offer
    'demoOffer.headline': 'What if you handed us one of your most manual processes?',
    'demoOffer.body':
      'Send us a few samples of orders, delivery notes, or invoices. We will show you how Procol would automate them inside your existing systems.',
    'demoOffer.check1': 'Analysis of your real process',
    'demoOffer.check2': 'Personalized demonstration',
    'demoOffer.check3': 'Estimated productivity gains',
    'demoOffer.check4': 'No commitment',
    'demoOffer.cta': 'Get my personalized demo',
    'demoOffer.secondaryTitle': 'Not ready for a call?',
    'demoOffer.secondaryBody': 'Leave your email and we will send you an automation example for your industry.',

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

    'cases.headline': 'What automation changes day to day',
    'cases.subtext': 'Real situations we see at distributors, carriers, manufacturers, and producers.',
    'cases.study1.solution': 'Order automation',
    'cases.study2.solution': 'Delivery automation',
    'cases.study3.solution': 'From order to invoice',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Resolution',
    'cases.study1.situation':
      'Quebec food distributor: daily orders and deliveries for Metro, Loblaw, and IGA.',
    'cases.study1.complication':
      'Orders and delivery notes are re-keyed into the ERP and the EDI system. The invoice leaves 3 to 4 days after the delivery.',
    'cases.study1.resolution':
      'Procol reads the orders, creates them in the ERP, and sends the 810 EDI as soon as the delivery is confirmed. The team only handles exceptions.',
    'cases.study2.situation':
      'Quebec carrier: 300 deliveries per week, drivers returning with paper delivery notes in the evening.',
    'cases.study2.complication':
      'Paper comes back in the evening. The invoice waits 3 to 4 days. Cash stays tied up until someone re-keys the note.',
    'cases.study2.resolution':
      'The recipient confirms on the driver’s phone. Proof is linked to the order and the shipper is invoiced the same day.',
    'cases.study3.situation':
      'Manufacturer or producer who delivers their own goods: orders arrive by email, PDF, or message.',
    'cases.study3.complication':
      'Every order is re-keyed by hand. Billing only starts when someone rebuilds the order from paper.',
    'cases.study3.resolution':
      'Orders are created automatically in the existing software. The invoice goes out as soon as the delivery is confirmed.',
    'cases.cta': 'See what Procol would automate for you',

    'faq.headline': 'Frequently asked questions',
    'faq.q1': 'Do we have to replace our ERP or accounting software?',
    'faq.a1':
      'No. Procol works inside the business software you already use: ERP, QuickBooks, Sage, Acomba, or EDI. If you have no system for sales, Procol can hold the sales books itself.',
    'faq.q2': 'Who is Procol for?',
    'faq.a2':
      'Quebec manufacturers, distributors, and carriers who process a high volume of orders, delivery notes, or invoices and want to grow without adding admin staff.',
    'faq.q3': 'How soon can we get started?',
    'faq.a3':
      'We start with one process, usually the most manual one. You are in production in a few weeks, not a multi-month implementation project.',
    'faq.q4': 'What formats does Procol read?',
    'faq.a4':
      'Emails, PDFs, EDI, scans, and photos. Every source lands in the same flow and is checked the same way.',
    'faq.q5': 'Where is my data stored?',
    'faq.a5':
      'Exclusively in Canada, on AWS servers in Montreal. Law 25 compliance. NDA available before you start.',
    'faq.q6': 'Can Procol send EDI invoices to Metro, Loblaw, or IGA?',
    'faq.a6':
      'Yes. Procol is certified through EDI Gateway Montreal, with connections to Metro, Loblaw, IGA, and thousands of other trading partners.',

    'common.line': 'Line',
    'common.total': 'Total',
    'common.days': 'days',

    // Integrations
    'integrations.headline': 'Procol works inside the software you already use.',
    'integrations.tagline':
      'ERP, accounting software, EDI: Procol reads, checks, and writes directly into your systems. No migration, no new software for your team to learn.',
    'integrations.cta': 'See how it works with your systems',
    'integrations.driver': 'Emails, PDFs, EDI',
    'integrations.logic': 'Procol Flow',
    'integrations.erp': 'Your ERP and accounting',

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
    'cta.bookDemo': 'Book a demo',
    'cta.demoShort': 'Demo',
    'cta.audit': 'Estimate your impact',
    'cta.contact': 'Talk to the team',
    'cta.riskReversal': 'Result in 48 hours. No commitment.',
    'dashboard.cta.secondary': 'Estimate your ROI',
    'sticky.copy': 'Delivered today. Invoiced today.',
    'sticky.copyDemo': 'Want the cycle on your own documents?',
    'sticky.cta.primary': 'Calculate your hours and cash',
    'sticky.cta.demo': 'Get a free audit',
    'calculator.trustLine': '15-minute intro call. No commitment.',
    'footer.ctaTitle': 'See Procol on your own processes.',
    'footer.ctaLine':
      'Send us a few orders, delivery notes, or invoices. We show you what Procol can automate in your existing systems. No commitment.',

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
    'nav.byNeed': 'By need',
    'nav.industries': 'By industry',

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
    'whitepaper.cta': 'Send me an example',
    'whitepaper.emailLabel': 'Your email address',
    'whitepaper.emailHint': 'One email, with an example from your industry',
    'whitepaper.emailPlaceholder': 'you@company.com',
    'whitepaper.trust': 'No spam. Unsubscribe in one click.',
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
    'hero.eyebrow': 'La plateforme IA des manufacturiers et distributeurs',
    'hero.line1': 'Augmentez vos ventes.',
    'hero.line2': 'Pas vos coûts administratifs.',
    'hero.line3': 'Automatisez davantage.',
    'hero.headline': 'Augmentez vos ventes.',
    'hero.headlineAccent': 'Pas vos coûts administratifs.',
    'hero.subheadline':
      "L'agent qui optimise vos ventes, vos achats et votre facturation.",
    'hero.cta.erpNote': 'Sans remplacer votre ERP ni vos logiciels existants.',
    'pillars.sales.title': 'Développez vos ventes',
    'pillars.sales.body': 'Anticipez les commandes et fidélisez vos clients.',
    'pillars.margins.title': 'Protégez vos marges',
    'pillars.margins.body': 'Détectez et prévenez les pertes financières.',
    'pillars.cash.title': 'Accélérez vos encaissements',
    'pillars.cash.body': 'Facturez plus vite et automatisez vos relances.',
    'pillars.ops.title': 'Simplifiez vos opérations',
    'pillars.ops.body': 'Éliminez les tâches manuelles répétitives.',
    'hero.audience':
      'Conçu pour les manufacturiers, les distributeurs et les transporteurs québécois.',
    'hero.benefit1.title': 'Moins de saisie',
    'hero.benefit1.body': 'Libérez vos équipes',
    'hero.benefit2.title': "Moins d'erreurs",
    'hero.benefit2.body': 'Contrôlez vos opérations',
    'hero.benefit3.title': 'Facturation rapide',
    'hero.benefit3.body': 'Améliorez votre trésorerie',
    'orchestration.title': 'Vos opérations, connectées.',
    'orchestration.active': 'Automatisation active',
    'orchestration.email': 'Courriels',
    'orchestration.pdf': 'PDF / EDI',
    'orchestration.erp': 'ERP',
    'orchestration.mobile': 'Mobile',
    'orchestration.hub': 'Procol Flow',
    'orchestration.hubTagline': 'Comprend · Vérifie · Automatise',
    'orchestration.orders': 'Commandes',
    'orchestration.ordersStatus': 'créées',
    'orchestration.deliveries': 'Livraisons',
    'orchestration.deliveriesStatus': 'coordonnées',
    'orchestration.invoices': 'Factures',
    'orchestration.invoicesStatus': 'vérifiées',
    'hero.contrast':
      'Réduisez les tâches manuelles, accélérez votre facturation et reprenez le contrôle de vos coûts.',
    'hero.stat1': 'Facturé le jour même',
    'hero.stat2': 'Une action pour le chauffeur',
    'hero.stat3': 'Aucun matériel',
    'hero.stat4': 'Aucuns frais d’installation',
    'hero.youAre': 'Vous êtes :',
    'hero.seg.distributors': 'distributeur',
    'hero.seg.producers': 'producteur',
    'hero.seg.carriers': 'transporteur',
    'hero.cta.primary': 'Découvrir mon potentiel',
    'hero.cta.note': '30 minutes · Sans engagement · Sur vos processus réels',
    'hero.cta.secondary': 'Voir la démo',
    'hero.trust': 'Entreprise québécoise depuis 1978 · Données hébergées au Canada',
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
    'howItWorks.headline': 'Comment ça marche',
    'howItWorks.time': 'Procol se branche à vos outils existants. Sans ressaisie.',
    'howItWorks.step1.title': 'Capter',
    'howItWorks.step1.body': 'Courriels, PDF, EDI ou photo : Procol lit vos documents dès leur arrivée',
    'howItWorks.step2.title': 'Vérifier',
    'howItWorks.step2.body': 'Votre équipe n’intervient que si quelque chose ne concorde pas',
    'howItWorks.step3.title': 'Automatiser',
    'howItWorks.step3.body': 'Commandes, livraisons et factures sont créées dans vos systèmes',
    'howItWorks.step4.title': 'Suivre',
    'howItWorks.step4.body': 'Chaque écart reste visible jusqu’à sa résolution',
    'howItWorks.exampleLabel': 'Exemple concret : une commande, de la réception à la facture',

    // Procol Flow map
    'procolFlow.brand': 'Procol',
    'procolFlow.brandAccent': 'Flow',
    'procolFlow.tagline': 'Automatisation intelligente des opérations',
    'procolFlow.orders.title': 'Order Flow',
    'procolFlow.orders.body': 'Commande à la facturation',
    'procolFlow.purchases.title': 'Purchase Flow',
    'procolFlow.purchases.body': 'Achats et factures fournisseurs',
    'procolFlow.deliveries.title': 'Delivery Flow',
    'procolFlow.deliveries.body': 'Gestion des livraisons',
    'procolFlow.finance.title': 'Financial Intelligence',
    'procolFlow.finance.body': 'Détection des pertes financières',
    'procolFlow.engineTitle': 'Moteur IA commun',
    'procolFlow.engineBody': 'Extraction · Réconciliation · Workflows · Intégrations ERP',

    // Solutions
    'solutions.headline': 'Trois solutions, une seule plateforme',
    'solutions.subheadline':
      'Commencez par le processus qui vous coûte le plus. Ajoutez les autres quand vous êtes prêts.',
    'solutions.orders.title': 'Automatisation des commandes',
    'solutions.orders.body':
      'Les commandes clients reçues par courriel, PDF ou EDI sont lues et créées dans votre ERP.',
    'solutions.orders.point1': 'Aucune ressaisie manuelle',
    'solutions.orders.point2': 'Prix et quantités vérifiés',
    'solutions.orders.point3': 'Exceptions signalées à votre équipe',
    'solutions.deliveries.title': 'Automatisation des livraisons',
    'solutions.deliveries.body':
      'Tournées, confirmations et preuves de livraison captées sur le téléphone du chauffeur.',
    'solutions.deliveries.point1': 'Confirmation en une action',
    'solutions.deliveries.point2': 'Signature et photos liées à la commande',
    'solutions.deliveries.point3': 'Facture prête dès la livraison',
    'solutions.suppliers.title': 'Automatisation des achats et factures fournisseurs',
    'solutions.suppliers.body':
      'Les factures fournisseurs sont rapprochées de vos bons de commande et de vos réceptions.',
    'solutions.suppliers.point1': 'Rapprochement automatique à trois voies',
    'solutions.suppliers.point2': 'Écarts signalés avant le paiement',
    'solutions.suppliers.point3': 'Synchronisé avec votre logiciel comptable',
    'solutions.learnMore': 'En savoir plus',
    'solutionPages.roiLink': 'Estimer mes gains d’automatisation',
    'solutionPages.integrationsLink': 'Voir les systèmes compatibles',

    'solutionPages.orders.eyebrow': 'Automatisation des commandes',
    'solutionPages.orders.headline': 'Automatisation des commandes clients dans votre ERP',
    'solutionPages.orders.intro':
      'Les commandes arrivent par courriel, PDF ou EDI. Procol les lit et les crée dans les logiciels de gestion que vous utilisez déjà. Votre équipe ne traite que les exceptions.',
    'solutionPages.orders.problemTitle': 'Le coût de ressaisir chaque commande',
    'solutionPages.orders.problemBody':
      'Chaque commande saisie à la main coûte du temps et crée des erreurs. Les prix dérivent, les quantités glissent et la facturation attend que quelqu’un termine la pile.',
    'solutionPages.orders.howTitle': 'Comment fonctionne l’automatisation des commandes',
    'solutionPages.orders.step1.title': 'Capter',
    'solutionPages.orders.step1.body': 'Courriel, PDF, EDI ou photo : Procol lit la commande dès son arrivée.',
    'solutionPages.orders.step2.title': 'Vérifier',
    'solutionPages.orders.step2.body': 'Prix, quantités et données client sont vérifiés contre votre catalogue.',
    'solutionPages.orders.step3.title': 'Créer',
    'solutionPages.orders.step3.body': 'La commande est créée dans votre ERP. Les exceptions sont signalées à votre équipe.',
    'solutionPages.orders.benefitsTitle': 'Ce que vous gagnez',
    'solutionPages.orders.systemsTitle': 'Fonctionne avec vos systèmes existants',
    'solutionPages.orders.systemsBody':
      'Procol écrit dans l’ERP et les outils comptables que vous utilisez déjà. Pas de migration, pas de nouveau logiciel à apprendre pour votre équipe.',
    'solutionPages.orders.faq.headline': 'Questions sur l’automatisation des commandes',
    'solutionPages.orders.faq.q1': 'Quels formats de commandes Procol peut-il lire ?',
    'solutionPages.orders.faq.a1':
      'Courriels, PDF, EDI, numérisations et photos. Chaque source arrive dans le même flux et est vérifiée de la même façon.',
    'solutionPages.orders.faq.q2': 'Faut-il changer notre ERP ?',
    'solutionPages.orders.faq.a2':
      'Non. Procol crée les commandes dans les systèmes que vous utilisez déjà. Votre équipe continue de travailler où elle travaille déjà.',
    'solutionPages.orders.faq.q3': 'Que se passe-t-il si quelque chose ne concorde pas ?',
    'solutionPages.orders.faq.a3':
      'L’exception est signalée. Votre équipe décide. Tout le reste continue automatiquement.',

    'solutionPages.deliveries.eyebrow': 'Automatisation des livraisons',
    'solutionPages.deliveries.headline': 'Automatisation des livraisons et preuves de livraison',
    'solutionPages.deliveries.intro':
      'Tournées, confirmations et preuves de livraison sont captées sur le téléphone du chauffeur. La facture est prête dès que la marchandise est livrée.',
    'solutionPages.deliveries.problemTitle': 'Le papier qui revient trop tard',
    'solutionPages.deliveries.problemBody':
      'Quand les chauffeurs rentrent avec des bons papier le soir, la facturation attend des jours. La trésorerie reste immobilisée et les livraisons sans facture restent invisibles.',
    'solutionPages.deliveries.howTitle': 'Comment fonctionne l’automatisation des livraisons',
    'solutionPages.deliveries.step1.title': 'Confirmer',
    'solutionPages.deliveries.step1.body': 'Le destinataire confirme sur le téléphone du chauffeur, en une action.',
    'solutionPages.deliveries.step2.title': 'Enregistrer',
    'solutionPages.deliveries.step2.body': 'Signature et photos sont liées à la commande immédiatement.',
    'solutionPages.deliveries.step3.title': 'Facturer',
    'solutionPages.deliveries.step3.body': 'La preuve est complète. La facture peut partir le jour même.',
    'solutionPages.deliveries.benefitsTitle': 'Ce que vous gagnez',
    'solutionPages.deliveries.systemsTitle': 'Fonctionne avec vos systèmes existants',
    'solutionPages.deliveries.systemsBody':
      'Confirmations et preuves se synchronisent avec votre TMS, votre ERP et votre logiciel comptable. Le papier reste l’exception.',
    'solutionPages.deliveries.faq.headline': 'Questions sur l’automatisation des livraisons',
    'solutionPages.deliveries.faq.q1': 'Les chauffeurs ont-ils besoin d’une tablette ?',
    'solutionPages.deliveries.faq.a1':
      'Non. La confirmation se fait sur le téléphone qu’ils ont déjà. Aucun matériel à acheter ni à former.',
    'solutionPages.deliveries.faq.q2': 'Et si un client veut encore un bon papier ?',
    'solutionPages.deliveries.faq.a2':
      'Le papier reste disponible si quelqu’un le demande. La confirmation sur le téléphone reste la règle.',
    'solutionPages.deliveries.faq.q3': 'Peut-on facturer le jour même ?',
    'solutionPages.deliveries.faq.a3':
      'Oui. Dès que la livraison est confirmée et que la preuve est enregistrée, la facture peut partir le jour même.',

    'solutionPages.suppliers.eyebrow': 'Automatisation des factures fournisseurs',
    'solutionPages.suppliers.headline': 'Automatisation des achats et factures fournisseurs',
    'solutionPages.suppliers.intro':
      'Les factures fournisseurs sont rapprochées de vos bons de commande et de vos réceptions. Les écarts sont signalés avant le paiement.',
    'solutionPages.suppliers.problemTitle': 'Le rapprochement manuel qui retarde les paiements',
    'solutionPages.suppliers.problemBody':
      'Quand factures, bons de commande et réceptions vivent à des endroits différents, quelqu’un passe des heures à les faire correspondre. Des erreurs passent et les paiements stagnent.',
    'solutionPages.suppliers.howTitle': 'Comment fonctionne l’automatisation des factures fournisseurs',
    'solutionPages.suppliers.step1.title': 'Lire',
    'solutionPages.suppliers.step1.body': 'Les factures fournisseurs arrivent par courriel ou PDF et sont lues automatiquement.',
    'solutionPages.suppliers.step2.title': 'Rapprocher',
    'solutionPages.suppliers.step2.body': 'Rapprochement à trois voies avec les bons de commande et les réceptions.',
    'solutionPages.suppliers.step3.title': 'Signaler',
    'solutionPages.suppliers.step3.body': 'Les écarts sont signalés avant le paiement. Les factures propres partent en comptabilité.',
    'solutionPages.suppliers.benefitsTitle': 'Ce que vous gagnez',
    'solutionPages.suppliers.systemsTitle': 'Fonctionne avec vos systèmes existants',
    'solutionPages.suppliers.systemsBody':
      'Les factures rapprochées se synchronisent avec votre logiciel comptable. Votre équipe AP ne revoit que les exceptions.',
    'solutionPages.suppliers.faq.headline': 'Questions sur l’automatisation des factures fournisseurs',
    'solutionPages.suppliers.faq.q1': 'Qu’est-ce que le rapprochement à trois voies ?',
    'solutionPages.suppliers.faq.a1':
      'La facture est vérifiée contre le bon de commande et la réception. Les trois doivent concorder avant le paiement.',
    'solutionPages.suppliers.faq.q2': 'Quels formats de factures sont pris en charge ?',
    'solutionPages.suppliers.faq.a2':
      'Courriels et PDF aujourd’hui, avec le même flux d’exceptions que pour les commandes et les livraisons.',
    'solutionPages.suppliers.faq.q3': 'Est-ce que ça remplace notre logiciel comptable ?',
    'solutionPages.suppliers.faq.a3':
      'Non. Procol prépare des factures propres et rapprochées, puis les écrit dans les outils que vous utilisez déjà.',

    // ROI calculator
    'roi.headline': "Que vous rapporterait l'automatisation ?",
    'roi.subtext': 'Ajustez les chiffres à vos opérations. Le résultat se met à jour instantanément.',
    'roi.inputs.documentsPerMonth': 'Documents traités par mois',
    'roi.inputs.minutesPerDocument': 'Minutes par document',
    'roi.inputs.hourlyRate': 'Taux horaire chargé',
    'roi.inputs.automatableShare': 'Part automatisable',
    'roi.inputs.monthlyCost': 'Coût mensuel Procol',
    'roi.results.hoursFreed': 'Heures libérées par mois',
    'roi.results.monthlyValue': 'Valeur de ce temps par mois',
    'roi.results.annualNet': 'Gain annuel net',
    'roi.results.annualGross': 'Valeur annuelle brute',
    'roi.results.manualCost': 'Coût du traitement manuel par mois',
    'roi.results.costAfter': "Coût après automatisation par mois",
    'roi.disclaimer':
      "Estimation à titre indicatif. Le temps libéré n'est pas une économie de trésorerie : c'est une capacité que votre équipe peut réinvestir dans la croissance. Les coûts d'intégration ne sont pas inclus.",
    'roi.form.success':
      'Rapport envoyé. Réservez une démo pour valider ces chiffres sur vos processus réels.',

    // Demo offer
    'demoOffer.headline': 'Et si vous nous confiiez un de vos processus les plus manuels ?',
    'demoOffer.body':
      'Envoyez-nous quelques exemples de commandes, de bons de livraison ou de factures. Nous vous montrerons comment Procol les automatiserait dans vos systèmes existants.',
    'demoOffer.check1': 'Analyse de votre processus réel',
    'demoOffer.check2': 'Démonstration personnalisée',
    'demoOffer.check3': 'Estimation des gains de productivité',
    'demoOffer.check4': 'Aucun engagement',
    'demoOffer.cta': 'Obtenir ma démonstration personnalisée',
    'demoOffer.secondaryTitle': 'Pas prêt pour un appel ?',
    'demoOffer.secondaryBody':
      "Laissez votre courriel et nous vous enverrons un exemple d'automatisation adapté à votre secteur.",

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
    'nav.byNeed': 'Par besoin',
    'nav.industries': 'Par secteur',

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

    'cases.headline': 'Ce que l’automatisation change au quotidien',
    'cases.subtext':
      'Des situations réelles que nous voyons chez les distributeurs, transporteurs, manufacturiers et producteurs.',
    'cases.study1.solution': 'Automatisation des commandes',
    'cases.study2.solution': 'Automatisation des livraisons',
    'cases.study3.solution': 'De la commande à la facture',
    'cases.labelSituation': 'Situation',
    'cases.labelComplication': 'Complication',
    'cases.labelResolution': 'Résolution',
    'cases.study1.situation':
      'Distributeur alimentaire québécois : commandes et livraisons quotidiennes pour Metro, Loblaw et IGA.',
    'cases.study1.complication':
      'Les commandes et les bons sont ressaisis dans l’ERP et dans le système EDI. La facture part 3 à 4 jours après la livraison.',
    'cases.study1.resolution':
      'Procol lit les commandes, les crée dans l’ERP et envoie l’EDI 810 dès que la livraison est confirmée. L’équipe ne traite que les exceptions.',
    'cases.study2.situation':
      'Transporteur québécois : 300 livraisons par semaine, chauffeurs qui rentrent avec des bons papier le soir.',
    'cases.study2.complication':
      'Le papier revient le soir. La facture attend 3 à 4 jours. La trésorerie reste immobilisée tant que quelqu’un n’a pas ressaisi le bon.',
    'cases.study2.resolution':
      'Le destinataire confirme sur le téléphone du chauffeur. La preuve est liée à la commande et l’expéditeur est facturé le jour même.',
    'cases.study3.situation':
      'Manufacturier ou producteur qui livre sa marchandise : les commandes arrivent par courriel, PDF ou message.',
    'cases.study3.complication':
      'Chaque commande est ressaisie à la main. La facturation ne commence que lorsque quelqu’un reconstruit la commande à partir du papier.',
    'cases.study3.resolution':
      'Les commandes sont créées automatiquement dans le logiciel existant. La facture part dès que la livraison est confirmée.',
    'cases.cta': 'Voir ce que Procol automatiserait chez vous',

    'faq.headline': 'Foire aux questions',
    'faq.q1': 'Faut-il remplacer notre ERP ou notre logiciel comptable ?',
    'faq.a1':
      "Non. Procol travaille dans les logiciels de gestion que vous utilisez déjà : ERP, QuickBooks, Sage, Acomba ou EDI. Si vous n'avez pas de système pour les ventes, Procol peut tenir lui-même les livres de ventes.",
    'faq.q2': 'À qui s’adresse Procol ?',
    'faq.a2':
      'Aux manufacturiers, distributeurs et transporteurs québécois qui traitent un grand volume de commandes, de bons de livraison ou de factures, et qui veulent grandir sans ajouter de personnel administratif.',
    'faq.q3': "En combien de temps est-ce qu'on peut commencer ?",
    'faq.a3':
      'On commence par un seul processus, souvent le plus manuel. La mise en production se fait en quelques semaines, pas un projet de plusieurs mois.',
    'faq.q4': 'Quels formats Procol peut-il lire ?',
    'faq.a4':
      'Courriels, PDF, EDI, numérisations et photos. Chaque source arrive dans le même flux et est vérifiée de la même façon.',
    'faq.q5': 'Où sont stockées mes données ?',
    'faq.a5':
      'Exclusivement au Canada, sur des serveurs AWS à Montréal. Conformité à la Loi 25. Accord de confidentialité possible avant de commencer.',
    'faq.q6': 'Procol peut-il envoyer les factures EDI à Metro, Loblaw ou IGA ?',
    'faq.a6':
      'Oui. Procol est certifié via EDI Gateway Montréal, avec des connexions à Metro, Loblaw, IGA et des milliers d’autres partenaires commerciaux.',

    'common.line': 'Ligne',
    'common.total': 'Total',
    'common.days': 'jours',

    // Integrations
    'integrations.headline': 'Procol travaille dans les logiciels que vous utilisez déjà.',
    'integrations.tagline':
      'ERP, logiciel comptable, EDI : Procol lit, vérifie et écrit directement dans vos systèmes. Pas de migration, pas de nouveau logiciel à apprendre pour votre équipe.',
    'integrations.cta': 'Voir comment ça fonctionne avec vos systèmes',
    'integrations.driver': 'Courriels, PDF, EDI',
    'integrations.logic': 'Procol Flow',
    'integrations.erp': 'Votre ERP et votre comptabilité',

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
    'cta.bookDemo': 'Réserver une démo',
    'cta.demoShort': 'Démo',
    'cta.audit': 'Estimer votre impact',
    'cta.contact': "Parler à l'équipe",
    'cta.riskReversal': 'Résultat en 48 heures. Aucun engagement.',
    'dashboard.cta.secondary': 'Estimer votre ROI',
    'sticky.copy': 'Livré aujourd’hui. Facturé aujourd’hui.',
    'sticky.copyDemo': 'Vous voulez le cycle sur vos propres documents ?',
    'sticky.cta.primary': 'Calculez vos heures et votre trésorerie',
    'sticky.cta.demo': 'Obtenir un audit gratuit',
    'calculator.trustLine': 'Appel exploratoire de 15 min. Sans engagement.',
    'footer.ctaTitle': 'Voyez Procol sur vos propres processus.',
    'footer.ctaLine':
      'Envoyez-nous quelques commandes, bons de livraison ou factures. Nous vous montrons ce que Procol peut automatiser dans vos systèmes existants. Sans engagement.',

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
    'whitepaper.cta': "M'envoyer un exemple",
    'whitepaper.emailLabel': 'Votre adresse courriel',
    'whitepaper.emailHint': 'Un seul courriel, avec un exemple tiré de votre secteur',
    'whitepaper.emailPlaceholder': 'votre@courriel.com',
    'whitepaper.trust': 'Aucun pourriel. Désabonnement en un clic.',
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

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

type LanguageProviderProps = {
  children: ReactNode;
  language: Language;
  onLanguageChange?: (lang: Language) => void;
};

export const LanguageProvider = ({
  children,
  language,
  onLanguageChange,
}: LanguageProviderProps) => {
  const location = useLocation();

  useEffect(() => {
    const route =
      getRouteByPath(location.pathname) ??
      ({
        path: location.pathname || '/',
        lang: language,
        alternatePath: language === 'fr' ? '/en' : '/',
        pageKey: 'notFound' as const,
        metaKey: 'home',
        indexable: false,
      });
    syncClientDocumentMeta(route, PAGE_META);
  }, [language, location.pathname]);

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage: (lang) => onLanguageChange?.(lang),
      t: (key: string) => translations[language][key] ?? key,
    }),
    [language, onLanguageChange]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export const LanguageFromRoute = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const language = getLanguageFromPath(location.pathname);
  return <LanguageProvider language={language}>{children}</LanguageProvider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const translate = (language: Language, key: string): string =>
  translations[language][key] ?? key;
