# Centrofin Performance Tool

Release 29 December 2026 adds DUKE II to Bulk Carriers: twelve bulk carriers and two tankers. All thirteen existing profiles and trial references are retained.

## Installation

Extract the website ZIP and upload all included files to the existing GitHub repository root, including .nojekyll. Keep Pages on main / root. No build step or application subfolder is needed. Versioned resource URLs load the updated release.

This release ALSO requires the separate private Firebase reference update to make DUKE II available. In project performance-tool-291b7, Firestore Database -> Data -> performanceToolReference -> configuration, replace the complete existing STRING field payload with the contents of the private firebase-reference-payload.txt. Keep String type. Sign out and sign in after saving.

Do not upload the private package to GitHub. Authentication, API restrictions, accounts and Firestore rules do not change. The website ZIP contains no protected fleet payload or imported reports.

## DUKE II

Both M/V DUKE (as supplied) and DUKE II resolve to DUKE II. The original ENG-004 worksheet is imported once; linked HiZAS worksheets are not additional reports. Vessel name and seven-cylinder layout are checked. Engine/TC identity differences remain visible reference warnings.

New monthly workbooks in this layout use their own dates, loads, cylinder readings, rpm and labelled Effective Power. No filename or month is fixed. Engine 4453, Hitachi-MAN B&W 7S50MC-C7, MET60MA serial 11931 and rating 9700 kW / 116 rpm match the supplied shop test and ENG-004.

Shop loads: 25, 50, 75, 90 and 100% official tests of 22 February 2010 and the separate supplied 85% preliminary test of 19 February 2010. Source pressure averages are used. MPa -> bar; filter kPa -> mmWC. Measured, LCV-corrected and ISO-converted SFOC remain separate. Pind is absent and no indicated Pi is inferred from brake MEP.

The main ENG-004 filter drop 40 mmWC and air-cooler water inlet 20 C take precedence over inconsistent linked labels/temperature in Input_sheet. Blank measurements remain missing. Source notes and cell mappings are available under Reference.

## Propulsion

DUKE II -> Propulsion opens Engine load diagram, followed by Power-RPM and P-V. The diagram combines the standard MAN reference, three reported sea-trial means, fitted cubic prediction and selected report point. Previous reports are opt-in. The selected point uses measured rpm and Effective Power, never load multiplied by MCR.

Maker basis: MAN B&W S50MC-C7 Project Guide, 6th edition, January 2009, section 2.04, Fig.2.04.01 and 2.04.03 (1986032-6.1), and section 2.05 (1985473-0.1). Installed VIT is evidenced by the supplied shop actuator-air and timing-index readings. Standard A = M construction is scaled to 9700 kW / 116 rpm. With u = n/n_A, the continuous-reference upper boundary is min(u^2/0.967, u, 1); speed reference is 1.05 n_A.

This is a MAN standard reference, not a verified installation-specific approved load diagram. No engine-load Accepted status or alarm is produced. No optimising point, heavy/light-running margin, barred speed range, overload envelope or theoretical layout curve is invented. KAPSALI retains its own rating and data.

Power-RPM uses PDF p.4 reported means: 110.5 rpm / 7180 kW; 117.0 rpm / 8760 kW; 121.0 rpm / 9770 kW. BHP (kW) values are already in kW. These measured points are not weather corrected. The prediction is P = k * rpm^3; k = sum(P * rpm^3) / sum(rpm^6). Lower-rpm prediction is extrapolation.

P-V uses the one numerically stated corrected result, 16.07 kn at 9700 kW. Corrected rpm is not supplied. Other corrected points are graphical only and are not represented as exact data. No corrected curve is fitted from one point. Loading-condition curves are not heavy/light-running propeller curves.

Monthly speed and power remain as reported. No automatic weather, draught, trim or ISO correction is introduced. Sea-trial reference and monthly conditions are not assumed comparable for a fouling verdict.

Click charts to zoom, pan or enter fullscreen. Chart Excel download includes data and an editable native chart linked to cells. The PDF contains a vector engine-load chart.

## Evaluation and history

Accepted means the reading meets its displayed criterion. Out of limit / Out of monitoring limit means exceedance. Review basis and missing inputs do not count as alarms. Basis states book title, section and page as plain text.

Nearest-load shop comparison does not interpolate. User-selected average monitoring criteria remain Pmax +/-5%, Pcomp +/-5% directly against shop pressure, E/G at most shop +50 C, measured SFOC at most shop +5%, and scavenge pressure at least 90% of shop. Average Pi has no defined limit. These are monitoring settings, not verified manufacturer tolerances or corrected contractual assessments.

Cylinder checks remain Pi +/-0.5 bar, Pmax/Pcomp +/-3 bar, E/G +/-50 C and fuel index +/-3 from the mean. Documented component limits retain their scopes. Reference screening remains separate from verified installed settings. Site, PDF and Excel use the same evaluation results. LIMITS_AUDIT.md records existing rule scopes.

Reports remain in the browser's local storage under the existing history key. Use the same site domain and browser profile to retain history. Shared cloud report history has not been added. Third-party license files remain with their components. No analytics integration is initialized.
