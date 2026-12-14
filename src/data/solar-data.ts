export const DATA_YEAR = 2026;
export const DATA_AUDIT_DATE = '2026-12-01';

export type Locale = 'en' | 'de' | 'fr' | 'ja';
export type CurrencyCode = 'EUR' | 'USD' | 'JPY' | 'GBP' | 'CHF';
export type SystemKey =
  | 'balcony800'
  | 'balcony1600'
  | 'balcony800_bat16'
  | 'balcony2000_bat32'
  | 'portable1000'
  | 'roof6000';
export type OrientationKey = 'south' | 'eastwest' | 'balcony90' | 'flat';
export type SeasonProfileKey =
  | 'north_eu'
  | 'central_eu'
  | 'alpine'
  | 'med_eu'
  | 'jp_pacific'
  | 'us_sunbelt'
  | 'us_north'
  | 'uk_maritime';

export interface CurrencySpec {
  code: CurrencyCode;
  symbol: string;
  rateFromEur: number;
  decimals: number;
  tariffMin: number;
  tariffMax: number;
  tariffStep: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencySpec> = {
  EUR: { code: 'EUR', symbol: '€', rateFromEur: 1.0, decimals: 2, tariffMin: 0.18, tariffMax: 0.55, tariffStep: 0.01 },
  USD: { code: 'USD', symbol: '$', rateFromEur: 1.08, decimals: 2, tariffMin: 0.12, tariffMax: 0.52, tariffStep: 0.01 },
  JPY: { code: 'JPY', symbol: '¥', rateFromEur: 162, decimals: 0, tariffMin: 22, tariffMax: 52, tariffStep: 1 },
  GBP: { code: 'GBP', symbol: '£', rateFromEur: 0.85, decimals: 2, tariffMin: 0.18, tariffMax: 0.45, tariffStep: 0.01 },
  CHF: { code: 'CHF', symbol: 'CHF ', rateFromEur: 0.95, decimals: 2, tariffMin: 0.20, tariffMax: 0.45, tariffStep: 0.01 },
};

export interface MonthMeta {
  idx: number;
  short: Record<Locale, string>;
  full: Record<Locale, string>;
  season: 'winter' | 'shoulder' | 'summer';
}

export const MONTHS_META: MonthMeta[] = [
  { idx: 0, short: { en: 'Jan', de: 'Jan', fr: 'Jan', ja: '1月' }, full: { en: 'January', de: 'Januar', fr: 'Janvier', ja: '1月' }, season: 'winter' },
  { idx: 1, short: { en: 'Feb', de: 'Feb', fr: 'Fév', ja: '2月' }, full: { en: 'February', de: 'Februar', fr: 'Février', ja: '2月' }, season: 'winter' },
  { idx: 2, short: { en: 'Mar', de: 'Mär', fr: 'Mar', ja: '3月' }, full: { en: 'March', de: 'März', fr: 'Mars', ja: '3月' }, season: 'shoulder' },
  { idx: 3, short: { en: 'Apr', de: 'Apr', fr: 'Avr', ja: '4月' }, full: { en: 'April', de: 'April', fr: 'Avril', ja: '4月' }, season: 'shoulder' },
  { idx: 4, short: { en: 'May', de: 'Mai', fr: 'Mai', ja: '5月' }, full: { en: 'May', de: 'Mai', fr: 'Mai', ja: '5月' }, season: 'summer' },
  { idx: 5, short: { en: 'Jun', de: 'Jun', fr: 'Jun', ja: '6月' }, full: { en: 'June', de: 'Juni', fr: 'Juin', ja: '6月' }, season: 'summer' },
  { idx: 6, short: { en: 'Jul', de: 'Jul', fr: 'Jul', ja: '7月' }, full: { en: 'July', de: 'Juli', fr: 'Juillet', ja: '7月' }, season: 'summer' },
  { idx: 7, short: { en: 'Aug', de: 'Aug', fr: 'Aoû', ja: '8月' }, full: { en: 'August', de: 'August', fr: 'Août', ja: '8月' }, season: 'summer' },
  { idx: 8, short: { en: 'Sep', de: 'Sep', fr: 'Sep', ja: '9月' }, full: { en: 'September', de: 'September', fr: 'Septembre', ja: '9月' }, season: 'shoulder' },
  { idx: 9, short: { en: 'Oct', de: 'Okt', fr: 'Oct', ja: '10月' }, full: { en: 'October', de: 'Oktober', fr: 'Octobre', ja: '10月' }, season: 'shoulder' },
  { idx: 10, short: { en: 'Nov', de: 'Nov', fr: 'Nov', ja: '11月' }, full: { en: 'November', de: 'November', fr: 'Novembre', ja: '11月' }, season: 'winter' },
  { idx: 11, short: { en: 'Dec', de: 'Dez', fr: 'Déc', ja: '12月' }, full: { en: 'December', de: 'Dezember', fr: 'Décembre', ja: '12月' }, season: 'winter' },
];

export const SEASON_CURVES: Record<SeasonProfileKey, number[]> = {
  north_eu:    [0.024, 0.044, 0.082, 0.112, 0.138, 0.145, 0.140, 0.119, 0.088, 0.056, 0.030, 0.022],
  central_eu:  [0.031, 0.048, 0.082, 0.106, 0.129, 0.138, 0.135, 0.118, 0.091, 0.060, 0.036, 0.026],
  alpine:      [0.040, 0.056, 0.086, 0.103, 0.119, 0.128, 0.129, 0.115, 0.092, 0.064, 0.038, 0.030],
  med_eu:      [0.050, 0.062, 0.086, 0.098, 0.112, 0.119, 0.123, 0.113, 0.090, 0.068, 0.044, 0.035],
  jp_pacific:  [0.072, 0.077, 0.092, 0.096, 0.101, 0.081, 0.088, 0.098, 0.076, 0.077, 0.071, 0.071],
  us_sunbelt:  [0.062, 0.069, 0.087, 0.095, 0.104, 0.107, 0.104, 0.099, 0.089, 0.077, 0.058, 0.049],
  us_north:    [0.042, 0.057, 0.084, 0.101, 0.118, 0.126, 0.125, 0.111, 0.089, 0.064, 0.044, 0.039],
  uk_maritime: [0.027, 0.046, 0.081, 0.109, 0.134, 0.141, 0.136, 0.118, 0.090, 0.059, 0.034, 0.025],
};

export interface SystemSpec {
  key: SystemKey;
  label: Record<Locale, string>;
  shortTag: Record<Locale, string>;
  dcWatts: number;
  acLimitWatts: number;
  batteryKwh: number;
  baseCostEur: number;
  noBatteryCostEur: number;
  exportRateEur: number;
  plugIn: boolean;
  recommendedBrandSlug: string;
}

export const SYSTEMS: Record<SystemKey, SystemSpec> = {
  balcony800: {
    key: 'balcony800',
    label: {
      en: '880Wp Balcony (No Battery)',
      de: '880Wp Balkon (Ohne Speicher)',
      fr: '880Wc Balcon (Sans Batterie)',
      ja: '880W ベランダ太陽光（蓄電池なし）',
    },
    shortTag: { en: '2×440Wp · 800W AC', de: '2×440Wp · 800W WR', fr: '2×440Wc · 800W AC', ja: '2×440W · 800W出力' },
    dcWatts: 880,
    acLimitWatts: 800,
    batteryKwh: 0,
    baseCostEur: 430,
    noBatteryCostEur: 430,
    exportRateEur: 0,
    plugIn: true,
    recommendedBrandSlug: 'ecoflow',
  },
  balcony1600: {
    key: 'balcony1600',
    label: {
      en: '1,760Wp Bifacial (No Battery)',
      de: '1.760Wp Bifazial (Ohne Speicher)',
      fr: '1 760Wc Bifacial (Sans Batterie)',
      ja: '1,760W 両面パネル（蓄電池なし）',
    },
    shortTag: { en: '4×440Wp · 800W AC', de: '4×440Wp · 800W WR', fr: '4×440Wc · 800W AC', ja: '4×440W · 800W上限' },
    dcWatts: 1760,
    acLimitWatts: 800,
    batteryKwh: 0,
    baseCostEur: 760,
    noBatteryCostEur: 760,
    exportRateEur: 0,
    plugIn: true,
    recommendedBrandSlug: 'zendure',
  },
  balcony800_bat16: {
    key: 'balcony800_bat16',
    label: {
      en: '880Wp + 1.6 kWh Battery',
      de: '880Wp + 1,6 kWh Speicher',
      fr: '880Wc + Batterie 1,6 kWh',
      ja: '880W + 1.6kWh LFP蓄電池',
    },
    shortTag: { en: '2×440Wp · 1.6 kWh LFP', de: '2×440Wp · 1,6 kWh LFP', fr: '2×440Wc · 1,6 kWh LFP', ja: '2×440W · 1.6kWh' },
    dcWatts: 880,
    acLimitWatts: 800,
    batteryKwh: 1.6,
    baseCostEur: 1180,
    noBatteryCostEur: 430,
    exportRateEur: 0,
    plugIn: true,
    recommendedBrandSlug: 'anker-solix',
  },
  balcony2000_bat32: {
    key: 'balcony2000_bat32',
    label: {
      en: '2,000Wp + 3.2 kWh Battery',
      de: '2.000Wp + 3,2 kWh Speicher',
      fr: '2 000Wc + Batterie 3,2 kWh',
      ja: '2,000W + 3.2kWh 蓄電池セット',
    },
    shortTag: { en: '4×500Wp · 3.2 kWh LFP', de: '4×500Wp · 3,2 kWh LFP', fr: '4×500Wc · 3,2 kWh LFP', ja: '4×500W · 3.2kWh' },
    dcWatts: 2000,
    acLimitWatts: 800,
    batteryKwh: 3.2,
    baseCostEur: 1790,
    noBatteryCostEur: 820,
    exportRateEur: 0,
    plugIn: true,
    recommendedBrandSlug: 'anker-solix',
  },
  portable1000: {
    key: 'portable1000',
    label: {
      en: 'Portable 400W + 1.0 kWh Station',
      de: 'Tragbar 400W + 1,0 kWh Powerstation',
      fr: 'Kit Portable 400W + 1,0 kWh',
      ja: 'ポータブル電源 1kWh + 400Wパネル',
    },
    shortTag: { en: 'Off-Grid / Renter / Backup', de: 'Mobil / Notstrom / Mieter', fr: 'Nomade / Secours', ja: '防災・節電・賃貸向け' },
    dcWatts: 400,
    acLimitWatts: 1500,
    batteryKwh: 1.024,
    baseCostEur: 960,
    noBatteryCostEur: 320,
    exportRateEur: 0,
    plugIn: true,
    recommendedBrandSlug: 'jackery',
  },
  roof6000: {
    key: 'roof6000',
    label: {
      en: '6 kWp Rooftop + Export',
      de: '6 kWp Dachanlage + EEG',
      fr: 'Toiture 6 kWc + Revente',
      ja: '屋根設置 6kW + 売電モデル',
    },
    shortTag: { en: 'Homeowner Benchmark', de: 'Hausdach-Referenz', fr: 'Référence Maison', ja: '戸建て比較用' },
    dcWatts: 6000,
    acLimitWatts: 6000,
    batteryKwh: 0,
    baseCostEur: 7900,
    noBatteryCostEur: 7900,
    exportRateEur: 0.08,
    plugIn: false,
    recommendedBrandSlug: 'bluetti',
  },
};

export const SYSTEM_LIST: SystemSpec[] = [
  SYSTEMS.balcony800,
  SYSTEMS.balcony1600,
  SYSTEMS.balcony800_bat16,
  SYSTEMS.balcony2000_bat32,
  SYSTEMS.portable1000,
  SYSTEMS.roof6000,
];

export interface OrientationSpec {
  key: OrientationKey;
  label: Record<Locale, string>;
  tiltNote: string;
  yieldFactor: number;
  selfUseShift: number;
  clippingFactor: number;
}

export const ORIENTATIONS: Record<OrientationKey, OrientationSpec> = {
  south: {
    key: 'south',
    label: { en: 'South 30°', de: 'Süd 30°', fr: 'Sud 30°', ja: '南向き 30°' },
    tiltNote: '100%',
    yieldFactor: 1.0,
    selfUseShift: 0,
    clippingFactor: 1.0,
  },
  eastwest: {
    key: 'eastwest',
    label: { en: 'East–West 15°', de: 'Ost–West 15°', fr: 'Est–Ouest 15°', ja: '東西 15°' },
    tiltNote: '86%',
    yieldFactor: 0.86,
    selfUseShift: 7,
    clippingFactor: 0.35,
  },
  balcony90: {
    key: 'balcony90',
    label: { en: 'Balcony 90°', de: 'Balkon 90°', fr: 'Garde-corps 90°', ja: 'ベランダ垂直 90°' },
    tiltNote: '71%',
    yieldFactor: 0.71,
    selfUseShift: 4,
    clippingFactor: 0.55,
  },
  flat: {
    key: 'flat',
    label: { en: 'Flat 10°', de: 'Flachdach 10°', fr: 'Toit plat 10°', ja: '水平 10°' },
    tiltNote: '91%',
    yieldFactor: 0.91,
    selfUseShift: 2,
    clippingFactor: 0.8,
  },
};

export interface CitySpec {
  slug: string;
  name: string;
  localName: string;
  countryCode: 'DE' | 'AT' | 'CH' | 'FR' | 'JP' | 'US' | 'UK' | 'ES';
  countryName: string;
  primaryLocale: Locale;
  currency: CurrencyCode;
  yieldPerKwp: number;
  defaultTariff: number;
  seasonProfile: SeasonProfileKey;
  co2KgPerKwh: number;
  legalLimit: string;
  uniqueInsight: string;
  deInsight?: string;
  frInsight?: string;
  jaInsight?: string;
}

export const CITIES: CitySpec[] = [
  // Germany (10 cities — primary Engine D blue ocean)
  {
    slug: 'berlin',
    name: 'Berlin',
    localName: 'Berlin',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1030,
    defaultTariff: 0.36,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC inverter / 2,000Wp DC panels (Solarpaket I, simplified MaStR registration)',
    uniqueInsight: 'Berlin sits at 52.5°N with strong May–August irradiance (~52% of annual harvest) and a €0.36/kWh urban tariff, plus periodic IBB SolarPLUS €250 renter grants when funded.',
    deInsight: 'Berlin erreicht bei 30° Süd rund 1.030 kWh/kWp. Durch ~0,36 €/kWh Grundversorgung amortisiert sich ein 880Wp-Set ohne Speicher meist in unter 3 Jahren; das Förderprogramm SolarPLUS (IBB) kann bei Budgetöffnung zusätzlich entlasten.',
  },
  {
    slug: 'munich',
    name: 'Munich',
    localName: 'München',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1185,
    defaultTariff: 0.37,
    seasonProfile: 'alpine',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I); Munich FKG subsidy up to €0.40/Wp for approved balcony kits',
    uniqueInsight: 'Southern Bavaria enjoys Germany’s highest Alpine-foothill solar yield (1,185 kWh/kWp) and clearer winter skies, cutting 2,000Wp + 3.2 kWh battery payback by nearly 11 months versus northern cities.',
    deInsight: 'München gehört mit ~1.185 kWh/kWp zu den sonnenreichsten Großstädten Deutschlands. Selbst ein 2.000Wp-Balkonkraftwerk mit 3,2 kWh Speicher erreicht hier deutlich kürzere Amortisationszeiten als im Norden.',
  },
  {
    slug: 'hamburg',
    name: 'Hamburg',
    localName: 'Hamburg',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 955,
    defaultTariff: 0.38,
    seasonProfile: 'north_eu',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I, Schuko plug permitted under updated VDE draft norms)',
    uniqueInsight: 'Hamburg’s maritime cloud cover limits annual output to ~955 kWh/kWp, making bare 880Wp–1,760Wp kits much safer ROI bets than oversized 3+ kWh batteries that sit empty from November to February.',
    deInsight: 'In Hamburg liefern 1 kWp rund 955 kWh/Jahr bei oft hohen ~0,38 €/kWh Strompreisen. Große Speicher bleiben von November bis Februar oft leer: hier rechnet sich eine 1.760Wp-Ost-West-Anlage ohne Speicher oft schneller.',
  },
  {
    slug: 'cologne',
    name: 'Cologne',
    localName: 'Köln',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1015,
    defaultTariff: 0.37,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I); NRW urban balcony setups qualify as privileged tenant measure (§554 BGB)',
    uniqueInsight: 'Mild Rhine winters give Cologne reliable shoulder-season output in March and October, allowing a 1,760Wp bifacial setup on a south-facing terrace to cover most daytime work-from-home baseload.',
    deInsight: 'Im Rheinland sorgen milde Übergangsmonate für solide Erträge im März und Oktober. Mit 1.015 kWh/kWp und ~0,37 €/kWh deckt ein 880Wp- oder 1.760Wp-Balkonkraftwerk die Grundlast im Homeoffice sehr zuverlässig.',
  },
  {
    slug: 'frankfurt',
    name: 'Frankfurt',
    localName: 'Frankfurt am Main',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1085,
    defaultTariff: 0.36,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I)',
    uniqueInsight: 'Rhine-Main sunshine pushes Frankfurt to 1,085 kWh/kWp: an ideal middle ground where a 1.6 kWh smart-meter-coupled battery starts to break even inside 5.5 years for evening-heavy apartments.',
    deInsight: 'Das Rhein-Main-Gebiet liefert rund 1.085 kWh/kWp. Für Haushalte mit abendlicher Hauptlast und Smart-Meter-Steuerung rückt ein kompakter 1,6-kWh-Speicher hier erstmals in den wirtschaftlichen Bereich.',
  },
  {
    slug: 'stuttgart',
    name: 'Stuttgart',
    localName: 'Stuttgart',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1140,
    defaultTariff: 0.37,
    seasonProfile: 'alpine',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I); Baden-Württemberg municipalities frequently offer €100–€200 local rebates',
    uniqueInsight: 'Stuttgart combines 1,140 kWh/kWp southern irradiance with steep valley topography: watch afternoon shading on west-facing balconies, which can trim 12–18% off nominal PVGIS figures.',
    deInsight: 'Stuttgart bietet starke ~1.140 kWh/kWp, doch im Kessel zählt die reale Verschattung: Nachmittagsschatten durch Hanglage oder Nachbarhäuser kann den Ertrag spürbar drücken.',
  },
  {
    slug: 'dusseldorf',
    name: 'Düsseldorf',
    localName: 'Düsseldorf',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1005,
    defaultTariff: 0.37,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I)',
    uniqueInsight: 'With ~1,005 kWh/kWp and dense urban apartment stock, vertical 90° railing mounts in Düsseldorf still generate ~630 kWh/yr from two 440Wp panels, saving ~€165–€205 annually.',
    deInsight: 'Selbst bei senkrechter 90°-Balkonmontage liefern zwei 440Wp-Module in Düsseldorf noch rund 630 kWh pro Jahr: ein wartungsarmer Einstieg ohne teuren Speicher.',
  },
  {
    slug: 'leipzig',
    name: 'Leipzig',
    localName: 'Leipzig',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1055,
    defaultTariff: 0.36,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I)',
    uniqueInsight: 'Central Saxony gets slightly drier summers than western NRW (1,055 kWh/kWp), rewarding 4-panel East-West splits that stretch 800W output from 8 AM to 7 PM with minimal inverter clipping.',
    deInsight: 'Leipzig profitiert von trockeneren Sommern (~1.055 kWh/kWp). Eine 4-Modul-Ost-West-Aufteilung streckt die 800W-Einspeisung über den ganzen Tag und minimiert Abregelungsverluste.',
  },
  {
    slug: 'freiburg',
    name: 'Freiburg',
    localName: 'Freiburg im Breisgau',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1210,
    defaultTariff: 0.37,
    seasonProfile: 'alpine',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I)',
    uniqueInsight: 'Germany’s sunniest major city (1,210 kWh/kWp) lets a 2,000Wp + 3.2 kWh balcony battery hit over 235 full LFP cycles per year: one of the few German locations where 3 kWh storage clearly wins over 10 years.',
    deInsight: 'Als sonnenreichste Großstadt Deutschlands (~1.210 kWh/kWp) schafft ein 3,2-kWh-Speicher an 2.000Wp in Freiburg über 235 Vollzyklen pro Jahr: ideal für hohe 10-Jahres-Nettoersparnis.',
  },
  {
    slug: 'nuremberg',
    name: 'Nuremberg',
    localName: 'Nürnberg',
    countryCode: 'DE',
    countryName: 'Germany',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1110,
    defaultTariff: 0.36,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.38,
    legalLimit: '800W AC / 2,000Wp DC (Solarpaket I)',
    uniqueInsight: 'Franconia’s 1,110 kWh/kWp irradiance and crisp spring weather make a €430 starter 880Wp kit break even in roughly 2.4 years for households with a 250W+ daytime baseload.',
    deInsight: 'In Nürnberg (~1.110 kWh/kWp) zahlt sich ein klassisches 880Wp-Balkonkraftwerk bei 250W+ Grundlast häufig schon in ca. 2,4 Jahren vollständig ab.',
  },

  // Austria & Switzerland (3 cities — DACH blue ocean)
  {
    slug: 'vienna',
    name: 'Vienna',
    localName: 'Wien',
    countryCode: 'AT',
    countryName: 'Austria',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1165,
    defaultTariff: 0.31,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.16,
    legalLimit: '800W AC Kleinsterzeugungsanlage (2-week grid operator notification, 0% VAT relief rules apply to eligible PV)',
    uniqueInsight: 'Vienna delivers strong Pannonian sunshine (1,165 kWh/kWp), though lower €0.31/kWh retail tariffs stretch battery payback by ~14 months compared to Munich.',
    deInsight: 'Wien bietet starke ~1.165 kWh/kWp, doch bei ~0,31 €/kWh Strompreis rechnet sich ein Balkonkraftwerk ohne Speicher spürbar schneller als ein großes Speicherset.',
  },
  {
    slug: 'zurich',
    name: 'Zurich',
    localName: 'Zürich',
    countryCode: 'CH',
    countryName: 'Switzerland',
    primaryLocale: 'de',
    currency: 'CHF',
    yieldPerKwp: 1135,
    defaultTariff: 0.32,
    seasonProfile: 'alpine',
    co2KgPerKwh: 0.05,
    legalLimit: '600W AC plug-in limit (ESTI standard for T13 Swiss sockets; >600W requires fixed electrician connection)',
    uniqueInsight: 'Important Swiss regulatory check: ESTI still caps standard plug-in sockets at 600W AC (not 800W), which makes 2-panel 800–880Wp setups the sweet spot unless wired by an electrician.',
    deInsight: 'Wichtig für die Schweiz: Laut ESTI liegt die steckerfertige Grenze weiterhin bei 600W AC (T13-Steckdose). 2 Module ohne Überdimensionierung sind hier meist die klügste Wahl.',
  },
  {
    slug: 'graz',
    name: 'Graz',
    localName: 'Graz',
    countryCode: 'AT',
    countryName: 'Austria',
    primaryLocale: 'de',
    currency: 'EUR',
    yieldPerKwp: 1190,
    defaultTariff: 0.30,
    seasonProfile: 'alpine',
    co2KgPerKwh: 0.16,
    legalLimit: '800W AC Kleinsterzeugungsanlage',
    uniqueInsight: 'Styria’s sunny south-of-Alps climate gives Graz 1,190 kWh/kWp: even a 90° apartment railing produces ~740 kWh/yr from an 880Wp bifacial kit.',
    deInsight: 'Graz zählt mit ~1.190 kWh/kWp zu den sonnigsten Städten im DACH-Raum: selbst am 90°-Geländer entstehen rund 740 kWh pro Jahr.',
  },

  // France (6 cities — Engine D French blue ocean)
  {
    slug: 'paris',
    name: 'Paris',
    localName: 'Paris',
    countryCode: 'FR',
    countryName: 'France',
    primaryLocale: 'fr',
    currency: 'EUR',
    yieldPerKwp: 1095,
    defaultTariff: 0.25,
    seasonProfile: 'central_eu',
    co2KgPerKwh: 0.06,
    legalLimit: 'CACSI declaration with Enedis required; NF C 15-100 plug-in rules (keep plug-in kits ≤800–900W on dedicated circuit)',
    uniqueInsight: 'Because France’s EDF Tarif Bleu sits around €0.25/kWh (much lower than Germany’s €0.37/kWh), bare 880Wp plug-and-play kits pay back in ~3.3 years in Paris, whereas €1,200+ batteries take 7–9 years.',
    frInsight: 'Avec le Tarif Bleu EDF autour de 0,25 €/kWh et ~1 095 kWh/kWc à Paris, un kit plug & play 880Wc sans batterie s’amortit en ~3,3 ans, alors qu’une batterie de stockage dépasse souvent 7 ans.',
  },
  {
    slug: 'lyon',
    name: 'Lyon',
    localName: 'Lyon',
    countryCode: 'FR',
    countryName: 'France',
    primaryLocale: 'fr',
    currency: 'EUR',
    yieldPerKwp: 1295,
    defaultTariff: 0.25,
    seasonProfile: 'alpine',
    co2KgPerKwh: 0.06,
    legalLimit: 'Enedis CACSI declaration (free online); check copropriété facade rules for balcony rails',
    uniqueInsight: 'Lyon’s Rhone-valley irradiance (1,295 kWh/kWp) is 18% higher than Paris, letting a 2-panel terrace kit offset ~€195–€240/yr even at France’s moderate grid tariff.',
    frInsight: 'À Lyon (~1 295 kWh/kWc), l’ensoleillement supérieur de 18 % à Paris permet à un kit 880Wc bien orienté d’économiser ~200 à 240 €/an dès la première année.',
  },
  {
    slug: 'marseille',
    name: 'Marseille',
    localName: 'Marseille',
    countryCode: 'FR',
    countryName: 'France',
    primaryLocale: 'fr',
    currency: 'EUR',
    yieldPerKwp: 1560,
    defaultTariff: 0.25,
    seasonProfile: 'med_eu',
    co2KgPerKwh: 0.06,
    legalLimit: 'Enedis CACSI declaration; Mistral wind loads require heavy-duty ballast or certified rail brackets',
    uniqueInsight: 'Marseille’s 1,560 kWh/kWp Mediterranean sun turns plug-and-play solar into a sub-2.5-year payback machine: even a 1.6 kWh battery becomes viable here if you run summer AC in the evening.',
    frInsight: 'Avec 1 560 kWh/kWc, Marseille offre l’un des meilleurs rendements d’Europe : un kit 880Wc s’amortit en moins de 2,5 ans (pensez à un lestage renforcé face au Mistral).',
  },
  {
    slug: 'toulouse',
    name: 'Toulouse',
    localName: 'Toulouse',
    countryCode: 'FR',
    countryName: 'France',
    primaryLocale: 'fr',
    currency: 'EUR',
    yieldPerKwp: 1370,
    defaultTariff: 0.25,
    seasonProfile: 'med_eu',
    co2KgPerKwh: 0.06,
    legalLimit: 'Enedis CACSI declaration',
    uniqueInsight: 'Toulouse’s balanced 1,370 kWh/kWp output and long sunny shoulder seasons make 1,760Wp East-West ground-mount kits deliver remarkably steady 7-month bill reductions.',
    frInsight: 'Toulouse (~1 370 kWh/kWc) combine un bon soleil de printemps et d’automne : un kit bifacial 1 760Wc posé au sol réduit la facture d’avril à octobre.',
  },
  {
    slug: 'bordeaux',
    name: 'Bordeaux',
    localName: 'Bordeaux',
    countryCode: 'FR',
    countryName: 'France',
    primaryLocale: 'fr',
    currency: 'EUR',
    yieldPerKwp: 1320,
    defaultTariff: 0.25,
    seasonProfile: 'med_eu',
    co2KgPerKwh: 0.06,
    legalLimit: 'Enedis CACSI declaration',
    uniqueInsight: 'Atlantic warmth keeps Bordeaux panels slightly cooler in midsummer than inland Provence, preserving inverter efficiency across 1,320 kWh/kWp of annual generation.',
    frInsight: 'À Bordeaux (~1 320 kWh/kWc), la brise atlantique limite la surchauffe des panneaux l’été et assure un rendement très régulier.',
  },
  {
    slug: 'lille',
    name: 'Lille',
    localName: 'Lille',
    countryCode: 'FR',
    countryName: 'France',
    primaryLocale: 'fr',
    currency: 'EUR',
    yieldPerKwp: 1010,
    defaultTariff: 0.25,
    seasonProfile: 'north_eu',
    co2KgPerKwh: 0.06,
    legalLimit: 'Enedis CACSI declaration',
    uniqueInsight: 'In northern France (1,010 kWh/kWp at €0.25/kWh), skip battery packs altogether: stick to a sub-€450 880Wp kit to stay under a 4-year payback.',
    frInsight: 'Dans le Nord (~1 010 kWh/kWc à 0,25 €/kWh), évitez les batteries coûteuses : un kit simple 880Wc sous 450 € reste le choix le plus rationnel.',
  },

  // Japan (5 cities — Engine D Japanese portable solar & battery blue ocean)
  {
    slug: 'tokyo',
    name: 'Tokyo',
    localName: '東京',
    countryCode: 'JP',
    countryName: 'Japan',
    primaryLocale: 'ja',
    currency: 'JPY',
    yieldPerKwp: 1215,
    defaultTariff: 37,
    seasonProfile: 'jp_pacific',
    co2KgPerKwh: 0.44,
    legalLimit: 'Grid plug-in backfeed is NOT permitted on standard Japanese 100V outlets: use off-grid portable power stations + balcony/folding solar panels',
    uniqueInsight: 'Crucial Japan rule: unlike Europe’s 800W grid-tie plugs, Japanese renters use off-grid portable stations (EcoFlow/Jackery/Bluetti) + 200–400W balcony panels. Tokyo’s sunny winters keep monthly harvest surprisingly flat, though pure bill payback is 7–11 years: value comes from combining bill savings + earthquake backup.',
    jaInsight: '日本の賃貸ベランダでは系統連系（コンセント逆潮流）は不可のため、ポータブル電源＋折りたたみソーラーのオフグリッド運用が前提です。東京は冬晴れが多く年間発電が安定（約1,215kWh/kW）しますが、節電だけで元を取るには7〜11年かかるため「防災バックアップ＋日々の節電」の両立で評価するのが現実的です。',
  },
  {
    slug: 'osaka',
    name: 'Osaka',
    localName: '大阪',
    countryCode: 'JP',
    countryName: 'Japan',
    primaryLocale: 'ja',
    currency: 'JPY',
    yieldPerKwp: 1265,
    defaultTariff: 34,
    seasonProfile: 'jp_pacific',
    co2KgPerKwh: 0.44,
    legalLimit: 'Off-grid portable power station + solar panel only (no grid backfeed on standard 100V outlets)',
    uniqueInsight: 'Osaka’s higher Seto Inland Sea sunshine (1,265 kWh/kWp) offsets Kansai Electric’s slightly lower ~¥34/kWh rate, producing ~380–450 kWh/yr from a 400W portable panel array.',
    jaInsight: '大阪は瀬戸内気候で日射量が豊富（約1,265kWh/kW）。関西電力の単価（約34円/kWh）でも400Wパネル×1kWhポタ電で年間約1.2〜1.5万円相当のオフグリッド充電が見込めます。',
  },
  {
    slug: 'nagoya',
    name: 'Nagoya',
    localName: '名古屋',
    countryCode: 'JP',
    countryName: 'Japan',
    primaryLocale: 'ja',
    currency: 'JPY',
    yieldPerKwp: 1310,
    defaultTariff: 35,
    seasonProfile: 'jp_pacific',
    co2KgPerKwh: 0.44,
    legalLimit: 'Off-grid portable power station + solar panel (or licensed residential rooftop FIT)',
    uniqueInsight: 'Tokai’s clear winter sky makes Nagoya one of Japan’s strongest major-city solar spots (1,310 kWh/kWp), ideal for charging a 1–2 kWh LFP station daily for home-office desks and rice cookers.',
    jaInsight: '名古屋は冬の日照が非常に強く約1,310kWh/kW。在宅ワークのPC・モニター電源を1〜2kWhポタ電から賄う運用と好相性です。',
  },
  {
    slug: 'fukuoka',
    name: 'Fukuoka',
    localName: '福岡',
    countryCode: 'JP',
    countryName: 'Japan',
    primaryLocale: 'ja',
    currency: 'JPY',
    yieldPerKwp: 1220,
    defaultTariff: 33,
    seasonProfile: 'jp_pacific',
    co2KgPerKwh: 0.44,
    legalLimit: 'Off-grid portable power station + solar panel',
    uniqueInsight: 'Fukuoka sees stronger spring/summer output with cloudier winter spells off the Genkai Sea; prioritize IP67/IP68 waterproof panels if leaving gear on an exposed balcony.',
    jaInsight: '福岡は春夏の発電が強い一方、冬は曇天が増えます。ベランダ常設ならIP67/IP68防水対応パネルを選ぶと長持ちします。',
  },
  {
    slug: 'sapporo',
    name: 'Sapporo',
    localName: '札幌',
    countryCode: 'JP',
    countryName: 'Japan',
    primaryLocale: 'ja',
    currency: 'JPY',
    yieldPerKwp: 1125,
    defaultTariff: 41,
    seasonProfile: 'north_eu',
    co2KgPerKwh: 0.44,
    legalLimit: 'Off-grid portable power station + solar panel (cold-weather LFP self-heating required below 0°C)',
    uniqueInsight: 'Hokkaido’s high ~¥41/kWh tariff boosts per-kWh savings, but sub-zero winters require LFP batteries with low-temp charge protection or indoor placement.',
    jaInsight: '北海道は電気代単価が高い（約41円/kWh）反面、冬季は氷点下になるため、低温充電保護付きLFPバッテリーを室内に置く運用が必須です。',
  },

  // US, UK & Spain (8 cities — high-CPC EN + ES/UK coverage)
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    localName: 'Los Angeles',
    countryCode: 'US',
    countryName: 'United States',
    primaryLocale: 'en',
    currency: 'USD',
    yieldPerKwp: 1680,
    defaultTariff: 0.38,
    seasonProfile: 'us_sunbelt',
    co2KgPerKwh: 0.25,
    legalLimit: 'Standard US NEC restricts grid-tie plug-in backfeed (use UL-listed zero-export/off-grid portable stations or permitted rooftop solar)',
    uniqueInsight: 'California’s brutal $0.38–$0.48/kWh peak TOU tiers plus 1,680 kWh/kWp sun make off-grid portable solar stations + smart load shifting pay back twice as fast as the US average.',
  },
  {
    slug: 'new-york',
    name: 'New York City',
    localName: 'New York',
    countryCode: 'US',
    countryName: 'United States',
    primaryLocale: 'en',
    currency: 'USD',
    yieldPerKwp: 1320,
    defaultTariff: 0.31,
    seasonProfile: 'us_north',
    co2KgPerKwh: 0.29,
    legalLimit: 'No plug-in grid backfeed under ConEd/NEC; use off-grid portable power stations + south-facing balcony/window panels',
    uniqueInsight: 'ConEd rates around $0.31/kWh give NYC renters meaningful bill offsets on a 400W portable solar kit, provided surrounding high-rises don’t block midday southern sky.',
  },
  {
    slug: 'austin',
    name: 'Austin',
    localName: 'Austin',
    countryCode: 'US',
    countryName: 'United States',
    primaryLocale: 'en',
    currency: 'USD',
    yieldPerKwp: 1580,
    defaultTariff: 0.16,
    seasonProfile: 'us_sunbelt',
    co2KgPerKwh: 0.39,
    legalLimit: 'ERCOT outage resilience is the primary driver; low $0.16/kWh grid rate lengthens pure ROI',
    uniqueInsight: 'Honest Texas math: despite huge 1,580 kWh/kWp sunshine, Austin’s low $0.16/kWh grid rate stretches portable battery ROI past 8 years: buy for ERCOT grid outage security, not quick cash payback.',
  },
  {
    slug: 'salt-lake-city',
    name: 'Salt Lake City',
    localName: 'Salt Lake City',
    countryCode: 'US',
    countryName: 'United States',
    primaryLocale: 'en',
    currency: 'USD',
    yieldPerKwp: 1610,
    defaultTariff: 0.14,
    seasonProfile: 'us_sunbelt',
    co2KgPerKwh: 0.45,
    legalLimit: 'Utah HB 340 (effective 2025/2026) legalized UL-listed ≤1,200W plug-in balcony solar without utility interconnection fees',
    uniqueInsight: 'Utah is America’s pioneer state for legal plug-in balcony solar (HB 340, up to 1,200W). High 1,610 kWh/kWp elevation sun partially offsets Utah’s low $0.14/kWh electricity rate.',
  },
  {
    slug: 'boston',
    name: 'Boston',
    localName: 'Boston',
    countryCode: 'US',
    countryName: 'United States',
    primaryLocale: 'en',
    currency: 'USD',
    yieldPerKwp: 1290,
    defaultTariff: 0.33,
    seasonProfile: 'us_north',
    co2KgPerKwh: 0.28,
    legalLimit: 'Off-grid portable station for renters; Mass Save + net metering for permitted rooftop',
    uniqueInsight: 'Massachusetts has some of the highest residential power rates in the US (~$0.33/kWh), allowing a well-sited 6kW rooftop array or portable peak-shaving rig to earn strong annual credits.',
  },
  {
    slug: 'london',
    name: 'London',
    localName: 'London',
    countryCode: 'UK',
    countryName: 'United Kingdom',
    primaryLocale: 'en',
    currency: 'GBP',
    yieldPerKwp: 990,
    defaultTariff: 0.26,
    seasonProfile: 'uk_maritime',
    co2KgPerKwh: 0.21,
    legalLimit: 'BS 7671 historically restricted standard 13A plug-in backfeed; UK government consultation on plug-in balcony solar safety rules ongoing in 2026',
    uniqueInsight: 'London averages ~990 kWh/kWp with an Ofgem cap around £0.26/kWh. Verify dedicated radial-circuit / BS 7671 compliance before plugging in grid-tie kits, or use off-grid portable batteries.',
  },
  {
    slug: 'madrid',
    name: 'Madrid',
    localName: 'Madrid',
    countryCode: 'ES',
    countryName: 'Spain',
    primaryLocale: 'en',
    currency: 'EUR',
    yieldPerKwp: 1640,
    defaultTariff: 0.22,
    seasonProfile: 'med_eu',
    co2KgPerKwh: 0.19,
    legalLimit: 'Plug-in kits ≤800W without surplus export (sin excedentes) enjoy streamlined Spanish autoconsumo rules',
    uniqueInsight: 'Madrid’s high-plateau 1,640 kWh/kWp sun makes an 880Wp balcony kit pay back in roughly 2.1–2.6 years despite Spain’s moderate €0.22/kWh PVPC electricity rate.',
  },
  {
    slug: 'barcelona',
    name: 'Barcelona',
    localName: 'Barcelona',
    countryCode: 'ES',
    countryName: 'Spain',
    primaryLocale: 'en',
    currency: 'EUR',
    yieldPerKwp: 1550,
    defaultTariff: 0.22,
    seasonProfile: 'med_eu',
    co2KgPerKwh: 0.19,
    legalLimit: 'Plug-in balcony solar ≤800W (sin excedentes)',
    uniqueInsight: 'Barcelona apartment balconies get 1,550 kWh/kWp and warm afternoon sun: pairing two 440Wp panels directly with midday A/C load yields ~80%+ self-consumption with zero battery needed.',
  },
];

