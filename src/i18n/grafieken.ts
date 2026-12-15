import type { Lang } from "./ui";

type L = Record<Lang, string>;
type S = { key: string; label: L };
export type Panel = {
  title: L;
  unit?: string;
  kind?: "line" | "points";
  range?: [number, number];
  ticks?: number[];
  series: S[];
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
    { title: same("SPM"), unit: "mg/l",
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
    { title: { nl: "Turbulente kinetische energie (TKE)", fr: "Énergie cinétique turbulente (TKE)", en: "Turbulent kinetic energy (TKE)" }, unit: "Pa",
      series: [{ key: "TKE", label: same("TKE") }] },
    { title: { nl: "Tau (τ), gecorrigeerd", fr: "Tau (τ), corrigé", en: "Tau (τ), corrected" }, unit: "Pa", kind: "points",
      series: [{ key: "Cor_Tau", label: { nl: "Tau gecorrigeerd", fr: "Tau corrigé", en: "Tau corrected" } }] },
  ],
};
