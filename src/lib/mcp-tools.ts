import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  CITIES,
  CITY_BY_SLUG,
  COMPARE_PAGES,
  CURRENCIES,
  DATA_AUDIT_DATE,
  DATA_YEAR,
  HARDWARE_KITS,
  ORIENTATIONS,
  SYSTEMS,
  computeSolarPayback,
  formatMoney,
  formatTariff,
  type CitySpec,
  type CurrencyCode,
  type OrientationKey,
  type SystemKey,
} from '../data/solar-data';

/**
 * Per-site read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 *
 * All calculations and reference tables import directly from src/data/solar-data.ts (SSOT).
 * Zero D1 writes, strictly read-only.
 */
export const SITE_MCP_QUERIES: string[] = [
  'Calculate 2026 balcony solar & battery payback in Berlin, Munich, Paris, or Tokyo with 800W inverter clipping',
  'Look up PVGIS solar yield, 2026 retail tariff, and 800W/off-grid plug-in rules for 32 cities across DE, AT, CH, FR, JP, US, UK, and Spain',
  'Compare 2026 balcony solar battery kits (Anker SOLIX, EcoFlow, Zendure, Jackery, BLUETTI) on €/kWh payback, MPPT count, and Shelly 3EM support',
  'Check whether adding a 1.6 kWh or 3.2 kWh LFP battery pays back faster than bare 880Wp panels in a given city',
];

