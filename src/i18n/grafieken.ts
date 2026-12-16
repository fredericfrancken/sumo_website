import type { Lang } from "./ui";

type L = Record<Lang, string>;
type S = { key: string; label: L };
export type Panel = {
  title: L;
  unit?: string;
  kind?: "line" | "points" | "heatmap";
  heat?: { prefixes: string[]; scale: "sequential" | "diverging"; log?: boolean; range?: [number, number]; yUnit?: string; yMin?: number; yMax?: number; factor?: number };
  range?: [number, number];
  ticks?: number[];
  series?: S[];
  fallback?: { series: S[]; note: L };
};

const same = (s: string): L => ({ nl: s, fr: s, en: s });

// Voorinstelling voor een ADV op de tripode. Kolomnamen komen uit het CSV-bestand.
export const presets: Record<string, Panel[]> = {
  adv: [
    { title: { nl: "Druk", fr: "Pression", en: "Pressure" }, unit: "dbar",
      series: [{ key: "Press", label: { nl: "Druk", fr: "Pression", en: "Pressure" } }] },
    { title: { nl: "Saliniteit", fr: "Salinité", en: "Salinity" }, unit: "PSU",
      series: [{ key: "Sal", label: { nl: "Saliniteit", fr: "Salinité", en: "Salinity" } }] },
    { title: { nl: "Temperatuur", fr: "Température", en: "Temperature" }, unit: "°C",
      series: [{ key: "Temp", label: { nl: "Temperatuur", fr: "Température", en: "Temperature" } }] },
    { title: same("SPM"), unit: "mg/L",
      series: [{ key: "SPM1", label: same("SPM1") }, { key: "SPM2", label: same("SPM2") }],
      fallback: {
        series: [{ key: "OBS1c", label: same("OBS1c") }, { key: "OBS2c", label: same("OBS2c") }],
        note: {
          nl: "SPM1 en SPM2 zijn in dit bestand niet berekend (geen kalibratie). Getoond zijn de OBS-waarden OBS1c en OBS2c, zonder omrekening naar SPM.",
          fr: "SPM1 et SPM2 n’ont pas été calculés dans ce fichier (pas d’étalonnage). Les valeurs OBS1c et OBS2c sont affichées, sans conversion en SPM.",
          en: "SPM1 and SPM2 were not calculated in this file (no calibration). The OBS values OBS1c and OBS2c are shown instead, without conversion to SPM.",
        },
      } },
    { title: { nl: "Stroomsnelheid U", fr: "Vitesse du courant U", en: "Current speed U" }, unit: "m/s",
      series: [{ key: "U", label: { nl: "Snelheid", fr: "Vitesse", en: "Speed" } }] },
    { title: { nl: "Stroomrichting", fr: "Direction du courant", en: "Current direction" }, unit: "°", kind: "points", range: [0, 360], ticks: [0, 90, 180, 270, 360],
      series: [{ key: "Dir_deg", label: { nl: "Richting", fr: "Direction", en: "Direction" } }] },
    { title: { nl: "Turbulente kinetische energie (TKE)", fr: "Énergie cinétique turbulente (TKE)", en: "Turbulent kinetic energy (TKE)" }, unit: "",
      series: [{ key: "TKE", label: same("TKE") }] },
    { title: { nl: "Tau (τ), gecorrigeerd", fr: "Tau (τ), corrigé", en: "Tau (τ), corrected" }, unit: "Pa", kind: "points",
      series: [{ key: "Cor_Tau", label: { nl: "Tau gecorrigeerd", fr: "Tau corrigé", en: "Tau corrected" } }] },
  ],

  // ADP: profielen (East/North/Up/backscatter per niveau) en enkele lijnreeksen.
  adp: [
    { title: { nl: "Stroomsnelheid oost (East)", fr: "Vitesse du courant vers l’est (East)", en: "Eastward current velocity (East)" }, unit: "m/s", kind: "heatmap",
      heat: { prefixes: ["East"], scale: "diverging", yUnit: "m", yMin: 0, factor: 0.01 } },
    { title: { nl: "Stroomsnelheid noord (North)", fr: "Vitesse du courant vers le nord (North)", en: "Northward current velocity (North)" }, unit: "m/s", kind: "heatmap",
      heat: { prefixes: ["North"], scale: "diverging", yUnit: "m", yMin: 0, factor: 0.01 } },
    { title: { nl: "Verticale snelheid (Up)", fr: "Vitesse verticale (Up)", en: "Vertical velocity (Up)" }, unit: "m/s", kind: "heatmap",
      heat: { prefixes: ["Up"], scale: "diverging", yUnit: "m", yMin: 0, factor: 0.01 } },
    { title: { nl: "Backscatter (gemiddelde van 3 bundels)", fr: "Rétrodiffusion (moyenne des 3 faisceaux)", en: "Backscatter (mean of 3 beams)" }, unit: "dB", kind: "heatmap",
      heat: { prefixes: ["1BScat", "2BScat", "3BScat"], scale: "sequential", yUnit: "m", yMin: 0 } },
    { title: same("SPM"), unit: "mg/L",
      series: [{ key: "SPM1", label: same("SPM1") }, { key: "SPM2", label: same("SPM2") }] },
    { title: { nl: "Temperatuur", fr: "Température", en: "Temperature" }, unit: "°C",
      series: [{ key: "Temp", label: { nl: "Temperatuur", fr: "Température", en: "Temperature" } }] },
    { title: { nl: "Saliniteit", fr: "Salinité", en: "Salinity" }, unit: "PSU",
      series: [{ key: "Sal", label: { nl: "Saliniteit", fr: "Salinité", en: "Salinity" } }] },
  ],

  // LISST-100: deeltjesgrootte (grootteklassen in µm als kolomnamen).
  lisst: [
    { title: { nl: "Diepte", fr: "Profondeur", en: "Depth" }, unit: "m",
      series: [{ key: "Depth", label: { nl: "Diepte", fr: "Profondeur", en: "Depth" } }] },
    { title: { nl: "Totale volumeconcentratie", fr: "Concentration volumique totale", en: "Total volume concentration" }, unit: "µL/L",
      series: [{ key: "Vol", label: same("Vol") }] },
    { title: { nl: "Deeltjesgrootte", fr: "Taille des particules", en: "Particle size" }, unit: "µm",
      series: [
        { key: "MD", label: { nl: "Gemiddelde diameter (MD)", fr: "Diamètre moyen (MD)", en: "Mean diameter (MD)" } },
        { key: "SD", label: { nl: "Sauterdiameter (SD)", fr: "Diamètre de Sauter (SD)", en: "Sauter diameter (SD)" } },
      ] },
    { title: { nl: "Deeltjesgrootteverdeling", fr: "Distribution de la taille des particules", en: "Particle size distribution" }, unit: "µL/L", kind: "heatmap",
      heat: { prefixes: [""], scale: "sequential", log: true, yUnit: "µm" } },
  ],
};
