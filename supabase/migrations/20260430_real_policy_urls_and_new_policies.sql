-- ============================================================
-- Migration: Real validated external URLs for Indian policies
-- + 8 additional important Indian environmental policies
-- Run: supabase db push  OR paste in Supabase SQL editor
-- ============================================================

-- ── 1. UPDATE existing policies with real official URLs ──────

UPDATE public.policies SET external_url = 'https://beeindia.gov.in/sites/default/files/Final%20CCTS%20Gazette%20Notification.pdf'
WHERE lower(name) = lower('Carbon Credit Trading Scheme (CCTS)');

UPDATE public.policies SET external_url = 'https://www.pmindia.gov.in/en/government_tr_rec/national-action-plan-on-climate-change/',
    effective_date = '2008-06-30'
WHERE lower(name) = lower('National Action Plan on Climate Change (NAPCC)');

UPDATE public.policies SET external_url = 'https://beeindia.gov.in/en/policies-programmes/pat-scheme',
    effective_date = '2012-04-01'
WHERE lower(name) = lower('PAT Scheme (Perform, Achieve, Trade)');

UPDATE public.policies SET external_url = 'https://beeindia.gov.in/en/policies-programmes/energy-conservation-act',
    effective_date = '2001-09-29', review_date = '2023-01-01'
WHERE lower(name) = lower('Energy Conservation Act (2001, amended 2022)');

UPDATE public.policies SET external_url = 'https://ujala.gov.in/',
    effective_date = '2015-01-05'
WHERE lower(name) = lower('UJALA / LED Programme');

UPDATE public.policies SET external_url = 'https://solarrooftop.gov.in/',
    effective_date = '2015-01-01'
WHERE lower(name) = lower('Solar Subsidy — Rooftop');

UPDATE public.policies SET external_url = 'https://mnre.gov.in/en/renewable-purchase-obligation/'
WHERE lower(name) = lower('Renewable Purchase Obligation (RPO)');

UPDATE public.policies SET external_url = 'https://www.recregistryindia.in/'
WHERE lower(name) = lower('Renewable Energy Certificates (REC)');

UPDATE public.policies SET external_url = 'https://www.sebi.gov.in/legal/circulars/jul-2023/business-responsibility-and-sustainability-reporting-by-listed-entities_74871.html',
    effective_date = '2023-07-12'
WHERE lower(name) = lower('BRSR (Business Responsibility and Sustainability Reporting)');

UPDATE public.policies SET external_url = 'https://ghgprotocol.org/corporate-standard'
WHERE lower(name) = lower('ESG Framework (GRI / GHG Protocol)');

UPDATE public.policies SET external_url = 'https://moef.gov.in/en/rules-regulations/acts/',
    effective_date = '1986-11-19'
WHERE lower(name) = lower('Environmental Protection Act (EPA) 1986');

UPDATE public.policies SET external_url = 'https://cpcb.nic.in/air-act/',
    effective_date = '1981-03-29'
WHERE lower(name) = lower('Air (Prevention and Control of Pollution) Act');

UPDATE public.policies SET external_url = 'https://cpcb.nic.in/water-act/',
    effective_date = '1974-03-23'
WHERE lower(name) = lower('Water (Prevention and Control of Pollution) Act');

UPDATE public.policies SET external_url = 'https://moef.gov.in/wp-content/uploads/2020/04/hwm-rules-2016.pdf',
    effective_date = '2016-04-04'
WHERE lower(name) = lower('Hazardous Waste Management Rules 2016');

UPDATE public.policies SET external_url = 'https://moef.gov.in/wp-content/uploads/2019/08/SWM-Rules-2016.pdf',
    effective_date = '2016-04-08'
WHERE lower(name) = lower('Solid Waste Management Rules 2016');

UPDATE public.policies SET external_url = 'https://moef.gov.in/en/rules-regulations/rules/plasticwastemanagement/',
    effective_date = '2022-08-12'
WHERE lower(name) = lower('Plastic Waste Management Rules 2022');

UPDATE public.policies SET external_url = 'https://moef.gov.in/en/rules-regulations/rules/e-waste/',
    effective_date = '2022-04-01'
WHERE lower(name) = lower('E-Waste Management Rules 2022');

UPDATE public.policies SET external_url = 'https://fame2.heavyindustries.gov.in/',
    effective_date = '2019-04-01'
WHERE lower(name) = lower('FAME Scheme (EV Policy)');

UPDATE public.policies SET external_url = 'https://morth.nic.in/bs-vi-norms',
    effective_date = '2020-04-01'
WHERE lower(name) = lower('Bharat Stage Emission Norms (BS-VI)');

