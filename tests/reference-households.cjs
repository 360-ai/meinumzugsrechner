// Typische Inventare, mit denen Schnell- und Detailmodus gegeneinander geprüft werden.
const base = (over) => ({ schlafzimmer: {}, wohnzimmer: {}, kueche: {}, buero: {}, keller: {}, kartons: {}, ...over });
module.exports = {
  "1 Zimmer": { quick: { wohnflaecheM2: 30, zimmer: 1, haushaltGroesse: "1" }, inventory: base({
    schlafzimmer: { bett_einzel: 1, kleiderschrank_klein: 1, kommode: 1, nachttisch: 1 },
    wohnzimmer: { sofa_2sitzer: 1, couchtisch: 1, tv_moebel: 1, regal_klein: 1 },
    kueche: { kuehlschrank: "standard", waschmaschine: 1 },
    buero: { schreibtisch_normal: 1, buerostuhl: 1 }, keller: { fahrrad: 1 },
    kartons: { karton_standard: 18, karton_buch: 5 } }) },
  "2 Zimmer": { quick: { wohnflaecheM2: 55, zimmer: 2, haushaltGroesse: "2" }, inventory: base({
    schlafzimmer: { bett_doppel: 1, kleiderschrank_mittel: 1, kleiderschrank_klein: 1, kommode: 1, nachttisch: 2 },
    wohnzimmer: { sofa_3sitzer: 1, sessel: 1, couchtisch: 1, tv_moebel: 1, regal_gross: 2 },
    kueche: { kuehlschrank: "standard", waschmaschine: 1, herd: "freistehend" },
    buero: { schreibtisch_normal: 1, buerostuhl: 2 }, keller: { fahrrad: 2, kellerregal: 1 },
    kartons: { karton_standard: 35, karton_buch: 10 } }) },
  "3 Zimmer": { quick: { wohnflaecheM2: 75, zimmer: 3, haushaltGroesse: "2" }, inventory: base({
    schlafzimmer: { bett_doppel: 1, bett_einzel: 1, kleiderschrank_gross: 1, kleiderschrank_klein: 1, kommode: 2, nachttisch: 2 },
    wohnzimmer: { sofa_l_form: 1, sessel: 1, couchtisch: 1, tv_moebel: 1, regal_gross: 2, regal_klein: 1, vitrine: 1 },
    kueche: { kuehlschrank: "standard", waschmaschine: 1, trockner: 1, geschirrspueler: "freistehend", herd: "freistehend" },
    buero: { schreibtisch_normal: 1, buerostuhl: 4, buecherregal: 2 }, keller: { fahrrad: 2, kellerregal: 2 },
    kartons: { karton_standard: 50, karton_buch: 18, haengekarton: 3 } }) },
  "4 Zimmer": { quick: { wohnflaecheM2: 100, zimmer: 4, haushaltGroesse: "3_4" }, inventory: base({
    schlafzimmer: { bett_doppel: 1, bett_einzel: 2, kleiderschrank_gross: 1, kleiderschrank_mittel: 2, kommode: 3, nachttisch: 3 },
    wohnzimmer: { sofa_l_form: 1, sessel: 2, couchtisch: 1, tv_moebel: 1, regal_gross: 3, regal_klein: 3, vitrine: 1, teppich_gross: 1 },
    kueche: { kuehlschrank: "sidebyside", waschmaschine: 1, trockner: 1, geschirrspueler: "freistehend", herd: "freistehend" },
    buero: { schreibtisch_normal: 3, buerostuhl: 7, buecherregal: 3 }, keller: { fahrrad: 4, kellerregal: 3, werkzeugschrank: 1 },
    kartons: { karton_standard: 80, karton_buch: 25, haengekarton: 6 } }) },
};
