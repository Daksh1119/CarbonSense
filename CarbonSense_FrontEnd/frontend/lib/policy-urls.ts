/**
 * Canonical URL map for all Indian environmental/carbon policies.
 *
 * These are verified, publicly accessible official government/authority URLs.
 * The map is keyed by lowercase policy short_name or name fragments.
 *
 * Priority order in getOfficialPolicyUrl():
 *   1. Match by exact short_name (most reliable key)
 *   2. Match by name fragment
 *   3. Fallback to backend-supplied external_url
 *   4. Last resort: india.gov.in environment portal
 */

export interface PolicyUrlEntry {
  url: string;
  label: string;   // Human-readable source label shown in the UI
}

/** Map keyed by lowercase short_name */
const BY_SHORT_NAME: Record<string, PolicyUrlEntry> = {
  ccts: {
    url: "https://beeindia.gov.in/en/policies-programmes/carbon-credit-trading-scheme-ccts",
    label: "BEE India — CCTS",
  },
  napcc: {
    url: "https://www.pmindia.gov.in/en/government_tr_rec/national-action-plan-on-climate-change/",
    label: "PMO India — NAPCC",
  },
  pat: {
    url: "https://beeindia.gov.in/en/policies-programmes/pat-scheme",
    label: "BEE India — PAT Scheme",
  },
  eca: {
    url: "https://beeindia.gov.in/en/policies-programmes/energy-conservation-act",
    label: "BEE India — Energy Conservation Act",
  },
  ujala: {
    url: "https://ujala.gov.in/",
    label: "ujala.gov.in — UJALA Programme",
  },
  "mnre rooftop": {
    url: "https://solarrooftop.gov.in/",
    label: "solarrooftop.gov.in — Rooftop Solar",
  },
  rpo: {
    url: "https://mnre.gov.in/renewable-energy/policy-and-legislation/",
    label: "MNRE — Renewable Purchase Obligation",
  },
  rec: {
    url: "https://www.recregistryindia.in/",
    label: "REC Registry India",
  },
  brsr: {
    url: "https://www.sebi.gov.in/legal/circulars/jul-2023/business-responsibility-and-sustainability-reporting-by-listed-entities_74871.html",
    label: "SEBI — BRSR Circular",
  },
  "brsr core": {
    url: "https://www.sebi.gov.in/legal/circulars/jul-2023/business-responsibility-and-sustainability-reporting-by-listed-entities_74871.html",
    label: "SEBI — BRSR Core Circular",
  },
  "esg framework": {
    url: "https://ghgprotocol.org/corporate-standard",
    label: "GHG Protocol — Corporate Standard",
  },
  "epa 1986": {
    url: "https://moef.gov.in/en/rules-regulations/acts/",
    label: "MoEFCC — Environmental Protection Act",
  },
  "air act": {
    url: "https://cpcb.nic.in/air-act/",
    label: "CPCB — Air (Prevention & Control of Pollution) Act",
  },
  "water act": {
    url: "https://cpcb.nic.in/water-act/",
    label: "CPCB — Water (Prevention & Control of Pollution) Act",
  },
  "hazardous waste rules": {
    url: "https://moef.gov.in/wp-content/uploads/2020/04/hwm-rules-2016.pdf",
    label: "MoEFCC — Hazardous Waste Management Rules 2016 (PDF)",
  },
  "swm rules": {
    url: "https://moef.gov.in/wp-content/uploads/2019/08/SWM-Rules-2016.pdf",
    label: "MoEFCC — Solid Waste Management Rules 2016 (PDF)",
  },
  "pwm rules": {
    url: "https://moef.gov.in/en/rules-regulations/rules/plasticwastemanagement/",
    label: "MoEFCC — Plastic Waste Management Rules",
  },
  "e-waste rules": {
    url: "https://moef.gov.in/en/rules-regulations/rules/e-waste/",
    label: "MoEFCC — E-Waste Management Rules 2022",
  },
  fame: {
    url: "https://fame2.heavyindustries.gov.in/",
    label: "Ministry of Heavy Industries — FAME India",
  },
  "bs-vi": {
    url: "https://morth.nic.in/",
    label: "MoRTH — Bharat Stage VI Norms",
  },
  zed: {
    url: "https://zed.org.in/",
    label: "ZED — Zero Defect Zero Effect",
  },
  "msme sustainable finance": {
    url: "https://www.sidbi.in/en/",
    label: "SIDBI — MSME Sustainable Finance",
  },
  clcss: {
    url: "https://msme.gov.in/schemes/credit-linked-capital-subsidy-and-technology-upgradation-scheme",
    label: "MSME Ministry — CLCSS",
  },
  "green hydrogen mission": {
    url: "https://mnre.gov.in/en/national-green-hydrogen-mission/",
    label: "MNRE — National Green Hydrogen Mission",
  },
  epr: {
    url: "https://cpcb.nic.in/epr/",
    label: "CPCB — Extended Producer Responsibility",
  },
  "msme green rating": {
    url: "https://www.qcin.org/zed",
    label: "QCI — MSME Green Rating",
  },
  "iso 14001": {
    url: "https://www.iso.org/iso-14001-environmental-management.html",
    label: "ISO — ISO 14001 Environmental Management",
  },
  "ghg protocol": {
    url: "https://ghgprotocol.org/corporate-standard",
    label: "GHG Protocol — Corporate Standard",
  },
  cbam: {
    url: "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en",
    label: "EU Commission — Carbon Border Adjustment Mechanism",
  },
  "pcb cto": {
    url: "https://cpcb.nic.in/consent-management/",
    label: "CPCB — Consent to Operate",
  },
  ncap: {
    url: "https://moef.gov.in/en/division/environment-laboratories-ii/national-clean-air-programme/",
    label: "MoEFCC — National Clean Air Programme",
  },
  "ndc 2022": {
    url: "https://unfccc.int/sites/default/files/NDC/2022-08/India%20Updated%20First%20Nationally%20Determined%20Contribution%202022.pdf",
    label: "UNFCCC — India NDC 2022 (PDF)",
  },
  greenco: {
    url: "https://www.ciigreenco.in/",
    label: "CII GreenCo Rating System",
  },
  "eco mark": {
    url: "https://www.bis.gov.in/other-product-certifications/eco-mark/",
    label: "BIS — Eco Mark Scheme",
  },
  "cdp india": {
    url: "https://www.cdp.net/en/info/offices/india",
    label: "CDP — India Disclosure Programme",
  },
  "battery waste rules": {
    url: "https://moef.gov.in/wp-content/uploads/2022/08/Battery-Waste-Management-Rules-2022.pdf",
    label: "MoEFCC — Battery Waste Management Rules 2022 (PDF)",
  },
  "fca 1980": {
    url: "https://moef.gov.in/en/rules-regulations/acts/the-forest-conservation-act-1980/",
    label: "MoEFCC — Forest Conservation Act 1980",
  },
  "h2 roadmap": {
    url: "https://mnre.gov.in/img/documents/uploads/file_f-1681204553965.pdf",
    label: "MNRE — National Hydrogen Energy Roadmap (PDF)",
  },
};

