# Promolont International — price comparison

Prepared 29 December 2026 for Christopher Banks. Not sent. Not a client document.

Signed contract total: **$2,826,478.68**. Nothing has been paid.

Today’s cost and the recommended price use the posted Container Exchange book pulled `2026-12-29T23:10:39.239Z`, the CBSS cash formula (posted wholesale + delivery + $700, rounded up to $25), and market estimates marked below. Enhancement, repair, GPS service, office-build, and long-haul figures are estimates. They are not posted CBSS prices.

Staging assumption: containers are positioned to Miami for the client’s overseas carrier. The signed contract says the Bahamas jobsite is reached by the client’s overseas transport. Ocean freight is **not** in the recommended total. An ocean estimate is shown separately.

## How the 400 cargo-worthy high cubes were sourced

Miami’s posted book has 108 of these units at $1,475. That does not fill 400. The cost uses the nearest posted blocks that do:

| Depot | Units | Posted wholesale | Haul to Miami (CBSS East Coast rate sheet, estimate) |
| --- | ---: | ---: | ---: |
| Savannah, GA | 204 | $1,325 | $3,105 |
| Charleston, SC | 135 | $1,325 | $3,420 |
| Miami, FL | 61 | $1,475 | $725 |

Posted box cost for the 400: $539,150. Estimated haul to Miami: $1,139,345.

The 10 used 20 ft cargo-worthy units are the Miami posted price, $1,025, with local delivery $600.

The 3 office boxes are Miami posted one-trip 40 ft high cubes at $3,375. The contract says “new.” CBSS treats new as one-trip. The contract does not say 20 ft or 40 ft. This comparison assumes 40 ft high cube. That is an open question.

## Enhancement estimates, per unit

| Item | 40 ft | 20 ft | Basis |
| --- | ---: | ---: | --- |
| Brand paint | $3,200 | $2,000 | Estimate. US guides put a 40 ft repaint near $1,800–$5,500 and a 20 ft near $1,000–$3,500. |
| Logo | $525 | $525 | Estimate. Published two-side vinyl logo packages are about $450–$595. |
| GPS hardware, install, first-year service | $625 | $625 | Estimate. Hybrid trackers run about $250–$600, plus install and airtime. Cellular units go dark at sea. |
| CSC survey | $250 | $250 | Estimate. US survey fees commonly run about $150–$400. |
| Repair allowance to pass survey | $400 | $400 | Estimate. Used units often need seals, patches, or floor work. Actual repair is unknown until inspection. |
| Enhancement cost | $5,000 | $3,800 | Sum of the estimates above. |
| Enhancement sell, cost plus 15%, rounded up to $25 | $5,750 | $4,375 | Recommended markup. Not a posted CBSS rate. |

Office build estimate, per unit, before the box: spray foam $7,500, HVAC $6,000, electrical and LED $8,750, secure door and windows $2,500, barred windows $1,500, cameras $1,200, smart lighting and AC controls $800. Build estimate $28,250. Paint, logo, and GPS add $4,350. One-trip boxes are assumed to have a usable CSC plate, so survey and repair are not in the office line. Cameras, bars, and smart controls are estimates without a CBSS price list.

## Line comparison

Margin is price minus today’s cost. A negative margin means the contract price is below today’s cost.

| Line | Contract | Today’s cost | Recommended | Contract margin | Recommended margin |
| --- | ---: | ---: | ---: | ---: | ---: |
| 400 × 40 ft HC cargo-worthy, with the listed work | $2,041,228.00 | $3,678,495.00 | $4,263,250.00 | −$1,637,267.00 | $584,755.00 |
| 10 × 20 ft cargo-worthy, with the same work | $30,000.00 | $54,250.00 | $67,000.00 | −$24,250.00 | $12,750.00 |
| 3 office units | $105,031.93 | $110,325.00 | $132,450.00 | −$5,293.07 | $22,125.00 |
| Contingency, 10% | $217,625.99 | — | $0.00 | — | — |
| Delivery | $432,592.76 | Haul is inside the unit cost above | Included in the unit prices | — | — |
| **Total** | **$2,826,478.68** | **$3,843,070.00** | **$4,462,700.00** | **−$1,016,591.32** | **$619,630.00** |

Recommended unit prices: 40 ft cargo-worthy $10,658.125 (the 400-unit total divided by 400), 20 ft cargo-worthy $6,700.00, office unit $44,150.00.

The 40 ft unit price does not divide to a clean cent because the three depot tickets differ. The line total is the figure to use.

## Ocean freight, not in the recommended total

Estimate only, Miami to Nassau, using Freight-Calculator rates updated 28 December 2026: 40 ft ocean $3,465 + bunker $380 + bill of lading $50 = $3,895. 20 ft ocean $2,350 + bunker $285 + bill of lading $50 = $2,685. For 403 forty-foot units and 10 twenty-foot units, about **$1,596,535**. Bahamas duty, VAT, destination charges, and jobsite delivery are extra and are not estimated here. Stella Line’s 18 December 2026 letter shows a lower South Florida to Bahamas range, $1,700–$2,800 for a 40 ft, ocean only. A carrier quote is required before anyone relies on either figure.

## Market check, depot prices, not CBSS sell prices

- Miami 40 ft high cube cargo-worthy pickup listings, December 2026: about $1,700–$2,450 (Gulf Coast Containers, updated 14 December 2026). Miami median asking price about $2,123.
- Miami 20 ft cargo-worthy pickup listings: about $1,200–$1,450.
- Miami one-trip 40 ft high cube: about $3,550–$4,500 pickup. Posted Miami wholesale in the CBSS book is $3,375.
- A finished 40 ft container office is commonly discussed around $25,000–$90,000 turnkey. The office sell price here, $44,150, sits inside that range. It is still an estimate.

## Sources

- CBSS posted inventory, Container Exchange book, pulled 2026-12-29T23:10:39.239Z.
- CBSS cash formula and East Coast delivery rate sheet in `cbss-os/src/va/harbor-quote.ts` and `cbss-os/src/xchange-match.ts`.
- https://gulfcoastcontainers.com/inventory/miami-fl/40hc/cargo-worthy/
- https://gulfcoastcontainers.com/inventory/miami-fl/20dc/cargo-worthy/
- https://gulfcoastcontainers.com/inventory/miami-fl/40hc/new/
- https://shipping-containers.com/shipping-container-price-index/ (December 2026)
- https://www.freight-calculator.net/rates/container-shipping-rates-from-miami.html (rates updated 28 December 2026)
- https://www.stella-line.com/market-letter.html (18 December 2026)
- https://www.eveoncontainers.com/en-US/news/market-insights/how-to-get-a-cargo-worthy-container-csc-certified
- https://yescontainers.com/services/shipping-container-sea-worthy-certification/
- https://designtransitionstudio.com/cost-paint-shipping-container-price/
- https://joltrents.com/logo-branding/
- https://www.datanetiot.com/gps-tracking-for-containers/
- https://amshippingcontainers.com/blog/how-much-does-it-cost-to-convert-a-shipping-container-into-an-office (30 June 2026)
