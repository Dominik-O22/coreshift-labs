export const localeInfo = {
  de: { path: "", label: "Deutsch", og: "de_DE" },
  en: { path: "en/", label: "English", og: "en_GB" },
} as const;
export type Locale = keyof typeof localeInfo;

const de = {
  "title": "Weniger Papierkram und ein besseres ERP | coreshift labs",
  "description": "Wir ersetzen Zettel und Excel-Listen oder helfen euch, euer ERP besser zu nutzen. Für Betriebe in der Fertigung, Chemie und Lebensmittelindustrie.",
  "name": "Digitalisierung und ERP-Beratung",
  "navMain": "Hauptnavigation",
  "langLabel": "Sprache",
  "navExample": "Praxisbeispiele",
  "navCheck": "So arbeiten wir",
  "overviewTitle": "Wir fangen klein an",
  "overviewLead": "Ihr zeigt uns eine Aufgabe, die euch im Alltag zu viel Zeit kostet.",
  "overviewSteps": [{"label":"Anschauen","body":"Wir schauen uns an, wie ihr das heute macht und wo es hakt."},{"label":"Ändern","body":"Wir ersetzen zum Beispiel eine Liste oder stellen etwas in eurem ERP um."},{"label":"Ausprobieren","body":"Ihr probiert die Änderung mit uns aus. Was noch fehlt, halten wir fest."}],
  "overviewFollowUp": "Wenn ihr danach noch Hilfe braucht, bleiben wir dran.",
  "navContact": "Kontakt",
  "heroBody": "Tippt ihr Lieferscheine ab oder gebt Daten zweimal ein? Wir ersetzen Zettel und Excel-Listen. Habt ihr schon ein ERP, schauen wir, wo ihr euch Arbeit sparen könnt.",
  "heroScope": "Was wir machen und was es kostet, klären wir vorher.",
  "heroContact": "Schreibt uns eine Mail oder sprecht 30 Minuten kostenlos mit uns.",
  "processImageAlt": "Zwei Personen sprechen neben einer Maschine in der Fertigung.",
  "startingTitle": "Wareneingang geht auch einfacher",
  "entryImageAlt": "Ein Karton wird am Wareneingang gescannt. Daneben liegt der Lieferschein.",
  "paths": [{"label":"Mit Zetteln und Excel","body":"Ihr schreibt auf, was angekommen ist, und tippt es später in Excel ab.","example":"Artikel und Menge gleich bei der Lieferung eingeben."},{"label":"Mit eurem ERP","body":"Ihr bucht die Lieferung schon im ERP. Fehlt eine Angabe, muss das Lager nachfragen.","example":"Das ERP meldet vor der Buchung, was noch fehlt."}],
  "experience": "Wir kennen ein Dutzend ERP-Systeme und haben Erfahrung in der Einzel- und Serienfertigung, in der Chemie und in der Lebensmittelindustrie.",
  "heroCTA": "Meldet euch",
  "exampleHeading": "Ein Blick in die Praxis",
  "exampleIntro": "So bringen wir Artikeldaten aus einer Excel-Liste ins ERP.",
  "workSample": {
    "label": "Beispieldaten",
    "title": "Artikel aus Excel ins ERP übernehmen",
    "imageAlt": "Ein Dichtring und ein Messschieber auf einer Werkbank.",
    "source": "So steht’s in der Excel-Liste",
    "fields": [{"label":"Artikelnummer","value":"A-1042"},{"label":"Bezeichnung","value":"Dichtung 32 mm"},{"label":"Einheit","value":"Stück"}],
    "checks": [{"title":"Was gehört wohin?","body":"Wir ordnen Artikelnummer, Name und Einheit den passenden Feldern im ERP zu. Die Einheit, hier Stück, muss es dort schon geben."},{"title":"Erst mit ein paar Artikeln testen","body":"Wir prüfen, ob alle Angaben im ERP angekommen sind und kein Artikel doppelt drinsteht. Dann importieren wir den Rest."}]
  },
  "checkTitle": "So packen wir’s an",
  "checkNote": "Wir klären mit euch, was besser werden soll und wie wir zusammen prüfen, ob es klappt.",
  "faqTitle": "Häufige Fragen",
  "questions": [{"q":"Brauchen wir schon ein ERP?","a":"Nein. Zeigt uns, womit ihr gerade arbeitet. Wenn ihr bisher Zettel oder Excel nutzt, können wir damit anfangen."},{"q":"Müssen wir unser ERP wechseln?","a":"Wir schauen zuerst, was euer System schon kann. Falls euer Anbieter etwas ändern muss, sagen wir euch das vorher."},{"q":"Was kostet das?","a":"Wir schauen zuerst, was ihr braucht. Dann sagen wir euch, was wir machen können, was es kostet und wann wir loslegen können."}],
  "contactTitle": "Was kostet euch gerade Zeit?",
  "contactBody": "Schreibt uns kurz, wo es hakt. Zwei Sätze reichen.",
  "emailCTA": "E-Mail schreiben",
  "bookingTitle": "Lieber reden?",
  "bookingSummary": "Wir sprechen 30 Minuten per Video. Das ist kostenlos. Ihr erzählt, wo es hakt, und wir sagen euch, wobei wir helfen können.",
  "bookingCTA": "Gespräch anfragen",
  "mailBody": "Hi coreshift labs,\n\nDarum geht es bei uns: \nDas soll sich ändern: \n",
  "serviceHeading": "Weniger Papierkram. Mehr Zeit.",
  "cases": [
    {
      "label": "Daten ins ERP bringen",
      "scope": "Stammdaten · Excel-Import · Datenmigration · Einstellungen",
      "title": "Von Excel ins ERP",
      "body": "Wir räumen eure Tabellen auf, richten das ERP für den Import ein und testen mit ein paar Datensätzen. Wenn alles richtig ankommt, übernehmen wir den Rest."
    },
    {
      "label": "Einkauf, Lager und Fertigung",
      "scope": "Einkauf · Verkauf · Lager · Fertigung · Schulung",
      "title": "Training im eigenen ERP",
      "body": "Wir zeigen euch vor Ort, wie ihr zum Beispiel einen Wareneingang bucht. Ihr probiert es gleich in eurem ERP aus und bekommt eine kurze Anleitung zum Nachschlagen."
    },
    {
      "label": "Finanzen & Berichte",
      "scope": "Individuelle Berichte · Kennzahlen · Controlling",
      "title": "Was bleibt pro Auftrag übrig?",
      "body": "Wir bauen euch zum Beispiel einen Bericht, der zeigt, was nach Versandkosten und Rabatten pro Auftrag übrig bleibt. Die Zahlen kommen direkt aus eurem ERP."
    },
    {
      "label": "Hilfe bei ERP-Problemen",
      "scope": "Anwenderfragen · Fehlersuche · Anpassungen",
      "title": "Wenn etwas im ERP nicht klappt",
      "body": "Kommt ihr mit einem Fehler allein nicht weiter? Zeigt uns, was passiert. Wir suchen mit euch die Ursache und helfen, das Problem zu beheben."
    }
  ]
};

