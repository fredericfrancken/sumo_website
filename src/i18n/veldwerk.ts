import type { Lang } from "./ui";

export const fw: Record<Lang, Record<string, string>> = {
  nl: {
    nav: "Veldwerk", title: "Veldwerk en metingen",
    intro: "Onze data komen van op zee. Hier tonen we onze meetcampagnes en onze langetermijnmetingen.",
    campaigns: "Meetcampagnes", campaignsIntro: "Tijdens meetcampagnes varen we uit om te meten en stalen te nemen.",
    longterm: "Langetermijnmetingen", longtermIntro: "Instrumenten op de zeebodem meten wekenlang of maandenlang. Zo volgen we hoe zand en slib zich in de tijd gedragen.",
    vessel: "Schip", area: "Gebied", period: "Periode", station: "Locatie", instruments: "Instrumenten",
    present: "heden", download: "Gegevens downloaden", noPhotos: "Foto’s volgen binnenkort.", empty: "Nog geen gegevens beschikbaar.",
  },
  fr: {
    nav: "Travail de terrain", title: "Travail de terrain et mesures",
    intro: "Nos données viennent de la mer. Nous présentons ici nos campagnes de mesure et nos mesures de longue durée.",
    campaigns: "Campagnes de mesure", campaignsIntro: "Lors des campagnes de mesure, nous partons en mer pour mesurer et prélever des échantillons.",
    longterm: "Mesures de longue durée", longtermIntro: "Des instruments posés sur le fond marin mesurent pendant des semaines, voire des mois. Nous suivons ainsi le comportement du sable et de la vase dans le temps.",
    vessel: "Navire", area: "Zone", period: "Période", station: "Emplacement", instruments: "Instruments",
    present: "présent", download: "Télécharger les données", noPhotos: "Photos à venir.", empty: "Aucune donnée disponible pour le moment.",
  },
  en: {
    nav: "Fieldwork", title: "Fieldwork and measurements",
    intro: "Our data come from the sea. Here we show our sampling campaigns and our long-term deployments.",
    campaigns: "Sampling campaigns", campaignsIntro: "During sampling campaigns we sail out to take measurements and collect samples.",
    longterm: "Long-term deployments", longtermIntro: "Instruments on the seabed measure for weeks or months. This is how we follow the behaviour of sand and mud over time.",
    vessel: "Vessel", area: "Area", period: "Period", station: "Location", instruments: "Instruments",
    present: "present", download: "Download data", noPhotos: "Photos coming soon.", empty: "No data available yet.",
  },
};
