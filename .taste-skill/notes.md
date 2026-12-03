# Innertech — direction notes

## Reading of the brief
Marketing site for an Auckland gate automation / repair / access-control company (since 2005). One job: get a homeowner,
builder or property manager to call or ask for a quote, and trust that a real, identified business will turn up.

## Inventory (things only Innertech has)
1. The name and mark: "Innertech" + brand mark built from four shapes — orange dot, periwinkle post, royal triangle, navy "r" that reads as a barrier arm.
2. "Gate Automation" set in wide caps under an extended wordmark.
3. Founded 2005 by electronics engineer Juan Dadah.
4. Real jobs with street names: Hopkins Cres Kohimarama, Manukau Rd Epsom, Paparata Rd Bombay, Everglade Primary School, Tidal Rd Māngere, Franklin Mews Freemans Bay, Burwood Cres Remuera.
5. The hero view: an Innertech slatted gate standing open onto the Hauraki Gulf.
6. Service map: Orewa / Silverdale to Drury and Pukekohe.
7. 22 motor brands + 9 intercom brands they fix (Centurion, FAAC, CAME, BFT, Nice…).
8. Numbers: 0800 860 501 · 09 218 7975 · 021 860 547 · after-hours 021 860 501 · Mon–Fri 8:00–4:30 · NZBN 9429034413647.
9. Pricing policy: free quotes on new gates/automation; repairs per job; 50% deposit on new installs; service every 6 months.
10. The printed artefact of the trade: the IMR sheet (Inspection, Maintenance and Report).
11. Ratings: 5.0 on Google (8 reviews), 29 reviews on Builderscrack.
12. Material: powder-coated aluminium and steel; tracks, wheels, control boards, keypads.

## Argument (Home)
1. Innertech automates, repairs and services gates across Auckland. → the open gate over the Gulf, full bleed; phone + quote.
2. One team covers everything a gate needs. → seven services stepping over one sticky photograph, each with its own pictures.
3. Tell us what your gate is doing and we will tell you what it usually is. → the live symptom checker.
4. The work is real and local. → six jobs with their streets, scattered large.
5. We know the hardware you already have. → plain columns of brands + recent sites.
6. A job runs in four plain steps. → four photographs down a diagonal.
7. What it costs, stated. → the IMR-style service sheet: free / per job / every 6 months / deposit.
8. Questions answered. → FAQ beside a tall photograph, with hours, area and after-hours line.
9. All of Auckland. → marquee of the areas (signature move), links to area pages.
10. Talk to a person. → contact card on a photograph.
11. Close. → photo half / menu half footer with full business identification.

## Idea
On this page, **Innertech's open gate onto the Gulf and the gate's own track** become **the full-bleed first screen crossed by a rail that carries the name and docks as the header** — and the four shapes of the brand mark are the only graphic language on the page.
Competitor test: another gate company has neither this photograph nor this mark; the rail-as-track only reads because the picture is a sliding gate.

## Live thing
"What is your gate doing?" — pick a symptom (won't open, stops halfway, beeping, remote not working, noisy, gate hit something) →
the usual causes, what Innertech does about it, which service page, and Call / Book a repair with the symptom pre-filled in the
quote form (`/contact-us?issue=...`). Works as plain radio buttons + `<output>`; no-JS fallback = list of links to /services/gate-repairs.

## Redraws
- hero: "Square over a moving line" → "Navigation on the midline". Reason: the project has its own large photography; the dealt hero
  shows it at 272px, under the skill's 40%-of-first-screen floor for the project's own pictures.

## Type & colour (kept from brand)
- One family: Archivo variable. Display set wide (wdth 125, weight 600–700) to echo the extended wordmark; text at normal width.
- Ground paper #F4F4F1, ink navy-black #13112F, fields navy #1A1644 and royal #2D3D97 once, accent orange #F68A21 on the action only.

## Sample/assumed content to confirm with Innertech
- Symptom checker causes and remedies (written from common gate faults; Innertech to review).
- Everglade Primary School suburb (Manurewa assumed).
- Project one-liners (gate type / motor) beyond what file names say.

## Critique

ROUND 1 (home)
Seen in one second: a navy rail with "Innertech Gates" crossing a photo of a gate open onto the sea.
Idea (one sentence): the gate's track becomes the rail that crosses the hero and docks as the header; brand-mark shapes are the only graphics.
Live thing: "What is your gate doing?" symptom checker.
Layout words by section: hero=full-bleed photo + midline rail / services=sticky scene / checker=split on navy / projects=scatter / brands=columns / steps=diagonal / costs=paper sheet on royal / faq=split with tall photo / contact=marquee + card on photo / footer=photo half, menu half.
Scores: design 7 · usability 7.5 · creativity 7 · content 7.5 → overall 7.2.
Caps applied: none.
Top three problems:
1. Rail crowded at 1440: phone number, button and 中文 wrapped (desktop-fold). Fix: flex rail, nowrap, sentence capped at 34ch. DONE
2. Phone page wider than the screen: three forced brand columns overflowed (mobile). Fix: column breaks only at lg. DONE
3. Fourteen type sizes. Fix: five tokens (display/title/statement/body/small). DONE

ROUND 2 (home + gate repairs)
Seen in one second: same rail; service page leads with the service name over a real gate.
Scores: design 7.5 · usability 8 · creativity 7 · content 7.5 → overall 7.5.
Top three problems:
1. Service rail: long title squeezed the sentence into five lines outside the rail. Fix: sentence moves to the hero corner when the title is long. DONE
2. Phone: long h1 forced horizontal overflow (inspector off-centre FAIL). Fix: h1 may wrap to two lines on phones. DONE
3. Related work left a large stone-coloured void with three uneven cards. Fix: two cards, large + offset. DONE
Remaining, defended: rail is pinned by design (it is the header); the services scene pins its heading for ~3.8 screens as the blueprint asks, with a change on every screen; h1 is 20–30px below desktop because it lives on the rail; gate repairs has no footage because the only clips are workshop shots.
