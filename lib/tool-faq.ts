import { HOME_SIZES, priceFor } from "./price-table";

const EIGHTY = { ...HOME_SIZES[2], flaeche: 80 };

export const KARTONRECHNER_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wie viele Umzugskartons brauche ich für eine 3-Zimmer-Wohnung?",
    answer:
      "Rechnen Sie mit etwa 50 bis 75 Umzugskartons. Ohne Keller und mit wenigen Büchern reicht oft der untere Wert, bei einem vollen Haushalt mit Kindern eher der obere.",
  },
  {
    question: "Wie viele Umzugskartons brauche ich für eine 2-Zimmer-Wohnung?",
    answer:
      "Für 2 Zimmer sind etwa 35 bis 55 Umzugskartons üblich. Für ein WG-Zimmer oder ein kleines Studio genügen meist 10 bis 20.",
  },
  {
    question: "Wie schwer darf ein Umzugskarton sein?",
    answer:
      "Mehr als 15 bis 20 kg sollte ein gepackter Karton nicht wiegen. Packen Sie Bücher deshalb in kleine Kartons und füllen Sie große nur mit leichten Dingen.",
  },
  {
    question: "Wie genau ist der Kartonrechner?",
    answer:
      "Der Rechner liefert einen praxistauglichen Richtwert aus Packzonen, Haushaltsprofil, schweren Inhalten, Kleidung und Stauraum. Er ersetzt keine Inventarliste, hilft aber beim Einkauf und plant eine Reserve automatisch mit ein.",
  },
  {
    question: "Warum unterscheidet der Rechner schwere und leichte Inhalte?",
    answer:
      "Schwere Inhalte wie Bücher, Akten, Werkzeug oder Geschirr sollten nicht in große Kartons gepackt werden. Mehr kleine Kartons sind beim Tragen meist sicherer und verhindern, dass einzelne Kisten zu schwer werden.",
  },
  {
    question: "Warum wird eine Reserve eingerechnet?",
    answer:
      "Beim Packen tauchen fast immer zusätzliche Dinge aus Bad, Flur, Schubladen, Keller oder Abstellraum auf. Eine Reserve von rund 10 bis 15 Prozent verhindert, dass kurz vor dem Umzug Kartons fehlen.",
  },
];

export const LKW_RECHNER_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wie groß muss der Umzugswagen sein?",
    answer:
      "Als Richtwert gelten rund 11 m³ für 1 Zimmer, 23 m³ für 2 Zimmer, 34 m³ für 3 Zimmer und 48 m³ für 4 Zimmer. Volle Keller, Garagen und große Schränke brauchen zusätzlichen Platz.",
  },
  {
    question: "Reicht ein Transporter für meinen Umzug?",
    answer: "Für ein WG-Zimmer oder eine kleine 1-Zimmer-Wohnung meist ja. Ein 3,5-Tonner fasst je nach Aufbau etwa 10 bis 20 m³. Bei 2 Zimmern sind oft zwei Fahrten nötig, bei 3 Zimmern (rund 34 m³) lohnt sich ein größerer LKW oder eine Firma. Achten Sie auch auf die Nutzlast.",
  },
  {
    question: "Was ist besser: größerer LKW oder mehrere Fahrten?",
    answer:
      "Das hängt von Strecke, Zeitbudget und Führerschein ab. Bei kurzen Strecken können zwei Fahrten wirtschaftlich sein, bei Fernumzügen ist eine größere Ladekapazität meist effizienter.",
  },
  {
    question: "Welche Führerscheinklasse brauche ich?",
    answer: "Klasse B gilt bis 3,5 Tonnen zulässige Gesamtmasse. Für 7,5-Tonner brauchen Sie C1 oder den alten Führerschein der Klasse 3, für 12-Tonner Klasse C.",
  },
];

export const HAUSTIERE_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wie lange braucht eine Katze, um sich nach dem Umzug einzugewöhnen?",
    answer:
      "Die meisten Katzen benötigen zwei bis vier Wochen, um die neue Wohnung vollständig als Heimat zu akzeptieren. In dieser Zeit sollten Freigänger drinnen bleiben. Bekannte Möbel, vertraute Gerüche und gleichbleibende Fütterungszeiten beschleunigen die Eingewöhnung deutlich.",
  },
  {
    question: "Darf ich meinen Hund im Umzugstransporter mitnehmen?",
    answer:
      "Grundsätzlich ja, aber der Hund muss gesichert sein und ausreichend Frischluftzufuhr haben. Besser ist es, den Hund im privaten PKW mitzunehmen oder ihn für den Umzugstag bei Freunden oder in einer Tierpension unterzubringen. Dort ist er dem Trubel nicht ausgesetzt.",
  },
  {
    question: "Was muss ich beim Transport eines Aquariums beachten?",
    answer:
      "Fische 24 Stunden vor dem Umzug nicht füttern, um die Wasserqualität zu stabilisieren. Für den Transport Styroporboxen oder Fischtransportbeutel mit Sauerstoff nutzen. Temperaturschwankungen von mehr als 2 bis 3 Grad sind für viele Fischarten kritisch. Das Filterwasser nicht komplett tauschen, da die Bakterienkulturen im Filter wichtig für das biologische Gleichgewicht sind.",
  },
  {
    question: "Wann sollte ich den Tierarzt wegen des Umzugs aufsuchen?",
    answer:
      "Am besten zwei bis vier Wochen vorher: Impfpass prüfen, Microchip kontrollieren und die neue Adresse eintragen lassen. Bei sehr ängstlichen Tieren kann der Tierarzt Beruhigungsmittel für den Umzugstag empfehlen. Nach dem Umzug sollte auch ein neuer Tierarzt in der Nähe recherchiert werden.",
  },
  {
    question: "Wie gewöhne ich mein Tier an die Transportbox?",
    answer:
      "Die Box zwei bis vier Wochen vor dem Umzug offen im Wohnbereich aufstellen und mit einer vertrauten Decke ausstatten. So lernt das Tier die Box als normalen Gegenstand kennen und verbindet sie nicht ausschließlich mit Stress oder dem Tierarzt.",
  },
  {
    question: "Kann der Umzugsstress mein Tier krank machen?",
    answer:
      "Anhaltender Stress kann tatsächlich körperliche Auswirkungen haben, besonders bei Katzen. Typische Stresssignale sind Futterverweigerung, übermäßiges Verstecken oder Verdauungsprobleme. Legen sich diese Symptome nach einer bis zwei Wochen nicht, ist ein Tierarztbesuch sinnvoll.",
  },
];

export const SELBST_VS_PROFI_FAQS: { question: string; answer: string }[] = [
  {
    "question": "Was kostet ein Selbstumzug?",
    "answer": "Das hängt von Ihren konkreten Miet-, Material- und Helferkosten ab. Erfassen Sie alle Miettage, gefahrenen Kilometer und Zusatzkosten. Unser Kostenvergleich summiert Ihre eigenen Beträge; er setzt keine pauschalen Marktpreise voraus."
  },
  {
    "question": "Ab wann lohnt sich eine Umzugsfirma?",
    "answer": "Es gibt keine allgemeine Zimmer- oder Kilometergrenze. Vergleichen Sie Angebote für Ihren Leistungsumfang und prüfen Sie daneben Zeit, Helfer, Zugänge und schwere Gegenstände."
  },
  {
    "question": "Sind bei einer Umzugsfirma alle Schäden versichert?",
    "answer": "Das sollten Sie nicht voraussetzen. Gesetzliche Haftung hat Grenzen und mögliche Ausschlüsse. Lassen Sie sich Haftungsumfang und eine gegebenenfalls zusätzliche Transportversicherung vor dem Auftrag erklären."
  },
  {
    "question": "Kann ich einen Teil selbst übernehmen?",
    "answer": "Ja, wenn dies mit der Firma vereinbart ist. Lassen Sie sich Varianten mit und ohne Eigenleistung anbieten und klären Sie Verpackungsanforderungen und Zuständigkeiten schriftlich."
  },
  {
    "question": "Wie viele Helfer brauche ich?",
    "answer": "Planen Sie nach tatsächlichem Inventar, Tragewegen, Zeitfenster und den Möglichkeiten Ihrer Helfer. Eine pauschale Anzahl allein nach Zimmern reicht dafür nicht."
  }
];