export const CITY_BY_SLUG: Record<string, CitySpec> = Object.fromEntries(CITIES.map((c) => [c.slug, c]));

export interface SolarInput {
  citySlug: string;
  systemKey: SystemKey;
  orientation: OrientationKey;
  currency?: CurrencyCode;
  tariff?: number;
  daytimeUsagePct?: number; // 25..95
  inflationOn?: boolean;
  customCostLocal?: number;
  shadingLossPct?: number; // 0..40% balcony overhang / tree shade
  subsidyLocal?: number;   // municipal grant / rebate subtracted from upfront cost
}

export interface MonthlyPoint {
  idx: number;
  short: Record<Locale, string>;
  full: Record<Locale, string>;
  season: 'winter' | 'shoulder' | 'summer';
  kwh: number;
  selfUsedKwh: number;
  creditLocal: number;
}

export interface YearlyRow {
  year: number;
  kwh: number;
  savingsLocal: number;
  cumulativeLocal: number;
  crossedBreakeven: boolean;
}

export interface BatteryVerdict {
  hasBattery: boolean;
  verdict: 'worth-it' | 'borderline' | 'skip-battery' | 'no-battery';
  extraCostLocal: number;
  extraAnnualSavingsLocal: number;
  marginalPaybackYears: number;
  noBatteryPaybackYears: number;
  noBatteryTenYearNetLocal: number;
  tenYearDeltaLocal: number;
}

