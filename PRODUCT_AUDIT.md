# Product Information Audit & Technical Corrections Report — Ladhani Metal Alloys

## Overview
- **Company Positioning:** Ladhani Metal Alloys operates as an **ISO 9001:2015 Certified Stockist & Supplier** of ferrous and non-ferrous metals (not the manufacturer of all supplied lines), maintaining core ready stock and arranging specialty grades, non-standard dimensions, and project-specific items on order subject to availability.
- **Scope Audited:**
  - `src/data/catalogueData.js` — All **12 material categories (7 Ferrous + 5 Non-Ferrous) / 69 catalogue product entries** (including 14 dedicated Stainless Steel product-form pages in `src/data/stainlessSteelProducts.js` and 2 dedicated MS Grating pages in `msGratingsData.js` & `msWalkwayData.js`).
  - `src/pages/products/ProductDetailPage.jsx`, `src/components/products/SpecificationTable.jsx`, `src/components/products/MaterialSpecifications.jsx`, `src/components/products/ProductFormCard.jsx`, and `src/components/products/CatalogueCard.jsx`.
- **Technical Standards & Sources Consulted:**
  - Bureau of Indian Standards (BIS): [https://www.bis.gov.in/](https://www.bis.gov.in/) (`IS 2062:2011`, `IS 808`, `IS 1730`, `IS 1732`, `IS 1852`, `IS 280`, `IS 513`, `IS 1079`, `IS 1239 Part 1`, `IS 1161`, `IS 3589`, `IS 4923`, `IS 3502`, `IS 9550`, `IS 1570`, `IS 4759`, `IS 2629`, `IS 277`, `IS 14246`, `IS 15965`, `IS 14862`, `IS 319`, `IS 407`, `IS 410`, `IS 1545`, `IS 613`, `IS 1897`, `IS 1972`, `IS 2501`, `IS 3043`, `IS 733`, `IS 736`, `IS 737`, `IS 1285`, `IS 3965`, `IS 5082`, `IS 305`, `IS 306`, `IS 318`, `IS 7811`, `IS 7814`, `IS 209`, `IS 742`, `IS 27`).
  - ASTM International / ASME / BS / DIN / ISO standards (`ASTM A240/A480`, `A276/A479/A484`, `A312/A249/A269/A554`, `A403/A182`, `ASME B16.9/B16.11/B16.5`, `ISO 3506`, `BS 970`, `DIN EN ISO 4957`, `BS 1400 / EN 1982`, `ASTM B209/B211/B221/B241`, `BS 4592`, `ANSI/NAAMM MBG 531/532`).
  - Domestic Mill & Industry References: Tata Steel (`tatasteel.com`), JSW Steel (`jswsteel.in`), Jindal Stainless (`jindalstainless.com`), Hindalco (`hindalco.com`).

---

## Global Template & Data-Model Fixes Applied
1. **Product-Specific Specification Sheet (`ProductDetailPage.jsx`)**:
   - **Previous Defect:** Passed `rows={[product]}` into `<SpecificationTable />`, forcing every bar, pipe, channel, fitting, fastener, and sheet into identical columns (`Size Range | Thickness | Finish | Applicable Standards`). Round bars displayed `"Thickness: Solid Round"`, and structural beams/pipes lacked bore, wall thickness/class, or web/leg attributes.
   - **Fix Applied:** Added support for `product.specSheet` (`[{ param, value }]`), displaying product-appropriate attributes (Diameter/Length for round bars; Across-Flats for hex bars; Width × Thickness for flats; ISA/ISMC/ISMB dimensions for sections; OD/NB, Wall/Class/Schedule & ERW/Seamless for pipes; Temper & Gauge for flat-rolled metals). Updated column labels in `SpecificationTable.jsx` and `MaterialSpecifications.jsx` to `Size / Section Range` and `Thickness / Profile`.
2. **Image Accuracy (`catalogueData.js`, `ProductFormCard.jsx`, `CatalogueCard.jsx`)**:
   - Fixed `stainless-steel/circles` image from `/gallery-assets/products/chequered-plates-stack.jpg` to `/images/stainless-steel/ss-circle.jpg`.
   - Removed unrelated `/images/bronze/gun-metal-round-plate.jpg` from `other-non-ferrous-alloys/lead-specialty-alloys` (set to `null` with clean `Custom Sourcing` visual card support in `ProductFormCard.jsx` and `CatalogueCard.jsx`).
3. **Unverified Claims & Positioning Cleanup**:
   - Replaced sweeping `"All Sizes"`, `"All Diameters"`, `"All Thicknesses"`, and `"All Gauges"` stock promises with accurate reference ranges and the standard disclosure: *"Available dimensions and grades can be arranged on request, subject to availability."*
   - Clarified `"Stockist & Supplier"` positioning and `"Mill Test Certificates (MTC) provided where available"`.

---

## Product-by-Product Audit Log

### 1. Stainless Steel (`stainless-steel` — 10 Catalogue Forms + 14 Dedicated SS Pages)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **SS Sheets** | `sizeRange` and `standard` showed `Contact us for specifications`; lacked width/length ref & tolerances. | Cold-rolled sheet (0.5–6 mm) in core SS 304/304L & SS 316/316L; finishes 2B, BA, No. 4 (No. 8 on order). Common widths 1000/1250/1500 mm (indicative). | ASTM A240 / ASME SA240, ASTM A480 | Exact sheet batch widths & specialty 200/400 alloys arranged per order. | Added `ASTM A240/A480`, 7-row `specSheet`, clear stocked vs order note. |
| **SS Plates** | Lacked ASTM standard & HRAP surface designation; `sizeRange` generic. | Heavy hot-rolled, annealed & pickled (HRAP / No. 1) plates (6–100 mm) in SS 304/316. | ASTM A240 / ASME SA240, ASTM A480 | Exact master plate size in stock on dispatch date. | Added ASTM A240/A480, HRAP finish details, plate `specSheet`. |
| **SS Round Bars / Rods** | Claimed `"All Diameters"`; `Thickness: Solid Round`; lacked ASTM standard. | Solid round rods/bars in Bright Drawn, Centreless Ground, Peeled, or Black condition; band-saw cutting to length. | ASTM A276, A479, A484, IS 6603 | Exact OD tolerances (h9/h11) & bar length availability at enquiry. | Replaced Thickness with **Diameter Range** & **Length** `specSheet`; added ASTM standards. |
| **SS Square Bars** | Claimed `"All Square Sizes"`; lacked ASTM standard. | Cold-drawn bright & HRAP solid square bars for machine keys & fabrication. | ASTM A276 / ASTM A484 | Specific stocked square section list. | Replaced `"All Square Sizes"`; added **Side Dimensions** `specSheet`. |
| **SS Flat Bars** | Claimed `"All Widths & Thicknesses"`; finish & standard missing. | HRAP, sheared edge-conditioned, or cold-drawn flat bars (indicative 12–150 mm × 3–25 mm). | ASTM A276, A240, A484 | Current cut vs mill-edge width availability. | Added indicative width/thickness `specSheet` & ASTM standards. |
| **SS Pipes & Tubes** | Claimed `"All Sizes"`; blurred Pipe NPS vs Tube OD; lacked standards. | Distinguished NPS/Schedule pipes (**ASTM A312** Seamless/ERW) from exact-OD tubing (**ASTM A249 / A269 / A554**). | ASTM A312, A249, A269, A554 | Exact stocked schedules (10S/40S/80S) & polish grit per batch. | Added separate pipe vs tube `specSheet` & ASTM specs. |
| **SS Pipe Fittings** | Missing ASME/ASTM standards; `Class 150–3000` conflated flanges & forged fittings. | Separated Buttweld fittings (**ASME B16.9 / A403**), Forged fittings (**ASME B16.11 / A182**), and Flanges (**ASME B16.5**). | ASME B16.9, B16.11, B16.5; ASTM A403, A182 | Availability of heavy Sch 80/160 forged items at enquiry. | Added accurate fitting & pressure class `specSheet`. |
| **SS Nut Bolt & Fasteners** | Lacked finish, ISO 3506 property classes (`A2-70 / A4-70 / A4-80`), & ASTM A193 ref. | ISO Metric & Imperial fasteners in Passivated Self-Colour SS 304 (`A2-70`) and SS 316 (`A4-70/80`). | ISO 3506, DIN 933/934/912, ASTM A193 | Non-standard Imperial sizes arranged on order. | Added thread, property class & DIN/ISO/ASTM `specSheet`. |
| **SS Coils** | Claimed `"All Widths"`; omitted coil thickness ref & ASTM standards. | Master (1000/1250/1500 mm ref.) and custom slit coils (0.3–6 mm indicative) in 2B/BA/No. 1. | ASTM A240 / ASTM A480 | Exact coil weights, ID/OD & slit tolerances per mill batch. | Added coil `specSheet` & removed `"All Widths"`. |
| **SS Circles & Blanks** | **WRONG IMAGE** (`chequered-plates-stack.jpg` instead of stainless circles!). | Custom circular discs/blanks (sheet gauges & heavy plates) arranged on order. | ASTM A240 / ASTM A480 | Fixed circle diameters & center holes (made to customer drawing). | Fixed image to `/images/stainless-steel/ss-circle.jpg`; added blank `specSheet`. |
| **14 Dedicated SS Pages** (`stainlessSteelProducts.js`) | Audited for stock/manufacturer accuracy. | Accurate ASTM A240/A276/A312/A269/A182/AWS chemistry & mech tables; separates core 304/316 vs order items. | ASTM / ASME / AWS A5.4/A5.9 | Custom dimensional tolerances verified per order. | Verified clean; no fabricated claims found. |

### 2. Mild Steel (`mild-steel` — 15 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **MS Round Bar** | Forced into `"Thickness: Solid Round"`. | Dia 3–450 mm solid round bar, ~6 m or band-saw cut-to-length, hot-rolled black mill finish. | IS 2062:2011, IS 1732, IS 1852 | Exact availability of rare intermediate diameters >250 mm. | Added round-bar `specSheet` with **Diameter Range**, **Length**, **Process**. |
| **MS Square Bar** | Claimed `"All Sizes"`; `Thickness: Solid Square`. | Hot-rolled solid square bars (indicative 10×10–100×100 mm+); custom lengths cut to order. | IS 2062:2011, IS 1852 | Exact stocked side widths at enquiry time. | Added square-bar `specSheet` with **Side Dimensions**. |
| **MS Hexagon Bar** | Claimed `"All Across-Flat Sizes"`; `Thickness: Solid Hexagonal`. | Hex bars for bolts, nuts & machining; Metric/Imperial Across-Flats (AF) subject to stock. | IS 1732, IS 2062, IS 1852 | Hot rolled vs cold drawn condition per AF size. | Added hex `specSheet` with **Across-Flats (AF)**. |
| **MS Flat Bar** | Width & thickness merged cleanly, but needed IS 1730 standard ref. | 20×3 mm – 300×50 mm (indicative) hot-rolled structural flats; ~6 m or cut lengths. | IS 2062, IS 1730, IS 1852 | Exact custom width cuts on thick bars. | Added width/thickness/length `specSheet` & `IS 1730`. |
| **MS Bright Bar** | Standard was `"Contact us for specifications"`. | Descaled cold-drawn / turned bright bars (Round, Square, Hex), tolerances h9/h11 ref. | IS 9550, IS 2062, EN 10277 / DIN 1013 | Free-cutting EN1A vs mild carbon grade batch confirmed at order. | Added `IS 9550`, tolerance `specSheet`, finish details. |
| **MS Black Bar** | Thickness blank; lacked mill tolerances (`IS 1852`). | As-rolled hot-rolled black Round, Square & Flat bars. | IS 2062:2011, IS 1852 | Exact surface scale & cut piece readiness. | Added black bar `specSheet`. |
| **MS Wire** | Claimed `"All Gauges"`. | IS 280 wire in HB, annealed HBA, or galvanized wire coils (~0.9–6.0 mm ref.). | IS 280 | Exact SWG gauge coils & coil weight per bundle. | Removed `"All Gauges"`; added `IS 280` `specSheet`. |
| **MS Plates & Sheets** | Generic `Size Range`; omitted `IS 1079` for HR sheets vs `IS 513` CR vs `IS 2062` plates. | CR sheets (0.5–3.15 mm `IS 513`), HR sheets (`IS 1079`), heavy HR plates (`IS 2062` up to 200 mm). | IS 2062, IS 1079, IS 513 | Mill origin (TATA/Jindal) & exact sheet width at enquiry. | Distinguished HR sheets, CRCA, and plates in `specSheet`. |
| **MS Angles, Channels & I-Beams** | Lacked geometric standard `IS 808` and web/flange context. | ISA Equal/Unequal Angles, ISMC Channels, ISMB/NPB I-Beams under IS 2062 & IS 808. | IS 2062:2011, IS 808 | Exact section availability (e.g. heavy ISMB sizes). | Added `IS 808` & profile-specific `specSheet`. |
| **MS Square Pipe** | Lacked SHS wall thickness ref, ERW process, & YSt grades. | IS 4923 Square Hollow Sections (SHS) YSt 210/240/310, ERW cold-formed. | IS 4923 | Specific stocked side × wall gauge combinations. | Added SHS `specSheet` with wall thickness & ERW process. |
| **MS Rectangular Pipe** | Same generic gaps as Square Pipe. | IS 4923 Rectangular Hollow Sections (RHS) for purlins, columns, and frames. | IS 4923 | Specific RHS section availability. | Added RHS `specSheet` with ERW process & grades. |
| **MS Round Pipe** | Omitted Class A/B/C distinction, `IS 1161`, and `IS 3589`. | 15NB–300NB ERW round pipes (1.2–12 mm) under IS 1239 Part 1 (Light/Med/Heavy), IS 1161 & IS 3589. | IS 1239 Part 1, IS 1161, IS 3589 | End condition (Plain/Beveled/Threaded) per size. | Added pipe class, OD/NB & manufacturing `specSheet`. |
| **MS Chequered Plate** | Lacked thickness range ref & raised pattern description. | Raised diamond / tear-drop anti-skid plates (3–10 mm+ base thickness ref.) per IS 3502. | IS 3502, IS 2062 | Specific mill sheet sizes & base gauge availability. | Added chequered plate `specSheet`. |
| **MS Gratings & Walkway Panels** | Newly built dedicated pages (`MsGratingsPage.jsx`, `MsWalkwayPanelsPage.jsx`). | Full technical specs, `IS 2062:2011` Table 1 & 2, `IS 4759`/`IS 2629`/`BS 4592`/`NAAMM MBG 531`, SVG diagram, WhatsApp quotes. | IS 2062, IS 4759, IS 2629, BS 4592, MBG 531 | Stocked panel pitches vs project-ordered galvanized/heavy gratings. | Connected cleanly into Mild Steel catalogue & `/products/mild-steel`. |

### 3. Carbon Steel (`carbon-steel` — 4 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **EN8 Carbon Steel Bars** | Standard & finish marked `Contact us for specifications`; claimed `"All Standard Sizes"`. | Medium-carbon engineering steel bars (`BS 970 080M40` / `IS 1570 45C8` / `AISI 1045` / `DIN C45`). | BS 970 080M40, IS 1570 45C8, AISI 1045, DIN C45 | Normalized vs bright peeled availability per diameter. | Added full international equivalents & bar `specSheet`. |
| **Carbon Steel Plates & Sheets** | Omitted boiler quality (`ASTM A516`) sourcing clarity. | IS 2062 / IS 513 (0.5–200 mm), plus ASTM A516 Gr. 60/70 arranged on order. | IS 2062, IS 513, ASTM A516 (On Order) | Batch mill origin & UT test options per plate thickness. | Added `specSheet` distinguishing stock vs BQ on order. |
| **Cold Drawn Carbon Bright Bars** | Missing standards (`IS 9550 / EN 10277`). | Cold-drawn/peeled EN8/C45/EN1A bright bars in Round, Square & Hex. | IS 9550, BS 970, EN 10277 | Exact h9/h11 tolerance availability per grade. | Added bright bar tolerances & standard `specSheet`. |
| **Carbon Steel Pipes** | Listed only ERW IS 1239; lacked seamless high-temp pipe note. | Stocked ERW `IS 1239` pipes plus seamless `ASTM A106 Gr. B` / `API 5L` arranged on order. | IS 1239 Part 1, IS 3589, ASTM A106 Gr. B, API 5L | Seamless Sch 40/80/XS inventory confirmed per enquiry. | Added pipe manufacturing distinction & `specSheet`. |

### 4. Alloy Steel (`alloy-steel` — 7 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **WPS Grade Tool Steel** | Missing standard equivalent; claimed `"All Sizes"`. | Tungsten-chromium shock-resisting tool steel (`DIN 1.2550 / 60WCrV7 / AISI S1 equiv.`). | DIN EN ISO 4957 (1.2550), ASTM A681 S1 | Exact mill brand & annealed vs pre-hardened condition per size. | Added DIN/ASTM equivalents, band-saw info & `specSheet`. |
| **D2 Grade High Cr-Mo Steel** | Missing standard (`AISI D2 / DIN 1.2379`), finish & annealing state. | 12% Cr cold-work die steel (`AISI D2 / DIN 1.2379 / HCHCr`), soft annealed for die machining. | ASTM A681 D2, DIN 1.2379 | Block cut tolerances & exact stocked bar dimensions. | Added D2 designations, annealing note & `specSheet`. |
| **OSNS / EN31 Bearing & Die Steel** | Blurred OHNS/OSNS & EN31 without distinguishing chemistries; `"All Diameters"`. | Clearly distinguished EN31 (`534A99 / 52100 / 100Cr6` bearing steel) vs OHNS (`O1 / 1.2510` die steel). | BS 970 534A99, DIN 1.3505, ASTM A295 | Core diameters stocked vs custom sizes. | Separated EN31 vs OHNS standards & added `specSheet`. |
| **EN24 / EN19 High-Tensile Steel** | Missing BS/AISI/DIN standards; `"All Sizes"`. | Clarified EN19 (`709M40 / 4140 / 42CrMo4`) & EN24 (`817M40 / 4340 / 34CrNiMo6`). | BS 970, AISI 4140/4340, DIN 1.7225/1.6582 | Condition (Annealed vs QT T/U) per diameter. | Added equivalents, FAQ distinction & `specSheet`. |
| **EN8 / EN36 / EN41B Steel** | Lacked DIN/IS/BS references & `"All Sizes"` disclaimer. | Separated medium-carbon EN8 (`080M40`), case-hardening EN36 (`655M13`), nitriding EN41B (`905M31 / 1.8550`). | BS 970, IS 1570, DIN 1.8550 | Exact round vs flat availability per grade. | Added grade-by-grade `specSheet`. |
| **EN353 / SI1620 Steel** | Incorrectly described SI1620 as `"spring steel"` (DIN 1.1620 is `C70W2` carbon tool steel!). | Distinguished `EN353` (`BS 970 815M17` Ni-Cr-Mo case-hardening gear steel) vs `SI1620` (`DIN 1.1620 / C70W2` carbon tool steel for hammers/cutters). | BS 970 815M17, DIN 1.1620 (C70W2) | Core stocked sizes confirmed on enquiry. | Fixed SI1620 metallurgical description & added `specSheet`. |
| **O1 / D1 Oil-Hardening Tool Steel** | Standard missing; `"All Sizes"`. | AISI O1 / DIN 1.2510 oil-hardening non-shrinking tool steel & cold-work D-series. | ASTM A681 O1, DIN 1.2510 | Exact ground-flat vs black bar availability. | Added DIN/ASTM standard & `specSheet`. |

### 5. GP / GI / Hot Dip Products (`gp-gi-products` — 3 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **GP Pipe (General Purpose)** | Generic `"IS Standard"`, `"All Sizes"`. | APL Apollo pre-galvanized ERW hollow square, rect & round pipes (`IS 4923 / IS 1239`). | IS 4923, IS 1239, APL Apollo Spec | Exact section wall gauge in current warehouse lot. | Added specific standards, ERW strip note & `specSheet`. |
| **GI Pipe (Galvanized Iron)** | Lacked Class A/B/C & NB size context in main spec fields. | IS 1239 Part 1 HDG round pipes (`Light A / Medium B / Heavy C`), Plain or Screwed & Socketed ends. | IS 1239 Part 1, IS 4759 | Availability of large `IS 3589` bores. | Added Class A/B/C & end condition `specSheet`. |
| **Hot Dip Galvanized Pipe (HDG)** | Missing galvanizing standard (`IS 4759 / IS 2629`). | Heavy-duty HDG pipes (`IS 1239 / IS 1161`) galvanized to `IS 4759` / `IS 2629` practices. | IS 1239, IS 1161, IS 4759, IS 2629 | Exact zinc GSM coating verified per order. | Added HDG standard & coating note `specSheet`. |

### 6. Sheets & Coils (`sheets-coils` — 3 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **MS HR Sheet / Plate** | Lacked `IS 1079` distinction between HR sheets (<5 mm) & `IS 2062` plates. | TATA/Jindal HR sheets (`IS 1079`) and structural plates (`IS 2062`, up to 100 mm). | IS 2062, IS 1079 | Exact stocked sheet dimensions per batch. | Separated HR sheets vs plates & added `specSheet`. |
| **MS CR Sheet** | Lacked CRCA O/D/DD/EDD formability grade context. | Cold-rolled close-annealed (`IS 513`) sheets (0.5–3.15 mm) in Commercial / Drawing / Deep Drawing grades. | IS 513 Part 1 | Exact grade (DD/EDD) availability at enquiry. | Added `IS 513` grades, 4×8 ft / 1250×2500 ref & `specSheet`. |
| **MS / SS Coils** | Claimed `"All Widths"`; standard `"Contact us"`. | Continuous HR (`IS 1079`), CR (`IS 513`), & SS (`ASTM A240`) master & custom slit coils. | IS 1079, IS 513, ASTM A240 | Specific coil weight & custom slit strip tolerances. | Added material standards & coil `specSheet`. |

### 7. Roofing Sheets (`roofing-sheets` — 4 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **Durashine Roofing Sheet** | Generic `"All Profiles & Colors"`, thickness `"Contact us"`. | TATA Durashine colour-coated AZ150 Al-Zn steel sheets (indicative 0.40–0.60 mm TCT options); Stockist supply. | IS 15965, TATA Durashine Spec | Exact colours & TCT gauges in current stock. | Added TCT indicative context & `specSheet`. |
| **SWASTIK Cement Sheet / Roof** | Claimed `"All Sizes"` without thickness ref. | SWASTIK fibre-cement corrugated sheets (~6 mm nominal profile ref.) with ridge caps & accessories. | SWASTIK Brand / Applicable BIS Fibre-Cement Std | Exact stocked sheet length (6/8/10 ft ref.). | Added nominal profile specs & accessories `specSheet`. |
| **GI Corrugated Roofing Sheet** | Missing zinc coating grades & profile detail. | IS 277 sinusoidal corrugated GI sheets (0.35–1.2 mm indicative). | IS 277:2018 | Specific zinc coating mass (e.g. Z120/Z180/Z275) per order. | Added coating class & thickness `specSheet`. |
| **PPGI / Galvalume Profile Sheet** | Listed brand/code `"PPGI / AZ150"` instead of BIS standards. | Pre-painted Galvanized (`IS 14246`) & Al-Zn AZ150 Galvalume (`IS 15965`) trapezoidal custom-cut sheets. | IS 14246, IS 15965 | Custom length cut lead time & BMT gauge confirmation. | Added BIS `IS 14246 / IS 15965` & `specSheet`. |

### 8. Brass (`brass` — 5 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **Brass Round Rod** | Claimed `"All Diameters"`; `Thickness: Solid Round`. | IS 319 Type I/II free-cutting brass rods (~C36000) in Bright Drawn / Extruded finish. | IS 319 | Specific OD tolerances & stocked diameters. | Added diameter/length/grade `specSheet`. |
| **Brass Square / Hex Rod** | Claimed `"All Sizes"`; `Thickness: Solid Profile`. | Extruded/drawn IS 319 square & hex AF bars for nuts, cable glands & valves. | IS 319 | Exact AF sizes stocked at Bilimora. | Added Across-Flats/Side `specSheet`. |
| **Brass Pipe / Tube** | **WRONG STANDARD (`IS 2501`!)**: IS 2501 is *Solid Drawn Copper Tubes*, NOT Brass! | Corrected to **`IS 407` (Wrought Brass Tubes)** & **`IS 1545` (Condenser Tubes on order)**; round & square ODs/SWG walls. | IS 407, IS 1545 | Condenser alloy & annealed temper availability. | Fixed standard from IS 2501 to IS 407 / IS 1545; added `specSheet`. |
| **Brass Sheet / Plate** | Lacked temper options & width/length ref. | IS 410 wrought brass sheets, strips & plates (0.3–25 mm indicative) in Soft / Half-Hard / Hard tempers. | IS 410, ASTM B36 (Ref.) | Stocked sheet cut dimensions vs special alloys. | Added temper & gauge `specSheet`. |
| **Brass Flat / Profile** | Claimed `"All Flat Sizes"`; omitted `IS 319` extruded flats. | Extruded/drawn `IS 319` and rolled strip `IS 410` brass flat bars cut to length. | IS 319, IS 410 | Specific flat cross-sections stocked. | Added width/thickness/length `specSheet`. |

### 9. Copper (`copper` — 6 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **Copper Round Rod** | Claimed `"All Diameters"`; `Thickness: Solid Round`. | 99.9% Cu-ETP high-conductivity round rods per `IS 613` / `ASTM B187`. | IS 613, ASTM B187 | Specific stocked diameter range & temper (Soft/Half-Hard). | Added purity & rod `specSheet`. |
| **Copper Square Rod** | Standard & finish `"Contact us for specifications"`. | 99.9% Cu-ETP square busbar profiles per `IS 613` / `IS 1897`. | IS 613, ASTM B187 | Radius vs sharp-corner bar stock availability. | Added `IS 613` standard & square bar `specSheet`. |
| **Copper Hex Rod** | Standard `"Contact us"`; `"All Standard Hex Sizes"`. | Precision-drawn 99.9% Cu-ETP hexagonal rods per `IS 613`. | IS 613, ASTM B187 | Exact AF hex availability at enquiry. | Added `IS 613` standard & AF `specSheet`. |
| **Copper Pipe / Tube** | **WRONG STANDARD (`IS 1284`!)**: IS 1284 is *Wrought Aluminium Alloy Bolts & Screws*, NOT Copper Tube! | Corrected to **`IS 2501` (Solid Drawn Copper Tubes)** and **`ASTM B280 / B68 / EN 1057` (HVAC/ACR)** in Cu-DHP coils & straight lengths. | IS 2501, ASTM B68, B280, EN 1057 | Straight length vs pancake coil gauge stock at enquiry. | Fixed standard from IS 1284 to **IS 2501 / ASTM B280**; added `specSheet`. |
| **Copper Earthing Rod & Strip** | Omitted conductor standards `IS 1897` (strip) & `IS 613` (rod). | 99.9% ETP earthing strips (`IS 1897`) & solid rods (`IS 613`) supporting `IS 3043` earthing installations. | IS 3043, IS 1897, IS 613 | Strip/rod cross-sections & tinned option at enquiry. | Clarified distinction between practice standard & conductor standards. |
| **Copper Sheet / Plate** | Omitted `IS 1972` (copper plates & sheets for general engineering); claimed `"All Thicknesses"`. | `IS 1897` (electrical strip) & `IS 1972` (plates & sheets) in Soft/Half-Hard/Hard tempers; 600×600 earthing plates cut on order. | IS 1897, IS 1972, ASTM B152 | Exact sheet width/thickness combinations stocked. | Added `IS 1972` & `specSheet`. |

### 10. Aluminium (`aluminium` — 6 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **Aluminium Plate** | **SWAPPED STANDARD**: Listed `IS 737 / IS 733` instead of **IS 736** (Plates)! | Corrected to **`IS 736`** & `ASTM B209` across `6061-T6`, `6082-T6`, `2014-T6`, `5083` (6–200 mm). | IS 736, ASTM B209 | Specific alloy stock (e.g. 5083/7075 arranged on order). | Fixed standard to **IS 736 / ASTM B209**; added plate `specSheet`. |
| **Aluminium Sheet / Foil** | Missing cladding alloy `3003` & ASTM ref. | `IS 737` & `ASTM B209` rolled sheets & coils (0.5–6 mm) in `1050 / 1100 / 3003 / 5052`. | IS 737, ASTM B209 | Embossed stucco / anodized finishes arranged per order. | Added tempers, `3003` cladding option & `specSheet`. |
| **Aluminium Round Rod / Bar** | Claimed `"All Diameters"`; `Thickness: Solid Round`. | `IS 733` wrought aluminium solid rods in `6061-T6`, `6082-T6`, `2014-T6`, `6063`. | IS 733, ASTM B211, B221 | Specific stocked diameters >150 mm. | Added `specSheet` with T6 tempers & ASTM refs. |
| **Aluminium Flat / Square Bar** | **WRONG STANDARD**: Listed `IS 736` (which is for *Plates*!) instead of **IS 733**! | Corrected to **`IS 733`** (bars & sections) and **`IS 5082`** (EC 6101 electrical busbars). | IS 733, IS 5082, ASTM B221 | Electrical EC grade vs 6061-T6 section stock. | Fixed standard from IS 736 to **IS 733 / IS 5082**; added `specSheet`. |
| **Aluminium Channel / Angle** | Grade showed `"Extruded"`, Standard `"Contact us for specifications"`. | Extruded equal/unequal angles & C-channels in `6063-T5/T6` & `6061-T6` per `IS 733` & `IS 3965`. | IS 733, IS 3965, ASTM B221 | Anodizing & special die profiles arranged on order. | Added `6063/6061` grades, `IS 733 / IS 3965` & `specSheet`. |
| **Aluminium Pipe / Tube** | Claimed `"All Diameters" & `"All Wall Thicknesses"`. | `IS 1285` extruded round & square pipes in `6063-T5/T6` and `6061-T6`. | IS 1285, ASTM B241 | Exact stocked tube OD × wall thickness matrix. | Added alloys, `ASTM B241` & hollow-tube `specSheet`. |

### 11. Bronze & Gun Metal (`bronze-gun-metal` — 4 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **Bronze Round Bar** | Listed only `IS 305` (which is Aluminium Bronze castings, omitting Phosphor Bronze `IS 7811` & Tin Bronze `IS 306 / IS 318`). | Clarified Phosphor Bronze (`IS 7811 / PB1`), Aluminium Bronze (`IS 305 AB2`), and Leaded Tin Bronze (`IS 318 / IS 306`). | IS 7811, IS 305, IS 306, IS 318, BS 1400 | Continuous-cast vs rolled bar availability per OD. | Added full BIS bronze breakdown & `specSheet`. |
| **Bronze Plate** | **WRONG STANDARD (`IS 7904`!)**: `IS 7904` is *High Carbon Steel Wire Rods*, NOT Bronze Plates!! | Corrected to **`IS 7814`** (Wrought Phosphor Bronze Sheet/Strip/Plate), **`IS 305`** (Aluminium Bronze), & **`IS 318 / BS 1400`**. | IS 7814, IS 305, IS 318, BS 1400 | Custom cut plate sizes arranged per drawing. | Fixed `IS 7904` -> **IS 7814 / IS 305 / IS 318**; added `specSheet`. |
| **Bronze Bush** | Missing alloy standards (`IS 318 / SAE 660 / PB1`). | Hollow/machined sleeve & flanged bushes in `IS 318 (LTB2)` / `SAE 660 (ASTM B505)` / `PB1` per customer ID/OD/Length. | IS 318, SAE 660 (ASTM B505), BS 1400 | Proof-machined vs finish-machined oil-groove lead times. | Added verified standards & bush `specSheet`. |
| **Gun Metal Round / Plate** | Lacked BIS `IS 318 LTB2` & EN `BS EN 1982` equivalents. | `LG2 (85-5-5-5 / C83600)` & `LG4` gun metal rounds, hollows, and plates. | BS 1400 (LG2/LG4), BS EN 1982, IS 318 LTB2 | Hollow ID/OD stock vs solid round bars. | Added EN/IS equivalents, LG2 vs LG4 FAQ & `specSheet`. |

### 12. Other Non-Ferrous Alloys (`other-non-ferrous-alloys` — 2 Products)
| Product Name | Existing Defect / Gap | Corrected Description & Verified Specs | Applicable Standards | Unconfirmed Items | Changes Made |
|---|---|---|---|---|---|
| **Zinc & Zinc Alloys** | All fields blank (`Contact us for specifications`). | SHG (99.995%) & HG (99.95%) Zinc ingots (`IS 209`) & Zamak alloys (`IS 742`) sourced on order. | IS 209, IS 742, ASTM B6 | Current smelter batch weights & spot pricing confirmed per enquiry. | Added `IS 209 / IS 742` grades & honest on-order `specSheet`. |
| **Lead & Specialty Non-Ferrous Alloys** | **WRONG IMAGE** (`gun-metal-round-plate.jpg` showed bronze plate as Lead!); all fields blank. | Removed bronze plate image (`image: null` custom-sourcing card). Refined Lead (`IS 27`), Tin, Nickel & specialty non-ferrous metals arranged on order. | IS 27 (Lead) / Order-Specific Spec | Purity, sheet dimensions & pricing confirmed strictly against buyer enquiry. | Removed mismatched image; added `IS 27` & custom-sourcing `specSheet`. |

---

4. **Product Route Resolution Fix (`catalogueData.js` `getProductBySlugs`)**:
   - **Defect Caught by Crawl:** `/products/carbon-steel/pipes` returned `"Product Not Found"` because `PRODUCT_SLUG_ALIASES` eagerly mapped `pipes -> pipes-tubes` before checking exact product slugs.
   - **Fix Applied:** Updated `getProductBySlugs()` to check exact slug match first before applying legacy aliases.

## Summary Counts
- **Product Detail Pages Audited & Verified:**
  - `69` product entries across **12 material categories** (`catalogueData.js` — 7 Ferrous + 5 Non-Ferrous).
  - `14` specialized Stainless Steel product-form pages (`stainlessSteelProducts.js`) audited and verified.
  - `2` dedicated MS Grating & MS Walkway Panel pages (`MsGratingsPage.jsx`, `MsWalkwayPanelsPage.jsx`) built & verified against BIS / BS / ANSI-NAAMM standards.
- **Items Requiring Ongoing Stock/Order Confirmation at Customer Enquiry (By Design):**
  - Exact current Bilimora warehouse diameter/thickness/length counts on slow-moving or heavy special alloys (`Alloy Steel` special blocks, `Zinc/Lead` smelter batches, non-standard `SS 200/400` or `duplex` grades, bespoke drawing-cut `MS Gratings` & `Bronze Bushes`), where the site explicitly directs customers to confirm real-time stock and mill availability with the sales team.