function normalizeText(input: string): string {
  return String(input || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function findCitySpec(query: string): CitySpec | undefined {
  const raw = String(query || '').trim();
  if (!raw) return undefined;
  const direct = CITY_BY_SLUG[raw.toLowerCase()];
  if (direct) return direct;

  const norm = normalizeText(raw);
  return CITIES.find((c) => {
    const enNorm = normalizeText(c.name);
    const localNorm = normalizeText(c.localName);
    return (
      c.slug === norm ||
      enNorm === norm ||
      localNorm === norm ||
      c.localName.toLowerCase() === raw.toLowerCase() ||
      enNorm.includes(norm) ||
      norm.includes(c.slug)
    );
  });
}

function resolveSystemKey(raw: unknown): SystemKey {
  const val = String(raw || '').trim() as SystemKey;
  if (val && val in SYSTEMS) return val;
  return 'balcony2000_bat32';
}

function resolveOrientationKey(raw: unknown): OrientationKey {
  const val = String(raw || '').trim() as OrientationKey;
  if (val && val in ORIENTATIONS) return val;
  return 'south';
}

function resolveCurrencyCode(raw: unknown, fallback: CurrencyCode): CurrencyCode {
  const val = String(raw || '').trim().toUpperCase() as CurrencyCode;
  if (val && val in CURRENCIES) return val;
  return fallback;
}

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_balcony_solar_payback',
    title: 'Calculate 2026 Balcony Solar & Battery Payback',
    description:
      'Compute exact 2026 balcony solar & battery payback years, annual kWh harvest, 800W AC inverter clipping loss %, 10-year net return, 12-month yield breakdown, and honest marginal Battery vs No-Battery verdict for any of 32 supported cities. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        citySlug: {
          type: 'string',
          description:
            'City slug or name (e.g., "berlin", "munich", "paris", "marseille", "tokyo", "los-angeles", "salt-lake-city", "london", "madrid"). Defaults to "berlin".',
        },
        systemKey: {
          type: 'string',
          enum: [
            'balcony800',
            'balcony1600',
            'balcony800_bat16',
            'balcony2000_bat32',
            'portable1000',
            'roof6000',
          ],
          description:
            'Solar system configuration. Defaults to "balcony2000_bat32" (or "portable1000" if requested for off-grid Japan/US).',
        },
        orientation: {
          type: 'string',
          enum: ['south', 'eastwest', 'balcony90', 'flat'],
          description: 'Panel orientation & tilt: south (30°), eastwest (15°), balcony90 (vertical 90°), or flat (10°). Defaults to "south".',
        },
        tariff: {
          type: 'number',
          description: 'Optional custom residential electricity tariff per kWh in the selected currency (overrides city 2026 default).',
        },
        daytimeUsagePct: {
          type: 'number',
          description: 'Percentage of household electricity used during daylight hours (25 to 95, default 58).',
        },
        inflationOn: {
          type: 'boolean',
          description: 'Include +2.5%/yr electricity tariff escalation in 10-year cashflow (default true).',
        },
        currency: {
          type: 'string',
          enum: ['EUR', 'USD', 'JPY', 'GBP', 'CHF'],
          description: 'Output currency code. Defaults to the city’s native currency.',
        },
        shadingLossPct: {
          type: 'number',
          description: 'Optional shading loss percentage from trees or balcony overhangs (0 to 45, default 0).',
        },
        subsidyLocal: {
          type: 'number',
          description: 'Optional municipal rebate or grant in the active currency subtracted from upfront cost (e.g., 250 for Berlin SolarPLUS, default 0).',
        },
      },
      required: ['citySlug'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const city = findCitySpec(String(args?.citySlug || 'berlin')) || CITY_BY_SLUG.berlin;
      const systemKey = resolveSystemKey(args?.systemKey);
      const orientation = resolveOrientationKey(args?.orientation);
      const currency = resolveCurrencyCode(args?.currency, city.currency);
      const tariff =
        typeof args?.tariff === 'number' && Number.isFinite(args.tariff) && args.tariff > 0
          ? args.tariff
          : undefined;
      const daytimeUsagePct =
        typeof args?.daytimeUsagePct === 'number' && Number.isFinite(args.daytimeUsagePct)
          ? Math.max(25, Math.min(95, Math.round(args.daytimeUsagePct)))
          : 58;
      const inflationOn = args?.inflationOn !== false;
      const shadingLossPct =
        typeof args?.shadingLossPct === 'number' && Number.isFinite(args.shadingLossPct)
          ? Math.max(0, Math.min(45, Math.round(args.shadingLossPct)))
          : 0;
      const subsidyLocal =
        typeof args?.subsidyLocal === 'number' && Number.isFinite(args.subsidyLocal)
          ? Math.max(0, Math.round(args.subsidyLocal))
          : 0;

      const r = computeSolarPayback({
        citySlug: city.slug,
        systemKey,
        orientation,
        currency,
        tariff,
        daytimeUsagePct,
        inflationOn,
        shadingLossPct,
        subsidyLocal,
      });

      const localePrefix = city.primaryLocale === 'en' ? '' : `${city.primaryLocale}/`;
      const queryStr = `?city=${city.slug}&system=${systemKey}&orient=${orientation}${shadingLossPct ? `&shade=${shadingLossPct}` : ''}${subsidyLocal ? `&subsidy=${subsidyLocal}` : ''}`;

      return {
        dataYear: DATA_YEAR,
        dataAuditDate: DATA_AUDIT_DATE,
        inputs: {
          citySlug: r.city.slug,
          cityName: r.city.name,
          countryCode: r.city.countryCode,
          systemKey: r.system.key,
          systemLabel: r.system.label.en,
          orientation: r.orientation.key,
          orientationLabel: r.orientation.label.en,
          currency: r.currency.code,
          tariffLocal: r.tariffLocal,
          tariffFormatted: formatTariff(r.tariffLocal, r.currency.code),
          daytimeUsagePct,
          inflationOn,
          shadingLossPct,
          subsidyLocal,
        },
        results: {
          upfrontCostLocal: r.upfrontCostLocal,
          upfrontCostFormatted: formatMoney(r.upfrontCostLocal, r.currency.code),
          grossAnnualKwh: r.grossAnnualKwh,
          clippingLossPct: r.clippingLossPct,
          netAnnualKwh: r.netAnnualKwh,
          effectiveSelfUsePct: r.effectiveSelfUsePct,
          year1SavingsLocal: Math.round(r.year1SavingsLocal),
          year1SavingsFormatted: formatMoney(Math.round(r.year1SavingsLocal), r.currency.code),
          paybackYears: r.paybackYears,
          tenYearNetLocal: r.tenYearNetLocal,
          tenYearNetFormatted: formatMoney(r.tenYearNetLocal, r.currency.code),
          fifteenYearNetLocal: r.fifteenYearNetLocal,
          roiMultiple10Yr: r.roiMultiple10Yr,
          co2KgPerYear: r.co2KgPerYear,
          treesEquivalent: r.treesEquivalent,
        },
        batteryVerdict: {
          hasBattery: r.batteryComparison.hasBattery,
          verdict: r.batteryComparison.verdict,
          extraCostLocal: r.batteryComparison.extraCostLocal,
          extraAnnualSavingsLocal: Math.round(r.batteryComparison.extraAnnualSavingsLocal),
          marginalPaybackYears: r.batteryComparison.marginalPaybackYears,
          noBatteryPaybackYears: r.batteryComparison.noBatteryPaybackYears,
          noBatteryTenYearNetLocal: r.batteryComparison.noBatteryTenYearNetLocal,
          tenYearDeltaLocal: r.batteryComparison.tenYearDeltaLocal,
        },
        monthlyBreakdown: r.monthly.map((m) => ({
          month: m.short.en,
          season: m.season,
          kwh: Math.round(m.kwh),
          selfUsedKwh: Math.round(m.selfUsedKwh),
          creditLocal: Math.round(m.creditLocal),
        })),
        legalRule: r.city.legalLimit,
        links: {
          simulatorUrl: `${SITE.url}/${queryStr}`,
          localizedSimulatorUrl: `${SITE.url}/${localePrefix}${queryStr}`,
          cityGuideUrl: `${SITE.url}/cities/${r.city.slug}/`,
        },
      };
    },
  },
  {
    name: 'get_city_solar_profile',
    title: 'Get 2026 City Solar Yield, Tariff & Legal Profile',
    description:
      'Return PVGIS annual specific yield (kWh/kWp), 2026 default electricity tariff, local 800W or off-grid legal rules, 880Wp vs 2,000Wp+3.2kWh (and portable 1 kWh) payback comparison, and canonical city URL for any of 32 supported cities. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        citySlugOrName: {
          type: 'string',
          description: 'City slug, English name, or local name (e.g., "munich", "München", "paris", "tokyo", "東京", "salt-lake-city").',
        },
      },
      required: ['citySlugOrName'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const query = String(args?.citySlugOrName || '').trim();
      const city = findCitySpec(query);
      if (!city) {
        return {
          found: false,
          error: `City not found for "${query}". Call list_supported_cities to see all ${CITIES.length} supported cities.`,
          availableSlugs: CITIES.map((c) => c.slug),
          atlasUrl: `${SITE.url}/cities/`,
        };
      }

      const bare880 = computeSolarPayback({ citySlug: city.slug, systemKey: 'balcony800', orientation: 'south' });
      const bat32 = computeSolarPayback({ citySlug: city.slug, systemKey: 'balcony2000_bat32', orientation: 'south' });
      const portable1k = computeSolarPayback({ citySlug: city.slug, systemKey: 'portable1000', orientation: 'south' });

      return {
        found: true,
        dataYear: DATA_YEAR,
        dataAuditDate: DATA_AUDIT_DATE,
        city: {
          slug: city.slug,
          name: city.name,
          localName: city.localName,
          countryCode: city.countryCode,
          countryName: city.countryName,
          primaryLocale: city.primaryLocale,
          currency: city.currency,
          yieldPerKwp: city.yieldPerKwp,
          defaultTariff: city.defaultTariff,
          defaultTariffFormatted: formatTariff(city.defaultTariff, city.currency),
          seasonProfile: city.seasonProfile,
          co2KgPerKwh: city.co2KgPerKwh,
          legalLimit: city.legalLimit,
          uniqueInsight: city.uniqueInsight,
          localizedInsight: city.deInsight || city.frInsight || city.jaInsight || null,
        },
        paybackComparison: {
          bare880Wp: {
            upfrontCost: formatMoney(bare880.upfrontCostLocal, city.currency),
            annualKwh: bare880.netAnnualKwh,
            year1Savings: formatMoney(Math.round(bare880.year1SavingsLocal), city.currency),
            paybackYears: bare880.paybackYears,
            tenYearNet: formatMoney(bare880.tenYearNetLocal, city.currency),
          },
          balcony2000WpPlus32kWh: {
            upfrontCost: formatMoney(bat32.upfrontCostLocal, city.currency),
            annualKwh: bat32.netAnnualKwh,
            year1Savings: formatMoney(Math.round(bat32.year1SavingsLocal), city.currency),
            paybackYears: bat32.paybackYears,
            tenYearNet: formatMoney(bat32.tenYearNetLocal, city.currency),
            batteryVerdict: bat32.batteryComparison.verdict,
            marginalBatteryPaybackYears: bat32.batteryComparison.marginalPaybackYears,
          },
          portable400WPlus1kWh: {
            upfrontCost: formatMoney(portable1k.upfrontCostLocal, city.currency),
            annualKwh: portable1k.netAnnualKwh,
            year1Savings: formatMoney(Math.round(portable1k.year1SavingsLocal), city.currency),
            paybackYears: portable1k.paybackYears,
            tenYearNet: formatMoney(portable1k.tenYearNetLocal, city.currency),
          },
        },
        links: {
          canonicalUrl: `${SITE.url}/cities/${city.slug}/`,
          simulatorUrl: `${SITE.url}/${city.primaryLocale === 'en' ? '' : `${city.primaryLocale}/`}?city=${city.slug}`,
          atlasUrl: `${SITE.url}/cities/`,
        },
      };
    },
  },
  {
    name: 'compare_solar_battery_kits',
    title: 'Compare 2026 Balcony Solar & Battery Hardware Kits',
    description:
      'Return structured 2026 specs, EU/US/JP street prices, MPPT inputs, battery expansion limits, Shelly 3EM / smart-meter support, pros/cons, and explicit "who should skip" rules for Anker SOLIX, EcoFlow, Zendure, Jackery, and BLUETTI. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        brandSlugs: {
          type: 'array',
          items: {
            type: 'string',
            enum: ['anker-solix', 'ecoflow', 'zendure', 'jackery', 'bluetti'],
          },
          description: 'Optional list of brand slugs to filter (e.g., ["anker-solix", "zendure"]). Omit to return all 5 brands.',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const rawSlugs = Array.isArray(args?.brandSlugs)
        ? args.brandSlugs.map((s) => String(s).trim().toLowerCase()).filter(Boolean)
        : typeof args?.brandSlugs === 'string' && args.brandSlugs.trim()
          ? args.brandSlugs.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
          : [];

      const kits = rawSlugs.length
        ? HARDWARE_KITS.filter((k) => rawSlugs.includes(k.slug) || rawSlugs.some((q) => k.brand.toLowerCase().includes(q)))
        : HARDWARE_KITS;

      const selectedSlugs = new Set(kits.map((k) => k.slug));
      const matchingComparisons = COMPARE_PAGES.filter(
        (c) => selectedSlugs.has(c.leftSlug) && selectedSlugs.has(c.rightSlug)
      ).map((c) => ({
        slug: c.slug,
        headline: c.h1,
        winnerSlug: c.winnerSlug,
        winnerHeadline: c.winnerHeadline,
        walkAwayRule: c.walkAwayRule,
        url: `${SITE.url}/compare/${c.slug}/`,
      }));

      return {
        dataYear: DATA_YEAR,
        dataAuditDate: DATA_AUDIT_DATE,
        count: kits.length,
        kits: kits.map((k) => ({
          slug: k.slug,
          brand: k.brand,
          flagshipModel: k.flagshipModel,
          badge: k.badge,
          bestFor: k.bestFor,
          prices: { eur: k.priceEur, usd: k.priceUsd, jpy: k.priceJpy },
          specs: {
            maxSolarInputW: k.maxSolarInputW,
            mpptCount: k.mpptCount,
            baseBatteryKwh: k.baseBatteryKwh,
            maxBatteryKwh: k.maxBatteryKwh,
            acOutputW: k.acOutputW,
            ipRating: k.ipRating,
            coldWeatherHeating: k.coldWeatherHeating,
            smartMeterSupport: k.smartMeterSupport,
            warrantyYears: k.warrantyYears,
          },
          summary: k.summary,
          pros: k.pros,
          cons: k.cons,
          whoShouldSkip: k.whoShouldSkip,
        })),
        headToHeadVerdicts: matchingComparisons,
        compareHubUrl: `${SITE.url}/compare/`,
      };
    },
  },
  {
    name: 'list_supported_cities',
    title: 'List All 32 Supported Solar Payback Cities',
    description:
      'List all 32 supported cities (optionally filtered by 2-letter countryCode: DE, AT, CH, FR, JP, US, UK, ES) with slugs, PVGIS annual specific yields, 2026 default tariffs, currencies, and canonical city guide URLs. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        countryCode: {
          type: 'string',
          enum: ['DE', 'AT', 'CH', 'FR', 'JP', 'US', 'UK', 'ES'],
          description: 'Optional 2-letter country code filter (e.g., "DE", "FR", "JP", "US"). Omit to list all 32 cities.',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const code = String(args?.countryCode || '').trim().toUpperCase();
      const filtered = code ? CITIES.filter((c) => c.countryCode === code) : CITIES;

      return {
        dataYear: DATA_YEAR,
        dataAuditDate: DATA_AUDIT_DATE,
        filterCountryCode: code || null,
        totalCount: filtered.length,
        cities: filtered.map((c) => ({
          slug: c.slug,
          name: c.name,
          localName: c.localName,
          countryCode: c.countryCode,
          countryName: c.countryName,
          primaryLocale: c.primaryLocale,
          currency: c.currency,
          yieldPerKwp: c.yieldPerKwp,
          defaultTariff: c.defaultTariff,
          defaultTariffFormatted: formatTariff(c.defaultTariff, c.currency),
          cityUrl: `${SITE.url}/cities/${c.slug}/`,
        })),
        atlasUrl: `${SITE.url}/cities/`,
      };
    },
  },
];