export interface SolarResult {
  city: CitySpec;
  system: SystemSpec;
  orientation: OrientationSpec;
  currency: CurrencySpec;
  tariffLocal: number;
  upfrontCostLocal: number;
  grossAnnualKwh: number;
  clippingLossPct: number;
  netAnnualKwh: number;
  effectiveSelfUsePct: number;
  year1SavingsLocal: number;
  paybackYears: number;
  tenYearNetLocal: number;
  fifteenYearNetLocal: number;
  roiMultiple10Yr: number;
  co2KgPerYear: number;
  treesEquivalent: number;
  monthly: MonthlyPoint[];
  peakMonthIdx: number;
  maxMonthKwh: number;
  rows: YearlyRow[];
  batteryComparison: BatteryVerdict;
}

function calcCore(
  city: CitySpec,
  dcWatts: number,
  acLimitWatts: number,
  batteryKwh: number,
  exportRateEur: number,
  costEur: number,
  customCostLocal: number | undefined,
  orientation: OrientationSpec,
  currency: CurrencySpec,
  tariffLocal: number,
  daytimeUsagePct: number,
  inflationOn: boolean,
  shadingLossPct = 0,
  subsidyLocal = 0
) {
  const fx = currency.rateFromEur;
  const grossUpfront =
    customCostLocal && customCostLocal > 0 ? Math.round(customCostLocal) : Math.round(costEur * fx);
  const upfrontCostLocal = Math.max(50, grossUpfront - Math.max(0, Math.round(subsidyLocal)));
  const shadeFactor = Math.max(0.5, Math.min(1, 1 - Math.max(0, Math.min(45, shadingLossPct)) / 100));
  const kwp = dcWatts / 1000;
  const grossAnnualKwh = kwp * city.yieldPerKwp * orientation.yieldFactor * shadeFactor;

  // 800W AC inverter clipping when DC/AC > 1.15 (battery DC-coupled MPPT absorbs most clipping!)
  const dcAcRatio = dcWatts / Math.max(1, acLimitWatts);
  let rawClipLoss = 0;
  if (dcAcRatio > 1.15) {
    rawClipLoss = Math.min(0.18, (dcAcRatio - 1.15) * 0.085 * orientation.clippingFactor);
    if (batteryKwh > 0) {
      // DC-coupled solar battery charges directly at up to 2,000W DC, cutting AC clipping by ~70%
      rawClipLoss *= 0.3;
    }
  }
  const netAnnualKwh = grossAnnualKwh * (1 - rawClipLoss);

  // Self-consumption model:
  // Smaller arrays (880Wp) naturally self-consume more of their output; larger arrays (2000Wp+) spill midday surplus unless buffered by LFP storage.
  const sizeSelfUseShift =
    dcWatts <= 500 ? 22 : dcWatts <= 950 ? 10 : dcWatts <= 1850 ? -4 : dcWatts <= 2500 ? -10 : -22;
  const baseSelfUsePct = Math.max(24, Math.min(92, daytimeUsagePct + sizeSelfUseShift + orientation.selfUseShift));

  let effectiveSelfUsePct = baseSelfUsePct;
  if (batteryKwh > 0) {
    // Each kWh of LFP storage captures surplus daytime energy subject to 88% round-trip efficiency
    const surplusShare = Math.max(0, 100 - baseSelfUsePct);
    const captureFraction = Math.min(0.82, (batteryKwh / Math.max(0.6, kwp * 1.45)) * 0.58);
    const recoveredPct = surplusShare * captureFraction * 0.88;
    effectiveSelfUsePct = Math.min(95, baseSelfUsePct + recoveredPct);
  }

  const effSelfUse = effectiveSelfUsePct / 100;
  const exportRateLocal = exportRateEur * fx;
  const blendedValue = effSelfUse * tariffLocal + (1 - effSelfUse) * exportRateLocal;
  const year1SavingsLocal = netAnnualKwh * blendedValue;

  const inflationRate = inflationOn ? 0.025 : 0;
  const degRate = batteryKwh > 0 ? 0.0085 : 0.005; // LFP battery calendar + cycle fade slightly higher than bare panels
  let cumulative = -upfrontCostLocal;
  let paybackYears: number | null = null;
  const rows: YearlyRow[] = [];
  let tenYearNetLocal = 0;

  for (let y = 1; y <= 15; y++) {
    const kwhY = netAnnualKwh * Math.pow(1 - degRate, y - 1);
    const savingsY = year1SavingsLocal * Math.pow(1 - degRate, y - 1) * Math.pow(1 + inflationRate, y - 1);
    const prevCum = cumulative;
    cumulative += savingsY;
    let crossed = false;
    if (paybackYears === null && cumulative >= 0) {
      const frac = Math.max(0, Math.min(1, -prevCum / Math.max(1, savingsY)));
      paybackYears = y - 1 + frac;
      crossed = true;
    }
    if (y === 10) tenYearNetLocal = cumulative;
    if (y <= 10) {
      rows.push({
        year: y,
        kwh: Math.round(kwhY),
        savingsLocal: savingsY,
        cumulativeLocal: cumulative,
        crossedBreakeven: crossed,
      });
    }
  }

  if (paybackYears === null) {
    paybackYears = upfrontCostLocal / Math.max(1, year1SavingsLocal);
  }

  return {
    upfrontCostLocal,
    grossAnnualKwh,
    clippingLossPct: Math.round(rawClipLoss * 1000) / 10,
    netAnnualKwh,
    effectiveSelfUsePct: Math.round(effectiveSelfUsePct),
    blendedValue,
    year1SavingsLocal,
    paybackYears,
    tenYearNetLocal,
    fifteenYearNetLocal: cumulative,
    rows,
  };
}

export function computeSolarPayback(input: SolarInput): SolarResult {
  const city = CITY_BY_SLUG[input.citySlug] || CITY_BY_SLUG.berlin;
  const system = SYSTEMS[input.systemKey] || SYSTEMS.balcony2000_bat32;
  const orientation = ORIENTATIONS[input.orientation] || ORIENTATIONS.south;
  const currency = CURRENCIES[input.currency || city.currency] || CURRENCIES.EUR;

  // Convert city default tariff if user switched currency away from city's native currency
  const defaultTariffInCurrency =
    currency.code === city.currency
      ? city.defaultTariff
      : (city.defaultTariff / CURRENCIES[city.currency].rateFromEur) * currency.rateFromEur;
  const tariffLocal =
    typeof input.tariff === 'number' && input.tariff > 0 ? input.tariff : Number(defaultTariffInCurrency.toFixed(currency.decimals));
  const daytimeUsagePct = Math.max(25, Math.min(95, Math.round(input.daytimeUsagePct ?? 58)));
  const inflationOn = input.inflationOn !== false;
  const shadingLossPct = Math.max(0, Math.min(45, Math.round(input.shadingLossPct ?? 0)));
  const subsidyLocal = Math.max(0, Math.round(input.subsidyLocal ?? 0));

  const main = calcCore(
    city,
    system.dcWatts,
    system.acLimitWatts,
    system.batteryKwh,
    system.exportRateEur,
    system.baseCostEur,
    input.customCostLocal,
    orientation,
    currency,
    tariffLocal,
    daytimeUsagePct,
    inflationOn,
    shadingLossPct,
    subsidyLocal
  );

  // Honest Battery vs No-Battery comparison baseline (aligned 1:1 with the exact bare preset users switch to!)
  const bareMatchKey: SystemKey =
    system.key === 'balcony2000_bat32'
      ? 'balcony1600'
      : system.key === 'balcony800_bat16'
        ? 'balcony800'
        : system.key === 'portable1000'
          ? 'balcony800'
          : system.key;
  let batteryComparison: BatteryVerdict;
  if (system.batteryKwh > 0) {
    const bareSys = SYSTEMS[bareMatchKey];
    const compareDcWatts = system.key === 'portable1000' ? system.dcWatts : bareSys.dcWatts;
    const compareCostEur = system.key === 'portable1000' ? system.noBatteryCostEur : bareSys.baseCostEur;
    const noBat = calcCore(
      city,
      compareDcWatts,
      bareSys.acLimitWatts,
      0,
      bareSys.exportRateEur,
      compareCostEur,
      undefined,
      orientation,
      currency,
      tariffLocal,
      daytimeUsagePct,
      inflationOn,
      shadingLossPct,
      Math.min(subsidyLocal, Math.round(compareCostEur * currency.rateFromEur * 0.5))
    );
    const extraCostLocal = Math.max(1, main.upfrontCostLocal - noBat.upfrontCostLocal);
    const extraAnnualSavingsLocal = Math.max(0, main.year1SavingsLocal - noBat.year1SavingsLocal);
    const marginalPaybackYears = extraAnnualSavingsLocal > 1 ? extraCostLocal / extraAnnualSavingsLocal : 25;
    const tenYearDeltaLocal = main.tenYearNetLocal - noBat.tenYearNetLocal;
    const verdict: BatteryVerdict['verdict'] =
      marginalPaybackYears <= 6.2 && tenYearDeltaLocal > 0
        ? 'worth-it'
        : marginalPaybackYears <= 8.8
          ? 'borderline'
          : 'skip-battery';

    batteryComparison = {
      hasBattery: true,
      verdict,
      extraCostLocal,
      extraAnnualSavingsLocal,
      marginalPaybackYears: Math.round(marginalPaybackYears * 10) / 10,
      noBatteryPaybackYears: Math.round(noBat.paybackYears * 10) / 10,
      noBatteryTenYearNetLocal: Math.round(noBat.tenYearNetLocal),
      tenYearDeltaLocal: Math.round(tenYearDeltaLocal),
    };
  } else {
    batteryComparison = {
      hasBattery: false,
      verdict: 'no-battery',
      extraCostLocal: 0,
      extraAnnualSavingsLocal: 0,
      marginalPaybackYears: 0,
      noBatteryPaybackYears: Math.round(main.paybackYears * 10) / 10,
      noBatteryTenYearNetLocal: Math.round(main.tenYearNetLocal),
      tenYearDeltaLocal: 0,
    };
  }

  const shares = SEASON_CURVES[city.seasonProfile] || SEASON_CURVES.central_eu;
  let peakMonthIdx = 5;
  let maxMonthKwh = 0;
  const monthly: MonthlyPoint[] = MONTHS_META.map((m, i) => {
    const kwh = main.netAnnualKwh * shares[i];
    if (kwh > maxMonthKwh) {
      maxMonthKwh = kwh;
      peakMonthIdx = i;
    }
    return {
      idx: i,
      short: m.short,
      full: m.full,
      season: m.season,
      kwh,
      selfUsedKwh: kwh * (main.effectiveSelfUsePct / 100),
      creditLocal: kwh * main.blendedValue,
    };
  });

  const co2KgPerYear = main.netAnnualKwh * city.co2KgPerKwh;
  const roiMultiple10Yr = (main.tenYearNetLocal + main.upfrontCostLocal) / Math.max(1, main.upfrontCostLocal);

  return {
    city,
    system,
    orientation,
    currency,
    tariffLocal,
    upfrontCostLocal: main.upfrontCostLocal,
    grossAnnualKwh: Math.round(main.grossAnnualKwh),
    clippingLossPct: main.clippingLossPct,
    netAnnualKwh: Math.round(main.netAnnualKwh),
    effectiveSelfUsePct: main.effectiveSelfUsePct,
    year1SavingsLocal: main.year1SavingsLocal,
    paybackYears: Math.round(main.paybackYears * 10) / 10,
    tenYearNetLocal: Math.round(main.tenYearNetLocal),
    fifteenYearNetLocal: Math.round(main.fifteenYearNetLocal),
    roiMultiple10Yr: Math.round(roiMultiple10Yr * 10) / 10,
    co2KgPerYear: Math.round(co2KgPerYear),
    treesEquivalent: Math.max(1, Math.round(co2KgPerYear / 22)),
    monthly,
    peakMonthIdx,
    maxMonthKwh,
    rows: main.rows,
    batteryComparison,
  };
}