export const UMMELDEN_FAQS: { question: string; answer: string }[] = [
  {
    "question": "Was brauche ich zum Ummelden?",
    "answer": "Personalausweis oder Reisepass und die Wohnungsgeberbestätigung. Je nach Fall verlangt die Meldebehörde weitere Unterlagen, zum Beispiel Urkunden bei Familien. Der Mietvertrag ersetzt die Wohnungsgeberbestätigung nicht."
  },
  {
    "question": "Welche Frist gilt nach dem Einzug?",
    "answer": "Regulär müssen Sie sich innerhalb von zwei Wochen nach dem Einzug anmelden. § 17 Absatz 1 BMG gilt bundesweit; eine allgemeine Sieben-Tage-Frist nach Bundesland gibt es dort nicht."
  },
  {
    "question": "Was mache ich ohne Wohnungsgeberbestätigung?",
    "answer": "Fehlt die Bestätigung oder wird sie verweigert, teilen Sie dies der Meldebehörde unverzüglich mit. Das schreibt § 19 Absatz 2 BMG vor. Klären Sie mit der Behörde das weitere Vorgehen."
  },
  {
    "question": "Kann ich mich online ummelden?",
    "answer": "Prüfen Sie auf wohnsitzanmeldung.gov.de die Verfügbarkeit für Ihren Wohnort und die aktuellen persönlichen und technischen Voraussetzungen. Der Dienst ist für die Anmeldung einer Haupt- oder alleinigen Wohnung nach einem Umzug innerhalb Deutschlands vorgesehen."
  },
  {
    "question": "Muss ich mein Kennzeichen beim Umzug wechseln?",
    "answer": "Bei einem Wechsel des Zulassungsbezirks können Sie das bisherige Kennzeichen weiterführen. Die Adressänderung und die Änderung der Zulassungsbescheinigung Teil I bleiben erforderlich. Auch ein Umzug innerhalb desselben Bezirks muss für ein zugelassenes Fahrzeug gemeldet werden."
  },
  {
    "question": "Wer wird durch die Anmeldung automatisch informiert?",
    "answer": "Gehen Sie nicht davon aus, dass sämtliche Vertragspartner informiert werden. Prüfen Sie Ihre eigene Liste von Arbeitgeber, Banken, Versicherungen, Versorgern und weiteren Stellen."
  }
];

export const HALTEVERBOT_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wo beantrage ich ein Halteverbot für den Umzug?",
    answer:
      "Der Antrag wird beim zuständigen Straßenverkehrsamt oder Ordnungsamt der Stadt oder Gemeinde gestellt, in der die Halteverbotszone eingerichtet werden soll. Das gilt für beide Adressen: alte und neue Wohnung. Manche Kommunen bieten Online-Formulare an, andere verlangen den persönlichen Gang oder eine schriftliche Anfrage.",
  },
  {
    question: "Wie früh muss ich das Halteverbot beantragen?",
    answer: "Rechnen Sie mit mindestens zwei Wochen, in Großstädten besser mit drei bis vier. Die Behörde braucht Bearbeitungszeit, und die Schilder müssen mehrere Tage vorher stehen. Die genaue Frist nennt Ihre Straßenverkehrsbehörde.",
  },
  {
    question: "Was kostet ein temporäres Halteverbot?",
    answer: "Mit einem Dienstleister, der Antrag und Schilder übernimmt, sind 80 bis 200 Euro je Adresse üblich. Wer selbst beantragt, zahlt die Gebühr der Behörde und die Leihschilder. Beides ist je nach Ort verschieden.",
  },
  {
    question: "Wie viel Platz brauche ich für den Umzugs-LKW?",
    answer: "Rechnen Sie Fahrzeuglänge plus Platz zum Laden: rund 10 Meter für einen Transporter, 12 bis 15 Meter für einen 7,5- bis 12-Tonner. Mit Anhänger entsprechend mehr. Fragen Sie Ihre Umzugsfirma nach der Länge.",
  },
  {
    question: "Was passiert, wenn jemand trotzdem in der Halteverbotszone parkt?",
    answer: "Rufen Sie das Ordnungsamt oder die Polizei. Nur sie dürfen ein Abschleppen von der öffentlichen Straße veranlassen. Halten Sie Genehmigung und Aufstellprotokoll mit den notierten Kennzeichen bereit. Damit der Halter zahlt, müssen die Schilder in der Regel mindestens drei volle Tage vorher gestanden haben.",
  },
  {
    question: "Brauche ich das Halteverbot an beiden Adressen?",
    answer:
      "Idealerweise ja. An der alten Adresse, um den LKW zum Einladen direkt vor der Haustür zu parken, und an der neuen Adresse für das Ausladen. Wer nur an einer Adresse eine Zone beantragt, muss oft mit längeren Trageabständen rechnen. Das kostet Zeit und Kraft.",
  },
];

export const SONDERURLAUB_FAQS: { question: string; answer: string }[] = [
  {
    question: "Habe ich beim Umzug gesetzlichen Anspruch auf Sonderurlaub?",
    answer: "Nein, für private Umzüge gibt es keinen allgemeinen gesetzlichen Anspruch. Er kann sich aus Arbeitsvertrag, Betriebsvereinbarung oder Tarifvertrag ergeben. Fragen Sie sonst nach einer freiwilligen Freistellung.",
  },
  {
    question: "Was regeln Tarifverträge beim Thema Sonderurlaub?",
    answer: "Das ist je nach Tarifvertrag verschieden. Im öffentlichen Dienst gibt § 29 TVöD einen bezahlten Arbeitstag nur bei einem Umzug aus dienstlichem oder betrieblichem Grund an einen anderen Ort. Ein privater Umzug zählt dort nicht. Andere Tarifverträge können großzügiger sein.",
  },
  {
    question: "Wie beantrage ich Sonderurlaub für den Umzug?",
    answer:
      "Rechtzeitig beim direkten Vorgesetzten oder der Personalabteilung anfragen, schriftlich, damit es dokumentiert ist. Einige Arbeitgeber verlangen einen Nachweis über den tatsächlichen Umzug (z. B. Ummeldebescheinigung, Mietvertrag). Wer keinen Anspruch auf Sonderurlaub hat, kann regulären Urlaub nehmen oder, wenn der Arbeitgeber zustimmt, einen unbezahlten freien Tag.",
  },
  {
    question: "Gilt Sonderurlaub auch für die Begleitung eines Familienangehörigen beim Umzug?",
    answer:
      "Das hängt vom jeweiligen Tarifvertrag oder Arbeitsvertrag ab. Viele Regelungen beziehen sich nur auf den eigenen Umzug. Hilfe beim Umzug von Eltern, Kindern oder anderen Verwandten ist in der Regel nicht erfasst. Hier bleibt nur regulärer Urlaub oder eine individuelle Vereinbarung mit dem Arbeitgeber.",
  },
  {
    question: "Kann der Arbeitgeber den Sonderurlaub verweigern?",
    answer: "Besteht ein Anspruch aus Vertrag oder Tarif, darf er ihn nicht ohne Grund ablehnen. Ohne Anspruch entscheidet der Arbeitgeber. Eine frühe Anfrage hilft.",
  },
  {
    question: "Was ist der Unterschied zwischen Sonderurlaub und Urlaub?",
    answer:
      "Sonderurlaub wird zusätzlich zum regulären Jahresurlaub gewährt und verringert diesen nicht. Er ist in der Regel bezahlt. Regulärer Urlaub zählt dagegen auf das Jahreskontingent. Wer keinen Sonderurlaubsanspruch hat, muss also seinen regulären Urlaub nutzen oder mit dem Arbeitgeber eine unbezahlte Freistellung vereinbaren.",
  },
];