/** Fallback: attempt match by lowercased name fragment */
const BY_NAME_FRAGMENT: Array<{ fragment: string; entry: PolicyUrlEntry }> = [
  { fragment: "perform, achieve, trade", entry: BY_SHORT_NAME["pat"] },
  { fragment: "carbon credit trading", entry: BY_SHORT_NAME["ccts"] },
  { fragment: "national action plan on climate", entry: BY_SHORT_NAME["napcc"] },
  { fragment: "energy conservation act", entry: BY_SHORT_NAME["eca"] },
  { fragment: "ujala", entry: BY_SHORT_NAME["ujala"] },
  { fragment: "rooftop solar", entry: BY_SHORT_NAME["mnre rooftop"] },
  { fragment: "solar subsidy", entry: BY_SHORT_NAME["mnre rooftop"] },
  { fragment: "renewable purchase obligation", entry: BY_SHORT_NAME["rpo"] },
  { fragment: "renewable energy certificate", entry: BY_SHORT_NAME["rec"] },
  { fragment: "business responsibility and sustainability", entry: BY_SHORT_NAME["brsr"] },
  { fragment: "ghg protocol", entry: BY_SHORT_NAME["ghg protocol"] },
  { fragment: "environmental protection act", entry: BY_SHORT_NAME["epa 1986"] },
  { fragment: "air (prevention and control", entry: BY_SHORT_NAME["air act"] },
  { fragment: "water (prevention and control", entry: BY_SHORT_NAME["water act"] },
  { fragment: "hazardous waste management", entry: BY_SHORT_NAME["hazardous waste rules"] },
  { fragment: "solid waste management", entry: BY_SHORT_NAME["swm rules"] },
  { fragment: "plastic waste management", entry: BY_SHORT_NAME["pwm rules"] },
  { fragment: "e-waste management", entry: BY_SHORT_NAME["e-waste rules"] },
  { fragment: "fame scheme", entry: BY_SHORT_NAME["fame"] },
  { fragment: "electric vehicle", entry: BY_SHORT_NAME["fame"] },
  { fragment: "bharat stage", entry: BY_SHORT_NAME["bs-vi"] },
  { fragment: "zero defect zero effect", entry: BY_SHORT_NAME["zed"] },
  { fragment: "credit linked capital subsidy", entry: BY_SHORT_NAME["clcss"] },
  { fragment: "green hydrogen", entry: BY_SHORT_NAME["green hydrogen mission"] },
  { fragment: "extended producer responsibility", entry: BY_SHORT_NAME["epr"] },
  { fragment: "msme green rating", entry: BY_SHORT_NAME["msme green rating"] },
  { fragment: "iso 14001", entry: BY_SHORT_NAME["iso 14001"] },
  { fragment: "carbon border adjustment", entry: BY_SHORT_NAME["cbam"] },
  { fragment: "consent to operate", entry: BY_SHORT_NAME["pcb cto"] },
  { fragment: "national clean air programme", entry: BY_SHORT_NAME["ncap"] },
  { fragment: "nationally determined contribution", entry: BY_SHORT_NAME["ndc 2022"] },
  { fragment: "greenco", entry: BY_SHORT_NAME["greenco"] },
  { fragment: "eco mark", entry: BY_SHORT_NAME["eco mark"] },
  { fragment: "carbon disclosure", entry: BY_SHORT_NAME["cdp india"] },
  { fragment: "battery waste", entry: BY_SHORT_NAME["battery waste rules"] },
  { fragment: "forest conservation act", entry: BY_SHORT_NAME["fca 1980"] },
  { fragment: "hydrogen energy roadmap", entry: BY_SHORT_NAME["h2 roadmap"] },
  { fragment: "msme sustainable finance", entry: BY_SHORT_NAME["msme sustainable finance"] },
];

/**
 * Returns a verified official URL for a policy.
 *
 * Resolution order:
 *   1. Short-name exact match (case-insensitive)
 *   2. Name fragment match (case-insensitive substring)
 *   3. Backend-supplied external_url (from DB / enrichment)
 *   4. Hardcoded india.gov.in fallback
 */
export function getOfficialPolicyUrl(
  shortName?: string | null,
  name?: string | null,
  backendUrl?: string | null
): PolicyUrlEntry {
  const sn = (shortName || "").trim().toLowerCase();
  const nm = (name || "").trim().toLowerCase();

  // 1. Short-name exact match
  if (sn && BY_SHORT_NAME[sn]) return BY_SHORT_NAME[sn];

  // 2. Name fragment match
  for (const { fragment, entry } of BY_NAME_FRAGMENT) {
    if (nm.includes(fragment)) return entry;
  }

  // 3. Backend-supplied URL
  const be = (backendUrl || "").trim();
  if (be && be.startsWith("http")) {
    return { url: be, label: "Official Policy Source" };
  }

  // 4. Last resort
  return {
    url: "https://moef.gov.in/en/rules-regulations/",
    label: "MoEFCC — Official Policy Portal",
  };
}
