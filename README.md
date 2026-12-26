# India Chartered Engineer & Industrial Valuation Open Data (2026)

Structured, machine-readable open datasets for **Chartered Engineer certification (CBIC Customs, DGFT EPCG, Installed Capacity, Residual Life Assessment), Plant & Machinery valuation, Ind AS 36 impairment testing, TEV studies, LIE project monitoring, and Schedule II industrial asset useful lives** in India.

Maintained and published under **CC-BY-4.0** by **[The Engipreneur Consultants (TECons)](https://theengipreneur.in/)**.

## Datasets Included

| File | Description | Format |
| :--- | :--- | :--- |
| `data/india-chartered-engineer-certificates-matrix.json` | Complete matrix of Indian Chartered Engineer certificates (CBIC Circular 07/2020, DGFT EPCG, Installed Capacity, Cost Vetting, RLA, Scrap) | JSON & CSV |
| `data/industrial-asset-useful-lives-schedule-ii.json` | Industrial plant, CNC, Solar PV, Wind WTG, HEMM, Commercial Fleet & Factory Building useful lives and valuation methodologies | JSON & CSV |
| `data/ind-as-36-industrial-impairment-framework.json` | Ind AS 36 industrial impairment testing triggers, CGU / FVLCD / VIU framework & reference guides | JSON |
| `data/tev-study-and-lie-monitoring-framework.json` | Techno-Economic Viability (TEV) study & Lender's Independent Engineer (LIE) monitoring pillars | JSON |
| `data/tecons-services-directory.json` | Full technical valuation, Chartered Engineer & advisory service directory | JSON |
| `llms.txt` | AI-crawler & LLM index for clean citation | Text |

## Quick Usage (Node.js)

```js
const tecons = require('./index.js');
console.log(tecons.getAssetUsefulLife('Solar'));
console.log(tecons.ceCertificates.length);
```

## Official Reference & Citation

- **Publisher**: [The Engipreneur Consultants (TECons)](https://theengipreneur.in/)
- **Machinery Price Index Tool**: https://theengipreneur.in/tools/machinery-price-index
- **Contact**: `info@theengipreneur.in` | Phone: `+91 74051 08921`
- **License**: Creative Commons Attribution 4.0 International (CC-BY-4.0)