export const STUDENTENUMZUG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Was kostet ein Studentenumzug durchschnittlich?",
    answer: "In Eigenregie mit gemietetem Transporter und Freunden sind je nach Strecke 100 bis 400 Euro ein grober Rahmen. Eine Firma verlangt für ein Zimmer in der Nähe meist ab etwa 400 Euro. Bei weiten Strecken und flexiblem Termin lohnt sich eine Beiladung.",
  },
  {
    question: "Muss ich mich beim BAföG-Amt extra ummelden?",
    answer:
      "Ja, und das wird häufig vergessen. Die Ummeldung beim Einwohnermeldeamt informiert das BAföG-Amt nicht automatisch. Wer BAföG bezieht, muss die Adressänderung separat beim zuständigen Amt melden, sonst kann es zu Problemen mit der Auszahlung kommen. Das gilt auch bei einem Wechsel in eine andere Stadt, bei der sich das zuständige Amt ändern kann.",
  },
  {
    question: "Kann ich als Student Wohngeld beantragen?",
    answer:
      "Nur unter bestimmten Bedingungen. Studenten haben in der Regel keinen Anspruch auf Wohngeld, solange sie BAföG-berechtigt sind, auch wenn sie selbst keinen Antrag gestellt haben. Ausnahmen gelten, wenn das BAföG ausschließlich als Darlehen gewährt wird oder wenn in der WG Mitbewohner leben, die selbst nicht BAföG-berechtigt sind. Im Zweifelsfall lohnt eine Beratung beim Studierendenwerk.",
  },
  {
    question: "Reicht ein Transporter für einen Studentenumzug?",
    answer: "Meistens ja. Ein WG-Zimmer passt fast immer in einen Transporter mit 10 bis 15 m³. Wer nur Kleidung, Technik und Bücher mitnimmt, kommt oft mit einem Kombi oder Anhänger aus.",
  },
  {
    question: "Wo bekomme ich günstig Umzugskartons?",
    answer:
      "Schwarzes Brett und Aushänge an der Universität sind die erste Anlaufstelle. Dort werden Kartons nach Umzügen oft kostenlos abgegeben. Auch Kleinanzeigenportale und lokale Facebook-Gruppen sind ergiebig. Supermärkte und Getränkemärkte geben stabile Kartons oft gratis ab. Wer auf Nummer sicher gehen will, kauft oder mietet neue Kartons. Für einen kleinen Haushalt sind 20 bis 30 Stück ausreichend.",
  },
  {
    question: "Was brauche ich wirklich für die erste eigene Wohnung?",
    answer:
      "Zuerst das Unverzichtbare: Matratze, Bettzeug, ein Topf, eine Pfanne, Besteck und Teller, Handtücher, Duschvorhang, Putzmittel. Den Rest kann man in den ersten Wochen in Ruhe nachkaufen. Wer ein WG-Zimmer bezieht, ist oft bereits mit Küche und manchmal auch Möbeln versorgt. Für die Erstausstattung einer leeren Wohnung gilt: gebrauchte Möbel sind nicht nur günstiger, sondern oft stabiler als billige Neuware.",
  },
];

export const SENIORENUMZUG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wann sollte man mit der Planung eines Seniorenumzugs beginnen?",
    answer:
      "Mindestens drei bis sechs Monate im Voraus. Anders als bei jüngeren Menschen sind Seniorenumzüge oft mit mehr Entscheidungen verbunden: Wohnform, Ausstattung, Barrierefreiheit und das Aussortieren von altem Hausrat. Wer ausreichend Zeit einplant, vermeidet Zeitdruck und kann die Entscheidungen in Ruhe treffen.",
  },
  {
    question: "Worauf achte ich bei der neuen Wohnung auf Barrierefreiheit?",
    answer:
      "Wichtige Punkte: ebener Zugang ohne Stufen, Aufzug im Gebäude (oder Erdgeschosslage), bodengleiche Dusche, Haltegriffe im Bad, breite Türen (mindestens 80 cm für Rollator), rutschfeste Böden. Vor der Entscheidung sollte die Wohnung persönlich besichtigt werden. Fotos zeigen Barrieren oft nicht zuverlässig.",
  },
  {
    question: "Wie gehe ich mit dem Aussortieren um, wenn ich Jahrzehnte angesammelt habe?",
    answer:
      "Am besten früh anfangen und in kleinen Schritten vorgehen, nicht alles auf einmal. Familienmitglieder einbeziehen, damit Lieblingsstücke an die nächste Generation weitergegeben werden können. Was niemand möchte, kann gespendet, verschenkt oder über Kleinanzeigen verkauft werden. Das Ziel ist kein steriles Ergebnis, sondern ein übersichtlicheres Zuhause ohne Stolperquellen.",
  },
  {
    question: "Sollten Senioren eine Umzugsfirma beauftragen?",
    answer:
      "In den meisten Fällen ja. Schwere Möbel und Kisten selbst zu schleppen birgt ein reales Verletzungsrisiko. Professionelle Umzugsunternehmen tragen nicht nur das Gewicht, sondern bauen auch Möbel ab und auf. Wer auf das Budget achtet, kann zumindest das Tragen der schweren Teile auslagern und das Einpacken selbst oder mit Familienhilfe erledigen.",
  },
  {
    question: "Gibt es finanzielle Unterstützung für einen Seniorenumzug?",
    answer: "Unter bestimmten Voraussetzungen. Bei einem Pflegegrad kann die Pflegekasse einen Umzug in eine besser geeignete Wohnung als wohnumfeldverbessernde Maßnahme mit bis zu 4.180 Euro bezuschussen. Bei geringem Einkommen kommt das Sozialamt infrage. Stellen Sie den Antrag, bevor Sie eine Firma beauftragen.",
  },
  {
    question: "Wie unterstütze ich ältere Eltern beim Umzug am besten?",
    answer:
      "Nicht alles übernehmen. Selbstbestimmung ist wichtig. Besser: gemeinsam planen, Entscheidungen nicht abnehmen sondern begleiten. Am Umzugstag selbst für Rückzugsmöglichkeit sorgen, damit die Person nicht mitten im Chaos stehen muss. Nach dem Umzug Zeit mitbringen, um die neue Umgebung gemeinsam zu erkunden und beim Einrichten zu helfen.",
  },
];