export function formatMoney(amount: number, code: CurrencyCode = 'EUR', decimals?: number): string {
  const spec = CURRENCIES[code] || CURRENCIES.EUR;
  const dec = typeof decimals === 'number' ? decimals : code === 'JPY' ? 0 : 0;
  const absVal = Math.abs(amount);
  const formatted = absVal.toLocaleString('en-US', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
  return `${amount < 0 ? '-' : ''}${spec.symbol}${formatted}`;
}

export function formatTariff(tariff: number, code: CurrencyCode = 'EUR'): string {
  const spec = CURRENCIES[code] || CURRENCIES.EUR;
  return `${spec.symbol}${tariff.toFixed(spec.decimals)}/kWh`;
}

export interface HardwareKitSpec {
  slug: 'ecoflow' | 'anker-solix' | 'zendure' | 'jackery' | 'bluetti';
  brand: string;
  flagshipModel: string;
  badge: string;
  bestFor: string;
  priceEur: string;
  priceUsd: string;
  priceJpy: string;
  maxSolarInputW: number;
  mpptCount: number;
  baseBatteryKwh: number;
  maxBatteryKwh: number;
  acOutputW: number;
  ipRating: string;
  coldWeatherHeating: boolean;
  smartMeterSupport: string;
  warrantyYears: number;
  officialUrl: string;
  summary: string;
  pros: string[];
  cons: string[];
  whoShouldSkip: string;
}

export const HARDWARE_KITS: HardwareKitSpec[] = [
  {
    slug: 'anker-solix',
    brand: 'Anker SOLIX',
    flagshipModel: 'Solarbank 2 Pro / 3 Pro',
    badge: 'Best All-In-One EU',
    bestFor: '4-Panel 2,000Wp DE/FR Balconies',
    priceEur: '€1,099 – €1,899',
    priceUsd: '$1,199 – $1,999',
    priceJpy: '¥169,900 – ¥249,900',
    maxSolarInputW: 2400,
    mpptCount: 4,
    baseBatteryKwh: 1.6,
    maxBatteryKwh: 9.6,
    acOutputW: 800,
    ipRating: 'IP65',
    coldWeatherHeating: true,
    smartMeterSupport: 'Anker Smart Meter + Shelly Pro 3EM',
    warrantyYears: 10,
    officialUrl: 'https://www.ankersolix.com/',
    summary: 'Integrates microinverter, 4 independent MPPTs, and expandable 1.6 kWh LFP storage in one weatherproof IP65 chassis with zero messy external wiring.',
    pros: [
      '4 independent MPPTs handle mixed East/West/shaded balcony panels cleanly',
      'Built-in 800W inverter + 1,000W off-grid emergency socket in one box',
      'Direct Shelly Pro 3EM integration for zero-export dynamic watt matching',
    ],
    cons: [
      'Higher upfront cost than bare 800W microinverter kits (longer ROI if daytime baseload is already >70%)',
      'Proprietary expansion battery stack locks you into Anker ecosystem',
    ],
    whoShouldSkip: 'Skip if you work from home all day with 300W+ constant baseload and only run 2 panels: a bare €430 kit pays back 3 years faster.',
  },
  {
    slug: 'ecoflow',
    brand: 'EcoFlow',
    flagshipModel: 'STREAM Ultra / PowerStream',
    badge: 'Best Smart Ecosystem',
    bestFor: 'Renters & Smart-Plug Rooms',
    priceEur: '€899 – €1,699',
    priceUsd: '$949 – $1,799',
    priceJpy: '¥143,000 – ¥229,000',
    maxSolarInputW: 2000,
    mpptCount: 4,
    baseBatteryKwh: 1.92,
    maxBatteryKwh: 11.5,
    acOutputW: 800,
    ipRating: 'IP65 (STREAM)',
    coldWeatherHeating: true,
    smartMeterSupport: 'EcoFlow Smart Plugs + Shelly 3EM + Tibber',
    warrantyYears: 10,
    officialUrl: 'https://www.ecoflow.com/',
    summary: 'Strongest app telemetry and smart-plug load-following ecosystem: ideal for renters who cannot touch their breaker panel to install a DIN-rail smart meter.',
    pros: [
      'Smart plugs dispatch exact wattage to fridge/desk/AC without electrician breaker work',
      'Modular DELTA series doubles as portable camping & outage power station in Japan/US',
      'Dynamic TOU tariff support (Tibber / Octopus) for winter grid arbitrage',
    ],
    cons: [
      'Legacy PowerStream microinverter runs warm in direct summer sun unless shaded',
      'App relies heavily on cloud connectivity for smart-plug automation rules',
    ],
    whoShouldSkip: 'Skip if you want strict 100% local LAN-only Home Assistant control with zero cloud dependency.',
  },
  {
    slug: 'zendure',
    brand: 'Zendure',
    flagshipModel: 'SolarFlow 800 Pro / Hyper 2000',
    badge: 'Best Value Storage',
    bestFor: 'DIYers & Home Assistant Users',
    priceEur: '€799 – €1,499',
    priceUsd: '$899 – $1,599',
    priceJpy: '¥128,000 – ¥210,000',
    maxSolarInputW: 2400,
    mpptCount: 4,
    baseBatteryKwh: 1.92,
    maxBatteryKwh: 11.5,
    acOutputW: 800,
    ipRating: 'IP65',
    coldWeatherHeating: true,
    smartMeterSupport: 'Shelly Pro 3EM + Ecotracker + MQTT Local',
    warrantyYears: 10,
    officialUrl: 'https://www.zendure.com/',
    summary: 'Lowest cost per kWh among mainstream balcony storage systems, with bidirectional AC charging for dynamic electricity tariffs and strong Shelly/MQTT community support.',
    pros: [
      'Best €/kWh storage ratio: shaves ~8–12 months off battery payback vs pricier rivals',
      'Bidirectional AC inverter charges from cheap night-time dynamic tariffs in winter',
      'Open Shelly & Ecotracker IR optical meter reading (no electrician needed)',
    ],
    cons: [
      'Firmware updates occasionally require careful app re-pairing after major releases',
      'Less retail availability in Japan and North America than EcoFlow or Jackery',
    ],
    whoShouldSkip: 'Skip if you prefer plug-and-forget consumer polish over tweaking smart-meter schedules and dynamic tariffs.',
  },
  {
    slug: 'jackery',
    brand: 'Jackery',
    flagshipModel: 'Explorer 1000 v2 / HomePower 2000',
    badge: 'Best Portable JP/US',
    bestFor: 'Japan Disaster Backup & US Renters',
    priceEur: '€849 – €1,599',
    priceUsd: '$799 – $1,699',
    priceJpy: '¥139,800 – ¥239,800',
    maxSolarInputW: 800,
    mpptCount: 2,
    baseBatteryKwh: 1.07,
    maxBatteryKwh: 2.04,
    acOutputW: 1500,
    ipRating: 'IP68 (SolarSaga Panels)',
    coldWeatherHeating: false,
    smartMeterSupport: 'Off-grid AC pass-through + App TOU schedule',
    warrantyYears: 5,
    officialUrl: 'https://www.jackery.com/',
    summary: 'Gold standard for lightweight off-grid portable solar in Japan and the US, pairing ultra-quiet LFP stations with IP68 folding SolarSaga panels.',
    pros: [
      'Whisper-quiet (<30 dB) indoor charging for Japanese apartments and bedroom desks',
      'Fast 1-hour emergency AC wall recharge before typhoons or winter storms',
      'Market-leading Japan/US service network and 4,000-cycle LFP longevity',
    ],
    cons: [
      'Not designed for 800W European Schuko grid-tie backfeed (off-grid circuits only)',
      'Pure electricity-bill payback takes 7–11 years: justify via backup + outdoor utility',
    ],
    whoShouldSkip: 'Skip for German/French grid-tie Balkonkraftwerk payback: choose Anker SOLIX, EcoFlow STREAM, or Zendure instead.',
  },
  {
    slug: 'bluetti',
    brand: 'BLUETTI',
    flagshipModel: 'AC200L / EnergyPro Balcony',
    badge: 'Best High-Output',
    bestFor: 'High-Watt Appliances & Expandable Backup',
    priceEur: '€999 – €1,799',
    priceUsd: '$1,099 – $1,899',
    priceJpy: '¥159,800 – ¥259,800',
    maxSolarInputW: 1200,
    mpptCount: 2,
    baseBatteryKwh: 2.048,
    maxBatteryKwh: 8.192,
    acOutputW: 2400,
    ipRating: 'Indoor / IP65 Expansion',
    coldWeatherHeating: true,
    smartMeterSupport: 'BLUETTI App TOU + Smart Load',
    warrantyYears: 5,
    officialUrl: 'https://www.bluettipower.com/',
    summary: 'Heavy-duty 2,400W AC inverter output powers kettles, microwaves, and portable air conditioners off-grid while scaling up to 8 kWh with B210/B300K expansion packs.',
    pros: [
      'Massive 2,400W continuous AC output handles high-draw kitchen & HVAC loads',
      '1,200W solar input recharges 2 kWh battery in under 2.5 peak sun hours',
      'Strong presence across EU, US, UK, and Japan markets',
    ],
    cons: [
      'Heavier chassis (~28 kg) than compact 1 kWh renter stations',
      'EU grid-tie smart-meter ecosystem is less mature than Anker SOLIX or Zendure',
    ],
    whoShouldSkip: 'Skip if you need a lightweight balcony unit under 15 kg or ultra-cheap 800W no-battery payback.',
  },
];

export const HARDWARE_BY_SLUG: Record<string, HardwareKitSpec> = Object.fromEntries(
  HARDWARE_KITS.map((k) => [k.slug, k])
);

export interface ComparePageSpec {
  slug: string;
  title: string;
  h1: string;
  metaDesc: string;
  leftSlug: HardwareKitSpec['slug'];
  rightSlug: HardwareKitSpec['slug'];
  winnerSlug: HardwareKitSpec['slug'];
  winnerHeadline: string;
  verdictSummary: string;
  presetUrl: string;
  scenarios: { label: string; winner: string; reason: string }[];
  walkAwayRule: string;
}

export const COMPARE_PAGES: ComparePageSpec[] = [
  {
    slug: 'anker-solix-vs-ecoflow',
    title: 'Anker SOLIX vs EcoFlow Balcony Solar (2026 Payback)',
    h1: 'Anker SOLIX Solarbank vs EcoFlow STREAM: 2026 Payback & Spec Verdict',
    metaDesc: 'Side-by-side 2026 comparison of Anker SOLIX Solarbank 2/3 Pro vs EcoFlow STREAM: 4-MPPT clipping, Shelly 3EM support, real 10-year ROI, and when to skip both.',
    leftSlug: 'anker-solix',
    rightSlug: 'ecoflow',
    winnerSlug: 'anker-solix',
    winnerHeadline: 'Anker SOLIX wins for permanent 4-panel balconies; EcoFlow wins for renters using smart plugs.',
    verdictSummary: 'On a 2,000Wp Berlin or Munich balcony, Anker SOLIX Solarbank 2/3 Pro edges out EcoFlow on all-in-one IP65 simplicity and outdoor winter durability. EcoFlow wins hands-down if your landlord forbids installing a Shelly Pro 3EM in the breaker box and you rely on room smart plugs.',
    presetUrl: '/?city=munich&system=balcony2000_bat32&orient=south',
    scenarios: [
      { label: '4-panel mixed East/West balcony (DE/AT)', winner: 'Anker SOLIX', reason: '4 independent MPPTs + single outdoor IP65 box cut wiring losses and simplify balcony rail setup.' },
      { label: 'Renter without breaker-panel access', winner: 'EcoFlow', reason: 'EcoFlow Smart Plugs dynamically match fridge/desk loads without touching the fuse box.' },
      { label: 'Dual-use camping + apartment backup (JP/US)', winner: 'EcoFlow', reason: 'DELTA / STREAM portability makes the battery useful beyond the balcony.' },
      { label: 'Work-from-home with 350W daytime baseload', winner: 'Skip Battery', reason: 'A bare €430 880Wp kit already achieves ~75%+ self-consumption and breaks even 3 years sooner.' },
    ],
    walkAwayRule: 'Walk away from BOTH battery systems if your electricity tariff is below €0.24/kWh (e.g., northern France or Texas) and you have under 1,200Wp of panels: bare microinverters beat storage on 10-year net cash.',
  },
  {
    slug: 'anker-solix-vs-zendure',
    title: 'Anker SOLIX vs Zendure SolarFlow (2026 ROI Test)',
    h1: 'Anker SOLIX Solarbank vs Zendure SolarFlow 800 / Hyper 2000 (2026)',
    metaDesc: 'Anker SOLIX vs Zendure SolarFlow compared on €/kWh battery cost, winter dynamic-tariff AC charging, Shelly 3EM latency, and 10-year payback math.',
    leftSlug: 'anker-solix',
    rightSlug: 'zendure',
    winnerSlug: 'zendure',
    winnerHeadline: 'Zendure wins on €/kWh payback speed; Anker SOLIX wins on plug-and-forget reliability.',
    verdictSummary: 'Zendure typically undercuts Anker SOLIX by €200–€350 for comparable 1.9–3.8 kWh LFP capacity and includes bidirectional AC grid charging for cheap night-time Tibber/Awattar tariffs. Anker SOLIX counters with smoother firmware stability and simpler single-app onboarding.',
    presetUrl: '/?city=berlin&system=balcony2000_bat32&orient=eastwest',
    scenarios: [
      { label: 'Fastest battery payback (€/kWh cost)', winner: 'Zendure', reason: 'Lower upfront street price trims 8–12 months off marginal battery break-even.' },
      { label: 'Dynamic hourly tariff (Tibber / Octopus) in winter', winner: 'Zendure', reason: 'Bidirectional AC charging keeps the LFP battery earning money during dark December weeks.' },
      { label: 'Zero-tinkering consumer setup', winner: 'Anker SOLIX', reason: 'Cleaner initial pairing and fewer firmware regressions across seasonal updates.' },
    ],
    walkAwayRule: 'Skip Zendure’s larger 3.8+ kWh stacks if you only mount 2 panels (880Wp): you will rarely fill >1.6 kWh on an average German spring day.',
  },
  {
    slug: 'ecoflow-vs-jackery',
    title: 'EcoFlow vs Jackery Portable Solar (2026 JP/US Math)',
    h1: 'EcoFlow vs Jackery Portable Solar & Battery: 2026 Payback & Backup Verdict',
    metaDesc: 'Honest 2026 comparison of EcoFlow vs Jackery for Japan and US renters: indoor noise, solar recharge speed, off-grid bill savings, and realistic break-even years.',
    leftSlug: 'ecoflow',
    rightSlug: 'jackery',
    winnerSlug: 'ecoflow',
    winnerHeadline: 'EcoFlow wins on solar wattage & EU/US versatility; Jackery wins on quiet Japan apartment usability.',
    verdictSummary: 'For pure solar input speed and smart-home energy automation, EcoFlow leads with higher MPPT wattage and EU grid-tie compatibility. Jackery remains the top pick for Japanese and US apartment renters who prioritize whisper-quiet <30 dB indoor charging, IP68 folding panels, and emergency resilience.',
    presetUrl: '/ja/?city=tokyo&system=portable1000',
    scenarios: [
      { label: 'Tokyo / Osaka apartment disaster backup + desk power', winner: 'Jackery', reason: 'Ultra-quiet charging, compact footprint, and top Japanese warranty/service support.' },
      { label: 'California peak TOU bill shaving (4–9 PM)', winner: 'EcoFlow', reason: 'Scheduled AC/solar TOU automation and higher solar recharge input handle heavy daily cycling.' },
      { label: 'European 800W grid-tie balcony payback', winner: 'EcoFlow', reason: 'Jackery portable stations do not support European 800W Schuko grid-tie backfeed.' },
    ],
    walkAwayRule: 'Do not buy ANY 1 kWh portable power station expecting a 2-year electricity-bill ROI in Japan or the US: real bill-only payback is 7–11 years. Buy it only if outage backup + outdoor use justify half the purchase price.',
  },
  {
    slug: 'ecoflow-vs-bluetti',
    title: 'EcoFlow vs BLUETTI Solar Storage (2026 Comparison)',
    h1: 'EcoFlow vs BLUETTI: 2026 Balcony & Home Backup Solar Comparison',
    metaDesc: 'Compare EcoFlow STREAM/DELTA vs BLUETTI AC200L on continuous AC wattage, solar input speed, battery expansion cost, and 10-year payback.',
    leftSlug: 'ecoflow',
    rightSlug: 'bluetti',
    winnerSlug: 'ecoflow',
    winnerHeadline: 'EcoFlow wins for 800W EU balcony automation; BLUETTI wins for heavy 2,400W off-grid loads.',
    verdictSummary: 'BLUETTI AC200L delivers 2,400W continuous AC output and 1,200W solar input for off-grid kitchens, workshops, and backup circuits. EcoFlow pulls ahead on smart-plug micro-grid automation for European apartments.',
    presetUrl: '/?city=los-angeles&system=portable1000&orient=south',
    scenarios: [
      { label: 'Running coffee maker, microwave, or portable AC off-grid', winner: 'BLUETTI', reason: '2,400W continuous inverter + 2 kWh base LFP pack handle high surge appliances effortlessly.' },
      { label: 'Automated 800W German/French apartment grid feed', winner: 'EcoFlow', reason: 'Superior smart-meter + smart-plug dispatch minimizes unpaid grid export.' },
    ],
    walkAwayRule: 'Skip BLUETTI’s 28 kg units if you need to carry the battery between balcony and living room every evening.',
  },
  {
    slug: 'zendure-vs-bluetti',
    title: 'Zendure vs BLUETTI Balcony Storage (2026 Verdict)',
    h1: 'Zendure SolarFlow vs BLUETTI: Balcony Grid-Tie vs Heavy Off-Grid (2026)',
    metaDesc: 'Zendure SolarFlow 800/Hyper 2000 vs BLUETTI AC200L: compare German Solarpaket I 800W compliance, cost per kWh, and real 10-year household savings.',
    leftSlug: 'zendure',
    rightSlug: 'bluetti',
    winnerSlug: 'zendure',
    winnerHeadline: 'Zendure wins for European 800W grid-tie savings; BLUETTI wins for off-grid high-wattage backup.',
    verdictSummary: 'These two systems solve different jobs: Zendure is purpose-built for German/Austrian/French 800W grid-tie self-consumption with Shelly 3EM precision, whereas BLUETTI shines as a high-wattage off-grid backup station.',
    presetUrl: '/de/?city=frankfurt&system=balcony2000_bat32',
    scenarios: [
      { label: 'Maximizing Solarpaket I 2,000Wp / 800W ROI', winner: 'Zendure', reason: '4 MPPTs, IP65 outdoor chassis, and Shelly Pro 3EM zero-export control maximize yearly euro savings.' },
      { label: 'Full home-office + fridge blackout protection', winner: 'BLUETTI', reason: '2,400W pure sine wave AC output and UPS switchover keep heavy appliances alive.' },
    ],
    walkAwayRule: 'Skip both if your balcony faces direct North or is shaded 5+ hours per day: solar irradiance under 600 kWh/kWp breaks battery economics.',
  },
  {
    slug: 'jackery-vs-bluetti',
    title: 'Jackery vs BLUETTI Portable Solar (2026 Math)',
    h1: 'Jackery Explorer vs BLUETTI AC200L: Portable Solar Payback & Backup (2026)',
    metaDesc: 'Compare Jackery vs BLUETTI for off-grid solar charging, LFP cycle life, portability, and real electricity savings in Tokyo, California, and Texas.',
    leftSlug: 'jackery',
    rightSlug: 'bluetti',
    winnerSlug: 'bluetti',
    winnerHeadline: 'BLUETTI wins on solar input & wattage per dollar; Jackery wins on weight and silent indoor use.',
    verdictSummary: 'BLUETTI packs twice the base capacity (2.05 kWh) and stronger 1,200W solar charging for serious off-grid bill shaving. Jackery stays half the weight and whisper-quiet for urban renters who move panels in and out of a balcony.',
    presetUrl: '/?city=los-angeles&system=portable1000',
    scenarios: [
      { label: 'High-wattage solar recharge + daily heavy cycling', winner: 'BLUETTI', reason: '1,200W solar input + 2,400W AC output unlock faster daily energy turnover.' },
      { label: 'Compact balcony storage & 1-person carry', winner: 'Jackery', reason: 'Under 11 kg for 1 kWh class with foldable IP68 SolarSaga panels.' },
    ],
    walkAwayRule: 'Walk away from 2 kWh+ portable packs if you have less than 2 square meters of unshaded balcony/patio space for folding panels: under-paneling starves the battery.',
  },
];

export const COMPARE_BY_SLUG: Record<string, ComparePageSpec> = Object.fromEntries(
  COMPARE_PAGES.map((c) => [c.slug, c])
);

export interface GuideSpec {
  slug: string;
  lang: Locale;
  title: string;
  h1: string;
  description: string;
  readMinutes: number;
  category: string;
  updated: string;
  presetHref: string;
  presetLabel: string;
  tldr: string;
  walkAway: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faq: { q: string; a: string }[];
}

export const GUIDES: GuideSpec[] = [
  {
    slug: 'battery-vs-no-battery-800w-payback',
    lang: 'en',
    title: 'Balcony Solar Battery vs No Battery: 2026 Payback Math',
    h1: 'Balcony Solar Battery vs No Battery (2026): When Storage Actually Pays Back',
    description: 'We ran 10-year cashflow math across Berlin, Munich, Paris, and Madrid: why bare 880Wp kits beat 1.6 kWh batteries on payback speed, and the 3 conditions where storage wins.',
    readMinutes: 6,
    category: 'Payback Math',
    updated: '2026-12-01',
    presetHref: '/?city=berlin&system=balcony2000_bat32&orient=south',
    presetLabel: 'Test Battery vs No-Battery Live →',
    tldr: 'A bare 880Wp balcony kit (€430) breaks even in 2.3–3.4 years in Germany and Spain. Adding a €750–€1,000 LFP battery only makes financial sense if (1) you install ≥1,600Wp of panels, (2) your retail tariff is ≥€0.33/kWh, AND (3) your daytime home usage is below 50%.',
    walkAway: 'Skip the battery entirely if you work from home (250W+ daytime baseload), pay under €0.26/kWh (France/Texas/Utah), or only have room for 2 panels.',
    sections: [
      {
        heading: 'The Marginal Payback Trap Most Marketing Brochures Hide',
        paragraphs: [
          'Vendor ads love showing combined payback ("Your 2,000Wp + battery bundle pays back in 4.2 years!"). That number blends a super-fast 2.2-year solar panel return with a much slower 6.5-to-9-year battery add-on.',
          'To make an honest decision, always isolate the marginal battery investment: divide the extra cost of the battery (typically €700–€970) by the extra electricity it rescues from unpaid grid export, multiplied by 88% LFP round-trip efficiency.',
        ],
        bullets: [
          '880Wp bare kit in Berlin (€430, €0.36/kWh, 58% daytime use): ~€218/yr saved → 2.0–2.4 yr payback.',
          '880Wp + 1.6 kWh battery in Berlin (€1,180): adds €750 cost for only ~€80–€105/yr extra savings → 7.5+ yr marginal payback on the battery alone.',
          '2,000Wp + 3.2 kWh battery in Munich (€1,790, €0.37/kWh, 40% daytime use): captures huge midday surplus + eliminates 800W AC clipping → ~4.8 yr marginal payback and +€1,100 higher 10-year net profit.',
        ],
      },
      {
        heading: 'Why 2,000Wp DC Changes the Battery Equation',
        paragraphs: [
          'Under Germany’s Solarpaket I (800W AC inverter limit, 2,000Wp DC panel limit), four 500Wp south-facing panels on a bare 800W microinverter clip 8–11% of summer midday output and spill over half their kWh to the grid for €0.00.',
          'A DC-coupled balcony battery (Anker SOLIX Solarbank, EcoFlow STREAM, Zendure SolarFlow) absorbs up to 2,000–2,400W DC directly into LFP cells before the 800W AC cap applies, then discharges 150–400W smoothly through the evening.',
        ],
      },
      {
        heading: 'The 3-Rule Battery Decision Checklist',
        paragraphs: [
          'Before paying extra for LFP storage, check all three conditions in our simulator:',
        ],
        bullets: [
          'Electricity price ≥ €0.32/kWh (Germany, California, Massachusetts, Hokkaido).',
          'Solar array ≥ 1,600Wp (4 panels) so the battery actually reaches 100% state-of-charge on 180+ days per year.',
          'Smart-meter or smart-plug load following (Shelly Pro 3EM / EcoFlow Smart Plug) so stored energy isn’t wasted dumping fixed watts to the grid at night.',
        ],
      },
    ],
    faq: [
      { q: 'How long do LFP balcony solar batteries last?', a: 'Modern LiFePO4 (LFP) balcony units are rated for 4,000–6,000 cycles to 80% capacity (~12–15 years of daily solar cycling), though outdoor winter freeze protection is critical.' },
      { q: 'Does a balcony battery work during a power outage?', a: 'Only via its dedicated off-grid AC socket (usually 800–1,200W). The grid-tie Schuko plug must legally shut off within milliseconds during a grid blackout (anti-islanding protection).' },
    ],
  },
  {
    slug: 'balkonkraftwerk-800w-amortisation-2026',
    lang: 'de',
    title: 'Balkonkraftwerk 800W + Speicher Amortisation 2026 (Rechenbeispiel)',
    h1: 'Balkonkraftwerk 800W mit & ohne Speicher: Wann lohnt sich der Speicher 2026 wirklich?',
    description: 'Ehrliche 2026-Rechnung nach Solarpaket I (800W WR / 2.000Wp): Warum 880Wp ohne Speicher in unter 3 Jahren im Plus sind und ab wann sich 1,6–3,2 kWh Speicher rechnen.',
    readMinutes: 6,
    category: 'DE Ratgeber',
    updated: '2026-12-01',
    presetHref: '/de/?city=berlin&system=balcony2000_bat32',
    presetLabel: 'Im DE-Rechner nachrechnen →',
    tldr: 'Nach Solarpaket I dürfen 2.000Wp Module an einem 800W-Wechselrichter betrieben werden. Ohne Speicher amortisieren sich 2 Module (~430 €) in Deutschland meist in 2,2 bis 3,2 Jahren. Ein Speicher lohnt sich finanziell erst ab 4 Modulen (1.600–2.000Wp), hohem Abendverbrauch und Smart-Meter-Regelung.',
    walkAway: 'Finger weg vom Speicher, wenn Sie im Homeoffice tagsüber ohnehin >250W Grundlast haben oder nur Platz für 2 Module auf einem Nord-/Ost-Balkon haben.',
    sections: [
      {
        heading: 'Solarpaket I 2026: Was die 800W / 2.000Wp Regel für die Rendite bedeutet',
        paragraphs: [
          'Seit Inkrafttreten des Solarpakets I genügt die vereinfachte Anmeldung im Marktstammdatenregister (MaStR): die separate Netzbetreiber-Anmeldung entfällt. Bis zu 800 VA Wechselrichterleistung und 2.000Wp Modulleistung sind steckerfertig zulässig.',
          'Wer 4 Module (1.760–2.000Wp) ohne Speicher betreibt, erzielt besonders morgens, abends und bei Bewölkung deutlich mehr Ertrag als mit 2 Modulen, verliert aber mittags im Hochsommer rund 8–10 % durch die 800W-Abregelung: sofern kein DC-gekoppelter Speicher zwischengeschaltet ist.',
        ],
      },
      {
        heading: 'München vs. Hamburg: Warum Ihr Wohnort die Speicherfrage entscheidet',
        paragraphs: [
          'In München (~1.185 kWh/kWp) oder Freiburg (~1.210 kWh/kWp) durchläuft ein 3,2-kWh-Speicher an 2.000Wp über 220 Vollzyklen pro Jahr. In Hamburg (~955 kWh/kWp) bleibt derselbe Speicher von November bis Februar nahezu leer, sodass die Zusatzkosten für den Akku fast 7–8 Jahre zur Amortisation brauchen.',
        ],
        bullets: [
          'Berlin (1.030 kWh/kWp, 0,36 €/kWh): 880Wp ohne Speicher ~2,3 Jahre; 2.000Wp + 3,2 kWh Speicher ~4,6 Jahre.',
          'München (1.185 kWh/kWp, 0,37 €/kWh): 880Wp ohne Speicher ~2,0 Jahre; 2.000Wp + 3,2 kWh Speicher ~4,0 Jahre.',
          'Hamburg (955 kWh/kWp, 0,38 €/kWh): 1.760Wp Ost-West ohne Speicher schlägt kleine 880Wp-Speichersets deutlich.',
        ],
      },
    ],
    faq: [
      { q: 'Brauche ich 2026 eine Wieland-Steckdose?', a: 'Nach den aktualisierten Normen ist der Betrieb an der normalen Schuko-Steckdose bis 800W praxisüblich; bei älteren Altbauleitungen empfiehlt sich dennoch ein kurzer Check der Sicherung (13A/16A).' },
      { q: 'Lohnt sich ein Shelly Pro 3EM für den Balkonkraftwerk-Speicher?', a: 'Ja: ohne Smart Meter oder Smart Plugs speist ein Speicher oft pauschal 200W ein, selbst wenn der Haushalt nur 90W verbraucht. Dynamische Nulleinspeisung steigert die echte Ersparnis um 15–25 %.' },
    ],
  },
  {
    slug: 'kit-solaire-plug-and-play-rentabilite-france-2026',
    lang: 'fr',
    title: 'Kit Solaire Plug & Play France 2026 : Rentabilité & Batterie',
    h1: 'Kit Solaire Plug & Play en France (2026) : Vraie Rentabilité avec le Tarif Bleu EDF',
    description: 'Paris vs Lyon vs Marseille : calcul transparent de l’amortissement d’un kit 880Wc ou 1 760Wc au tarif EDF (~0,25 €/kWh) et pourquoi éviter la batterie au nord de la Loire.',
    readMinutes: 5,
    category: 'Guide FR',
    updated: '2026-12-01',
    presetHref: '/fr/?city=lyon&system=balcony800',
    presetLabel: 'Lancer le Simulateur FR →',
    tldr: 'Avec un kWh autour de 0,25 € en France (contrairement à 0,37 € en Allemagne), un kit 880Wc sans batterie (~430 €) s’amortit en 2,3 ans à Marseille, 2,8 ans à Lyon et 3,3 ans à Paris. La batterie ne devient rentable que dans le Sud avec un kit ≥1 600Wc.',
    walkAway: 'À Paris, Lille ou Nantes, n’ajoutez pas une batterie à 900 € sur un simple kit 2 panneaux : votre surplus gratuit injecté sur le réseau Enedis ne suffit pas à rentabiliser l’accu en moins de 8 ans.',
    sections: [
      {
        heading: 'Déclaration CACSI Enedis & Règles NF C 15-100',
        paragraphs: [
          'En France, tout kit solaire branché sur prise domestique doit faire l’objet d’une Convention d’Autoconsommation Sans Injection (CACSI) gratuite en ligne auprès d’Enedis. Le compteur Linky mesure votre consommation nette instantanément.',
          'Par sécurité, limitez la puissance injectée sur une prise dédiée (≤800–900W) et vérifiez le règlement de copropriété avant de fixer des panneaux sur un garde-corps visible depuis la rue.',
        ],
      },
      {
        heading: 'Comparatif Paris vs Lyon vs Marseille (880Wc sans batterie)',
        paragraphs: [
          'L’écart d’ensoleillement nord-sud en France dépasse 50 %. Le même kit 880Wc produit ~960 kWh/an à Paris contre ~1 370 kWh/an à Marseille, raccourcissant l’amortissement d’une année entière.',
        ],
      },
    ],
    faq: [
      { q: 'Le surplus d’un kit plug & play est-il racheté par EDF OA ?', a: 'Non, les kits branchés sur prise sous convention CACSI cèdent le surplus gratuitement au réseau. L’objectif est donc de dimensionner le kit sur votre talon de consommation (frigo, box, VMC, télétravail).' },
    ],
  },
  {
    slug: 'portable-solar-payback-japan-2026',
    lang: 'ja',
    title: 'ポータブル電源＋ソーラーパネルは元が取れる？2026年リアル試算',
    h1: 'ポータブル電源＋ベランダ太陽光は元が取れる？東京・大阪・札幌のリアル試算（2026）',
    description: '「節電だけで元が取れる」は本当か？東京37円/kWh・大阪34円/kWh・札幌41円/kWhで1kWhポタ電＋400Wパネルの回収年数を厳密試算。防災価値を含めた損益分岐点を解説。',
    readMinutes: 5,
    category: '日本ガイド',
    updated: '2026-12-01',
    presetHref: '/ja/?city=tokyo&system=portable1000',
    presetLabel: '日本の節電シミュレーターを開く →',
    tldr: '結論から言うと、約15万円の「1kWhポータブル電源＋400Wソーラーパネル」を電気代削減だけで回収するには東京で約8〜11年かかります。純粋な投資回収ではなく「停電・地震時の防災保険＋日々の在宅ワーク電源のオフグリッド化」として選ぶのが後悔しない買い方です。',
    walkAway: '純粋に電気代を3年で回収したい目的だけでポータブル電源を買うのはおすすめしません（日本の賃貸では欧州のようなコンセント逆潮流ができないため）。防災・キャンプ兼用なら高い満足度が得られます。',
    sections: [
      {
        heading: 'なぜ日本はドイツのバルコニー太陽光と回収年数が違うのか',
        paragraphs: [
          'ドイツでは800Wまでの小型太陽光パネルを家庭用コンセントに直接挿して家全体の待機電力を相殺できます（本体約7万円）。一方、日本の電気設備技術基準では一般コンセントへの逆潮流が認められていないため、ポータブル電源を間に挟むオフグリッド運用が必須になります。',
          'その結果、初期費用が高くなり、バッテリー充放電ロス（約12〜15％）も発生するため、電気代だけの回収期間はどうしても長くなります。',
        ],
      },
      {
        heading: '節電効率を最大化する3つのコツ（在宅ワーク・冷蔵庫・洗濯機）',
        paragraphs: [
          'せっかく貯めた電力を放置すると節電額が伸びません。毎日確実に使い切れる家電（PC・モニター・ルーター、あるいは小型冷蔵庫・炊飯器）にパススルー接続し、1日1サイクル回すことが回収短縮の絶対条件です。',
          '2026年時点の主要電力会社の従量電灯第2〜3段階単価（燃料費調整額・再エネ賦課金込み）は、東京電力が約36〜41円/kWh、関西電力が約33〜36円/kWh、北海道電力が約40〜45円/kWhです。300kWh超の第3段階単価をオフグリッド充電で削れる世帯ほど回収年数は1.5〜2年短縮されます。',
        ],
        bullets: [
          '在宅ワーク用デスク（ノートPC + 27インチ外部モニター + Wi-Fiルーター 約95W）：1,024Whポータブル電源で約9〜10時間稼働、年間約340kWh（約12,600円相当）をオフグリッド化。',
          '停電時の現実的なバックアップ時間（実効容量880Wh換算）：小型冷蔵庫（平均45W）約19時間、スマホ充電（15Wh）約55回、電気毛布（50W）約17時間、LED照明（10W）約80時間。',
          '北海道・東北など冬に氷点下となる地域では、LFP電池の低温充電保護（0℃未満停止）を避けるため、本体を室内へ置きベランダから延長ソーラーケーブルで引き込む運用が必須です。',
        ],
      },
      {
        heading: '主要電力エリア別の実測目安（400Wパネル + 1kWhポタ電・南30°）',
        paragraphs: [
          '同じ15.5万円クラスのセットでも、地域の日照量と電気代単価の組み合わせで年間節電額は大きく変わります。東京（1,215 kWh/kW・37円）は年間約1.6〜1.7万円、名古屋（1,310 kWh/kW・35円）は年間約1.7万円、札幌（1,125 kWh/kW・41円）は単価が高いため年間約1.75万円が現実的な上限です。',
        ],
      },
    ],
    faq: [
      { q: 'マンションのベランダにソーラーパネルを置いても大丈夫？', a: '避難経路（蹴破り戸や避難ハッチ）を塞がないこと、強風で飛散しないよう確実に固定すること、管理規約に違反しないことの確認が必要です。折りたたみ式なら晴天時のみ展開できて安心です。' },
    ],
  },
  {
    slug: 'east-west-vs-south-balcony-solar-clipping',
    lang: 'en',
    title: 'East-West vs South 800W Balcony Solar: Clipping & Self-Use Test',
    h1: 'East-West vs South Balcony Solar: Why 86% Yield Often Saves More Real Money',
    description: 'A 4-panel East-West 800W balcony array generates 14% fewer total kWh than South 30°: yet cuts inverter clipping by 65% and boosts self-consumption by +7%.',
    readMinutes: 5,
    category: 'System Design',
    updated: '2026-12-01',
    presetHref: '/?city=leipzig&system=balcony1600&orient=eastwest',
    presetLabel: 'Compare East-West vs South →',
    tldr: 'If you have 4 panels (1,600–2,000Wp) on an 800W inverter WITHOUT a battery, splitting 2 panels East and 2 panels West widens your power curve from 8 AM to 7 PM, cuts summer midday clipping from ~9% to ~3%, and often matches or beats a pure South array in actual bill savings.',
    walkAway: 'Stick to pure South 30° if you only have 2 panels (880Wp) or if you pair 4 panels with a DC-coupled battery that can absorb 2,000W midday peaks.',
    sections: [
      {
        heading: 'Total kWh ≠ Euros Saved When Export Pays €0.00',
        paragraphs: [
          'Rooftop solar installers obsess over maximum annual kWh because surplus electricity earns a feed-in tariff. Plug-in balcony solar pays €0.00 for exported energy.',
          'A pure South 2,000Wp array hits a violent 1,600W spike between 11 AM and 2 PM: half of which gets clipped by the 800W inverter, and half of the remainder spills unused to the grid while you are at work. Splitting East-West flattens the bell curve into a wide plateau that matches morning coffee and late-afternoon cooking.',
        ],
      },
    ],
    faq: [
      { q: 'What tilt angle works best for East-West flat roof racks?', a: '10° to 15° low-profile A-frames minimize wind ballast requirements, prevent row self-shading, and deliver ~86% of optimal South yield.' },
    ],
  },
  {
    slug: 'vertical-90-degree-balcony-railing-solar-yield',
    lang: 'en',
    title: 'Vertical 90° Balcony Railing Solar Yield: Is 71% Still Worth It?',
    h1: 'Vertical 90° Balcony Railing Solar: Real Yield, Winter Bonus & Wind Safety',
    description: 'Landlord won’t allow tilted brackets? Here is the exact PVGIS math for 90° vertical balcony panels across Europe: and why winter low sun helps soften the 29% drop.',
    readMinutes: 4,
    category: 'Installation',
    updated: '2026-12-01',
    presetHref: '/?city=dusseldorf&system=balcony800&orient=balcony90',
    presetLabel: 'Simulate 90° Balcony Railing →',
    tldr: 'Mounting panels flat at 90° against a south-facing balcony railing yields roughly 70–72% of an ideal 30° tilt. Because starter kits now cost ~€430, even a 90° railing array pays back in ~3.0–3.8 years in Germany and sheds snow effortlessly in winter.',
    walkAway: 'Walk away if your 90° balcony faces North, Northeast, or is shaded by an upper balcony overhang for more than half the day.',
    sections: [
      {
        heading: 'Why 90° Vertical Panels Still Beat High Urban Tariffs',
        paragraphs: [
          'Two 440Wp glass-glass panels mounted vertically on a south railing in Cologne or Berlin still harvest ~630–650 kWh per year. At €0.37/kWh and 68% self-consumption, that equals ~€160/yr in tax-free electricity savings.',
          'Better yet, vertical mounting eliminates high wind-sail uplift loads on upper-floor railings and satisfies strict landlord/HOA aesthetic rules.',
        ],
      },
    ],
    faq: [
      { q: 'Do bifacial panels help on a 90° balcony railing?', a: 'Yes: if the railing has open bars and a light-colored balcony floor/wall behind it, bifacial cells add roughly 5–10% rear-side gain compared to solid dark concrete balustrades.' },
    ],
  },
  {
    slug: 'utah-hb340-us-balcony-solar-legality-2026',
    lang: 'en',
    title: 'US Plug-In Balcony Solar Legality 2026 (Utah HB 340 & States)',
    h1: 'Is Plug-In Balcony Solar Legal in the US in 2026? Utah HB 340 & NEC Guide',
    description: 'Utah HB 340 opened the door for UL-listed 1,200W plug-in solar without utility red tape. Here is where every other US state stands and how renters legally cut bills today.',
    readMinutes: 5,
    category: 'US Rules',
    updated: '2026-12-01',
    presetHref: '/?city=salt-lake-city&system=balcony800',
    presetLabel: 'Run US / Utah Solar Math →',
    tldr: 'Utah became the first US state to legalize UL-listed plug-in portable solar devices up to 1,200W without utility interconnection agreements (HB 340). In California, New York, Texas, and 48 other states, standard NEC 705 rules still prohibit backfeeding wall outlets: so renters use off-grid portable power stations + folding panels instead.',
    walkAway: 'Never plug an uncertified European Schuko microinverter into a US 120V/60Hz outlet: besides voiding fire insurance, European 230V/50Hz inverters will not safely synchronize with US split-phase grids.',
    sections: [
      {
        heading: 'California vs Utah: High Tariffs vs Legal Simplicity',
        paragraphs: [
          'Ironically, Utah has legal plug-in solar but cheap ~$0.14/kWh electricity, whereas California ($0.38+/kWh) and Massachusetts ($0.33/kWh) have the strongest financial payback but still require off-grid load transfer (powering desks, fridges, or window AC from a solar-charged LFP power station).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a permit for an off-grid portable power station with solar panels on a US balcony?', a: 'No utility interconnection permit is needed because an off-grid power station never pushes power back into your building’s wiring. Check apartment lease rules for balcony rail attachments.' },
    ],
  },
  {
    slug: 'smart-meter-zero-export-shelly-3em-guide',
    lang: 'en',
    title: 'Shelly Pro 3EM & Zero-Export Balcony Battery Guide (2026)',
    h1: 'How a €85 Smart Meter Cuts Balcony Battery Payback by Over a Year',
    description: 'Fixed-watt schedules waste up to 25% of stored balcony solar energy. See how Shelly Pro 3EM, Ecotracker, and smart plugs unlock true zero-export dispatch.',
    readMinutes: 5,
    category: 'Optimization',
    updated: '2026-12-01',
    presetHref: '/?city=frankfurt&system=balcony2000_bat32',
    presetLabel: 'Model High Self-Use Savings →',
    tldr: 'Without live household load tracking, a balcony battery dumps a static 200W all evening: wasting energy when only your 90W fridge runs and failing to cover your 700W induction stove. Adding a Shelly Pro 3EM or optical IR Ecotracker raises effective self-use from ~72% to 90%+.',
    walkAway: 'If you cannot hire an electrician for a DIN-rail Shelly Pro 3EM, use an optical IR reader (Ecotracker / Powerfox) clipped onto your modern digital meter or EcoFlow Smart Plugs: never open a live breaker panel yourself.',
    sections: [
      {
        heading: 'Three Zero-Export Options Ranked by Renter Friendliness',
        paragraphs: [
          'Matching discharge to real-time demand is the single biggest software lever in balcony storage ROI:',
        ],
        bullets: [
          'DIN-Rail Smart Meter (Shelly Pro 3EM / Anker Smart Meter): ~1-second response across all 3 phases; requires electrician installation in breaker box.',
          'Optical IR Meter Reader (Ecotracker / Everhome): Magnetic head clips onto modern German digital meters (mME) in 2 minutes with zero wiring.',
          'Smart Plugs (EcoFlow / Shelly Plug S): Tracks individual appliances (fridge, home-office strip, TV) with zero fuse-box access needed.',
        ],
      },
    ],
    faq: [
      { q: 'Does a smart meter work with an old spinning Ferraris electricity meter?', a: 'Optical IR readers only work on digital meters; a DIN-rail CT-clamp meter like Shelly Pro 3EM works regardless of meter age because it measures phase wires directly.' },
    ],
  },
];

export const GUIDE_BY_SLUG: Record<string, GuideSpec> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));

