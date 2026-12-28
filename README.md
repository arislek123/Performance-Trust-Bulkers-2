# Centrofin Performance Tool

Static website for GitHub Pages. Extract the website ZIP and upload all included files directly to the repository root, including .nojekyll. Enable Pages from main / root. No build or application subfolders are required. Local JavaScript and CSS URLs include a release version so updated code is loaded after upload.

## Reference screening and documented criteria · 27 December 2026

Accepted (green) means the measurement meets the displayed criterion. Out of limit (red) means it exceeds that criterion. A rule prefixed Ref. is a reference screen, not verification of the vessel's installed alarm or approved operating envelope. Review basis remains where no usable criterion or required reference is available; missing measurements show Review.

The site, PDF and Excel use the same results. Excel also records Evaluation mode, Application and Documented-basis status, so an approximate reference screen cannot be confused with a verified manufacturer assessment. The main table remains concise. Basis gives the book title, section and page as plain text, without hyperlinks.

Nearest-load shop data remains visible without interpolation. Filter and cooler pressure-drop screens use shop +50%; fuel-index screens use shop +10%. Cooler thermal screens use the air/water temperature differences, not absolute outlet temperatures alone. These uncorrected screens do not establish matching scavenge pressure, Pi, fuel or clean-state conditions. Where those conditions are documented, the stricter documented assessment is retained separately.

The engine-speed fallback is explicitly labelled 105% of shop-test rated speed; it is not called verified installed SMCR. Oil normal ranges, the SMCR exhaust-pressure ceiling and tropical design temperatures are labelled reference screens. Unknown coolant circuit gives an unambiguous result only below both design maxima or above both; between them the circuit is required.

Scavenge temperature is compared with both published 55°C automation-manual and 65°C ambient-paper references: below both is Accepted; at/above both is Out of limit; between them requires the installed alarm. A documented vessel alarm takes precedence. MC/MC-C pressure-rise guidance is 35 bar, ME-B guidance 40 bar. ME-C screens check both published 35/40 bar maxima, retaining Review basis between them unless an applicable vessel limit is documented. Every cylinder is checked, including the highest rise.

## Shop-test monitoring · 27 December 2026

The imported measurement is compared automatically with the displayed value from the nearest recorded shop-test load point. No manual monitoring comparison form or confirmation is required.

| Parameter | Criterion |
| --- | --- |
| Average Pi | No limit defined. |
| Average Pmax | ±5% vs shop test. |
| Average Pcomp | ±5% vs shop test, applied directly to Pcomp. |
| Average E/G temperature | At most shop test +50°C. |
| SFOC | At most shop test +5%. |
| Scavenge pressure | At least 90% of shop test (−10%). |

These are user-selected monitoring criteria, evaluated on the as-reported values. Pcomp now uses the displayed pressures directly, not the earlier absolute-pressure ratio. There is no automatic ISO correction, Pi matching or reference interpolation. The full scope is recorded in Basis / Engine limits and in Excel Application; the evaluation table, PDF and comments show only the short rule.

Within-boundary readings display Accepted in green. Exceedances display Out of monitoring limit in red. Missing measurements or shop references remain Review; invalid readings remain Review basis. Neither review status counts as an alarm. Old manually entered monitoring values are retained in browser history but are ignored by these direct shop-test checks.

Cylinder checks are independent: Pi ±0.5 bar, Pmax/Pcomp ±3 bar, E/G ±50°C and selected fuel index ±3 from the cylinder mean. The average +50°C shop-test check does not alter cylinder balancing.

Verified corrected SFOC contractual assessments remain a separate SFOC contractual guarantee row when applicable. T/C maximum and documented installed settings retain their existing handling. Engine-family mismatch blocks acceptance.

The included LIMITS_AUDIT.md describes published scopes and this reference-screening application. Saved reports and protected shop/trial reference data are retained. No Firebase payload update, ISO correction, interpolation or shared cloud history is introduced. Upload all ZIP contents to the repository root; the JavaScript/CSS release tag prevents stale rule files after upload.

## Alarm presentation