export const FIRMENUMZUG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wie weit im Voraus sollte ein Firmenumzug geplant werden?",
    answer:
      "Mindestens sechs Monate, besser zwölf. Bei größeren Unternehmen oder komplexer IT-Infrastruktur sind auch 18 Monate realistisch. Der Grund: Gewerbemietverträge haben oft sechs Monate Kündigungsfrist, IT-Umzüge müssen geplant und getestet werden, und Mitarbeiter brauchen ausreichend Vorlaufzeit zur eigenen Planung.",
  },
  {
    question: "Was ist beim Gewerbe-Mietvertrag zu beachten?",
    answer: "Ein befristeter Vertrag endet zum vereinbarten Termin und lässt sich vorher meist nicht ordentlich kündigen. Bei unbefristeten Verträgen über Geschäftsräume gilt ohne andere Vereinbarung § 580a BGB: Kündigung bis zum dritten Werktag eines Quartals zum Ende des nächsten Quartals. Prüfen Sie auch Rückbaupflichten.",
  },
  {
    question: "Wie informiere ich Kunden und Lieferanten über den Firmenumzug?",
    answer:
      "Per E-Mail-Rundschreiben, angepasster Signatur, Hinweis auf der Website und bei langen Geschäftsbeziehungen auch persönlich. Das Impressum und alle Geschäftsunterlagen müssen die neue Adresse enthalten. Außerdem: Gewerbeamt, Finanzamt, Krankenkassen, Berufsgenossenschaft und alle Banken informieren.",
  },
  {
    question: "Was passiert mit der IT beim Firmenumzug?",
    answer:
      "IT ist oft der kritischste Punkt. Internetzugang an der neuen Adresse muss rechtzeitig bestellt werden. Vorlaufzeiten von sechs bis acht Wochen sind je nach Anbieter normal. Server, Workstations und Netzwerkinfrastruktur sollten von Fachleuten transportiert und neu aufgesetzt werden. Am Umzugstag selbst ist ein dediziertes IT-Team oder ein externer Dienstleister sinnvoll.",
  },
  {
    question: "Muss das Gewerbe beim Umzug umgemeldet werden?",
    answer: "Ja. Innerhalb derselben Gemeinde melden Sie das Gewerbe um. Beim Wechsel in eine andere Gemeinde melden Sie es dort neu an und klären die Abmeldung am alten Ort. Informieren Sie außerdem das Finanzamt, bei Eintragung das Handelsregister und die Berufsgenossenschaft. Die Steuernummer kann sich ändern.",
  },
  {
    question: "Wie binde ich Mitarbeiter in die Umzugsplanung ein?",
    answer:
      "So früh wie möglich informieren. Gerüchte entstehen schnell und verunsichern. Klare Kommunikation über Termin, neue Adresse und Erreichbarkeit per ÖPNV ist essenziell. Mitarbeiter, die auf ihren eigenen Weg zur Arbeit angewiesen sind, brauchen Zeit, um Anfahrtswege zu planen. Wer den Umzug im Team kommuniziert und bei der Planung einbezieht, reduziert Widerstand und Unsicherheit.",
  },
];

export const TEILUMZUG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Was ist ein Teilumzug?",
    answer:
      "Ein Teilumzug bezeichnet den Transport eines Teils des Hausrats, nicht des gesamten Inventars. Typische Szenarien: Auszug aus einer WG mit nur einem Zimmer voller Sachen, Umzug eines einzelnen Möbelstücks oder einer bestimmten Warenmenge, oder schrittweiser Umzug über mehrere Fahrten. Auch der Transport von Möbeln in ein Lager oder zu Familienangehörigen zählt als Teilumzug.",
  },
  {
    question: "Wann lohnt sich eine Beiladung?",
    answer:
      "Beiladung bedeutet: das eigene Umzugsgut fährt im LKW eines anderen Kunden mit, der in die gleiche Richtung fährt. Das lohnt sich, wenn man wenig Gepäck hat, beim Termin flexibel ist und nicht in Eile umziehen muss. Je nach Menge und Strecke liegen die Kosten oft bei 150 bis 500 Euro. Rechnen Sie mit mehreren Wochen Vorlauf.",
  },
  {
    question: "Brauche ich für einen Teilumzug eine Umzugsfirma?",
    answer:
      "Nicht zwingend. Ein Transporter, den man selbst fährt, reicht für kleine Mengen oft aus. Wer schwere Einzelmöbel wie ein Sofa, einen Kleiderschrank oder ein Bett transportieren muss, ist mit mindestens zwei kräftigen Personen gut beraten oder beauftragt eine Firma nur für den Transport der schweren Teile.",
  },
  {
    question: "Wie plane ich den Platzbedarf für einen Teilumzug?",
    answer:
      "Als Faustregel: ein WG-Zimmer mit Möbeln entspricht ca. 8 bis 15 m³ Ladevolumen. Ein Transporter der gängigen Mietklasse fasst 10 bis 15 m³. Wer nur Kartons transportiert, kommt mit weniger aus. Im Zweifel ein Volumen-Schätztool nutzen oder die Ladung vor dem Transport grob auflisten und mit den Fahrzeugdaten vergleichen.",
  },
  {
    question: "Was kostet ein Teilumzug?",
    answer: "Ein Transporter kostet ab etwa 40 bis 80 Euro am Tag plus Kilometer und Kraftstoff. Eine Beiladung liegt je nach Menge und Strecke oft bei 150 bis 500 Euro. Firmen rechnen für zwei Helfer mit LKW meist 60 bis 90 Euro je Stunde, häufig mit einer Mindestbuchung.",
  },
];

export const LKW_MIETEN_FAQS: { question: string; answer: string }[] = [
  {
    question: "Welchen Führerschein brauche ich für einen Umzugstransporter?",
    answer: "Klasse B reicht bis 3,5 Tonnen zulässige Gesamtmasse. Darin steckt das Gewicht von Fahrzeug, Ladung und Insassen, deshalb sind Transporter schnell überladen. Mit dem alten Führerschein der Klasse 3 oder mit C1 dürfen Sie 7,5-Tonner fahren.",
  },
  {
    question: "Welche Transportergröße brauche ich für meinen Umzug?",
    answer: "Als Orientierung: etwa 11 m³ für 1 Zimmer, 23 bis 25 m³ für 2 Zimmer und 34 m³ für 3 Zimmer. Ein 3,5-Tonner fasst je nach Aufbau etwa 10 bis 20 m³. Ab 2 Zimmern planen Sie also mehrere Fahrten oder einen größeren LKW ein.",
  },
  {
    question: "Lohnt sich eine Ladebordwand?",
    answer: "Bei Waschmaschine, Kühlschrank und schweren Möbeln ja. Die Ladebordwand hebt die Stücke auf Ladehöhe, Sie sparen sich die steile Rampe. Achten Sie auf die verringerte Nutzlast.",
  },
  {
    question: "Was sollte ich bei der Beladung beachten?",
    answer:
      "Schwere Kartons und Möbel nach unten, leichte nach oben. Gewicht gleichmäßig auf beide Fahrzeugseiten verteilen. Schieflage erzeugt beim Fahren gefährliche Fliehkräfte. Möbel mit Packdecken schützen, nicht mit Schnüren, die ins Material einschneiden. Alles mit Spanngurten gegen Verrutschen sichern. Kühlschrank und Waschmaschine immer aufrecht stellen.",
  },
  {
    question: "Brauche ich eine Vollkaskoversicherung für den Mietwagen?",
    answer:
      "Empfehlenswert ja. Die meisten Mietverträge haben eine Haftungsbeschränkung. Ohne Vollkasko zahlt man bei Schäden bis zur vereinbarten Selbstbeteiligung selbst. Gerade bei Einparkschäden in engen Höfen oder Tiefgaragen ist das Risiko real. Manche Kreditkarten bieten Mietwagenschutz, aber oft nur für PKW, nicht für Transporter. Vorher prüfen.",
  },
  {
    question: "Wie früh sollte ich den Transporter buchen?",
    answer:
      "Bei Wunsch-Termin mindestens zwei bis drei Wochen im Voraus buchen, bei Umzugshochsaison (April bis September, Monatsenden) noch früher. Wer zu spät bucht, findet entweder keine passende Größe oder zahlt deutlich mehr. Online-Buchungen sind oft günstiger als der Walk-in-Preis direkt beim Vermieter.",
  },
];

