export const languages = ["nl", "fr", "en"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "nl";
export const langNames: Record<Lang, string> = { nl: "Nederlands", fr: "Français", en: "English" };

const nl = {
  siteTitle: "SUMO – Suspended Matter and Seabed Monitoring and Modelling",
  brandSub: "KBIN · OD Natuur",
  langLabel: "Taal",
  menuLabel: "Hoofdmenu",
  nav: { research: "Onderzoek", measurements: "Metingen", seabed: "Bodem", models: "Modellen", team: "Team", publications: "Publicaties", contact: "Contact" },
  hero: {
    title: "Welkom bij SUMO",
    lead: "Wij meten en modelleren hoe sediment zich verplaatst in de Noordzee en we karteren en characteriseren de bodem om het beheer van onze kustwateren op feiten te baseren.",
  },
  svg: {
    aria: "Schematische dwarsdoorsnede van de zee: een schip met multibeam echosounder tast de zeebodem af, slibdeeltjes in het water nemen toe richting de bodem en een tripode meet op de zeebodem",
    tripod: "tripode met sensoren", survey: "survey met multibeam echosounder (MBES)", clear: "helder water",
    turbid: "troebel water met slib", bed: "zand en slib op de zeebodem", map: "kaart van de zeebodem",
  },
  research: {
    title: "Hoe verplaatst sediment zich?",
    paras: [
      "Op de zeebodem ligt zand en slib. Stromingen en golven verplaatsen beide, maar op een andere manier. Zand rolt vooral over de bodem. Slib wordt opgewerveld, reist mee met het water en zakt weer neer als de stroming afneemt.",
      "Kleine slibdeeltjes kunnen aan elkaar kleven en grote vlokken vormen. Hoe groot die vlokken worden, hangt af van stroming, turbulentie en de hoeveelheid biologisch materiaal in het water.",
      "Die kennis gebruiken we onder meer om het storten van baggermateriaal beter te beheren.",
    ],
    sizesAria: "Korrelgroottes",
    mud: "Slib en klei. Cohesief: de deeltjes kleven aan elkaar en reizen in de waterkolom.",
    sand: "Zand (tot 2 mm) en grind (vanaf 2 mm). Niet-cohesief: rolt over de bodem.",
  },
  measurements: {
    title: "Metingen op zee",
    intro: "Metingen vormen de eerste pijler van ons onderzoek. We varen uit met het onderzoeksschip RV <em>Belgica</em> en plaatsen instrumenten op de zeebodem.",
    tools: [
      { name: "ADCP", text: "Een Acoustic Doppler Current Profiler meet het volledige stromingsprofiel in de waterkolom. Hij zit ingebouwd in de <em>Belgica</em> of ligt op de bodem." },
      { name: "Tripode", text: "Een groot metalen frame op de zeebodem met instrumenten die langdurig meten: CTD (zout, temperatuur en diepte), optische troebelheidssensoren, een elektromagnetische stroommeter, een fluorimeter en een kleine ADCP." },
      { name: "LISST", text: "Schat sedimentdeeltjes en de grootte van slibvlokken in het water. Daaruit berekenen we de valsnelheid van de vlokken." },
      { name: "Niskin-flessen", text: "Waterstalen vanop de <em>Belgica</em> worden gefilterd. Zo kennen we de echte sedimentconcentratie en ijken we de troebelheidsmetingen. Ook meten we het gehalte aan organische koolstof in zwevend sediment, en brengen we zo de dynamiek van deeltjes in verband met de koolstofcyclus." },
      { name: "Van Veen-grijper", text: "Neemt een hap uit de zeebodem. In het labo bepalen we welke sedimenten er liggen, de korrelgrootte en het organisch materiaal." },
      { name: "Multibeam echosounder (MBES)", text: "Meet met vele geluidsbundels tegelijk de waterdiepte en de weerkaatsing van de zeebodem. Daaruit maken we reliëfkaarten en karakteriseren we het bodemtype." },
      { name: "Satellietbeelden", text: "In samenwerking met het REMSEM-team schatten we het materiaal in suspensie aan het wateroppervlak." },
    ],
  },
  seabed: {
    title: "De zeebodem in kaart",
    paras: [
      "Naast zand en slib in beweging onderzoeken we de zeebodem zelf. Met een multibeam echosounder (MBES) meten we vanop het schip met een waaier van geluidsbundels de diepte onder een brede strook.",
      "Zo ontstaat een gedetailleerd reliëf van de bodem (bathymetrie). De weerkaatsing van het geluid vertelt bovendien iets over de aard van de bodem, bijvoorbeeld of die uit zand, slib of grof materiaal bestaat.",
      "In juni en juli 2026 brachten we een deel van de Thorntonbank in kaart met de EM2040 aan boord van de RV Belgica.",
    ],
    useTitle: "Waarvoor gebruiken we dit?",
    uses: ["Zandbanken en hun beweging in de tijd volgen", "De bodem karakteriseren: welk sediment ligt waar?", "Invoer en controle voor onze zand- en slibmodellen"],
    imgAlt: "Gekleurd reliëfbeeld van de zeebodem op de Thorntonbank: zandduinen verschijnen als golvende ribbels, van blauw (dieper) naar geel (ondieper).",
    legendAria: "Kleurschaal van de diepte in meter ten opzichte van MLLWS: rood is ongeveer 12,5 meter, blauw ongeveer 27,5 meter",
    ticks: ["−12,5", "−15", "−17,5", "−20", "−22,5", "−25", "−27,5"],
    legendTitle: "Diepte (m) t.o.v. <abbr title='Mean Lower Low Water Spring'>MLLWS</abbr>",
    caption: "Bathymetrie van de Thorntonbank, gemeten met de EM2040 multibeam echosounder (MBES) aan boord van RV <em>Belgica</em> op 23–24 juni en 27–28 juli 2026.",
  },
  models: {
    title: "Numerieke modellen - to be updated",
    intro: "Computermodellen beschrijven het gedrag van de zee. We gebruiken ze voor voorspellingen en om het effect van beheersacties te beoordelen.",
    list: [
      { code: "mu-STM", title: "Slibtransportmodel", paras: [
        "Een Lagrangiaans advectie-diffusiemodel: het volgt hoeveelheden slib doorheen het modelrooster, met erosie en depositie.",
        "We gebruiken het om gestort baggerspecie te volgen, een slibbalans voor het Belgisch deel van de Noordzee op te stellen en de aangroei van de zandbank bij Heist te modelleren." ] },
      { code: "mu-SEDIM", title: "Zandtransportmodel", sand: true, paras: [
        "Berekent in elk roosterpunt het lokale transport uit stroming en golven. Komt er meer zand binnen dan buiten, dan treedt depositie op. Anders volgt erosie.",
        "We passen het toe op zandbanken, bij windmolenparken op zee en bij het effect van grootschalige zandextractie." ] },
    ],
  },
  teamTitle: "Team",
  future: {
    title: "Waar we naartoe werken",
    items: [
      "Een model dat zand én slib samen modelleert, inclusief hun onderlinge interactie.",
      "Een model voor de grootte van slibvlokken in het water en hun valsnelheid.",
      "Satellietbeelden gebruiken om de informatie over slib in het water te verbeteren.",
      "Operationele beheersinstrumenten voor voorspellingen van zand- en slibtransport, bijvoorbeeld om optimale stortlocaties of zandwinningszones te bepalen bij de heersende weersomstandigheden.",
    ],
  },
  footer: {
    directorate: "Operationele Directie Natuurlijk Milieu (OD Natuur)",
    institute: "Koninklijk Belgisch Instituut voor Natuurwetenschappen",
    addressLabel: "Contactgegevens en adres:",
    address: "Vautierstraat 29, 1000 Brussel",
  },
  pages: { back: "← Terug naar het team", publications: "Publicaties", bioNotice: "", pubTitle: "Publicaties" },
  roles: {
    "Physical Oceanographer": "Fysisch oceanograaf", "Oceanographer": "Oceanograaf", "Marine geologist": "Mariene geoloog",
  } as Record<string, string>,
  tags: {
    "Teamleader": "Teamleader", "FedTwin": "FedTwin", "Doctoraatsstudente": "Doctoraatsstudente",
    "Nieuw in het team": "Nieuw in het team", "website manager": "Websitebeheerder", "PhD": "Doctoraatsstudent(e)",
  } as Record<string, string>,
};

type Dict = typeof nl;

const fr: Dict = {
  siteTitle: nl.siteTitle,
  brandSub: "IRSNB · OD Nature",
  langLabel: "Langue",
  menuLabel: "Menu principal",
  nav: { research: "Recherche", measurements: "Mesures", seabed: "Fond marin", models: "Modèles", team: "Équipe", publications: "Publications", contact: "Contact" },
  hero: {
    title: "Bienvenue chez SUMO",
    lead: "Nous mesurons et modélisons le déplacement des sédiments en mer du Nord, et nous cartographions et caractérisons le fond marin afin de fonder la gestion de nos eaux côtières sur des faits.",
  },
  svg: {
    aria: "Coupe schématique de la mer : un navire équipé d’un sondeur multifaisceaux balaie le fond marin, les particules de vase augmentent vers le fond et un trépied mesure sur le fond marin",
    tripod: "trépied avec capteurs", survey: "levé avec sondeur multifaisceaux (MBES)", clear: "eau claire",
    turbid: "eau trouble chargée de vase", bed: "sable et vase sur le fond marin", map: "carte du fond marin",
  },
  research: {
    title: "Comment les sédiments se déplacent-ils ?",
    paras: [
      "Le fond marin est constitué de sable et de vase. Les courants et les vagues déplacent les deux, mais de manière différente. Le sable roule surtout sur le fond. La vase est remise en suspension, voyage avec l’eau et se redépose lorsque le courant faiblit.",
      "Les petites particules de vase peuvent s’agglomérer en grands flocs. La taille de ces flocs dépend du courant, de la turbulence et de la quantité de matière biologique présente dans l’eau.",
      "Nous utilisons ces connaissances, entre autres, pour mieux gérer le déversement des matériaux de dragage.",
    ],
    sizesAria: "Tailles de grains",
    mud: "Vase et argile. Cohésif : les particules s’agglomèrent et voyagent dans la colonne d’eau.",
    sand: "Sable (jusqu’à 2 mm) et gravier (à partir de 2 mm). Non cohésif : roule sur le fond.",
  },
  measurements: {
    title: "Mesures en mer",
    intro: "Les mesures constituent le premier pilier de notre recherche. Nous partons en mer avec le navire de recherche RV <em>Belgica</em> et installons des instruments sur le fond marin.",
    tools: [
      { name: "ADCP", text: "Un Acoustic Doppler Current Profiler mesure le profil complet du courant dans la colonne d’eau. Il est intégré au <em>Belgica</em> ou posé sur le fond." },
      { name: "Trépied", text: "Un grand cadre métallique posé sur le fond marin, équipé d’instruments qui effectuent des mesures sur de longues périodes : un CTD (salinité, température et profondeur), des capteurs optiques de turbidité, un courantomètre électromagnétique, un fluorimètre et un petit ADCP." },
      { name: "LISST", text: "Estime les particules de sédiment et la taille des flocs de vase dans l’eau. Nous en déduisons la vitesse de chute des flocs." },
      { name: "Bouteilles Niskin", text: "Des échantillons d’eau prélevés à bord du <em>Belgica</em> sont filtrés. Cela nous permet de déterminer la concentration réelle de sédiments et d’étalonner les mesures de turbidité. Nous mesurons également la teneur en carbone organique des sédiments en suspension, reliant ainsi la dynamique des particules au cycle du carbone." },
      { name: "Benne Van Veen", text: "Prélève une portion du fond marin. En laboratoire, nous déterminons les sédiments présents, la granulométrie et la matière organique." },
      { name: "Sondeur multifaisceaux (MBES)", text: "Mesure simultanément, avec de nombreux faisceaux acoustiques, la profondeur de l’eau et la réflexion du fond marin. Nous en tirons des cartes de relief et caractérisons le type de fond." },
      { name: "Images satellites", text: "En collaboration avec l’équipe REMSEM, nous estimons la matière en suspension à la surface de l’eau." },
    ],
  },
  seabed: {
    title: "Cartographier le fond marin",
    paras: [
      "Outre le sable et la vase en mouvement, nous étudions le fond marin lui-même. Avec un sondeur multifaisceaux (MBES), nous mesurons depuis le navire, grâce à un éventail de faisceaux acoustiques, la profondeur sur une large bande.",
      "On obtient ainsi un relief détaillé du fond (bathymétrie). La réflexion du son renseigne en outre sur la nature du fond, par exemple s’il est composé de sable, de vase ou de matériaux grossiers.",
      "En juin et juillet 2026, nous avons cartographié une partie du Thorntonbank avec l’EM2040 à bord du RV Belgica.",
    ],
    useTitle: "À quoi cela sert-il ?",
    uses: ["Suivre les bancs de sable et leur déplacement dans le temps", "Caractériser le fond : quel sédiment se trouve où ?", "Données d’entrée et de contrôle pour nos modèles de sable et de vase"],
    imgAlt: "Image en relief colorée du fond marin sur le Thorntonbank : les dunes de sable apparaissent comme des rides ondulées, du bleu (plus profond) au jaune (moins profond).",
    legendAria: "Échelle de couleurs de la profondeur en mètres par rapport au MLLWS : le rouge correspond à environ 12,5 mètres, le bleu à environ 27,5 mètres",
    ticks: nl.seabed.ticks,
    legendTitle: "Profondeur (m) par rapport au <abbr title='Mean Lower Low Water Spring'>MLLWS</abbr>",
    caption: "Bathymétrie du Thorntonbank, mesurée avec le sondeur multifaisceaux (MBES) EM2040 à bord du RV <em>Belgica</em> les 23–24 juin et 27–28 juillet 2026.",
  },
  models: {
    title: "Modèles numériques - to be updated",
    intro: "Les modèles informatiques décrivent le comportement de la mer. Nous les utilisons pour faire des prévisions et pour évaluer l’effet des mesures de gestion.",
    list: [
      { code: "mu-STM", title: "Modèle de transport de vase", paras: [
        "Un modèle lagrangien d’advection-diffusion : il suit des quantités de vase à travers la grille du modèle, avec érosion et dépôt.",
        "Nous l’utilisons pour suivre les matériaux de dragage déversés, établir un bilan de la vase pour la partie belge de la mer du Nord et modéliser la croissance du banc de sable de Heist." ] },
      { code: "mu-SEDIM", title: "Modèle de transport de sable", sand: true, paras: [
        "Calcule en chaque point de la grille le transport local à partir du courant et des vagues. Si plus de sable entre que sort, il y a dépôt. Sinon, il y a érosion.",
        "Nous l’appliquons aux bancs de sable, aux parcs éoliens en mer et à l’effet de l’extraction de sable à grande échelle." ] },
    ],
  },
  teamTitle: "Équipe",
  future: {
    title: "Nos objectifs",
    items: [
      "Un modèle qui simule ensemble le sable et la vase, y compris leur interaction.",
      "Un modèle de la taille des flocs de vase dans l’eau et de leur vitesse de chute.",
      "Utiliser les images satellites pour améliorer l’information sur la vase dans l’eau.",
      "Des outils de gestion opérationnels pour prévoir le transport de sable et de vase, par exemple pour déterminer les sites de déversement ou les zones d’extraction de sable optimaux selon les conditions météorologiques.",
    ],
  },
  footer: {
    directorate: "Direction opérationnelle Milieux naturels (OD Nature)",
    institute: "Institut royal des Sciences naturelles de Belgique",
    addressLabel: "Coordonnées et adresse :",
    address: "Rue Vautier 29, 1000 Bruxelles",
  },
  pages: { back: "← Retour à l’équipe", publications: "Publications", bioNotice: "Ce texte n’est disponible qu’en néerlandais.", pubTitle: "Publications" },
  roles: { "Physical Oceanographer": "Océanographe physicien", "Oceanographer": "Océanographe", "Marine geologist": "Géologue marin" },
  tags: {
    "Teamleader": "Chef d’équipe", "FedTwin": "FedTwin", "Doctoraatsstudente": "Doctorante",
    "Nieuw in het team": "Nouveau dans l’équipe", "website manager": "Gestionnaire du site web", "PhD": "Doctorant(e)",
  },
};

const en: Dict = {
  siteTitle: nl.siteTitle,
  brandSub: "RBINS · OD Nature",
  langLabel: "Language",
  menuLabel: "Main menu",
  nav: { research: "Research", measurements: "Measurements", seabed: "Seabed", models: "Models", team: "Team", publications: "Publications", contact: "Contact" },
  hero: {
    title: "Welcome to SUMO",
    lead: "We measure and model how sediment moves in the North Sea, and we map and characterise the seabed, so that the management of our coastal waters rests on facts.",
  },
  svg: {
    aria: "Schematic cross-section of the sea: a ship with a multibeam echosounder scans the seabed, mud particles in the water increase towards the bottom and a tripod measures on the seabed",
    tripod: "tripod with sensors", survey: "survey with multibeam echosounder (MBES)", clear: "clear water",
    turbid: "turbid water with mud", bed: "sand and mud on the seabed", map: "map of the seabed",
  },
  research: {
    title: "How does sediment move?",
    paras: [
      "The seabed consists of sand and mud. Currents and waves move both, but in different ways. Sand mostly rolls along the bed. Mud is stirred up, travels with the water and settles again when the current weakens.",
      "Small mud particles can stick together to form large flocs. How large these flocs become depends on the current, turbulence and the amount of biological material in the water.",
      "We use this knowledge, among other things, to manage the disposal of dredged material better.",
    ],
    sizesAria: "Grain sizes",
    mud: "Mud and clay. Cohesive: the particles stick together and travel in the water column.",
    sand: "Sand (up to 2 mm) and gravel (from 2 mm). Non-cohesive: rolls along the bed.",
  },
  measurements: {
    title: "Measurements at sea",
    intro: "Measurements are the first pillar of our research. We sail out on the research vessel RV <em>Belgica</em> and place instruments on the seabed.",
    tools: [
      { name: "ADCP", text: "An Acoustic Doppler Current Profiler measures the full current profile in the water column. It is built into the <em>Belgica</em> or placed on the seabed." },
      { name: "Tripod", text: "A large metal frame on the seabed, equipped with instruments that take long-term measurements: a CTD (salinity, temperature and depth), optical turbidity sensors, an electromagnetic current meter, a fluorometer, and a small ADCP." },
      { name: "LISST", text: "Estimates sediment particles and the size of mud flocs in the water. From this we calculate the settling velocity of the flocs." },
      { name: "Niskin bottles", text: "Water samples collected aboard the <em>Belgica</em> are filtered. This lets us determine the actual sediment concentration and calibrate the turbidity measurements. We also measure the organic carbon content of suspended sediment, linking particle dynamics to the carbon cycle." },
      { name: "Van Veen grab", text: "Takes a bite out of the seabed. In the laboratory we determine which sediments are present, the grain size and the organic matter." },
      { name: "Multibeam echosounder (MBES)", text: "Uses many acoustic beams at once to measure water depth and the reflection from the seabed. From this we make relief maps and characterise the seabed type." },
      { name: "Satellite images", text: "In collaboration with the REMSEM team we estimate suspended matter at the water surface." },
    ],
  },
  seabed: {
    title: "Mapping the seabed",
    paras: [
      "Besides sand and mud in motion, we study the seabed itself. With a multibeam echosounder (MBES) we use a fan of acoustic beams from the ship to measure the depth across a wide swath.",
      "This produces a detailed relief of the seabed (bathymetry). The reflection of the sound also tells us something about the nature of the seabed, for example whether it consists of sand, mud or coarse material.",
      "In June and July 2026 we mapped part of the Thornton Bank with the EM2040 on board RV Belgica.",
    ],
    useTitle: "What do we use this for?",
    uses: ["Tracking sandbanks and how they move over time", "Characterising the seabed: which sediment lies where?", "Input and validation data for our sand and mud models"],
    imgAlt: "Colour-coded relief image of the seabed on the Thornton Bank: sand dunes appear as undulating ridges, from blue (deeper) to yellow (shallower).",
    legendAria: "Colour scale of depth in metres relative to MLLWS: red is about 12.5 metres, blue about 27.5 metres",
    ticks: ["−12.5", "−15", "−17.5", "−20", "−22.5", "−25", "−27.5"],
    legendTitle: "Depth (m) relative to <abbr title='Mean Lower Low Water Spring'>MLLWS</abbr>",
    caption: "Bathymetry of the Thornton Bank, measured with the EM2040 multibeam echosounder (MBES) on board RV <em>Belgica</em> on 23–24 June and 27–28 July 2026.",
  },
  models: {
    title: "Numerical models- to be updated",
    intro: "Computer models describe how the sea behaves. We use them for forecasts and to assess the effect of management actions.",
    list: [
      { code: "mu-STM", title: "Mud transport model", paras: [
        "A Lagrangian advection–diffusion model: it follows quantities of mud through the model grid, including erosion and deposition.",
        "We use it to track dumped dredged material, to draw up a mud budget for the Belgian part of the North Sea and to model the growth of the sandbank at Heist." ] },
      { code: "mu-SEDIM", title: "Sand transport model", sand: true, paras: [
        "Calculates the local transport at every grid point from current and waves. If more sand flows in than out, deposition occurs. Otherwise erosion follows.",
        "We apply it to sandbanks, offshore wind farms and the effect of large-scale sand extraction." ] },
    ],
  },
  teamTitle: "Team",
  future: {
    title: "Where we are heading",
    items: [
      "A model that simulates sand and mud together, including their interaction.",
      "A model for the size of mud flocs in the water and their settling velocity.",
      "Using satellite images to improve information on mud in the water.",
      "Operational management tools for forecasting sand and mud transport, for example to determine optimal dumping sites or sand extraction zones under the prevailing weather conditions.",
    ],
  },
  footer: {
    directorate: "Operational Directorate Natural Environment (OD Nature)",
    institute: "Royal Belgian Institute of Natural Sciences",
    addressLabel: "Contact details and address:",
    address: "Vautier Street 29, 1000 Brussels",
  },
  pages: { back: "← Back to the team", publications: "Publications", bioNotice: "This text is only available in Dutch.", pubTitle: "Publications" },
  roles: { "Physical Oceanographer": "Physical Oceanographer", "Oceanographer": "Oceanographer", "Marine geologist": "Marine geologist" },
  tags: {
    "Teamleader": "Team leader", "FedTwin": "FedTwin", "Doctoraatsstudente": "PhD student",
    "Nieuw in het team": "New in the team", "website manager": "Website manager", "PhD": "PhD student",
  },
};

export const ui: Record<Lang, Dict> = { nl, fr, en };
export const getLang = (value: unknown): Lang => (languages as readonly string[]).includes(value as string) ? (value as Lang) : defaultLang;
export const label = (map: Record<string, string>, key?: string) => (key ? map[key] ?? key : undefined);
export const langPaths = () => languages.map((lang) => ({ params: { lang } }));

// Voorvoegsel voor het subpad (bv. /sumo_website) uit astro.config.mjs
const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
export const withBase = (path: string) => (path.startsWith("/") ? baseUrl + path : path);
export const stripBase = (path: string) => (path.startsWith(baseUrl) ? path.slice(baseUrl.length) : path);
