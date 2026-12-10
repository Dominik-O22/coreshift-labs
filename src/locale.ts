export const localeInfo = {
  de: { path: "", label: "Deutsch", og: "de_DE" },
  en: { path: "en/", label: "English", og: "en_GB" },
} as const;
export type Locale = keyof typeof localeInfo;

const de = {
  "title": "Hilfe fürs bestehende ERP | coreshift labs",
  "description": "Herstellerunabhängige Hilfe fürs bestehende ERP. Wir lösen Probleme mit Buchungen, Beständen, Daten und Berichten, ohne gleich ein neues System aufzusetzen.",
  "name": "Hilfe fürs bestehende ERP",
  "navMain": "Hauptnavigation",
  "langLabel": "Sprache",
  "navExample": "Praxisbeispiele",
  "navCheck": "So arbeiten wir",
  "overviewTitle": "Auf einen Blick",
  "overviewLead": "Fünf Arbeitstage, ein konkreter ERP-Ablauf",
  "overviewSteps": [{"label":"Verstehen","body":"Wir schauen euch bei einem konkreten Vorgang über die Schulter und klären, wo Zeit verloren geht."},{"label":"Verbessern","body":"Wir setzen um, was mit euren Zugängen möglich ist, und testen es mit euch."},{"label":"Übergeben","body":"Ihr wisst, was sich geändert hat und wer offene Punkte übernimmt."},{"label":"Dranbleiben","body":"Wenn ihr wollt, betreuen wir den Ablauf weiter."}],
  "navContact": "Kontakt",
  "heroBody": "Ihr habt schon ein ERP. Wenn Buchungen hängen, Bestände abweichen oder Berichte sich widersprechen, helfen wir euch, das Problem im bestehenden System zu lösen. Ohne Systemwechsel.",
  "heroCTA": "Schreib uns",
  "seeExample": "Praxisbeispiele ansehen",
  "exampleBadge": "Aus dem ERP-Alltag",
  "exampleLead": "Euer ERP bleibt.",
  "exampleLeadEnd": "Die Umwege nicht.",
  "exampleIntro": "Vom neuen Lagerort bis zum Monatsabschluss: Vier Bereiche, in denen wir Probleme im bestehenden System lösen und Abläufe verbessern.",
  "checkTitle": "Wir fangen beim Problem an. Nicht beim nächsten ERP.",
  "scope": "Zeigt uns, was gerade Zeit kostet. Wir schauen direkt auf den Vorgang und prüfen zuerst, was sich mit eurem ERP-Standard, einer Einstellung oder einer gezielten Datenkorrektur lösen lässt. So halten wir den Aufwand klein.",
  "checkNote": "Vor der Umsetzung klären wir mit euch Aufwand und Kosten. Wenn ein Eingriff ins System nötig ist, vereinbaren wir ihn vorab und testen danach gemeinsam, ob die Änderung funktioniert.",
  "faqTitle": "Fragen zur ERP-Unterstützung",
  "questions": [
    {
      "q": "Geht das auch mit unserem ERP?",
      "a": "Wir arbeiten herstellerunabhängig und starten bei eurem Ablauf. Wenn wir für euer System Spezialwissen oder einen bestimmten Zugang brauchen, sagen wir euch das vorab."
    },
    {
      "q": "Helft ihr auch bei der Umsetzung?",
      "a": "Ja, wenn wir die Änderung mit den vereinbarten Zugängen umsetzen können. Muss euer Anbieter ran, bekommt er von uns einen konkreten Befund und einen Test für die Korrektur."
    },
    {
      "q": "Was kostet die Unterstützung?",
      "a": "Wir klären zuerst, worum es geht. Dann bekommt ihr vor dem Start einen Vorschlag für Umfang, Aufwand und Termin."
    }
  ],
  "contactTitle": "Wo geht bei euch Zeit verloren?",
  "contactBody": "Schreibt uns kurz, was festhängt oder was ihr vorhabt. Zwei Sätze reichen.",
  "emailCTA": "Schreib uns",
  "bookingTitle": "Lieber reden?",
  "bookingSummary": "30 Minuten per Video. Kostenlos.",
  "bookingCTA": "Termin buchen",
  "bookingPosted": "Termin gebucht.",
  "mailBody": "Hi coreshift labs,\n\nDarum geht es bei uns: \nDas soll sich ändern: \n",
  "serviceHeading": "Fehler passieren. Stillstand kostet.",
  "cases": [
    {
      "label": "Daten & Einrichtung",
      "scope": "Stammdaten · Excel-Import · Datenmigration · Einstellungen",
      "title": "Excel zu ERP",
      "body": "Wir bereiten eure Tabellen auf, richten Stammdaten und Einstellungen ein und übernehmen die Datenmigration. Vor dem endgültigen Import testen wir mit einer Stichprobe, ob alles richtig ankommt."
    },
    {
      "label": "Operative Abläufe",
      "scope": "Einkauf · Verkauf · Lager · Fertigung · Schulung",
      "title": "Training im eigenen ERP",
      "body": "Im Workshop vor Ort übt euer Team zum Beispiel, einen Wareneingang im eigenen ERP zu buchen. Für den Alltag bekommt ihr eine kurze Anleitung zum Nachschlagen."
    },
    {
      "label": "Finanzen & Berichte",
      "scope": "Individuelle Berichte · Kennzahlen · Controlling",
      "title": "Die Zahlen, die im Standard fehlen.",
      "body": "Wir bauen Auswertungen aus euren ERP-Daten, etwa die Marge je Auftrag nach Fracht und Rabatten. So seht ihr, welche Aufträge sich wirklich lohnen."
    },
    {
      "label": "Support & Weiterentwicklung",
      "scope": "Anwenderfragen · Fehlersuche · Anpassungen",
      "title": "Direkter Support statt Weiterreichen",
      "body": "Kommt ihr beim bisherigen ERP-Partner nicht weiter? Wir prüfen den konkreten Fall und helfen euch, die Ursache zu finden und das Problem zu lösen."
    }
  ]
};