const en: typeof de = {
  "title": "Digitise workflows & improve your ERP | coreshift labs",
  "description": "Move from paper or Excel to digital workflows, or get more out of your current ERP. Experience in one-off and series production, chemicals, and food manufacturing.",
  "name": "Workflow digitisation and ERP consulting",
  "navMain": "Main navigation",
  "langLabel": "Language",
  "navExample": "Practical examples",
  "navCheck": "How we work",
  "overviewTitle": "Your first workflow",
  "overviewLead": "From finding the bottleneck to testing the result together",
  "overviewSteps": [{"label":"Understand","body":"Show us the workflow and where it costs you time today."},{"label":"Put it into practice","body":"We take the workflow digital or improve it in your current system."},{"label":"Hand over","body":"We test the result with you and agree on any remaining steps."}],
  "overviewFollowUp": "We can keep supporting the workflow after handover if you’d like.",
  "navContact": "Contact",
  "heroBody": "Entering the same data twice or chasing missing details? We digitise work you still do on paper or in Excel. If it already runs in your ERP, we improve it there.",
  "heroScope": "We agree on scope and cost before work starts.",
  "heroContact": "By email or in a free 30-minute call.",
  "processImageAlt": "Two workers discuss a workflow beside a machine on a factory floor.",
  "startingTitle": "One goods receipt, two starting points",
  "entryImageAlt": "A parcel is scanned at the receiving desk, with a delivery note beside it.",
  "paths": [{"label":"On paper or in Excel","body":"You record incoming goods on paper and enter the details in Excel later.","example":"Record items and quantities digitally as they arrive."},{"label":"In your existing ERP","body":"Goods receipts are already digital. When details are missing, the warehouse team has to follow up.","example":"The ERP checks required information before posting."}],
  "experience": "Experience in one-off and series production, chemicals, and food manufacturing. We know a dozen ERP systems.",
  "heroCTA": "Discuss your workflow",
  "exampleHeading": "What the work looks like",
  "exampleIntro": "An item import shows how we check your data before it goes into the ERP.",
  "workSample": {
    "label": "Example using sample data",
    "title": "Import items from Excel into your ERP",
    "imageAlt": "A sealing ring and a vernier calliper on a workbench.",
    "source": "Extract from the item list",
    "fields": [{"label":"Item number","value":"A-1042"},{"label":"Description","value":"32 mm seal"},{"label":"Unit","value":"Each"}],
    "checks": [{"title":"Map the fields","body":"The item number, description and unit go into the correct ERP fields. The unit must exist in the target system."},{"title":"Check a sample","body":"After the test import, we check the ERP for missing data and duplicates before importing the rest of the records."}]
  },
  "checkTitle": "How we work on your workflow or ERP",
  "checkNote": "We agree up front on what needs to change and how you’ll know the new workflow is working.",
  "faqTitle": "Questions about digitisation and ERP",
  "questions": [{"q":"Do we need an ERP already?","a":"No. We can start with your spreadsheets, paper forms or whatever data you already have. We'll work out with you whether you even need an ERP for the job."},{"q":"Do we need to replace our ERP?","a":"Not if your current system can handle the workflow. We check its standard features first and flag anything that needs extra access or your vendor's involvement."},{"q":"What does support cost?","a":"We start by discussing what you need, then give you a proposed scope, effort and timing before work begins."}],
  "contactTitle": "Where are you losing time?",
  "contactBody": "Tell us what’s stuck or what you want to set up. Two sentences are enough.",
  "emailCTA": "Email us",
  "bookingTitle": "Free introductory call",
  "bookingSummary": "In a 30-minute video call, we’ll discuss what slows you down and what to tackle first.",
  "bookingCTA": "Book a call",
  "mailBody": "Hi coreshift labs,\n\nHere’s what we need help with: \nHere’s what should change: \n",
  "serviceHeading": "We improve the workflow that slows you down.",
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