export interface LocaleStrings {
  htmlLang: Locale;
  brandTag: string;
  pageTitle: string;
  pageDesc: string;
  heroTitle: string;
  heroSubtitle: string;
  trustLine: string;
  step1City: string;
  step2System: string;
  step3Tariff: string;
  step4Orient: string;
  step5Usage: string;
  upfrontEst: string;
  usageLabels: [string, string, string, string];
  inflationBtn: string;
  paybackEyebrow: string;
  yrsUnit: string;
  breaksEven: string;
  day1: string;
  yr10: string;
  pureSavingsSuffix: string;
  beyond10Yr: string;
  kpiAnnual: string;
  kpiMoAvg: string;
  kpi10Yr: string;
  kpiRoiSuffix: string;
  kpiHarvest: string;
  kpiPeakPrefix: string;
  chartTitle: string;
  chartSub: string;
  avgPrefix: string;
  verdictTitle: string;
  verdictWorth: string;
  verdictBorderline: string;
  verdictSkip: string;
  verdictNoBat: string;
  openLedgerBtn: string;
  copySummaryBtn: string;
  downloadCsvBtn: string;
  printBtn: string;
  ledgerTitle: string;
  colYear: string;
  colHarvest: string;
  colSaved: string;
  colCum: string;
  kitsHeading: string;
  kitsSub: string;
  ftcDisclosure: string;
  walkAwayHeading: string;
  defaultCity: string;
  defaultSystem: SystemKey;
}