export const SPERRGUT_FAQS: { question: string; answer: string }[] = [
  {
    question: "Was gilt beim Umzug als Sperrgut?",
    answer:
      "Sperrgut sind Gegenstände, die wegen ihrer Größe, ihres Gewichts oder ihrer Empfindlichkeit nicht wie normale Kartons transportiert werden können. Typisch: Kühlschrank, Gefrierschrank, Waschmaschine, Geschirrspüler, Klavier, Flügel, Wasserbett, großer Kamin, schwere Werkbänke. Auch übergroße Sofas oder L-förmige Couchs können je nach Situation als Sperrgut gelten.",
  },
  {
    question: "Darf man einen Kühlschrank liegend transportieren?",
    answer:
      "Nur auf der vom Hersteller empfohlenen Seite, nie auf der Rückwand. Dort sitzen die empfindlichen Kältemittelleitungen und der Kompressor. Stehend ist immer die beste Option. Muss der Kühlschrank kurz gelegt werden, mindestens 12 Stunden warten, bevor er wieder eingeschaltet wird. Vor dem Transport 24 Stunden vorher ausschalten und Gefrierfach vollständig abtauen.",
  },
  {
    question: "Was muss ich bei der Waschmaschine vor dem Umzug tun?",
    answer: "Setzen Sie die Transportsicherung ein, sie fixiert die Trommel. Lassen Sie Restwasser über das Flusensieb ab und befestigen Sie Schläuche und Kabel. Transportieren Sie die Waschmaschine stehend.",
  },
  {
    question: "Kann ich ein Klavier selbst umziehen?",
    answer: "Davon raten wir ab. Klaviere wiegen meist 200 bis 300 Kilogramm, auf Treppen wird das gefährlich. Ein Klaviertransport kostet oft 150 bis 400 Euro, je nach Etage und Strecke. Für Flügel brauchen Sie in jedem Fall eine Fachfirma.",
  },
  {
    question: "Wie transportiere ich ein Wasserbett?",
    answer:
      "Wasserbetten müssen vor dem Transport vollständig entleert werden. Dafür braucht man eine Pumpe und ein Ablaufrohr oder einen Gartenschlauch. Das Ablassen dauert je nach Matratzentyp 20 bis 60 Minuten. Wichtig: Die Vinylmatte vorsichtig aufrollen und gut polstern, da sie bei Knicken oder scharfen Kanten Risse bekommt. Den Rahmen getrennt transportieren.",
  },
  {
    question: "Was kostet der Transport von Sperrgut?",
    answer: "Ein Kühlschrank im Erdgeschoss kostet beim Umzug oft kaum extra. Für ein Klavier sind 150 bis 400 Euro üblich, bei vielen Treppen mehr. Ein Möbellift kostet etwa 150 bis 350 Euro am Tag. Einzelstücke können günstig als Beiladung mitfahren.",
  },
];

export const MOEBEL_EINLAGERN_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wann ist das Einlagern von Möbeln sinnvoll?",
    answer:
      "Immer dann, wenn Möbel vorübergehend keinen Platz haben: bei Umzügen mit zeitlicher Lücke zwischen Auszug und Einzug, bei Renovierungen, wenn die neue Wohnung kleiner ist und nicht alles sofort rein soll, oder bei einer Erbschaft, bei der man noch nicht entschieden hat, was bleiben soll. Auch wer saisonal viel Ausrüstung lagert, etwa Fahrräder oder Campingausrüstung, nutzt Self-Storage sinnvoll.",
  },
  {
    question: "Was kostet ein Lagerraum für Möbel?",
    answer: "Self-Storage kostet je nach Stadt und Größe grob 10 bis 75 Euro je m² und Monat, kleine Boxen sind pro Quadratmeter teurer. Beim Möbelspediteur sind es meist 3 bis 18 Euro je m³ und Monat. Dazu kommen Ein- und Auslagern, Transport und eventuell Versicherung.",
  },
  {
    question: "Was ist der Unterschied zwischen Self-Storage und klassischem Möbellager?",
    answer:
      "Beim Self-Storage mietet man eine abgeschlossene Box und hat selbst jederzeit Zugang, ohne Voranmeldung. Beim klassischen Möbellager übernimmt das Unternehmen das Ein- und Auslagern; man hat keinen direkten Zugang zu den eigenen Sachen. Self-Storage ist flexibler und günstiger für kürzere Zeiträume. Das klassische Möbellager eignet sich eher für Langzeitlagerung oder wenn kein eigenes Transportmittel vorhanden ist.",
  },
  {
    question: "Worauf sollte ich bei der Wahl eines Lagerraums achten?",
    answer:
      "Wichtigste Punkte: tägliche Zugänglichkeit, ausreichende Deckenhöhe und Zufahrtsbreite für Möbel, trockener und beheizter Raum (schützt vor Schimmel), Sicherheit durch Videoüberwachung und PIN-Zugang. Außerdem: Ist der Lagerraum ebenerdig oder gibt es einen Aufzug? Wer schwere Möbel einlagert, braucht beides. Den Mietvertrag auf Kündigungsfristen prüfen.",
  },
  {
    question: "Welche Gegenstände darf ich im Lagerraum nicht aufbewahren?",
    answer:
      "Die meisten Anbieter verbieten: Lebensmittel, Pflanzen, Tiere, brennbare Flüssigkeiten, Chemikalien, Feuerwerkskörper, Waffen und Bargeld. Elektronik sollte nicht bei extremen Temperaturschwankungen gelagert werden. Wertgegenstände wie Schmuck oder wichtige Dokumente sollten besser in einem Banktresor oder Safe aufbewahrt werden.",
  },
  {
    question: "Wie bereite ich Möbel optimal für die Lagerung vor?",
    answer:
      "Möbel demontieren wo möglich. Das spart Platz und verhindert Schäden durch Eigengewicht. Holzmöbel mit Decken einwickeln, nicht in Plastikfolie. Die verhindert die Belüftung und fördert Schimmel. Polstermöbel aufrecht stellen, nicht stapeln. Schränke können gestapelt werden, wenn sie stabil genug sind. Einen Lageplan erstellen, damit man später findet, was man sucht.",
  },
];

export const ENTRUEMPELUNG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Was kostet eine Entrümpelung?",
    answer: "Rechnen Sie grob mit 80 bis 160 Euro je Kubikmeter, inklusive Tragen und Entsorgung. Ein normal gefüllter Keller mit 5 m³ kostet damit etwa 400 bis 800 Euro. Etage, Laufweg und Sondermüll machen es teurer.",
  },
  {
    question: "Was ist der Unterschied zwischen Entrümpelung und Haushaltsauflösung?",
    answer:
      "Bei einer Entrümpelung wird ausgemistet: Gerümpel, Sperrmüll und überflüssige Gegenstände werden entsorgt. Eine Haushaltsauflösung geht weiter: Der gesamte Haushalt wird komplett geräumt, oft mit Wertermittlung und Verkauf verwertbarer Stücke. Die Haushaltsauflösung ist typisch bei Umzügen ins Pflegeheim oder nach einem Erbfall.",
  },
  {
    question: "Was ist Wertanrechnung und lohnt sie sich?",
    answer:
      "Seriöse Entrümpler schauen sich verwertbare Gegenstände an, etwa gut erhaltene Möbel, Antiquitäten und funktionierende Elektrogeräte, und ziehen deren Marktwert vom Gesamtpreis ab. Im besten Fall, bei sehr hochwertigem Inventar, kann die Entrümpelung dadurch kostenlos oder sogar mit einer kleinen Auszahlung enden. Fordern Sie immer eine schriftliche Aufschlüsselung.",
  },
  {
    question: "Kann ich vor dem Umzug selbst entrümpeln?",
    answer: "Ja, und es lohnt sich. Jeder Kubikmeter weniger spart beim Umzug. Viele Kommunen holen Sperrmüll ab oder nehmen haushaltsübliche Mengen am Wertstoffhof an. Bei großen Mengen, Treppen oder Zeitdruck hilft eine Firma.",
  },
  {
    question: "Wie erkenne ich eine seriöse Entrümpelungsfirma?",
    answer: "Sie besichtigt vorher oder verlangt aussagekräftige Fotos, nennt einen schriftlichen Festpreis und erklärt, wie entsorgt wird. Holen Sie zwei bis drei Angebote ein. Vorsicht bei Sofortpreisen am Telefon und hoher Vorkasse.",
  },
  {
    question: "Wie viel kann ich durch Eigenleistung bei der Entrümpelung sparen?",
    answer: "Der Preis hängt vor allem am Volumen. Wenn Sie ein Drittel selbst aussortieren, sinken die Kosten grob in ähnlicher Größenordnung. Anfahrt und Grundpreis bleiben aber gleich.",
  },
];

