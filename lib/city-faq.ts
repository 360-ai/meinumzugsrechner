import { type CityData, exampleRoutes } from "./city-data";
import { HOME_SIZES, priceFor } from "./price-table";
import { CONTENT_YEAR } from "./site";

export function generateCityFaqs(city: CityData): { question: string; answer: string }[] {
  const [one, , three, , house] = HOME_SIZES;
  const p = (size: (typeof HOME_SIZES)[number], km: number) => priceFor(size, km, city.bundesland).range;
  const route = exampleRoutes(city)[0];

  return [
    {
      question: `Was kostet ein Umzug innerhalb von ${city.name}?`,
      answer: `Richtwerte für ${CONTENT_YEAR} mit Umzugsfirma: ${p(one, 50)} für 1 Zimmer, ${p(three, 50)} für 3 Zimmer und ${p(house, 50)} für ein Haus mit 5 Zimmern. Etage, Laufweg und Zusatzleistungen können den Preis verändern.`,
    },
    ...(route
      ? [{
          question: `Was kostet ein Umzug von ${city.name} nach ${route.target.name}?`,
          answer: `Bei rund ${route.km} km liegt der Richtwert für 3 Zimmer bei ${p(three, route.km)}, für 1 Zimmer bei ${p(one, route.km)}.`,
        }]
      : []),
    {
      question: `Brauche ich in ${city.name} ein Halteverbot?`,
      answer: `Pflicht ist es nicht. Es lohnt sich, wenn vor dem Haus selten ein Platz für den LKW frei ist. Den Antrag stellen Sie oder Ihre Umzugsfirma bei der Straßenverkehrsbehörde. Fragen Sie dort nach Vorlauf und Gebühren. Über einen Dienstleister kostet eine Zone erfahrungsgemäß 80 bis 200 € je Adresse.`,
    },
    {
      question: `Sind das echte Marktpreise aus ${city.name}?`,
      answer: `Nein. Die Beträge kommen aus unserem bundesweiten Rechenmodell mit einem Faktor für ${city.bundeslandName}. Eine eigene Preiserhebung für ${city.name} haben wir nicht. Verbindlich ist nur ein Angebot.`,
    },
  ];
}