export const LOCALE_UI: Record<Locale, LocaleStrings> = {
  en: {
    htmlLang: 'en',
    brandTag: 'Balcony Solar & Battery Payback Lab',
    pageTitle: 'Balcony Solar & Battery Payback 2026 | WattReturn',
    pageDesc: 'Calculate real 2026 balcony solar & battery payback across 32 cities (DE/FR/JP/US). Models 800W clipping, LFP storage vs no-battery ROI, and 12-month kWh yield.',
    heroTitle: 'See your real solar & battery payback: before you buy.',
    heroSubtitle: 'Models 800W inverter clipping, PVGIS 12-month city sun curves, and an honest Battery vs No-Battery break-even check.',
    trustLine: 'Instant browser math · Zero signup · Verified 2026 tariffs & hardware specs',
    step1City: '1. City & Solar Climate',
    step2System: '2. Balcony Kit & Battery Size',
    step3Tariff: '3. Electricity Tariff',
    step4Orient: '4. Panel Angle & Orientation',
    step5Usage: '5. Daytime Home Usage',
    upfrontEst: 'est. kit',
    usageLabels: ['Evening mostly', 'Balanced home', 'Work from home', 'Smart appliances'],
    inflationBtn: '+2.5%/yr grid',
    paybackEyebrow: 'Estimated Payback Period',
    yrsUnit: 'yrs',
    breaksEven: 'Breaks even',
    day1: 'Day 1',
    yr10: 'Yr 10',
    pureSavingsSuffix: 'yrs pure savings in Decade 1',
    beyond10Yr: 'Payback beyond 10-year window',
    kpiAnnual: 'Annual Bill Savings',
    kpiMoAvg: '/ mo avg',
    kpi10Yr: '10-Year Net Return',
    kpiRoiSuffix: '× 10-yr return',
    kpiHarvest: 'Annual Harvest',
    kpiPeakPrefix: 'Peak:',
    chartTitle: '12-Month Solar Harvest',
    chartSub: 'Hover or tap any month for exact kWh & bill credit',
    avgPrefix: 'Avg',
    verdictTitle: 'Honest Battery vs No-Battery Check',
    verdictWorth: 'Battery pays off: High tariff + 4-panel surplus let storage boost your 10-year net cash.',
    verdictBorderline: 'Borderline battery ROI: Storage covers evenings well, but a bare kit breaks even faster.',
    verdictSkip: 'Walk away from the battery: Marginal battery payback exceeds 8.8 yrs: buy bare panels instead.',
    verdictNoBat: 'No-battery baseline: Fastest payback speed with zero LFP cycling wear.',
    openLedgerBtn: '10-Year Cashflow & CSV',
    copySummaryBtn: 'Copy Summary',
    downloadCsvBtn: 'Download CSV',
    printBtn: 'Print Report',
    ledgerTitle: '10-Year Household Solar Cashflow',
    colYear: 'Year',
    colHarvest: 'Harvest',
    colSaved: 'Bill Saved',
    colCum: 'Cumulative Net',
    kitsHeading: 'Top 2026 Balcony Solar & Battery Kits (Winner-First)',
    kitsSub: 'Evaluated on €/kWh payback speed, 4-MPPT shading handling, and Shelly/Smart-Plug zero-export support.',
    ftcDisclosure: 'Editorial disclosure: WattReturn is 100% free and reader-supported. Outbound hardware links route through /api/go: we may earn a commission at zero extra cost to you.',
    walkAwayHeading: 'When to Walk Away (Skip Solar or Skip Battery)',
    defaultCity: 'berlin',
    defaultSystem: 'balcony2000_bat32',
  },
  de: {
    htmlLang: 'de',
    brandTag: 'Balkonkraftwerk & Speicher Rechner 2026',
    pageTitle: 'Balkonkraftwerk Rechner 2026: Amortisation mit & ohne Speicher',
    pageDesc: 'Berechnen Sie die echte Amortisation für 800W Balkonkraftwerke (Solarpaket I) mit & ohne 1,6–3,2 kWh Speicher für Berlin, München, Hamburg & 30+ Städte.',
    heroTitle: 'Balkonkraftwerk & Speicher: Echte Amortisation vor dem Kauf prüfen.',
    heroSubtitle: 'Mit 800W-Wechselrichter-Abregelung, PVGIS-Monatserträgen und ehrlichem Vergleich: Mit Speicher vs. Ohne Speicher.',
    trustLine: 'Sofort im Browser · Ohne Anmeldung · Aktuelle 2026 Strompreise & Solarpaket I',
    step1City: '1. Standort & Sonnenertrag',
    step2System: '2. Anlage & Speichergröße',
    step3Tariff: '3. Strompreis',
    step4Orient: '4. Ausrichtung & Neigung',
    step5Usage: '5. Tagesverbrauch im Haushalt',
    upfrontEst: 'ca. Kaufpreis',
    usageLabels: ['Abends zuhause', 'Ausgewogen', 'Homeoffice', 'Smart gesteuert'],
    inflationBtn: '+2,5%/J Strom',
    paybackEyebrow: 'Geschätzte Amortisationszeit',
    yrsUnit: 'Jahre',
    breaksEven: 'Im Plus ab',
    day1: 'Tag 1',
    yr10: 'Jahr 10',
    pureSavingsSuffix: 'Jahre reine Ersparnis in Dekade 1',
    beyond10Yr: 'Amortisation erst nach über 10 Jahren',
    kpiAnnual: 'Jährliche Ersparnis',
    kpiMoAvg: '/ Monat',
    kpi10Yr: '10-Jahres-Nettogewinn',
    kpiRoiSuffix: '× Rendite (10 J.)',
    kpiHarvest: 'Jahresertrag',
    kpiPeakPrefix: 'Spitze:',
    chartTitle: '12-Monats-Solarertrag',
    chartSub: 'Monat antippen oder hovern für exakte kWh & Stromkosten-Ersparnis',
    avgPrefix: 'Ø',
    verdictTitle: 'Ehrlicher Speicher-Check (Mit vs. Ohne Akku)',
    verdictWorth: 'Speicher lohnt sich: Hoher Strompreis & 4-Modul-Überschuss bringen echtes 10-Jahres-Plus.',
    verdictBorderline: 'Grenzfall Speicher: Mehr Autarkie am Abend, aber ohne Speicher sind Sie deutlich schneller im Plus.',
    verdictSkip: 'Speicher lieber weglassen: Die Zusatzkosten des Akkus brauchen >8,8 Jahre: reine Module lohnen sich mehr.',
    verdictNoBat: 'Ohne Speicher (Basis): Schnellste Amortisation ohne Akku-Verschleiß.',
    openLedgerBtn: '10-Jahres-Cashflow & CSV',
    copySummaryBtn: 'Ergebnis kopieren',
    downloadCsvBtn: 'CSV laden',
    printBtn: 'Drucken / PDF',
    ledgerTitle: '10-Jahres-Cashflow Balkonkraftwerk',
    colYear: 'Jahr',
    colHarvest: 'Ertrag',
    colSaved: 'Ersparnis',
    colCum: 'Kumuliert',
    kitsHeading: 'Top Balkonkraftwerk- & Speichersets 2026 im Vergleich',
    kitsSub: 'Bewertet nach €/kWh-Amortisation, 4-MPPT-Schattenmanagement und Shelly-Pro-3EM-Nulleinspeisung.',
    ftcDisclosure: 'Transparenzhinweis: WattReturn ist komplett kostenlos. Links über /api/go sind Partnerlinks: bei Kauf erhalten wir ggf. eine Provision ohne Mehrkosten für Sie.',
    walkAwayHeading: 'Wann Sie lieber verzichten sollten (Kein Speicher / Kein Set)',
    defaultCity: 'berlin',
    defaultSystem: 'balcony2000_bat32',
  },
  fr: {
    htmlLang: 'fr',
    brandTag: 'Simulateur Kit Solaire Plug & Play 2026',
    pageTitle: 'Simulateur Kit Solaire Plug & Play 2026 : Rentabilité & Batterie',
    pageDesc: 'Calculez la vraie rentabilité d’un kit solaire balcon 800W avec ou sans batterie (Paris, Lyon, Marseille, Toulouse) au Tarif Bleu EDF 2026.',
    heroTitle: 'Kit solaire plug & play : vérifiez votre vraie rentabilité avant d’acheter.',
    heroSubtitle: 'Intègre le bridage 800W, l’ensoleillement mensuel PVGIS et le comparatif honnête Avec vs Sans Batterie.',
    trustLine: 'Calcul local instantané · Sans inscription · Tarifs EDF & Enedis CACSI 2026',
    step1City: '1. Ville & Ensoleillement',
    step2System: '2. Kit Solaire & Batterie',
    step3Tariff: '3. Prix du kWh',
    step4Orient: '4. Orientation & Inclinaison',
    step5Usage: '5. Consommation de Journée',
    upfrontEst: 'prix estimé',
    usageLabels: ['Surtout le soir', 'Équilibré', 'Télétravail', 'Programmation'],
    inflationBtn: '+2,5%/an EDF',
    paybackEyebrow: 'Temps de Retour Estimé',
    yrsUnit: 'ans',
    breaksEven: 'Rentabilisé en',
    day1: 'Jour 1',
    yr10: 'An 10',
    pureSavingsSuffix: 'ans d’économies nettes sur 10 ans',
    beyond10Yr: 'Amortissement au-delà de 10 ans',
    kpiAnnual: 'Économie Annuelle',
    kpiMoAvg: '/ mois moy.',
    kpi10Yr: 'Gain Net sur 10 Ans',
    kpiRoiSuffix: '× retour 10 ans',
    kpiHarvest: 'Production Annuelle',
    kpiPeakPrefix: 'Pic :',
    chartTitle: 'Production Solaire sur 12 Mois',
    chartSub: 'Survolez ou touchez un mois pour voir les kWh et euros économisés',
    avgPrefix: 'Moy.',
    verdictTitle: 'Verdict Honnête : Batterie ou Sans Batterie ?',
    verdictWorth: 'Batterie rentable : Le fort soleil et les 4 panneaux compensent le surcoût de stockage.',
    verdictBorderline: 'Rentabilité limite : Plus d’autonomie le soir, mais un kit sans batterie s’amortit plus vite.',
    verdictSkip: 'Évitez la batterie : Au tarif actuel, le surcoût batterie dépasse 8,8 ans: prenez un kit simple.',
    verdictNoBat: 'Sans batterie : Retour sur investissement le plus rapide et zéro usure d’accu.',
    openLedgerBtn: 'Tableau 10 Ans & CSV',
    copySummaryBtn: 'Copier le Résumé',
    downloadCsvBtn: 'Exporter CSV',
    printBtn: 'Imprimer / PDF',
    ledgerTitle: 'Cashflow Solaire sur 10 Ans',
    colYear: 'Année',
    colHarvest: 'Production',
    colSaved: 'Économisé',
    colCum: 'Solde Cumulé',
    kitsHeading: 'Meilleurs Kits Solaires Plug & Play & Batteries 2026',
    kitsSub: 'Comparés sur le coût réel par kWh, les entrées MPPT indépendantes et la compatibilité Shelly 3EM.',
    ftcDisclosure: 'Transparence éditoriale : WattReturn est 100 % gratuit. Certains liens via /api/go sont affiliés sans aucun surcoût pour vous.',
    walkAwayHeading: 'Quand ne PAS acheter de batterie solaire',
    defaultCity: 'lyon',
    defaultSystem: 'balcony800',
  },
  ja: {
    htmlLang: 'ja',
    brandTag: 'ポータブル電源・太陽光 節電シミュレーター 2026',
    pageTitle: 'ポータブル電源・ソーラーパネル節電シミュレーター 2026 | WattReturn',
    pageDesc: '東京・大阪・名古屋・福岡・札幌の電気代単価で、ポータブル電源＋ベランダ太陽光の年間発電量・節約額・元が取れる年数を正直に試算。',
    heroTitle: 'ポータブル電源＋太陽光の「本当の回収年数」を買う前に試算。',
    heroSubtitle: '日本の電気代単価と12ヶ月日射カーブから、年間節電額・10年収支・蓄電池コスパ判定をリアルタイム算出。',
    trustLine: 'ブラウザ内で完結 · 登録不要 · 2026年 電力単価・防災兼用の正直な損益計算',
    step1City: '1. エリア・都市を選択',
    step2System: '2. パネル容量・蓄電池構成',
    step3Tariff: '3. 電気代単価 (円/kWh)',
    step4Orient: '4. 設置角度・方角',
    step5Usage: '5. 日中の電力消費・使い切り率',
    upfrontEst: '参考価格',
    usageLabels: ['夜間中心', '標準家庭', '在宅ワーク', '家電自動運用'],
    inflationBtn: '電気代+2.5%/年',
    paybackEyebrow: '電気代での回収目安',
    yrsUnit: '年',
    breaksEven: '損益分岐:',
    day1: '導入時',
    yr10: '10年目',
    pureSavingsSuffix: '年間は純利益（10年以内）',
    beyond10Yr: '電気代のみでは10年超（防災価値を含めて検討）',
    kpiAnnual: '年間電気代カット',
    kpiMoAvg: '/ 月平均',
    kpi10Yr: '10年間トータル収支',
    kpiRoiSuffix: '倍 (10年回収率)',
    kpiHarvest: '年間発電量',
    kpiPeakPrefix: '最大:',
    chartTitle: '月別ソーラー発電・節電額（1〜12月）',
    chartSub: '各月のバーをタップ／ホバーで発電量(kWh)と節電額を表示',
    avgPrefix: '月平均',
    verdictTitle: '蓄電池コスパの正直な判定',
    verdictWorth: '蓄電池あり有利：高単価・大容量パネルにより10年収支がプラスに伸びます。',
    verdictBorderline: '判断が分かれる水準：防災・停電対策の価値を重視するなら導入メリットあり。',
    verdictSkip: '節電目的なら慎重に：電気代だけでは回収に8.8年以上かかります。防災・アウトドア兼用で納得できる場合のみ購入推奨。',
    verdictNoBat: '蓄電池なし基準：最速回収モデル（※日本国内の賃貸はオフグリッド電源構成を選択してください）。',
    openLedgerBtn: '10年収支表 & CSV出力',
    copySummaryBtn: '試算結果をコピー',
    downloadCsvBtn: 'CSV保存',
    printBtn: '印刷 / PDF保存',
    ledgerTitle: '10年間 太陽光・蓄電池キャッシュフロー',
    colYear: '年次',
    colHarvest: '発電量',
    colSaved: '年間節電額',
    colCum: '累計収支',
    kitsHeading: '2026年 ポータブル電源・ソーラーキット比較',
    kitsSub: '静音性・LFP寿命・IP68防水パネル・実売価格から用途別に厳選比較。',
    ftcDisclosure: '広告開示：WattReturnは完全無料です。/api/go 経由の製品リンクはアフィリエイトリンクを含みますが、購入者の追加負担はありません。',
    walkAwayHeading: '買わなくていい人・慎重に検討すべきケース',
    defaultCity: 'tokyo',
    defaultSystem: 'portable1000',
  },
};