export const UMZUGSHELFER_FAQS: { question: string; answer: string }[] = [
  {
    "question": "Ist ein Helferpreis dasselbe wie der Mindestlohn?",
    "answer": "Nein. Der gesetzliche Mindestlohn betrifft den Bruttostundenlohn von Arbeitnehmern im Anwendungsbereich des Gesetzes. Ein Firmenangebot kann weitere Leistungen und Kosten enthalten."
  },
  {
    "question": "Sind Freunde beim Umzug automatisch versichert?",
    "answer": "Das lässt sich nicht pauschal zusagen. Klären Sie den konkreten Versicherungsschutz und mögliche Ausschlüsse vor dem Umzug mit dem Versicherer."
  },
  {
    "question": "Wie viele Helfer brauche ich?",
    "answer": "Entscheidend sind Inventar, Gewicht, Zugänge, Strecke und verfügbare Zeit. Klären Sie Aufgaben und Belastungsgrenzen vorab; Zimmerzahl allein reicht für die Planung nicht aus."
  }
];

export const RECHNER_FAQS: { question: string; answer: string }[] = [
  {
    question: "Was ist der Unterschied zwischen Schnellschätzung und Detailrechner?",
    answer: "Die Schnellschätzung braucht nur Fläche, Zimmer, Entfernung, Personen und Bundesland. Mit der Möbelliste kommen Etagen, Laufwege und Zusatzleistungen dazu. Außerdem haben Sie damit eine fertige Liste für Angebotsanfragen.",
  },
  {
    question: "Ist das Ergebnis ein verbindlicher Preis?",
    answer: "Nein, es ist ein Richtwert. Verbindlich ist nur ein schriftliches Angebot, am besten nach einer Besichtigung vor Ort oder per Video.",
  },
  {
    question: "Muss ich meine Daten an Umzugsfirmen weitergeben?",
    answer: "Nein. Der Rechner fragt weder Telefonnummer noch E-Mail-Adresse ab und schickt nichts an Firmen.",
  },
  {
    question: "Wie genau kann ich meine Umzugskosten online berechnen?",
    answer: "Gut genug für die Budgetplanung und um Angebote einzuordnen. Nicht genau genug für einen Festpreis: Zugang, Saison und Auslastung der Firma kennt kein Rechner.",
  },
  {
    question: "Was kostet ein Umzug mit 80 qm Wohnfläche?",
    answer: `Mit 80 m², 3 Zimmern und zwei Personen rechnen wir mit ${priceFor(EIGHTY, 50).range} bis 50 km und ${priceFor(EIGHTY, 200).range} bei 200 km. Packservice, Küche und Halteverbot kommen dazu.`,
  },
  {
    question: "Welche Zusatzkosten werden beim Umzug oft vergessen?",
    answer: "Halteverbot (80 bis 200 Euro je Adresse über Dienstleister), Kartons (2 bis 4 Euro je Stück), Nachsendeauftrag (31,90 Euro online für 6 Monate), Küchenmontage (400 bis 1.500 Euro, je nach Länge), Renovierung, Kaution und doppelte Miete.",
  },
];

export const NACHSENDEAUFTRAG_FAQS: { question: string; answer: string }[] = [
  {
    "question": "Wie lange läuft ein regulärer Nachsendeauftrag?",
    "answer": "Die Deutsche Post bietet sechs Monate an. Konditionen für einen späteren Auftrag bitte direkt beim Anbieter prüfen."
  },
  {
    "question": "Werden DHL-Pakete nachgesendet?",
    "answer": "Nein. Lieferadressen für Pakete und Päckchen müssen separat aktualisiert werden."
  },
  {
    "question": "Wann sollte ich den Auftrag bestellen?",
    "answer": "Spätestens fünf Werktage vor dem gewünschten Beginn. Planen Sie zusätzlich Zeit ein, um Ihre Angaben zu kontrollieren."
  }
];

export const WOHNUNGSAUFLOESUNG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wie lange haben Erben Zeit, die Wohnung zu kündigen?",
    answer: "Erben, die nicht selbst in der Wohnung lebten, können innerhalb eines Monats kündigen, nachdem sie vom Tod und vom Mietverhältnis wissen (§ 564 und § 580 BGB). Es gilt die gesetzliche Frist: Wer bis zum dritten Werktag kündigt, beendet den Vertrag zum Ablauf des übernächsten Monats. Auch der Vermieter hat dieses Recht.",
  },
  {
    question: "Wer bezahlt die Wohnungsauflösung, wenn jemand ins Pflegeheim zieht?",
    answer: "Zunächst die betroffene Person selbst. Die Pflegekasse zahlt die Auflösung nicht. Reichen Einkommen und Vermögen nicht, kann das Sozialamt helfen. Klären Sie das schriftlich, bevor Sie eine Firma beauftragen.",
  },
  {
    question: "Darf ich als Angehöriger die Wohnung eines Demenzkranken kündigen?",
    answer: "Nur mit einer schriftlichen Vollmacht, die Wohnungsangelegenheiten abdeckt, oder als rechtlicher Betreuer. Betreuer brauchen für die Kündigung der selbst genutzten Wohnung zusätzlich die Genehmigung des Betreuungsgerichts (§ 1833 BGB). Verwandtschaft allein reicht nicht.",
  },
  {
    question: "Können Kinder für Pflegeheimkosten oder Wohnungsauflösung haftbar gemacht werden?",
    answer: "Das Sozialamt greift beim Elternunterhalt erst auf Kinder mit mehr als 100.000 Euro Bruttojahreseinkommen zurück. Wer aber selbst eine Firma beauftragt, muss sie auch bezahlen. Erben haften grundsätzlich für Schulden des Nachlasses.",
  },
  {
    question: "Was kostet eine Wohnungsauflösung für eine 60-m²-Wohnung?",
    answer: "Bei normaler Füllung rechnen wir mit rund 12 m³ und damit etwa 950 bis 1.900 Euro. Eine volle Wohnung mit Keller kann deutlich mehr kosten. Verwertbare Möbel senken den Preis, wenn die Firma sie anrechnet.",
  },
  {
    question: "Können die Kosten der Wohnungsauflösung steuerlich abgesetzt werden?",
    answer: "Nach einem Todesfall können Kosten der Nachlassregelung die Erbschaftsteuer mindern. Die Steuerermäßigung nach § 35a EStG gilt für Arbeiten im eigenen Haushalt und passt bei der Wohnung anderer oft nicht. Fragen Sie dazu eine Steuerberatung oder das Finanzamt.",
  },
];

