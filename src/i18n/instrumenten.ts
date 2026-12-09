import type { Lang } from "./ui";

type Item = { name: string; text: string; inhouse?: boolean };
type Group = { title: string; items: Item[] };
type Inst = { inhouse: string; groups: Group[] };

export const instrumenten: Record<Lang, Inst> = {
  nl: {
    inhouse: "In eigen beheer",
    groups: [
      { title: "Platformen", items: [
        { name: "Benthische tripode", inhouse: true, text: "Een groot metalen frame op de zeebodem met instrumenten die langdurig meten: CTD (zout, temperatuur en diepte), optische troebelheidssensoren, een elektromagnetische stroommeter en een kleine ADCP." },
        { name: "Bodemframe", inhouse: true, text: "Een frame dat op de zeebodem wordt geplaatst om instrumenten dicht bij de bodem te monteren en er stroming, troebelheid en sedimentgedrag te meten." },
        { name: "Meetboei", inhouse: true, text: "Een boei met sensoren die gedurende langere tijd op zee meet en de gegevens bewaart of doorstuurt." },
        { name: "Rosette", text: "Een krans van waterflessen, meestal samen met een CTD, die vanop het schip door de waterkolom wordt neergelaten om op gekozen dieptes water te bemonsteren." },
      ] },
      { title: "Sensoren", items: [
        { name: "LISST-200X", inhouse: true, text: "Een laserinstrument dat de grootteverdeling en de concentratie van deeltjes in het water meet. Zo bepalen we hoe groot slibvlokken zijn en hoe snel ze zinken." },
        { name: "Particle Camera Pcam3", inhouse: true, text: "Een camera die deeltjes en slibvlokken in het water fotografeert, zodat we hun grootte en vorm kunnen bepalen." },
        { name: "Troebelheidsmeters", inhouse: true, text: "Optische sensoren die meten hoe troebel het water is. Na ijking geeft dat de concentratie aan zwevend materiaal." },
        { name: "Fluorimeter", inhouse: true, text: "Meet de fluorescentie van het water, onder meer als maat voor de hoeveelheid algen (chlorofyl)." },
        { name: "CTD", inhouse: true, text: "Meet geleidbaarheid (zoutgehalte), temperatuur en diepte van het water." },
        { name: "ADCP", inhouse: true, text: "Een Acoustic Doppler Current Profiler meet het volledige stromingsprofiel in de waterkolom. Hij kan op de bodem of op een platform gemonteerd worden." },
        { name: "Aquascat", inhouse: true, text: "Een akoestisch instrument dat met geluidsgolven het verloop van de slibconcentratie in de waterkolom boven de bodem meet." },
        { name: "Aquadopp", inhouse: true, text: "Een akoestische stroommeter die de snelheid en de richting van de stroming meet." },
        { name: "LISST-AOBS", inhouse: true, text: "Instrument voor het meten van deeltjesgrootte en sedimentconcentratie in het water." },
        { name: "Videoframe", text: "Een frame met een camera dat beelden van de zeebodem en het onderwaterleven maakt." },
      ] },
      { title: "Scheepsgebonden surveys", items: [
        { name: "Multibeam echosounder (MBES)", text: "Meet met vele geluidsbundels tegelijk de waterdiepte en de weerkaatsing van de zeebodem. Daaruit maken we reliëfkaarten en karakteriseren we het bodemtype." },
        { name: "TOPAS", text: "Een parametrische sub-bottom profiler die met geluid de gelaagdheid van de sedimenten onder de zeebodem in beeld brengt." },
        { name: "ADCP (scheepsromp)", text: "Een ADCP die in de romp van het schip is ingebouwd en tijdens het varen de stroming in de waterkolom meet." },
      ] },
      { title: "Staalnamemateriaal", items: [
        { name: "Van Veen-grijper", text: "Neemt een hap uit de zeebodem. In het labo bepalen we welke sedimenten er liggen, de korrelgrootte en het organisch materiaal." },
        { name: "Reineck corer", text: "Neemt een rechthoekig, vrijwel onverstoord stuk zeebodem, waarin de gelaagdheid van het sediment bewaard blijft." },
        { name: "Box corer", text: "Neemt een groot, vrijwel onverstoord bodemmonster in een bak, bijvoorbeeld om ook het bodemleven en de gelaagdheid te onderzoeken." },
        { name: "Niskin-flessen", text: "Waterstalen vanop de <em>Belgica</em> worden gefilterd. Zo kennen we de echte sedimentconcentratie en ijken we de troebelheidsmetingen. Ook meten we het gehalte aan organische koolstof in zwevend sediment, en brengen we zo de dynamiek van deeltjes in verband met de koolstofcyclus." },
        { name: "Vibrocorer", text: "Drijft een buis met trillingen in de zeebodem om een lange sedimentkern op te halen." },
      ] },
    ],
  },
  fr: {
    inhouse: "Disponible en interne",
    groups: [
      { title: "Plateformes", items: [
        { name: "Trépied benthique", inhouse: true, text: "Un grand cadre métallique posé sur le fond marin, équipé d’instruments qui mesurent sur de longues périodes : CTD (salinité, température et profondeur), capteurs optiques de turbidité, un courantomètre électromagnétique et un petit ADCP." },
        { name: "Cadre de fond", inhouse: true, text: "Un cadre posé sur le fond marin pour fixer des instruments près du fond et y mesurer le courant, la turbidité et le comportement des sédiments." },
        { name: "Bouée de mesure", inhouse: true, text: "Une bouée équipée de capteurs qui mesure en mer pendant de longues périodes et enregistre ou transmet les données." },
        { name: "Rosette", text: "Une couronne de bouteilles d’eau, généralement associée à une CTD, descendue depuis le navire dans la colonne d’eau pour prélever de l’eau à des profondeurs choisies." },
      ] },
      { title: "Capteurs", items: [
        { name: "LISST-200X", inhouse: true, text: "Un instrument laser qui mesure la distribution de taille et la concentration des particules dans l’eau. Nous déterminons ainsi la taille des flocs de vase et leur vitesse de chute." },
        { name: "Particle Camera Pcam3", inhouse: true, text: "Une caméra qui photographie les particules et les flocs de vase dans l’eau afin de déterminer leur taille et leur forme." },
        { name: "Turbidimètres", inhouse: true, text: "Des capteurs optiques qui mesurent la turbidité de l’eau. Après étalonnage, ils donnent la concentration de matière en suspension." },
        { name: "Fluorimètre", inhouse: true, text: "Mesure la fluorescence de l’eau, notamment comme indicateur de la quantité d’algues (chlorophylle)." },
        { name: "CTD", inhouse: true, text: "Mesure la conductivité (salinité), la température et la profondeur de l’eau." },
        { name: "ADCP", inhouse: true, text: "Un Acoustic Doppler Current Profiler mesure le profil complet du courant dans la colonne d’eau. Il peut être fixé sur le fond ou sur une plateforme." },
        { name: "Aquascat", inhouse: true, text: "Un instrument acoustique qui mesure, à l’aide d’ondes sonores, l’évolution de la concentration en vase dans la colonne d’eau au-dessus du fond." },
        { name: "Aquadopp", inhouse: true, text: "Un courantomètre acoustique qui mesure la vitesse et la direction du courant." },
        { name: "LISST-AOBS", inhouse: true, text: "Instrument de mesure de la taille des particules et de la concentration en sédiments dans l’eau." },
        { name: "Cadre vidéo", text: "Un cadre équipé d’une caméra qui filme le fond marin et la vie sous-marine." },
      ] },
      { title: "Levés embarqués sur la coque", items: [
        { name: "Sondeur multifaisceaux (MBES)", text: "Mesure simultanément, avec de nombreux faisceaux acoustiques, la profondeur de l’eau et la réflexion du fond marin. Nous en tirons des cartes de relief et caractérisons le type de fond." },
        { name: "TOPAS", text: "Un sondeur de sédiments paramétrique qui visualise, grâce au son, la stratification des sédiments sous le fond marin." },
        { name: "ADCP (coque du navire)", text: "Un ADCP intégré à la coque du navire, qui mesure le courant dans la colonne d’eau pendant la navigation." },
      ] },
      { title: "Matériel d’échantillonnage", items: [
        { name: "Benne Van Veen", text: "Prélève une portion du fond marin. En laboratoire, nous déterminons les sédiments présents, la granulométrie et la matière organique." },
        { name: "Carottier Reineck", text: "Prélève un bloc rectangulaire de fond marin quasi non perturbé, dans lequel la stratification du sédiment est conservée." },
        { name: "Carottier à boîte (box corer)", text: "Prélève un grand échantillon de fond quasi non perturbé dans une caisse, par exemple pour étudier aussi la vie du fond et la stratification." },
        { name: "Bouteilles Niskin", text: "Les échantillons d’eau prélevés depuis le <em>Belgica</em> sont filtrés. Nous connaissons ainsi la concentration réelle en sédiments et calibrons les mesures de turbidité. Nous mesurons également la teneur en carbone organique des sédiments en suspension, reliant ainsi la dynamique des particules au cycle du carbone." },
        { name: "Carottier vibrant (vibrocorer)", text: "Enfonce un tube dans le fond marin par vibrations pour remonter une longue carotte de sédiment." },
      ] },
    ],
  },
  en: {
    inhouse: "Available in-house",
    groups: [
      { title: "Platforms", items: [
        { name: "Benthic tripod", inhouse: true, text: "A large metal frame on the seabed carrying instruments that measure over long periods: CTD (salinity, temperature and depth), optical turbidity sensors, an electromagnetic current meter and a small ADCP." },
        { name: "Bottom frame", inhouse: true, text: "A frame placed on the seabed to mount instruments close to the bed and measure current, turbidity and sediment behaviour there." },
        { name: "Measuring buoy", inhouse: true, text: "A buoy with sensors that measures at sea over longer periods and stores or transmits the data." },
        { name: "Rosette", text: "A ring of water bottles, usually combined with a CTD, lowered from the ship through the water column to sample water at chosen depths." },
      ] },
      { title: "Sensors", items: [
        { name: "LISST-200X", inhouse: true, text: "A laser instrument that measures the size distribution and concentration of particles in the water. We use it to determine how large mud flocs are and how fast they settle." },
        { name: "Particle Camera Pcam3", inhouse: true, text: "A camera that photographs particles and mud flocs in the water so that we can determine their size and shape." },
        { name: "Turbidity meters", inhouse: true, text: "Optical sensors that measure how turbid the water is. After calibration this gives the concentration of suspended matter." },
        { name: "Fluorimeter", inhouse: true, text: "Measures the fluorescence of the water, among other things as an indicator of the amount of algae (chlorophyll)." },
        { name: "CTD", inhouse: true, text: "Measures conductivity (salinity), temperature and depth of the water." },
        { name: "ADCP", inhouse: true, text: "An Acoustic Doppler Current Profiler measures the full current profile in the water column. It can be mounted on the seabed or on a platform." },
        { name: "Aquascat", inhouse: true, text: "An acoustic instrument that uses sound waves to measure how the mud concentration varies in the water column above the bed." },
        { name: "Aquadopp", inhouse: true, text: "An acoustic current meter that measures the speed and direction of the current." },
        { name: "LISST-AOBS", inhouse: true, text: "Instrument for measuring particle size and sediment concentration in the water." },
        { name: "Video frame", text: "A frame with a camera that records images of the seabed and the life on it." },
      ] },
      { title: "Hull-mounted surveys", items: [
        { name: "Multibeam echosounder (MBES)", text: "Uses many acoustic beams at once to measure water depth and the reflection from the seabed. From this we make relief maps and characterise the seabed type." },
        { name: "TOPAS", text: "A parametric sub-bottom profiler that uses sound to image the layering of the sediments below the seabed." },
        { name: "ADCP (ship’s hull)", text: "An ADCP built into the hull of the ship that measures the current in the water column while sailing." },
      ] },
      { title: "Sampling equipment", items: [
        { name: "Van Veen grab", text: "Takes a bite out of the seabed. In the laboratory we determine which sediments are present, the grain size and the organic matter." },
        { name: "Reineck corer", text: "Takes a rectangular, largely undisturbed block of seabed in which the layering of the sediment is preserved." },
        { name: "Box corer", text: "Takes a large, largely undisturbed seabed sample in a box, for example to also study the life in the seabed and its layering." },
        { name: "Niskin bottles", text: "Water samples taken from the <em>Belgica</em> are filtered. This gives us the actual sediment concentration and lets us calibrate the turbidity measurements. We also measure the organic carbon content of suspended sediment, linking particle dynamics to the carbon cycle." },
        { name: "Vibrocorer", text: "Drives a tube into the seabed with vibrations to recover a long sediment core." },
      ] },
    ],
  },
};