const en: typeof de = {
  "title": "Support for your existing ERP | coreshift labs",
  "description": "Vendor-independent support for your existing ERP. We help resolve problems with transactions, stock, data and reports without replacing your system.",
  "name": "Support for existing ERP systems",
  "navMain": "Main navigation",
  "langLabel": "Language",
  "navExample": "Practical examples",
  "navCheck": "How we work",
  "overviewTitle": "At a glance",
  "overviewLead": "Five working days, one ERP workflow",
  "overviewSteps": [{"label":"Understand","body":"We watch how you work and find where the process costs you time."},{"label":"Improve","body":"We make the changes your access allows and test them with you."},{"label":"Hand over","body":"You know what changed and who takes care of anything still open."},{"label":"Stay on","body":"If you want us to, we keep supporting the workflow."}],
  "navContact": "Contact",
  "heroBody": "You already have an ERP. If transactions stall, stock counts are off or reports disagree, we help you solve the problem in the system you already use. No ERP switch.",
  "heroCTA": "Email us",
  "seeExample": "See practical examples",
  "exampleBadge": "Everyday ERP problems",
  "exampleLead": "Keep your ERP.",
  "exampleLeadEnd": "Lose the workarounds.",
  "exampleIntro": "From adding a warehouse to closing the books, we help solve problems and improve workflows in the ERP you already use.",
  "checkTitle": "We start with the problem, not a new ERP.",
  "scope": "Show us what’s costing you time. We look at the transaction and check what your ERP’s standard features, a setting or a targeted data correction can fix. That keeps the work focused.",
  "checkNote": "We agree the effort and cost before we make changes. If we need to adjust your system, we agree that first and test the result with you afterwards.",
  "faqTitle": "Questions about ERP support",
  "questions": [
    {
      "q": "Will this work with our ERP?",
      "a": "We’re vendor-independent and start with your workflow. If your system needs specialist expertise or specific access, we’ll say so up front."
    },
    {
      "q": "Can you help implement the changes?",
      "a": "Yes, if we can make the change with the agreed access. If your vendor needs to step in, we give them clear findings and a test for the fix."
    },
    {
      "q": "What does support cost?",
      "a": "We first talk through what you need. Then we give you a proposed scope, effort and timing before we start."
    }
  ],
  "contactTitle": "Where are you losing time?",
  "contactBody": "Tell us what’s stuck or what you want to set up. Two sentences are enough.",
  "emailCTA": "Email us",
  "bookingTitle": "Rather talk?",
  "bookingSummary": "A free 30-minute video call.",
  "bookingCTA": "Book a call",
  "bookingPosted": "Call booked.",
  "mailBody": "Hi coreshift labs,\n\nHere’s what we need help with: \nHere’s what should change: \n",
  "serviceHeading": "Mistakes happen. Downtime costs.",
  "cases": [
    {
      "label": "Data & configuration",
      "scope": "Master data · Excel imports · Data migration · Settings",
      "title": "Excel to ERP",
      "body": "We prepare your Excel files, configure master data and settings, and handle the migration. Before the final import, we test a sample to make sure the data comes across correctly."
    },
    {
      "label": "Day-to-day operations",
      "scope": "Purchasing · Sales · Warehousing · Production · Training",
      "title": "Training in your own ERP",
      "body": "In an on-site workshop, your team can practise posting a goods receipt in its own ERP, for example. We leave you a short guide to refer back to."
    },
    {
      "label": "Finance & reporting",
      "scope": "Custom reports · KPIs · Management reporting",
      "title": "The figures your standard reports miss.",
      "body": "We build reports from your ERP data, such as margin per order after freight and discounts. You can see which orders are actually profitable."
    },
    {
      "label": "Support & improvements",
      "scope": "User questions · Troubleshooting · Changes",
      "title": "Direct support, no runaround",
      "body": "Not getting answers from your current ERP partner? We investigate the issue, explain what’s causing it and help fix it."
    }
  ]
};

export const copy = { de, en };