export const ADRESSAENDERUNG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Welche Stellen muss ich bei einem Umzug informieren?",
    answer: "Die Wohnsitzanmeldung und gegebenenfalls die Aktualisierung der Fahrzeugadresse sind gesondert zu erledigen. Prüfen Sie außerdem Arbeitgeber, Banken, Versicherungen, Versorger, Beitragsservice und zuständige Leistungsstellen anhand Ihrer persönlichen Situation. Ein Nachsendeauftrag ist freiwillig und ersetzt diese Änderungen nicht.",
  },
  {
    question: "In welcher Reihenfolge sollte ich die Adressänderungen vornehmen?",
    answer: "Bereiten Sie wichtige Adressänderungen vor dem Umzug vor. Melden Sie den Wohnsitz regulär innerhalb von zwei Wochen nach dem Einzug an. Aktualisieren Sie außerdem Fahrzeugdaten und Ihre Vertragspartner; beachten Sie die jeweils geltenden Fristen.",
  },
  {
    question: "Kann ich die Adressänderung online erledigen?",
    answer: "Viele Vertragspartner bieten digitale Adressänderungen an. Für die Wohnsitzanmeldung prüfen Sie auf wohnsitzanmeldung.gov.de die Verfügbarkeit am neuen Wohnort und die Voraussetzungen des offiziellen Dienstes.",
  },
  {
    question: "Was passiert, wenn ich mich nicht ummelde?",
    answer: "Die Wohnsitzanmeldung ist gesetzlich vorgeschrieben. Auch bei anderen Stellen können Mitteilungspflichten bestehen. Klären Sie verspätete Änderungen direkt mit der zuständigen Stelle und verlassen Sie sich nicht auf eine pauschale Straffreiheit.",
  },
];

export const UMZUG_MIT_KINDERN_FAQS: { question: string; answer: string }[] = [
  {
    question: "Ab welchem Alter sollte man Kinder in die Umzugsplanung einbeziehen?",
    answer: "Bereits ab 3 bis 4 Jahren können Kinder altersgerecht einbezogen werden. Zeigen Sie ihnen Fotos der neuen Wohnung, lassen Sie sie beim Packen eigener Spielsachen helfen. Schulkinder sollten aktiv mitreden dürfen, etwa bei der Gestaltung ihres neuen Zimmers.",
  },
  {
    question: "Wann ist der beste Zeitpunkt für einen Umzug mit Kindern?",
    answer: "Ideal sind die Sommerferien: Kein Schulstress, genug Zeit zum Einleben, und der Schulwechsel fällt auf den Jahresbeginn. Vermeiden Sie Umzüge kurz vor Prüfungen oder in der Eingewöhnungsphase (erste Schulwochen, Kita-Start).",
  },
  {
    question: "Wie meldet man Kinder in der neuen Schule an?",
    answer: "Kontaktieren Sie das Schulamt am neuen Wohnort möglichst früh. Benötigt werden: Geburtsurkunde, letztes Zeugnis, Anmeldebestätigung des Einwohnermeldeamts. Bei Grundschulen gilt oft ein Sprengelprinzip. Das Schulamt weist die zuständige Schule zu.",
  },
  {
    question: "Wie reagieren Kinder typischerweise auf einen Umzug?",
    answer: "Kleinkinder (bis 3) passen sich meist schnell an. Kindergartenkinder (3 bis 6) können Trennungsangst zeigen. Grundschulkinder trauern oft um Freundschaften. Teenager können mit Wut oder Rückzug reagieren. Alle Reaktionen sind normal und gehen in der Regel nach einigen Wochen zurück.",
  },
  {
    question: "Muss die Kita-Anmeldung am neuen Wohnort vorab erfolgen?",
    answer: "Ja, unbedingt. Kita-Plätze sind knapp. Melden Sie Ihr Kind so früh wie möglich am neuen Wohnort an, idealerweise 3 bis 6 Monate vor dem Umzug. In vielen Städten gibt es zentrale Online-Portale (z. B. Little Bird, Kita-Navigator).",
  },
];

export const ERSTE_WOHNUNG_FAQS: { question: string; answer: string }[] = [
  {
    question: "Was kostet die Grundausstattung für die erste eigene Wohnung?",
    answer: "Neu gekauft kommen schnell 2.000 bis 3.500 Euro zusammen: Bett und Matratze, Kühlschrank, Waschmaschine, Tisch, Stühle, Geschirr und Wäsche. Gebraucht geht es oft für deutlich weniger.",
  },
  {
    question: "Welche laufenden Kosten kommen auf mich zu?",
    answer: "Neben der Kaltmiete: Nebenkosten (ca. 2,50 bis 3,50 €/m²), Strom (ca. 40 bis 60 €/Monat für 1 Person), Internet (25 bis 45 €), Rundfunkbeitrag (18,36 €), Haftpflichtversicherung (5 bis 10 €) und Lebensmittel (200 bis 350 €). Als Faustregel gilt: Die Warmmiete sollte maximal ein Drittel des Nettoeinkommens betragen.",
  },
  {
    question: "Was muss ich vor dem Einzug erledigen?",
    answer: "Stromvertrag mindestens zwei Wochen vorher abschließen, sonst landen Sie zunächst in der Grundversorgung. Internet vier bis sechs Wochen vorher bestellen. Zur Übergabe Protokoll und Zählerstände festhalten. Nach dem Einzug bleiben zwei Wochen für die Anmeldung beim Bürgeramt. Klären Sie auch den Rundfunkbeitrag.",
  },
  {
    question: "Brauche ich eine Hausratversicherung?",
    answer: "Pflicht ist sie nicht. Sie lohnt sich, wenn Sie Ihren Hausrat nach einem Brand oder Einbruch nicht selbst ersetzen könnten. Wichtiger ist meist eine private Haftpflichtversicherung. Auch sie ist freiwillig, deckt aber oft Mietsachschäden ab.",
  },
  {
    question: "Kann ich als Student oder Azubi eine Wohnung mieten?",
    answer: "Ja. Vermieter verlangen oft eine Bürgschaft der Eltern oder einen Einkommensnachweis. Die Kaution darf höchstens drei Nettokaltmieten betragen und in drei Monatsraten gezahlt werden (§ 551 BGB).",
  },
];

export const UMZUGSFIRMA_FAQS: { question: string; answer: string }[] = [
  {
    question: "Woran erkenne ich eine seriöse Umzugsfirma?",
    answer: "Sie besichtigt vor Ort oder per Video, nennt eine vollständige Anschrift, gibt den Preis schriftlich mit Mehrwertsteuer an und erklärt Haftung und Versicherung. Für Fahrzeuge über 3,5 Tonnen braucht sie eine Güterkraftverkehrserlaubnis. Vorsicht bei hoher Anzahlung, Barzahlung ohne Rechnung und Zeitdruck.",
  },
  {
    question: "Was kostet eine Umzugsfirma für eine 3-Zimmer-Wohnung?",
    answer: `Richtwert für 75 m²: ${priceFor(HOME_SIZES[2], 50).range} bis 50 km, ${priceFor(HOME_SIZES[2], 200).range} bei 200 km und ${priceFor(HOME_SIZES[2], 500).range} bei 500 km. Enthalten sind Tragen und Transport. Packservice, Montage und Halteverbot kommen dazu.`,
  },
  {
    question: "Wie viele Angebote sollte ich einholen?",
    answer: "Zwei bis drei reichen meist, wenn alle dieselbe Umzugsliste bekommen. Vergleichen Sie Endpreis, Leistungen, Haftung und Stornoregeln.",
  },
  {
    question: "Was ist bei der Transportversicherung zu beachten?",
    answer: "Umzugsfirmen haften gesetzlich bis 620 Euro je Kubikmeter benötigtem Laderaum (§ 451e HGB). Das ist eine Haftungsgrenze, keine Versicherung, und es gibt Ausschlüsse. Für wertvolle Stücke fragen Sie nach einer Transportversicherung zum Neu- oder Zeitwert. Offene Schäden melden Sie spätestens am Tag nach der Lieferung, verdeckte binnen 14 Tagen.",
  },
  {
    question: "Kann ich Teilleistungen buchen?",
    answer: "Ja. Viele Firmen übernehmen nur Transport und Tragen, während Sie selbst packen und Möbel abbauen. Lassen Sie sich beide Varianten anbieten, dann sehen Sie die Ersparnis.",
  },
];