UPDATE public.policies SET external_url = 'https://zed.org.in/',
    effective_date = '2016-10-01'
WHERE lower(name) = lower('ZED Certification');

UPDATE public.policies SET external_url = 'https://www.sidbi.in/en/'
WHERE lower(name) = lower('MSME Sustainable Finance Schemes');

UPDATE public.policies SET external_url = 'https://msme.gov.in/schemes/credit-linked-capital-subsidy-and-technology-upgradation-scheme',
    effective_date = '2000-10-01'
WHERE lower(name) = lower('Credit Linked Capital Subsidy Scheme (CLCSS)');

UPDATE public.policies SET external_url = 'https://mnre.gov.in/en/national-green-hydrogen-mission/',
    effective_date = '2023-01-04'
WHERE lower(name) = lower('National Green Hydrogen Mission');

UPDATE public.policies SET external_url = 'https://cpcb.nic.in/epr/',
    effective_date = '2022-02-16'
WHERE lower(name) = lower('Extended Producer Responsibility (EPR)');

UPDATE public.policies SET external_url = 'https://www.qcin.org/zed'
WHERE lower(name) = lower('MSME Green Rating Scheme');

UPDATE public.policies SET external_url = 'https://www.iso.org/iso-14001-environmental-management.html'
WHERE lower(name) = lower('ISO 14001 Alignment');

UPDATE public.policies SET external_url = 'https://ghgprotocol.org/corporate-standard'
WHERE lower(name) = lower('GHG Protocol Alignment');

UPDATE public.policies SET external_url = 'https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en',
    effective_date = '2023-10-01'
WHERE lower(name) = lower('Carbon Border Adjustment Mechanism (CBAM)');

UPDATE public.policies SET external_url = 'https://www.sebi.gov.in/legal/circulars/jul-2023/business-responsibility-and-sustainability-reporting-by-listed-entities_74871.html',
    effective_date = '2023-07-12'
WHERE lower(name) = lower('BRSR Core');

UPDATE public.policies SET external_url = 'https://cpcb.nic.in/consent-management/'
WHERE lower(name) = lower('Pollution Control Board Consent to Operate');

-- ── 2. INSERT 8 additional validated Indian policies ─────────

