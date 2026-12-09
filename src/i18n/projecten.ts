import type { Lang } from "./ui";

export const pj: Record<Lang, Record<string, string>> = {
  nl: {
    nav: "Projecten", title: "Projecten",
    intro: "Overzicht van onze onderzoeks- en monitoringsprojecten, met uitleg en bijhorende rapporten.",
    research: "Onderzoeksprojecten", monitoring: "Monitoringprojecten",
    ongoing: "Lopend", finished: "Afgelopen", present: "heden",
    period: "Periode", funder: "Financiering", partners: "Partners", members: "Teamleden",
    reports: "Rapporten en publicaties", back: "← Alle projecten", website: "Projectwebsite",
    link: "Link", reportCount: "rapport(en)",
    notice: "Deze tekst is enkel in het Nederlands beschikbaar.",
  },
  fr: {
    nav: "Projets", title: "Projets",
    intro: "Aperçu de nos projets de recherche et de monitoring, avec explications et rapports associés.",
    research: "Projets de recherche", monitoring: "Projets de monitoring",
    ongoing: "En cours", finished: "Terminé", present: "présent",
    period: "Période", funder: "Financement", partners: "Partenaires", members: "Membres de l’équipe",
    reports: "Rapports et publications", back: "← Tous les projets", website: "Site du projet",
    link: "Lien", reportCount: "rapport(s)",
    notice: "Ce texte n’est disponible qu’en néerlandais.",
  },
  en: {
    nav: "Projects", title: "Projects",
    intro: "Overview of our research and monitoring projects, with explanations and related reports.",
    research: "Research projects", monitoring: "Monitoring projects",
    ongoing: "Ongoing", finished: "Completed", present: "present",
    period: "Period", funder: "Funding", partners: "Partners", members: "Team members",
    reports: "Reports and publications", back: "← All projects", website: "Project website",
    link: "Link", reportCount: "report(s)",
    notice: "This text is only available in Dutch.",
  },
};
