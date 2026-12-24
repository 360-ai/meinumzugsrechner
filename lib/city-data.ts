import type { BundeslandCode } from "./types";

export type CityData = {
  slug: string;
  name: string;
  bundesland: BundeslandCode;
  bundeslandName: string;
  einwohner: string;
  /** Stadtmitte, Grundlage für geschätzte Entfernungen und Nachbarstädte */
  lat: number;
  lon: number;
  /** Praktische Hinweise zu Zufahrt, Bebauung und Verkehr. Keine Preisaussagen ohne Beleg. */
  hinweise: string[];
};

export const CITIES: CityData[] = [
  {
    slug: "aachen",
    name: "Aachen",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 250.000",
    lat: 50.776,
    lon: 6.084,
    hinweise: [
      "Enge Gassen und beschränkte Zufahrten in der historischen Altstadt. Halteplatz vorab klären.",
      "Rund um den Semesterwechsel im April und Oktober ziehen viele Studierende der RWTH und FH um.",
      "Bei Umzügen aus oder nach Belgien und den Niederlanden zuerst klären, ob die Firma grenzüberschreitend fährt.",
    ],
  },
  {
    slug: "augsburg",
    name: "Augsburg",
    bundesland: "BY",
    bundeslandName: "Bayern",
    einwohner: "ca. 300.000",
    lat: 48.371,
    lon: 10.898,
    hinweise: [
      "In der Altstadt sind viele Straßen schmal. Prüfen Sie, wo ein Umzugswagen stehen kann.",
      "Die A8 verbindet Augsburg direkt mit München und Ulm.",
      "Zum Semesterstart sind Transporter und Helfer stärker gefragt.",
    ],
  },
  {
    slug: "berlin",
    name: "Berlin",
    bundesland: "BE",
    bundeslandName: "Berlin",
    einwohner: "ca. 3,7 Mio.",
    lat: 52.520,
    lon: 13.405,
    hinweise: [
      "Viele Altbauten haben Hinterhäuser und Seitenflügel. Laufwege über den Hof früh mit angeben.",
      "In dicht beparkten Kiezen ist eine Halteverbotszone oft sinnvoll.",
      "Auch innerhalb Berlins können 30 Kilometer zusammenkommen. Geben Sie die echte Fahrstrecke ein.",
    ],
  },
  {
    slug: "bielefeld",
    name: "Bielefeld",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 335.000",
    lat: 52.030,
    lon: 8.532,
    hinweise: [
      "Am Teutoburger Wald gibt es Hanglagen. Steigung und Zufahrt vorab prüfen.",
      "Über die A2 und A33 ist die Stadt gut an Fernstrecken angebunden.",
      "Zum Semesterstart sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "bochum",
    name: "Bochum",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 365.000",
    lat: 51.482,
    lon: 7.216,
    hinweise: [
      "Viele Mehrfamilienhäuser haben keinen Aufzug. Die Etage beeinflusst den Aufwand deutlich.",
      "Wege nach Essen, Dortmund und Gelsenkirchen sind kurz. Der Berufsverkehr auf der A40 kostet trotzdem Zeit.",
      "Rund um die Ruhr-Universität ziehen im April und Oktober viele Studierende um.",
    ],
  },
  {
    slug: "bonn",
    name: "Bonn",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 335.000",
    lat: 50.737,
    lon: 7.098,
    hinweise: [
      "In der Südstadt stehen viele Gründerzeithäuser, Parkraum ist dort knapp.",
      "Bei Umzügen über den Rhein die Brücken und den Berufsverkehr einplanen.",
      "Bei beruflichem Anlass können Umzugskosten steuerlich relevant sein.",
    ],
  },
  {
    slug: "braunschweig",
    name: "Braunschweig",
    bundesland: "NI",
    bundeslandName: "Niedersachsen",
    einwohner: "ca. 250.000",
    lat: 52.269,
    lon: 10.521,
    hinweise: [
      "Im Östlichen Ringgebiet stehen viele Altbauten mit Treppenhaus ohne Aufzug.",
      "A2 und A39 liegen nah und erleichtern Fernumzüge.",
      "Zum Semesterstart der TU sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "bremen",
    name: "Bremen",
    bundesland: "HB",
    bundeslandName: "Bremen",
    einwohner: "ca. 570.000",
    lat: 53.079,
    lon: 8.802,
    hinweise: [
      "Typische Altbremer Häuser sind schmal und haben oft steile Treppen.",
      "Im Schnoor und in Teilen des Viertels kommt ein großer LKW kaum durch.",
      "Nach Hamburg und Hannover führen direkte Autobahnen.",
    ],
  },
  {
    slug: "chemnitz",
    name: "Chemnitz",
    bundesland: "SN",
    bundeslandName: "Sachsen",
    einwohner: "ca. 245.000",
    lat: 50.828,
    lon: 12.921,
    hinweise: [
      "Auf dem Kaßberg stehen viele mehrstöckige Gründerzeithäuser.",
      "In Plattenbauten sind Treppenläufe oft eng. Maße großer Möbel vorher prüfen.",
      "A4 und A72 verbinden die Stadt mit Dresden, Leipzig und Erfurt.",
    ],
  },
  {
    slug: "darmstadt",
    name: "Darmstadt",
    bundesland: "HE",
    bundeslandName: "Hessen",
    einwohner: "ca. 165.000",
    lat: 49.873,
    lon: 8.651,
    hinweise: [
      "Im Martins- und Johannesviertel ist Parkraum knapp.",
      "Der Berufsverkehr Richtung Frankfurt kann Fahrzeiten verlängern.",
      "Zum Semesterstart sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "dortmund",
    name: "Dortmund",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 595.000",
    lat: 51.514,
    lon: 7.465,
    hinweise: [
      "Im Kreuzviertel und in Teilen der Nordstadt stehen viele Altbauten ohne Aufzug.",
      "An Heimspieltagen ist der Verkehr rund um das Stadion stark.",
      "Mehrere Autobahnen erleichtern Fernumzüge.",
    ],
  },
  {
    slug: "dresden",
    name: "Dresden",
    bundesland: "SN",
    bundeslandName: "Sachsen",
    einwohner: "ca. 565.000",
    lat: 51.050,
    lon: 13.737,
    hinweise: [
      "In der Neustadt gibt es viele Gründerzeithäuser und wenig freie Parkplätze.",
      "In Loschwitz und am Elbhang sind Straßen steil und schmal.",
      "Bei Umzügen über die Elbe die Brücken im Berufsverkehr einplanen.",
    ],
  },
  {
    slug: "duesseldorf",
    name: "Düsseldorf",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 630.000",
    lat: 51.228,
    lon: 6.774,
    hinweise: [
      "In Bilk, Flingern und Pempelfort ist Parkraum knapp.",
      "Bei Umzügen über den Rhein die Brücken im Berufsverkehr einplanen.",
      "Bei großen Messen sind Straßen und Hotels stärker belegt.",
    ],
  },
  {
    slug: "duisburg",
    name: "Duisburg",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 500.000",
    lat: 51.434,
    lon: 6.762,
    hinweise: [
      "Das Stadtgebiet zieht sich weit in Nord-Süd-Richtung. Geben Sie die echte Fahrstrecke ein.",
      "Rheinbrücken und Autobahnbaustellen können Umwege verursachen.",
      "Viele ältere Mehrfamilienhäuser haben keinen Aufzug.",
    ],
  },
  {
    slug: "erfurt",
    name: "Erfurt",
    bundesland: "TH",
    bundeslandName: "Thüringen",
    einwohner: "ca. 215.000",
    lat: 50.978,
    lon: 11.029,
    hinweise: [
      "In der Altstadt gibt es enge Gassen und eingeschränkte Zufahrten.",
      "A4 und A71 treffen sich bei Erfurt, das hilft bei Fernumzügen.",
      "In Gründerzeithäusern der Brühler- und Andreasvorstadt fehlt oft ein Aufzug.",
    ],
  },
  {
    slug: "essen",
    name: "Essen",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 575.000",
    lat: 51.456,
    lon: 7.012,
    hinweise: [
      "In Rüttenscheid und im Südviertel ist Parkraum knapp.",
      "Im Süden der Stadt gibt es Hanglagen Richtung Ruhr.",
      "Der Berufsverkehr auf A40 und A52 kann Fahrzeiten verlängern.",
    ],
  },
  {
    slug: "frankfurt",
    name: "Frankfurt am Main",
    bundesland: "HE",
    bundeslandName: "Hessen",
    einwohner: "ca. 770.000",
    lat: 50.110,
    lon: 8.682,
    hinweise: [
      "Im Nordend, in Bornheim und Sachsenhausen sind Straßen oft eng zugeparkt.",
      "In Wohnhochhäusern muss der Aufzug meist vorab reserviert werden.",
      "Bei großen Messen und zum Berufsverkehr mehr Fahrzeit einplanen.",
    ],
  },
  {
    slug: "freiburg",
    name: "Freiburg im Breisgau",
    bundesland: "BW",
    bundeslandName: "Baden-Württemberg",
    einwohner: "ca. 235.000",
    lat: 47.999,
    lon: 7.842,
    hinweise: [
      "Im Vauban sind viele Wohnstraßen autofrei oder nur kurz befahrbar.",
      "Die Altstadt ist überwiegend Fußgängerzone. Zufahrt vorab klären.",
      "Zum Semesterstart sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "gelsenkirchen",
    name: "Gelsenkirchen",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 265.000",
    lat: 51.518,
    lon: 7.086,
    hinweise: [
      "Viele Mehrfamilienhäuser haben keinen Aufzug.",
      "An Heimspieltagen ist der Verkehr rund um die Arena stark.",
      "A2, A40 und A42 erleichtern Umzüge in die Nachbarstädte.",
    ],
  },
  {
    slug: "goettingen",
    name: "Göttingen",
    bundesland: "NI",
    bundeslandName: "Niedersachsen",
    einwohner: "ca. 120.000",
    lat: 51.541,
    lon: 9.916,
    hinweise: [
      "Innerhalb des Walls sind viele Straßen schmal oder Fußgängerzone.",
      "Im April und Oktober ziehen viele Studierende um.",
      "Die A7 führt direkt an der Stadt vorbei.",
    ],
  },
  {
    slug: "halle-saale",
    name: "Halle (Saale)",
    bundesland: "ST",
    bundeslandName: "Sachsen-Anhalt",
    einwohner: "ca. 240.000",
    lat: 51.482,
    lon: 11.969,
    hinweise: [
      "Im Paulusviertel stehen viele Gründerzeithäuser, Parkraum ist dort knapp.",
      "In Halle-Neustadt gibt es Plattenbauten mit engen Treppenläufen.",
      "Leipzig liegt nah, viele Umzüge bleiben daher unter 50 Kilometern.",
    ],
  },
  {
    slug: "hamburg",
    name: "Hamburg",
    bundesland: "HH",
    bundeslandName: "Hamburg",
    einwohner: "ca. 1,9 Mio.",
    lat: 53.551,
    lon: 9.994,
    hinweise: [
      "In Eppendorf, Eimsbüttel und Ottensen gibt es viele Altbauten und wenig Parkraum.",
      "Elbtunnel und Elbbrücken sind häufig staugefährdet.",
      "Auch innerhalb der Stadt können 30 Kilometer zusammenkommen. Geben Sie die echte Fahrstrecke ein.",
    ],
  },
  {
    slug: "hannover",
    name: "Hannover",
    bundesland: "NI",
    bundeslandName: "Niedersachsen",
    einwohner: "ca. 535.000",
    lat: 52.375,
    lon: 9.732,
    hinweise: [
      "In Linden, in der List und in der Nordstadt ist Parkraum knapp.",
      "A2 und A7 kreuzen sich bei Hannover, das hilft bei Fernumzügen.",
      "Bei großen Messen mehr Fahrzeit einplanen.",
    ],
  },
  {
    slug: "heidelberg",
    name: "Heidelberg",
    bundesland: "BW",
    bundeslandName: "Baden-Württemberg",
    einwohner: "ca. 160.000",
    lat: 49.398,
    lon: 8.672,
    hinweise: [
      "Die Altstadt hat enge Gassen und beschränkte Zufahrten.",
      "In Hanglagen am Königstuhl und in Neuenheim sind Straßen steil und schmal.",
      "Zum Semesterstart sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "karlsruhe",
    name: "Karlsruhe",
    bundesland: "BW",
    bundeslandName: "Baden-Württemberg",
    einwohner: "ca. 310.000",
    lat: 49.007,
    lon: 8.404,
    hinweise: [
      "In der Süd- und Weststadt stehen viele Altbauten ohne Aufzug.",
      "Die A5 bindet die Stadt an Fernstrecken an.",
      "Zum Semesterstart am KIT sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "kassel",
    name: "Kassel",
    bundesland: "HE",
    bundeslandName: "Hessen",
    einwohner: "ca. 200.000",
    lat: 51.313,
    lon: 9.480,
    hinweise: [
      "In Bad Wilhelmshöhe und am Hang sind Zufahrten teils steil.",
      "A7, A44 und A49 treffen sich bei Kassel.",
      "Im Vorderen Westen stehen viele Gründerzeithäuser mit knappem Parkraum.",
    ],
  },
  {
    slug: "kiel",
    name: "Kiel",
    bundesland: "SH",
    bundeslandName: "Schleswig-Holstein",
    einwohner: "ca. 250.000",
    lat: 54.323,
    lon: 10.135,
    hinweise: [
      "Umzüge zwischen West- und Ostufer führen um die Förde herum. Geben Sie die echte Fahrstrecke ein.",
      "Durch die Lage im Norden sind Fernumzüge nach Süddeutschland besonders weit.",
      "Zur Kieler Woche im Juni ist die Innenstadt stärker belastet.",
    ],
  },
  {
    slug: "koeln",
    name: "Köln",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 1,1 Mio.",
    lat: 50.938,
    lon: 6.960,
    hinweise: [
      "In Ehrenfeld, Nippes und der Südstadt ist Parkraum knapp.",
      "Bei Umzügen über den Rhein die Brücken einplanen, teils gelten Beschränkungen für LKW.",
      "An den Karnevalstagen sind viele Straßen gesperrt.",
    ],
  },
  {
    slug: "krefeld",
    name: "Krefeld",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 230.000",
    lat: 51.339,
    lon: 6.585,
    hinweise: [
      "Innerhalb der vier Wälle stehen viele mehrstöckige Altbauten.",
      "A44 und A57 verbinden Krefeld mit Düsseldorf und dem Ruhrgebiet.",
      "Viele ältere Mehrfamilienhäuser haben keinen Aufzug.",
    ],
  },
  {
    slug: "leipzig",
    name: "Leipzig",
    bundesland: "SN",
    bundeslandName: "Sachsen",
    einwohner: "ca. 620.000",
    lat: 51.340,
    lon: 12.375,
    hinweise: [
      "In der Südvorstadt, in Plagwitz und Schleußig stehen viele Gründerzeithäuser mit hohen Etagen.",
      "A9 und A14 verbinden Leipzig mit Berlin, München und Dresden.",
      "In beliebten Vierteln ist Parkraum knapp. Halteverbot früh beantragen.",
    ],
  },
  {
    slug: "luebeck",
    name: "Lübeck",
    bundesland: "SH",
    bundeslandName: "Schleswig-Holstein",
    einwohner: "ca. 220.000",
    lat: 53.866,
    lon: 10.687,
    hinweise: [
      "Die Altstadtinsel ist UNESCO-Welterbe und hat viele enge Straßen und Gänge.",
      "Durch die Lage im Norden sind Fernumzüge nach Süddeutschland besonders weit.",
      "Bei Umzügen nach Travemünde die echte Fahrstrecke angeben.",
    ],
  },
  {
    slug: "magdeburg",
    name: "Magdeburg",
    bundesland: "ST",
    bundeslandName: "Sachsen-Anhalt",
    einwohner: "ca. 240.000",
    lat: 52.121,
    lon: 11.628,
    hinweise: [
      "In Stadtfeld und Sudenburg stehen viele Gründerzeithäuser ohne Aufzug.",
      "A2 und A14 kreuzen sich bei Magdeburg.",
      "Bei Umzügen über die Elbe die Brücken und Baustellen einplanen.",
    ],
  },
  {
    slug: "mainz",
    name: "Mainz",
    bundesland: "RP",
    bundeslandName: "Rheinland-Pfalz",
    einwohner: "ca. 220.000",
    lat: 49.993,
    lon: 8.247,
    hinweise: [
      "In der Altstadt gibt es enge Gassen und beschränkte Zufahrten.",
      "In der Neustadt ist Parkraum knapp.",
      "Bei Umzügen nach Wiesbaden die Rheinbrücken im Berufsverkehr einplanen.",
    ],
  },
  {
    slug: "mannheim",
    name: "Mannheim",
    bundesland: "BW",
    bundeslandName: "Baden-Württemberg",
    einwohner: "ca. 315.000",
    lat: 49.487,
    lon: 8.466,
    hinweise: [
      "In den Quadraten gibt es viele Einbahnstraßen und wenig Halteplätze.",
      "In der Schwetzingerstadt und Neckarstadt stehen viele Altbauten ohne Aufzug.",
      "Bei Umzügen nach Ludwigshafen die Rheinbrücken einplanen.",
    ],
  },
  {
    slug: "moenchengladbach",
    name: "Mönchengladbach",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 265.000",
    lat: 51.195,
    lon: 6.442,
    hinweise: [
      "Die Stadt hat zwei Zentren, Gladbach und Rheydt. Geben Sie die echte Fahrstrecke ein.",
      "An Heimspieltagen ist der Verkehr rund um das Stadion stark.",
      "A44, A52 und A61 erleichtern Fernumzüge.",
    ],
  },
  {
    slug: "muenchen",
    name: "München",
    bundesland: "BY",
    bundeslandName: "Bayern",
    einwohner: "ca. 1,5 Mio.",
    lat: 48.137,
    lon: 11.575,
    hinweise: [
      "In Schwabing, Haidhausen und Sendling ist Parkraum knapp.",
      "Zum Monatswechsel und in den Sommermonaten sind Termine schnell vergeben. Früh anfragen.",
      "Während des Oktoberfests ist der Verkehr rund um die Theresienwiese stark eingeschränkt.",
    ],
  },
  {
    slug: "muenster",
    name: "Münster",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 320.000",
    lat: 51.961,
    lon: 7.626,
    hinweise: [
      "In der Innenstadt gibt es viele Fahrradstraßen und eingeschränkte Zufahrten.",
      "Im April und Oktober ziehen viele Studierende um.",
      "A1 und A43 erleichtern Fernumzüge.",
    ],
  },
  {
    slug: "nuernberg",
    name: "Nürnberg",
    bundesland: "BY",
    bundeslandName: "Bayern",
    einwohner: "ca. 525.000",
    lat: 49.452,
    lon: 11.077,
    hinweise: [
      "In der Altstadt gibt es enge Gassen und Fußgängerzonen.",
      "In Gostenhof und der Südstadt stehen viele Altbauten ohne Aufzug.",
      "A3, A6 und A9 treffen sich bei Nürnberg.",
    ],
  },
  {
    slug: "oberhausen",
    name: "Oberhausen",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 210.000",
    lat: 51.496,
    lon: 6.864,
    hinweise: [
      "Viele ältere Mehrfamilienhäuser haben keinen Aufzug.",
      "A2, A3, A40 und A42 liegen nah, zu Stoßzeiten aber oft voll.",
      "Wege nach Duisburg, Essen und Mülheim sind kurz.",
    ],
  },
  {
    slug: "oldenburg",
    name: "Oldenburg",
    bundesland: "NI",
    bundeslandName: "Niedersachsen",
    einwohner: "ca. 175.000",
    lat: 53.144,
    lon: 8.214,
    hinweise: [
      "Viele Einfamilienhäuser lassen sich gut anfahren, haben aber oft mehr Keller- und Gartengut.",
      "A28 und A29 verbinden die Stadt mit Bremen und Wilhelmshaven.",
      "Zum Semesterstart sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "osnabrueck",
    name: "Osnabrück",
    bundesland: "NI",
    bundeslandName: "Niedersachsen",
    einwohner: "ca. 165.000",
    lat: 52.279,
    lon: 8.047,
    hinweise: [
      "In der Altstadt gibt es enge Gassen und beschränkte Zufahrten.",
      "A1, A30 und A33 erleichtern Fernumzüge.",
      "Zum Semesterstart sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "potsdam",
    name: "Potsdam",
    bundesland: "BB",
    bundeslandName: "Brandenburg",
    einwohner: "ca. 185.000",
    lat: 52.391,
    lon: 13.065,
    hinweise: [
      "Im Holländischen Viertel und in der Innenstadt ist Parkraum knapp.",
      "Bei Umzügen nach Berlin den Berufsverkehr auf der A115 einplanen.",
      "Über die Havel führen nur wenige Brücken, im Berufsverkehr staut es sich dort.",
    ],
  },
  {
    slug: "regensburg",
    name: "Regensburg",
    bundesland: "BY",
    bundeslandName: "Bayern",
    einwohner: "ca. 155.000",
    lat: 49.013,
    lon: 12.102,
    hinweise: [
      "Die Altstadt ist UNESCO-Welterbe und hat viele enge Gassen mit beschränkter Zufahrt.",
      "A3 und A93 kreuzen sich bei Regensburg.",
      "Zum Semesterstart sind Transporter stärker gefragt.",
    ],
  },
  {
    slug: "rostock",
    name: "Rostock",
    bundesland: "MV",
    bundeslandName: "Mecklenburg-Vorpommern",
    einwohner: "ca. 210.000",
    lat: 54.092,
    lon: 12.099,
    hinweise: [
      "In der Kröpeliner-Tor-Vorstadt stehen viele Altbauten, Parkraum ist dort knapp.",
      "In Lütten Klein und Evershagen gibt es Plattenbauten, teils ohne Aufzug.",
      "Durch die Lage im Norden sind Fernumzüge nach Süddeutschland besonders weit.",
    ],
  },
  {
    slug: "saarbruecken",
    name: "Saarbrücken",
    bundesland: "SL",
    bundeslandName: "Saarland",
    einwohner: "ca. 180.000",
    lat: 49.234,
    lon: 6.996,
    hinweise: [
      "Einige Stadtteile liegen am Hang. Zufahrt und Treppen vorab prüfen.",
      "Bei Umzügen nach Frankreich oder Luxemburg klären, ob die Firma grenzüberschreitend fährt.",
      "Im Nauwieser Viertel ist Parkraum knapp.",
    ],
  },
  {
    slug: "stuttgart",
    name: "Stuttgart",
    bundesland: "BW",
    bundeslandName: "Baden-Württemberg",
    einwohner: "ca. 630.000",
    lat: 48.776,
    lon: 9.183,
    hinweise: [
      "In Halbhöhenlagen sind Straßen steil und schmal. Manche Häuser sind nur über Treppen erreichbar.",
      "Im Westen und Süden ist Parkraum besonders knapp.",
      "Der Berufsverkehr im Kessel und auf der A8 kann Fahrzeiten verlängern.",
    ],
  },
  {
    slug: "wiesbaden",
    name: "Wiesbaden",
    bundesland: "HE",
    bundeslandName: "Hessen",
    einwohner: "ca. 285.000",
    lat: 50.083,
    lon: 8.240,
    hinweise: [
      "Im Rheingauviertel und Westend stehen viele mehrstöckige Altbauten.",
      "Am Neroberg und in Sonnenberg gibt es steile Zufahrten.",
      "Bei Umzügen nach Mainz die Rheinbrücken im Berufsverkehr einplanen.",
    ],
  },
  {
    slug: "wolfsburg",
    name: "Wolfsburg",
    bundesland: "NI",
    bundeslandName: "Niedersachsen",
    einwohner: "ca. 125.000",
    lat: 52.423,
    lon: 10.787,
    hinweise: [
      "Zum Schichtwechsel im Werk ist der Verkehr stark. Den Umzug besser außerhalb planen.",
      "Über die A39 und A2 geht es nach Braunschweig, Hannover und Berlin.",
      "Bei beruflichem Anlass können Umzugskosten steuerlich relevant sein.",
    ],
  },
  {
    slug: "wuppertal",
    name: "Wuppertal",
    bundesland: "NW",
    bundeslandName: "Nordrhein-Westfalen",
    einwohner: "ca. 360.000",
    lat: 51.256,
    lon: 7.151,
    hinweise: [
      "Viele Straßen sind steil, manche Häuser nur über Treppen erreichbar.",
      "In Elberfeld und Barmen stehen viele Gründerzeithäuser ohne Aufzug.",
      "A46 und A1 sind zu Stoßzeiten oft voll.",
    ],
  },
  {
    slug: "wuerzburg",
    name: "Würzburg",
    bundesland: "BY",
    bundeslandName: "Bayern",
    einwohner: "ca. 130.000",
    lat: 49.792,
    lon: 9.953,
    hinweise: [
      "In der Altstadt gibt es enge Gassen und beschränkte Zufahrten.",
      "In den Hanglagen rund um die Stadt sind Straßen teils steil.",
      "A3 und A7 kreuzen sich bei Würzburg.",
    ],
  },
];

export function getCityBySlug(slug: string): CityData | undefined {
  return CITIES.find((c) => c.slug === slug);
}

export function getAllCitySlugs(): string[] {
  return CITIES.map((c) => c.slug);
}

/** Straßen sind im Mittel rund ein Viertel länger als die Luftlinie. */
const ROAD_FACTOR = 1.25;

type Coordinates = Pick<CityData, "lat" | "lon">;

/** Geschätzte Fahrstrecke in km, auf 10 km gerundet. */
export function estimateRoadKm(a: Coordinates, b: Coordinates): number {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  const airKm = 2 * 6371 * Math.asin(Math.sqrt(h));
  return Math.round((airKm * ROAD_FACTOR) / 10) * 10;
}

export function nearestCities(city: CityData, count: number): CityData[] {
  return CITIES.filter((c) => c.slug !== city.slug)
    .sort((a, b) => estimateRoadKm(city, a) - estimateRoadKm(city, b) || a.name.localeCompare(b.name))
    .slice(0, count);
}

const ROUTE_TARGETS = ["berlin", "hamburg", "muenchen", "koeln", "frankfurt", "stuttgart"];

/** Beispielstrecken in andere Großstädte, sortiert nach Entfernung. Nahbereich ausgenommen. */
export function exampleRoutes(city: CityData): { target: CityData; km: number }[] {
  return ROUTE_TARGETS.map((slug) => getCityBySlug(slug))
    .filter((t): t is CityData => !!t && t.slug !== city.slug)
    .map((target) => ({ target, km: estimateRoadKm(city, target) }))
    .filter((r) => r.km > 50)
    .sort((a, b) => a.km - b.km);
}