Only statuses displayed as Out of limit or Out of monitoring limit contribute to alarm counts, alert lists, the Out of limit filter, and generated alarm comments. Review basis, missing inputs and missing references remain visible in All parameters and the complete PDF/Excel evaluation; they are not alarms. With zero limit exceedances the comment reads No out-of-limit results, without claiming that unassessed rows are accepted. Review basis never contributes to alarms. Selected monitoring exceedances do.

## KAPSALI reference installation

Tankers now supports APNOIA and KAPSALI. All 11 existing bulk-carrier profiles are retained. For an existing APNOIA/KAPSALI installation, retain the current protected reference document. The public website ZIP does not contain the private fleet payload. Initial reference installation uses the separate private package already supplied.

Use the existing project performance-tool-291b7 and existing account. Authentication configuration and Firestore access rules remain the same. Passwords are not included. Do not upload the private update package to GitHub.

The vessel name inside ENG-004 selects its profile. KAPSALI reads its own legacy XLS layout, including vessel L9, date A24, load E24 and all six cylinder readings. Engine-label differences remain advisory; vessel identity and cylinder layout are checked. New monthly XLS/XLSX reports read their current cells and dates.

Declared report load is used for shop comparison. Power-derived load is a separate source check. KAPSALI uses its matching ML-5006 / H-1927 shop test. Source PS and g/PS.h are converted consistently to kW and g/kWh. Measured SFOC and source ISO SFOC are separate; report ISO correction is not applied. Source Pi and brake MEP are separate.

Sea trials are used only in Propulsion. KAPSALI Power-RPM uses three measured engine-performance pairs. Speed-Power uses the single corrected mean as reported, with its source discrepancy noted and no prediction curve from one point. Actual trial points, provenance and conversion notes remain available in Reference and chart exports. The KAPSALI Engine load diagram tab adds a MAN standard With VIT reference overlay; it does not certify the installed operating envelope.

Imported reports remain in the local browser under the existing history key. Use the same site domain and browser profile to retain that local history. This update does not add shared cloud report storage.

The included third-party license files belong with their components. No analytics integration is initialized.


## KAPSALI engine load diagram · 27 December 2026

KAPSALI → Propulsion opens Engine load diagram, alongside the existing Power–RPM and P–V tabs. The plot combines the standard MAN reference, all three independent measured sea-trial rpm/power pairs, the existing fitted prediction and the selected report point. Previous reports remain opt-in. The point uses reported engine rpm and Effective Power, never declared load multiplied by MCR.

The maker basis is **MAN B&W Project Guide — Engine Layout and Load Diagram**, §2.04, Fig. 2.04.01 (With VIT), document 1986032-6.1; and §2.05, Fig. 2.05.01, document 1985473-0.1. These shared sections explicitly apply to S/L70MC-C, S/L60MC-C and S50MC-C; the source copy is the S50MC-C7 Project Guide, 6th edition, January 2009. This does not identify KAPSALI's engine Mark. The installed VIT is evidenced directly by the populated VIT index/control-air fields in Kapsali ME SHOP TEST.PDF, PDF pp.21 and 23–29.

The plot uses the standard A = M construction. With u = n/n_A, the continuous-reference upper boundary is min(u²/0.967, u, 1), with the speed reference at 1.05 n_A. The 96.7% knee follows the stated 3.3% A construction offset. The theoretical cubic curve through the rating point is omitted. The shop-test PS conversion determines the reference rating; the Excel layout kW remains separate and unchanged. No optimising point O, heavy-running margin, barred speed range or overload envelope is invented.

The plot is explicitly **reference only**, with no Accepted/out-of-limit status or alarm. The approved installed diagram, reference point A, engine tuning and torsional restrictions have not been verified. A short reference-only label remains on the plot; the full provenance is retained in exported chart information. The below-chart caption and Diagram basis section are removed. Standard limits are not automatically installed across other vessels.

Click the plot or expand button to zoom, pan and use fullscreen. Download Excel includes all boundary/curve series, the source points and a native chart linked to cells. The performance PDF includes a vector engine-load chart. No protected reference update, Firebase rule change or report-history migration is required for this website update.