WITH new_policies (name, short_name, category, layer, description, authority, applicability, requirements, benefits, is_active, effective_date, external_url) AS (
    VALUES
    (
        'National Clean Air Programme (NCAP)',
        'NCAP',
        'environmental',
        'core',
        'India''s national strategy to reduce PM2.5 and PM10 by 40% by 2026 from 2017 baseline. Directly binds industrial emitters in 131 non-attainment cities.',
        'MoEFCC / CPCB',
        ARRAY['manufacturing','large_enterprise','sme'],
        ARRAY['Monitor and report air emissions annually','Implement dust and particulate controls','Maintain ambient air quality records'],
        ARRAY['Regulatory goodwill','Avoid enforcement action in non-attainment cities'],
        TRUE,
        '2019-01-10',
        'https://moef.gov.in/en/division/environment-laboratories-ii/national-clean-air-programme/'
    ),
    (
        'India''s Updated Nationally Determined Contribution (NDC) 2022',
        'NDC 2022',
        'climate',
        'background',
        'India''s updated commitment under the Paris Agreement — 45% emission intensity reduction by 2030 vs 2005, and 50% non-fossil capacity. Sets the macro carbon budget for Indian industry.',
        'MoEFCC / UNFCCC',
        ARRAY['sme','large_enterprise'],
        ARRAY['Align long-term carbon strategy with 45% intensity target','Report Scope 1/2 intensity annually'],
        ARRAY['Strategic readiness','Access to climate finance'],
        TRUE,
        '2022-08-26',
        'https://unfccc.int/sites/default/files/NDC/2022-08/India%20Updated%20First%20Nationally%20Determined%20Contribution%202022.pdf'
    ),
    (
        'CII GreenCo Rating System',
        'GreenCo',
        'environmental',
        'secondary',
        'Confederation of Indian Industry''s green company rating — the only industry-body-led sustainability rating in India assessing 12 environmental parameters.',
        'CII – ITC Centre of Excellence',
        ARRAY['manufacturing','large_enterprise','sme'],
        ARRAY['Conduct GreenCo baseline assessment','Submit evidence dossier','Achieve Bronze/Silver/Gold/Platinum rating'],
        ARRAY['Competitive differentiation','Buyer and investor confidence','Supply chain advantage'],
        TRUE,
        '2011-01-01',
        'https://www.ciigreenco.in/'
    ),
    (
        'BIS Eco Mark Scheme',
        'Eco Mark',
        'environmental',
        'optional',
        'Bureau of Indian Standards eco-labelling for products with reduced environmental impact — mandatory precursor for several government procurement categories.',
        'Bureau of Indian Standards (BIS)',
        ARRAY['manufacturing','retail'],
        ARRAY['Apply for BIS Eco Mark licence','Maintain product lifecycle documentation'],
        ARRAY['Government tender eligibility','Consumer trust','Export advantage'],
        TRUE,
        '1991-02-21',
        'https://www.bis.gov.in/other-product-certifications/eco-mark/'
    ),
    (
        'CDP India Disclosure Programme',
        'CDP India',
        'esg',
        'secondary',
        'Carbon Disclosure Project''s annual corporate climate, water and forests disclosure programme — increasingly mandated by global supply chain buyers.',
        'CDP / Confederation of Indian Industry',
        ARRAY['listed_company','large_enterprise','sme'],
        ARRAY['Register and complete CDP questionnaire annually','Disclose Scope 1/2/3 emissions','Respond to supply-chain requests'],
        ARRAY['Supplier scorecards','ESG investor visibility','Supply chain continuity'],
        TRUE,
        '2003-01-01',
        'https://www.cdp.net/en/info/offices/india'
    ),
    (
        'Battery Waste Management Rules 2022',
        'Battery Waste Rules',
        'waste',
        'core',
        'MoEFCC rules for collection, recycling and EPR obligations covering all battery types — lithium-ion, lead-acid, and portable batteries.',
        'MoEFCC / CPCB',
        ARRAY['manufacturing','electronics','large_enterprise'],
        ARRAY['Register battery EPR with CPCB','Track units placed in market vs collected','File annual EPR compliance report'],
        ARRAY['Legal compliance','Avoid EPR penalties'],
        TRUE,
        '2022-08-24',
        'https://moef.gov.in/wp-content/uploads/2022/08/Battery-Waste-Management-Rules-2022.pdf'
    ),
    (
        'Forest Conservation Act 1980 (FCA)',
        'FCA 1980',
        'environmental',
        'core',
        'Governs diversion of forest land for non-forest use — projects near forest areas require prior central government approval under FCA.',
        'MoEFCC',
        ARRAY['large_enterprise','manufacturing'],
        ARRAY['Obtain Stage I and II forest clearance for applicable projects','Maintain compensatory afforestation records'],
        ARRAY['Project legal continuity','Regulatory clearance'],
        TRUE,
        '1980-10-25',
        'https://moef.gov.in/en/rules-regulations/acts/the-forest-conservation-act-1980/'
    ),
    (
        'National Hydrogen Energy Roadmap',
        'H2 Roadmap',
        'energy',
        'future',
        'MNRE''s roadmap establishing India''s path to becoming a global green hydrogen hub — outlines 5 MMT production target by 2030.',
        'MNRE / NITI Aayog',
        ARRAY['manufacturing','large_enterprise'],
        ARRAY['Assess hydrogen use-case applicability','Evaluate pilot project feasibility'],
        ARRAY['First-mover advantage','Access to PLI benefits under Green Hydrogen Mission'],
        TRUE,
        '2023-02-04',
        'https://mnre.gov.in/img/documents/uploads/file_f-1681204553965.pdf'
    )
)
INSERT INTO public.policies (name, short_name, category, layer, description, authority, applicability, requirements, benefits, is_active, effective_date, external_url)
SELECT n.name, n.short_name, n.category, n.layer, n.description, n.authority, n.applicability, n.requirements, n.benefits, n.is_active, n.effective_date::date, n.external_url
FROM new_policies n
WHERE NOT EXISTS (
    SELECT 1 FROM public.policies p WHERE lower(p.name) = lower(n.name)
);

-- ── 3. Seed RAG chunks for the new policies ──────────────────

INSERT INTO public.policy_chunks (policy_id, chunk_text, chunk_order, source)
SELECT
    p.id,
    trim(concat_ws(E'\n',
        p.name,
        'Short name: ' || coalesce(p.short_name, ''),
        'Authority: ' || coalesce(p.authority, ''),
        'Category: ' || p.category,
        'Layer: ' || p.layer,
        'Description: ' || p.description,
        'Requirements: ' || array_to_string(p.requirements, '; '),
        'Benefits: ' || array_to_string(p.benefits, '; '),
        'Official URL: ' || coalesce(p.external_url, '')
    )) AS chunk_text,
    0,
    'policy_seed_v2'
FROM public.policies p
WHERE NOT EXISTS (
    SELECT 1 FROM public.policy_chunks c WHERE c.policy_id = p.id AND c.chunk_order = 0
);