// ---------------------------------------------------------------------------
// Regional Affiliate Storefront Routing (DE / FR / JP / Global)
// ---------------------------------------------------------------------------
export function getRegionalAffiliateSlug(
  brandSlug: HardwareKitSpec['slug'],
  locale: Locale | 'US' | 'DE' | 'AT' | 'CH' | 'FR' | 'JP' | 'UK' | 'ES'
): string {
  const loc = String(locale).toLowerCase();
  if (loc === 'de' || loc === 'at' || loc === 'ch') {
    if (brandSlug === 'anker-solix') return 'anker-solix-de';
    if (brandSlug === 'ecoflow') return 'ecoflow-de';
    if (brandSlug === 'zendure') return 'zendure-de';
    if (brandSlug === 'bluetti') return 'bluetti-de';
    return 'jackery';
  }
  if (loc === 'fr') {
    if (brandSlug === 'anker-solix') return 'anker-solix-fr';
    if (brandSlug === 'ecoflow') return 'ecoflow-fr';
    if (brandSlug === 'zendure') return 'zendure-fr';
    if (brandSlug === 'bluetti') return 'bluetti-fr';
    return 'jackery';
  }
  if (loc === 'ja' || loc === 'jp') {
    if (brandSlug === 'jackery') return 'jackery-jp';
    if (brandSlug === 'ecoflow') return 'ecoflow-jp';
    if (brandSlug === 'bluetti') return 'bluetti-jp';
    return brandSlug;
  }
  return brandSlug;
}

export const DACH_CITIES = CITIES.filter((c) => c.countryCode === 'DE' || c.countryCode === 'AT' || c.countryCode === 'CH');
export const FR_CITIES = CITIES.filter((c) => c.countryCode === 'FR');
export const JP_CITIES = CITIES.filter((c) => c.countryCode === 'JP');

export function getCityLocalizedPath(citySlug: string): string | null {
  const c = CITY_BY_SLUG[citySlug];
  if (!c) return null;
  if (c.countryCode === 'DE' || c.countryCode === 'AT' || c.countryCode === 'CH') return `/de/staedte/${c.slug}/`;
  if (c.countryCode === 'FR') return `/fr/villes/${c.slug}/`;
  if (c.countryCode === 'JP') return `/ja/cities/${c.slug}/`;
  return null;
}

export function getCityHreflangLinks(citySlug: string, siteUrl = 'https://wattreturn.com'): { lang: string; href: string }[] {
  const c = CITY_BY_SLUG[citySlug];
  if (!c) return [];
  const enHref = `${siteUrl}/cities/${c.slug}/`;
  const links: { lang: string; href: string }[] = [
    { lang: 'en', href: enHref },
    { lang: 'x-default', href: enHref },
  ];
  const locPath = getCityLocalizedPath(c.slug);
  if (locPath) {
    links.push({ lang: c.primaryLocale, href: `${siteUrl}${locPath}` });
  }
  return links;
}

export interface PersonaPreset {
  id: string;
  label: string;
  sub: string;
  citySlug: string;
  systemKey: SystemKey;
  orientation: OrientationKey;
  daytimeUsagePct: number;
  shadingLossPct?: number;
  subsidyLocal?: number;
}

export const PERSONA_PRESETS: Record<Locale, PersonaPreset[]> = {
  en: [
    { id: 'berlin-commuter', label: 'Berlin Commuter (2kWp + 3.2kWh)', sub: '40% daytime · €250 grant', citySlug: 'berlin', systemKey: 'balcony2000_bat32', orientation: 'south', daytimeUsagePct: 40, subsidyLocal: 250 },
    { id: 'munich-wfh', label: 'Munich WFH Desk (Bare 880Wp)', sub: '75% daytime · No battery', citySlug: 'munich', systemKey: 'balcony800', orientation: 'south', daytimeUsagePct: 75, subsidyLocal: 0 },
    { id: 'paris-edf', label: 'Paris EDF €0.25 (Bare 880Wp)', sub: 'Low tariff · Skip storage', citySlug: 'paris', systemKey: 'balcony800', orientation: 'south', daytimeUsagePct: 58, subsidyLocal: 0 },
    { id: 'tokyo-backup', label: 'Tokyo 1LDK Backup (400W + 1kWh)', sub: 'Off-grid · ¥37/kWh', citySlug: 'tokyo', systemKey: 'portable1000', orientation: 'south', daytimeUsagePct: 68, subsidyLocal: 0 },
  ],
  de: [
    { id: 'de-commuter', label: 'Berufstätig (2.000Wp + 3,2 kWh)', sub: 'Berlin · 40% Tag · 250 € Bonus', citySlug: 'berlin', systemKey: 'balcony2000_bat32', orientation: 'south', daytimeUsagePct: 40, subsidyLocal: 250 },
    { id: 'de-wfh', label: 'Homeoffice (880Wp Ohne Akku)', sub: 'München · 75% Tag · Schnellster ROI', citySlug: 'munich', systemKey: 'balcony800', orientation: 'south', daytimeUsagePct: 75, subsidyLocal: 0 },
    { id: 'de-eastwest', label: 'Ost-West Flachdach (1.760Wp)', sub: 'Köln · Kein Clipping · Kein Akku', citySlug: 'cologne', systemKey: 'balcony1600', orientation: 'eastwest', daytimeUsagePct: 60, subsidyLocal: 0 },
    { id: 'de-rail90', label: '90° Geländer + 15% Schatten', sub: 'Hamburg · Real-Check', citySlug: 'hamburg', systemKey: 'balcony800', orientation: 'balcony90', daytimeUsagePct: 55, shadingLossPct: 15, subsidyLocal: 0 },
  ],
  fr: [
    { id: 'fr-paris-bare', label: 'Paris EDF 0,25 € (880Wc Nu)', sub: 'Sans batterie · ~3,3 ans', citySlug: 'paris', systemKey: 'balcony800', orientation: 'south', daytimeUsagePct: 58, subsidyLocal: 0 },
    { id: 'fr-marseille-bat', label: 'Marseille Sud (2kWc + 3,2 kWh)', sub: 'Fort soleil · Clim soir', citySlug: 'marseille', systemKey: 'balcony2000_bat32', orientation: 'south', daytimeUsagePct: 45, subsidyLocal: 0 },
    { id: 'fr-lyon-ew', label: 'Lyon Terrasse Est-Ouest (1,76kWc)', sub: 'Télétravail · 0 batterie', citySlug: 'lyon', systemKey: 'balcony1600', orientation: 'eastwest', daytimeUsagePct: 68, subsidyLocal: 0 },
    { id: 'fr-lille-rail', label: 'Lille Garde-corps 90°', sub: 'Nord · Kit économique', citySlug: 'lille', systemKey: 'balcony800', orientation: 'balcony90', daytimeUsagePct: 60, subsidyLocal: 0 },
  ],
  ja: [
    { id: 'jp-tokyo-wfh', label: '東京 1LDK 在宅＋防災', sub: '1kWh + 400W · 37円/kWh', citySlug: 'tokyo', systemKey: 'portable1000', orientation: 'south', daytimeUsagePct: 72, subsidyLocal: 0 },
    { id: 'jp-osaka-desk', label: '大阪 毎日PC給電サイクル', sub: '1kWh + 400W · 34円/kWh', citySlug: 'osaka', systemKey: 'portable1000', orientation: 'south', daytimeUsagePct: 78, subsidyLocal: 0 },
    { id: 'jp-sapporo-high', label: '札幌 高単価41円・室内設置', sub: '日影15%考慮 · 41円/kWh', citySlug: 'sapporo', systemKey: 'portable1000', orientation: 'south', daytimeUsagePct: 68, shadingLossPct: 15, subsidyLocal: 0 },
    { id: 'jp-nagoya-rail', label: '名古屋 ベランダ垂直90°', sub: '晴天率高 · 35円/kWh', citySlug: 'nagoya', systemKey: 'portable1000', orientation: 'balcony90', daytimeUsagePct: 70, subsidyLocal: 0 },
  ],
};

export interface LocalizedCompareSpec {
  slug: string;
  locale: 'de' | 'fr' | 'ja';
  enSlug: string;
  title: string;
  h1: string;
  metaDesc: string;
  leftSlug: HardwareKitSpec['slug'];
  rightSlug: HardwareKitSpec['slug'];
  winnerSlug: HardwareKitSpec['slug'];
  winnerHeadline: string;
  verdictSummary: string;
  presetUrl: string;
  scenarios: { label: string; winner: string; reason: string }[];
  walkAwayRule: string;
  faqs: { q: string; a: string }[];
}