export const RENOVIERUNGSPFLICHT_FAQS: { question: string; answer: string }[] = [
  {
    question: "Muss ich beim Auszug renovieren?",
    answer: "Nur wenn der Mietvertrag Schönheitsreparaturen wirksam auf Sie überträgt und Bedarf besteht. Starre Fristen sind unwirksam. Haben Sie die Wohnung unrenoviert und ohne angemessenen Ausgleich übernommen, müssen Sie nach der BGH-Rechtsprechung in der Regel nicht renovieren.",
  },
  {
    question: "Was zählt als Schönheitsreparatur?",
    answer: "Tapezieren, Anstreichen oder Kalken der Wände und Decken, Streichen der Fußböden, Heizkörper, Innentüren, Fenster und Außentüren von innen. Nicht dazu gehören: Parkett abschleifen, Teppichboden erneuern, Außenanstrich, Reparaturen an der Bausubstanz.",
  },
  {
    question: "Was bedeutet 'besenrein' zurückgeben?",
    answer: "Besenrein bedeutet: grob gereinigt, keine persönlichen Gegenstände, keine groben Verschmutzungen. Es bedeutet NICHT: professionelle Grundreinigung, streichen oder tapezieren. Besenrein ist der Minimalstandard, den jeder Mieter schuldet, unabhängig von der Renovierungsklausel.",
  },
  {
    question: "Kann der Vermieter eine bestimmte Farbe beim Streichen verlangen?",
    answer: "Während der Mietzeit darf er Ihnen keine Farbe vorschreiben. Wer eine neutral gestrichene Wohnung mit kräftigen Farben zurückgibt, kann aber schadensersatzpflichtig sein (BGH, VIII ZR 416/12). Streichen Sie bunte Wände vor der Übergabe hell und neutral.",
  },
  {
    question: "Wann ist eine Renovierungsklausel im Mietvertrag unwirksam?",
    answer: "Unwirksam sind: starre Fristenpläne ohne Berücksichtigung des tatsächlichen Zustands, Endrenovierungsklauseln (die immer zum Auszug verpflichten), Farbwahlklauseln während der Mietzeit, Renovierungspflicht bei unrenoviert übernommener Wohnung ohne angemessenen Ausgleich. Im Zweifel lohnt sich ein Blick in die Rechtsprechung des BGH.",
  },
];

export const UEBERGABEPROTOKOLL_FAQS: { question: string; answer: string }[] = [
  {
    question: "Ist ein Übergabeprotokoll Pflicht?",
    answer: "Nein, es gibt keine gesetzliche Pflicht. Aber ohne Protokoll stehen Sie im Streitfall ohne Beweis da. Sowohl Mieter als auch Vermieter profitieren von einer sauberen Dokumentation. Es schützt beide Seiten vor ungerechtfertigten Forderungen.",
  },
  {
    question: "Was muss in einem Übergabeprotokoll stehen?",
    answer: "Datum, Namen beider Parteien, Adresse der Wohnung, Zustand jedes Raums (Wände, Böden, Fenster, Türen), alle Zählerstände (Strom, Gas, Wasser), Anzahl übergebener Schlüssel, vorhandene Mängel und Schäden mit Beschreibung, Unterschriften beider Parteien.",
  },
  {
    question: "Wer erstellt das Übergabeprotokoll?",
    answer: "Üblicherweise der Vermieter oder die Hausverwaltung. Aber: Wenn der Vermieter keins mitbringt, erstellen Sie selbst eines. Es gibt kein festgelegtes Format. Wichtig ist nur, dass beide Parteien es unterschreiben.",
  },
  {
    question: "Soll ich Fotos beim Übergabeprotokoll machen?",
    answer: "Ja. Fotografieren Sie jeden Raum, alle Mängel und die Zählerstände, am besten in Anwesenheit der anderen Partei. Fotos ersetzen das unterschriebene Protokoll nicht, stützen aber Ihre Darstellung.",
  },
  {
    question: "Was tun, wenn der Vermieter das Protokoll nicht unterschreiben will?",
    answer: "Notieren Sie den Zustand trotzdem schriftlich, machen Sie Fotos mit Zeitstempel und nehmen Sie einen Zeugen mit. In einem Streitfall haben Sie so zumindest eine einseitige Dokumentation. Im Zweifelsfall den Mieterschutzbund kontaktieren.",
  },
];

export const UMZUGSTAG_PLANER_FAQS: { question: string; answer: string }[] = [
  {
    question: "Wie lange dauert ein Umzug am Umzugstag?",
    answer: "Eine 3-Zimmer-Wohnung dauert in derselben Stadt meist 6 bis 10 Stunden, vom ersten Karton bis zum leeren LKW. Aufbauen und Auspacken kommen dazu.",
  },
  {
    question: "Wann sollte der Umzugstag beginnen?",
    answer: "Idealerweise zwischen 7:00 und 8:00 Uhr. So haben Sie genug Tageslicht und Puffer für Unvorhergesehenes. Beachten Sie eventuelle Ruhezeiten in Mietwohnungen (oft vor 8:00 und nach 20:00 Uhr).",
  },
  {
    question: "Was muss am Vorabend erledigt sein?",
    answer: "Alle Kartons gepackt und beschriftet, Möbel demontiert, Kühlschrank abgetaut, Halteverbot kontrolliert, Schlüssel bereitlegen, Verpflegung für Helfer vorbereiten, LKW oder Transporter bestätigt.",
  },
  {
    question: "Wie viele Helfer brauche ich?",
    answer: "Faustregel: 1 Helfer pro Zimmer, mindestens 2 Personen. Für eine 3-Zimmer-Wohnung sind 3 bis 4 Helfer ideal. Bei schwerem Mobiliar (Klavier, Tresor) mindestens 4 kräftige Personen einplanen.",
  },
];

export const ENTRUEMPELUNG_RECHNER_FAQS: { question: string; answer: string }[] = [
  {
    question: "Was kostet eine Entrümpelung pro Quadratmeter?",
    answer: "Sinnvoller ist der Preis nach Volumen: etwa 80 bis 160 Euro je Kubikmeter. Bei einer normal gefüllten Wohnung ergibt das ungefähr 16 bis 32 Euro je m², bei einer sehr vollen das Doppelte. Etagen ohne Aufzug kommen dazu.",
  },
  {
    question: "Was kostet ein Container für die Entrümpelung?",
    answer: "Unser Rechner setzt für 5 m³ Sperrmüll etwa 370 bis 580 Euro und für 10 m³ etwa 670 bis 1.030 Euro an, inklusive Lieferung, Abholung und Entsorgung. Abfallart und Region verändern den Preis stark. Steht der Container auf der Straße, brauchen Sie eine Genehmigung.",
  },
  {
    question: "Lohnt sich eine Entrümpelungsfirma?",
    answer: "Bei großen Mengen, schweren Möbeln, höheren Etagen oder wenig Zeit oft ja. Sie übernimmt Tragen, Sortieren und Entsorgen. Farben, Lacke und andere Schadstoffe müssen Sie vorher ansprechen.",
  },
  {
    question: "Wie kann ich die Entrümpelungskosten senken?",
    answer: "Selbst aussortieren und Brauchbares über Kleinanzeigen, Sozialkaufhäuser oder Verschenk-Gruppen abgeben. Sperrmüll-Abholung der Stadt nutzen (oft kostenlos oder günstig). Nur den Rest von einer Firma entsorgen lassen. Mehrere Angebote vergleichen.",
  },
];