export const LOCALIZED_COMPARES: LocalizedCompareSpec[] = [
  {
    slug: 'anker-solix-vs-zendure',
    locale: 'de',
    enSlug: 'anker-solix-vs-zendure',
    title: 'Anker SOLIX vs Zendure 2026: Speicher-Amortisation DE',
    h1: 'Anker SOLIX Solarbank 2/3 Pro vs. Zendure SolarFlow 800 / Hyper 2000 (2026)',
    metaDesc: 'Direkter 2026-Vergleich für Deutschland: €/kWh-Speicherpreis, Shelly Pro 3EM & Ecotracker IR, dynamische Wintertarife und echte 10-Jahres-Amortisation.',
    leftSlug: 'anker-solix',
    rightSlug: 'zendure',
    winnerSlug: 'zendure',
    winnerHeadline: 'Zendure gewinnt beim €/kWh-Preis & Winter-Tarif; Anker SOLIX gewinnt bei All-in-One-Komfort.',
    verdictSummary: 'Bei einem 2.000Wp-Balkonkraftwerk mit 3,2–3,8 kWh Speicher liegt Zendure im Straßenpreis oft 200 bis 350 € unter Anker SOLIX und unterstützt bidirektionales AC-Laden für günstige Tibber-Nachtstunden im Winter. Anker SOLIX punktet dafür mit extrem sauberer Ersteinrichtung, 4 unabhängigen MPPTs im IP65-Gehäuse und hoher Firmware-Stabilität.',
    presetUrl: '/de/?city=berlin&system=balcony2000_bat32&orient=eastwest',
    scenarios: [
      { label: 'Schnellste Speicher-Amortisation (€/kWh)', winner: 'Zendure', reason: 'Niedrigerer Anschaffungspreis verkürzt die Zusatz-Amortisation des Akkus um rund 8 bis 12 Monate.' },
      { label: 'Dynamischer Stromtarif (Tibber / Awattar) im Winter', winner: 'Zendure', reason: 'Bidirektionales AC-Laden nutzt günstige Nachtstunden, wenn im Dezember kaum Sonne scheint.' },
      { label: 'Einfache Plug-and-Play-Installation auf dem Balkon', winner: 'Anker SOLIX', reason: 'Alles in einem wetterfesten IP65-Block inklusive 800W-Wechselrichter, Notstromsteckdose und 4 MPPTs.' },
      { label: 'Homeoffice (>250W Tagesgrundlast) & nur 2 Module', winner: 'Kein Speicher', reason: 'Ein 880Wp-Set ohne Speicher (~430 €) amortisiert sich in Deutschland rund 3 Jahre schneller.' },
    ],
    walkAwayRule: 'Lassen Sie beide Speicher weg, wenn Sie nur Platz für 2 Module (880Wp) haben oder tagsüber im Homeoffice ohnehin mehr als 70 % Ihres Solarstroms sofort verbrauchen.',
    faqs: [
      { q: 'Welcher Speicher arbeitet besser mit Shelly Pro 3EM zusammen?', a: 'Beide Hersteller unterstützen Shelly Pro 3EM für dynamische Nulleinspeisung. Zendure bietet zusätzlich starke Unterstützung für optische Leseköpfe wie den Ecotracker (kein Elektriker im Zählerschrank nötig).' },
      { q: 'Halten Anker SOLIX und Zendure deutsche Winter unter 0 °C auf dem Balkon aus?', a: 'Ja, beide aktuellen Serien verfügen über IP65-Gehäuse und interne LFP-Heizfolien. Bei dauerhaft unter -10 °C empfiehlt sich dennoch ein wettergeschützter Standort mit geringerem Wärmeverlust.' },
    ],
  },
  {
    slug: 'anker-solix-vs-ecoflow',
    locale: 'de',
    enSlug: 'anker-solix-vs-ecoflow',
    title: 'Anker SOLIX vs EcoFlow STREAM 2026: DE Vergleich',
    h1: 'Anker SOLIX Solarbank vs. EcoFlow STREAM / PowerStream: 2026 DE-Test',
    metaDesc: 'Anker SOLIX gegen EcoFlow im deutschen Balkonkraftwerk-Vergleich: Shelly Pro 3EM vs. Smart Plugs für Mieter, 4-MPPT-Schattenverhalten und 10-Jahres-Nettoertrag.',
    leftSlug: 'anker-solix',
    rightSlug: 'ecoflow',
    winnerSlug: 'anker-solix',
    winnerHeadline: 'Anker SOLIX siegt auf dem 4-Modul-Balkon; EcoFlow siegt für Mieter mit Smart Plugs.',
    verdictSummary: 'Wer einen Shelly Pro 3EM oder Anker Smart Meter im Zählerschrank nutzen kann, bekommt mit der Anker SOLIX Solarbank das geschlossenste IP65-Gesamtpaket. Dürfen Sie als Mieter nichts am Verteilerkasten ändern, löst EcoFlow die Laststeuerung elegant über smarte Zwischenstecker an Kühlschrank, Schreibtisch und Waschmaschine.',
    presetUrl: '/de/?city=munich&system=balcony2000_bat32&orient=south',
    scenarios: [
      { label: 'Mietwohnung ohne Zugang zum Sicherungskasten', winner: 'EcoFlow', reason: 'EcoFlow Smart Plugs melden Verbraucher sekundengenau ohne Elektriker-Einbau.' },
      { label: '4 Module (2.000Wp) mit Teilverschattung', winner: 'Anker SOLIX', reason: '4 getrennte MPPT-Tracker im wetterfesten IP65-Gehäuse verhindern, dass ein Schattenmodul den Rest bremst.' },
      { label: 'Kombination aus Balkon + Camping/Notstrom', winner: 'EcoFlow', reason: 'Das EcoFlow-Ökosystem lässt sich flexibel mit tragbaren DELTA-Stationen kombinieren.' },
    ],
    walkAwayRule: 'Kaufen Sie keinen 1.200–1.800 € Speicher, wenn Ihr Balkon nach Norden zeigt oder mehr als 5 Stunden täglich verschattet ist. Unter 600 kWh/kWp rechnet sich kein Akku.',
    faqs: [
      { q: 'Brauche ich bei EcoFlow zwingend einen Shelly 3EM?', a: 'Nein. Gerade das ist der große Vorteil von EcoFlow für Mieter: Mit 2 bis 4 Smart Plugs an Kühlschrank, Homeoffice-Steckerleiste und TV lässt sich ein Großteil der Grundlast ganz ohne Zählerschrank-Eingriff steuern.' },
      { q: 'Wie groß ist der Unterschied bei der 10-Jahres-Rendite in München?', a: 'Bei gleichem 2.000Wp-Modulfeld und 3,2 kWh Speicher liegen beide Systeme in München innerhalb von ~150 € auf 10 Jahre. Entscheidend ist der reale Kaufpreis pro kWh und die passende Zählersteuerung.' },
    ],
  },
  {
    slug: 'jackery-vs-ecoflow',
    locale: 'ja',
    enSlug: 'ecoflow-vs-jackery',
    title: 'Jackery vs EcoFlow 2026 比較：節電回収と防災性能',
    h1: 'Jackery vs EcoFlow ポータブル電源＋太陽光 2026年徹底比較（日本向け）',
    metaDesc: '日本の賃貸マンション向けにJackery 1000 NewとEcoFlow DELTAを徹底比較。静音性・ソーラー充電速度・10年節電額・停電バックアップ性能と買わなくていい条件。',
    leftSlug: 'jackery',
    rightSlug: 'ecoflow',
    winnerSlug: 'jackery',
    winnerHeadline: '賃貸の静音・防災重視ならJackery、高入力ソーラー毎日サイクルならEcoFlow。',
    verdictSummary: '日本の1LDK・マンションで室内に常設するなら、充電時の静音性（30dB未満）と軽量設計・国内サポートに強みがあるJackeryが扱いやすい選択です。一方で、ベランダに400W以上のパネルを広げて毎日しっかり充放電サイクルを回し、アプリで細かな充電時間帯制御まで行いたい方にはEcoFlowが有利です。',
    presetUrl: '/ja/?city=tokyo&system=portable1000',
    scenarios: [
      { label: '東京・大阪の賃貸で寝室や書斎に常設したい', winner: 'Jackery', reason: '静音充電モード（30dB未満）と軽量ボディ、IP68防水折りたたみパネルの取り回しが優秀。' },
      { label: '在宅ワーク電源を毎日オフグリッド運用したい', winner: 'EcoFlow', reason: 'アプリ制御と高いソーラー入力上限により、晴天時の短時間リカバリーに強い。' },
      { label: '純粋に電気代だけで3年以内に元を取りたい', winner: 'どちらも非推奨', reason: '日本の100Vコンセントは逆潮流不可のため、どのメーカーでも電気代単独回収は8〜11年かかります。' },
    ],
    walkAwayRule: '「電気代削減だけで数年で元を取る」目的での購入はおすすめしません。地震・台風時の停電バックアップ（冷蔵庫・スマホ・照明）と日々の在宅電源オフグリッド化をセットで評価できる場合のみ導入してください。',
    faqs: [
      { q: 'JackeryとEcoFlowはどちらも日本の100V・50Hz/60Hzに対応していますか？', a: 'はい。日本公式ストア販売の国内正規品はいずれも日本100V（50/60Hz切替対応）仕様で、PSE基準および国内保証が付帯します。' },
      { q: '400Wパネル1枚で1kWhのポータブル電源は1日で満充電できますか？', a: '東京の快晴日（南向き30°）であれば1日あたり約1.3〜1.6kWh前後の発電が見込めるため、ほぼ満充電可能です。ただしベランダ垂直置き（90°）や部分影があると発電量は6〜7割に低下します。' },
    ],
  },
  {
    slug: 'anker-solix-vs-ecoflow',
    locale: 'fr',
    enSlug: 'anker-solix-vs-ecoflow',
    title: 'Anker SOLIX vs EcoFlow 2026 : Comparatif Kit Solaire FR',
    h1: 'Anker SOLIX Solarbank vs EcoFlow STREAM : Comparatif France 2026 (Tarif EDF)',
    metaDesc: 'Comparatif 2026 en France au Tarif Bleu EDF (0,25 €/kWh) : Anker SOLIX 4 MPPT vs EcoFlow Smart Plugs, rentabilité réelle à Paris, Lyon et Marseille.',
    leftSlug: 'anker-solix',
    rightSlug: 'ecoflow',
    winnerSlug: 'anker-solix',
    winnerHeadline: 'Anker SOLIX gagne pour 4 panneaux en extérieur ; EcoFlow gagne en appartement avec prises connectées.',
    verdictSummary: 'Sur un balcon ou une terrasse 4 panneaux (2 000Wc) à Lyon ou Marseille, l’Anker SOLIX Solarbank 2/3 Pro domine grâce à ses 4 MPPT indépendants et son boîtier étanche IP65 tout-en-un. En location sans accès au tableau électrique pour installer un Shelly Pro 3EM, EcoFlow prend l’avantage grâce à ses prises connectées intelligentes.',
    presetUrl: '/fr/?city=marseille&system=balcony2000_bat32&orient=south',
    scenarios: [
      { label: 'Terrasse 4 panneaux Sud / Est-Ouest (Lyon, Marseille, Toulouse)', winner: 'Anker SOLIX', reason: '4 entrées MPPT indépendantes + onduleur 800W intégré IP65 simplifient le câblage extérieur.' },
      { label: 'Appartement en location sans accès au tableau électrique', winner: 'EcoFlow', reason: 'Les prises EcoFlow Smart Plug adaptent la puissance envoyée au frigo et au bureau sans électricien.' },
      { label: 'Paris ou Lille au Tarif Bleu EDF (~0,25 €/kWh) avec 2 panneaux', winner: 'Sans batterie', reason: 'Un kit nu 880Wc (~430 €) s’amortit en ~3,3 ans, contre plus de 7,5 ans pour le surcoût d’une batterie.' },
    ],
    walkAwayRule: 'Évitez les deux batteries si vous habitez au nord de la Loire au Tarif Bleu (0,25 €/kWh) avec seulement 2 panneaux : un kit simple sans batterie génère un meilleur rendement par euro investi.',
    faqs: [
      { q: 'Faut-il déclarer un kit Anker SOLIX ou EcoFlow à Enedis (CACSI) ?', a: 'Oui. Tout kit solaire plug & play raccordé à une prise domestique en France nécessite une déclaration gratuite CACSI en ligne auprès d’Enedis avant mise en service.' },
      { q: 'La batterie solaire est-elle rentable avec le Tarif Bleu EDF à 0,25 €/kWh ?', a: 'Uniquement dans le Sud ensoleillé (Marseille, Toulouse, Nice) avec au moins 1 600 à 2 000Wc de panneaux et un pilotage par compteur intelligent ou prises connectées.' },
    ],
  },
  {
    slug: 'anker-solix-vs-zendure',
    locale: 'fr',
    enSlug: 'anker-solix-vs-zendure',
    title: 'Anker SOLIX vs Zendure 2026 : Rentabilité Batterie FR',
    h1: 'Anker SOLIX Solarbank vs Zendure SolarFlow 800 / Hyper 2000 (France 2026)',
    metaDesc: 'Anker SOLIX ou Zendure SolarFlow en France ? Comparatif prix au kWh stocké, compatibilité Heures Creuses / Tempo EDF, Shelly Pro 3EM et amortissement 10 ans.',
    leftSlug: 'anker-solix',
    rightSlug: 'zendure',
    winnerSlug: 'zendure',
    winnerHeadline: 'Zendure gagne sur le prix par kWh et le tarif Tempo ; Anker SOLIX gagne sur la simplicité clé en main.',
    verdictSummary: 'En France où le kWh (~0,25 €) est moins cher qu’en Allemagne, chaque euro économisé à l’achat compte : Zendure réduit le prix par kWh stocké de 200 à 350 € et permet de recharger en Heures Creuses / Jours Bleus Tempo en hiver. Anker SOLIX reste plus fluide à installer si vous privilégiez une application grand public sans réglages avancés.',
    presetUrl: '/fr/?city=lyon&system=balcony2000_bat32&orient=eastwest',
    scenarios: [
      { label: 'Option EDF Tempo ou Heures Pleines / Heures Creuses', winner: 'Zendure', reason: 'L’onduleur bidirectionnel charge la batterie LFP sur secteur à bas prix en hiver.' },
      { label: 'Meilleur temps de retour sur batterie (€/kWh)', winner: 'Zendure', reason: 'Le prix public inférieur raccourcit l’amortissement marginal de 8 à 12 mois.' },
      { label: 'Installation rapide sans bidouillage', winner: 'Anker SOLIX', reason: 'Mise en route guidée et stabilité logicielle reconnue avec 4 MPPT intégrés.' },
    ],
    walkAwayRule: 'Si vous ne consommez que le soir avec un petit kit 2 panneaux (880Wc) à Paris ou Lille, laissez de côté les deux systèmes de stockage et restez sur un kit plug & play nu sous 450 €.',
    faqs: [
      { q: 'Zendure fonctionne-t-il avec le tarif EDF Tempo en hiver ?', a: 'Oui. Les modèles bidirectionnels (Hyper 2000 / SolarFlow 800 Pro) peuvent programmer une recharge secteur en Heures Creuses pour effacer les pics des Jours Rouges Tempo.' },
      { q: 'Lequel choisir avec un compteur Linky ?', a: 'Les deux fonctionnent avec le Linky sans modifier le contrat. Pour éviter d’injecter votre énergie stockée gratuitement, couplez-les à un Shelly Pro 3EM au tableau.' },
    ],
  },
];

export interface BrandRoiBenchmark {
  slug: HardwareKitSpec['slug'] | 'bare-880' | 'ecoflow-portable';
  affiliateBrand?: HardwareKitSpec['slug'];
  brand: string;
  model: Record<Locale, string>;
  dcWatts: number;
  acLimitWatts: number;
  batteryKwh: number;
  costEur: number;
  regions: ('DE' | 'FR' | 'JP' | 'US' | 'EU')[];
  tag: Record<Locale, string>;
}

export const BRAND_ROI_MODELS: BrandRoiBenchmark[] = [
  {
    slug: 'bare-880',
    brand: 'Bare 880Wp Kit',
    model: {
      en: '2×440Wp + 800W Microinverter',
      de: '2×440Wp + 800W Mikrowechselrichter',
      fr: '2×440Wc + Micro-onduleur 800W',
      ja: '2×440W + 800W マイクロインバータ',
    },
    dcWatts: 880,
    acLimitWatts: 800,
    batteryKwh: 0,
    costEur: 430,
    regions: ['DE', 'FR', 'EU'],
    tag: { en: 'No-Battery Baseline', de: 'Ohne Speicher Basis', fr: 'Référence Sans Batterie', ja: '蓄電池なし比較用' },
  },
  {
    slug: 'zendure',
    affiliateBrand: 'zendure',
    brand: 'Zendure',
    model: {
      en: 'SolarFlow 800 Pro (1.92 kWh + 4 Panels)',
      de: 'SolarFlow 800 Pro (1,92 kWh + 4 Module)',
      fr: 'SolarFlow 800 Pro (1,92 kWh + 4 Panneaux)',
      ja: 'SolarFlow 800 Pro (1.92 kWh)',
    },
    dcWatts: 1760,
    acLimitWatts: 800,
    batteryKwh: 1.92,
    costEur: 1290,
    regions: ['DE', 'FR', 'EU'],
    tag: { en: 'Lowest €/kWh Storage', de: 'Bestes €/kWh', fr: 'Meilleur €/kWh', ja: 'コスパ重視' },
  },
  {
    slug: 'ecoflow',
    affiliateBrand: 'ecoflow',
    brand: 'EcoFlow',
    model: {
      en: 'STREAM Ultra (1.92 kWh + 4 Panels)',
      de: 'STREAM Ultra (1,92 kWh + 4 Module)',
      fr: 'STREAM Ultra (1,92 kWh + 4 Panneaux)',
      ja: 'STREAM Ultra (1.92 kWh)',
    },
    dcWatts: 1760,
    acLimitWatts: 800,
    batteryKwh: 1.92,
    costEur: 1390,
    regions: ['DE', 'FR', 'EU'],
    tag: { en: 'Smart-Plug Ecosystem', de: 'Smart-Plug Mieter', fr: 'Prises Connectées', ja: 'スマートプラグ連携' },
  },
  {
    slug: 'anker-solix',
    affiliateBrand: 'anker-solix',
    brand: 'Anker SOLIX',
    model: {
      en: 'Solarbank 2 Pro (1.6 kWh + 4 Panels)',
      de: 'Solarbank 2 Pro (1,6 kWh + 4 Module)',
      fr: 'Solarbank 2 Pro (1,6 kWh + 4 Panneaux)',
      ja: 'Solarbank 2 Pro (1.6 kWh)',
    },
    dcWatts: 1760,
    acLimitWatts: 800,
    batteryKwh: 1.6,
    costEur: 1450,
    regions: ['DE', 'FR', 'EU'],
    tag: { en: 'All-in-One IP65 (4 MPPT)', de: 'All-in-One IP65', fr: 'Tout-en-un IP65', ja: '4 MPPT 一体型' },
  },
  {
    slug: 'ecoflow-portable',
    affiliateBrand: 'ecoflow',
    brand: 'EcoFlow',
    model: {
      en: 'DELTA 3 + 400W Folding Panel (1.02 kWh)',
      de: 'DELTA 3 + 400W Faltpanel (1,02 kWh)',
      fr: 'DELTA 3 + Panneau 400W (1,02 kWh)',
      ja: 'DELTA 3 + 400W ソーラーパネル (1.02kWh)',
    },
    dcWatts: 400,
    acLimitWatts: 1800,
    batteryKwh: 1.024,
    costEur: 890,
    regions: ['JP', 'US'],
    tag: { en: 'Fast Off-Grid Solar', de: 'Schnelllade-Mobil', fr: 'Nomade Rapide', ja: '高速充電・アプリ制御' },
  },
  {
    slug: 'jackery',
    affiliateBrand: 'jackery',
    brand: 'Jackery',
    model: {
      en: 'Explorer 1000 v2 + 400W SolarSaga',
      de: 'Explorer 1000 v2 + 400W SolarSaga',
      fr: 'Explorer 1000 v2 + 400W SolarSaga',
      ja: 'Explorer 1000 v2 + 400W 折りたたみパネル',
    },
    dcWatts: 400,
    acLimitWatts: 1500,
    batteryKwh: 1.07,
    costEur: 920,
    regions: ['JP', 'US'],
    tag: { en: 'Quiet Portable (<30 dB)', de: 'Mobil & Leise', fr: 'Portable Silencieux', ja: '静音<30dB・防災定番' },
  },
  {
    slug: 'bluetti',
    affiliateBrand: 'bluetti',
    brand: 'BLUETTI',
    model: {
      en: 'AC200L + 400W Solar (2.05 kWh)',
      de: 'AC200L + 400W Solar (2,05 kWh)',
      fr: 'AC200L + Solaire 400W (2,05 kWh)',
      ja: 'AC200L + 400W ソーラー (2.05kWh)',
    },
    dcWatts: 400,
    acLimitWatts: 2400,
    batteryKwh: 2.05,
    costEur: 1180,
    regions: ['JP', 'US'],
    tag: { en: '2,400W Heavy Backup', de: '2.400W Notstrom', fr: '2 400W Secours', ja: '2,400W 高出力防災' },
  },
];

export const LOCALIZED_COMPARE_BY_KEY: Record<string, LocalizedCompareSpec> = Object.fromEntries(
  LOCALIZED_COMPARES.map((c) => [`${c.locale}:${c.slug}`, c])
);
