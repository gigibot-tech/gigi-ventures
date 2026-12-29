# Changelog

All notable changes to the GiGi Ventures site. Dates are when the change was made.
The site is plain HTML/CSS/JS with no build step, so there are no version numbers.

## 2026-12-29

### Changed (GiGi AI timeline: December width + contrast)
- December highlight uses the full content width (two research tracks side by side, no empty number gutter). Month numbers, figures and body copy are near-black ink on cream; magenta/ultramarine stay on thin rules, dots and small tag marks only (WCAG AA).

### Added (GiGi AI research & project timeline)
- New page `gigi-ai.html`: month-by-month 2026 timeline (plus a short before-2026 lead-in) for owner AI projects that feed GiGi AI — Gigolingo on-device chain, TextReg Loop, Task Assistant, DualXDA/UQLab uncertainty work, DPO thesis line, distillation, and a December highlight summarising two research reports (learning from real user corrections; 95–100% reliability as model vs system vs automation vs operations). Magenta `#d0438f` and ultramarine `#2340ff` tracks; ladder-style steps; approximate dates labelled. Linked from the concept page’s GiGi AI section and footer. Styles in `assets/css/gigi-ai.css`; German dictionary `assets/i18n/de.gigi-ai.js`.

## 2026-12-21

### Changed (GiGi Vegan: meat is hatched, marks follow the bar)
- Meat bars, swatches, species and per-person bars are hatched, and meat blocks carry a light hatch in the background. Food bars stay solid.
- The Fleisch-drin marks follow the bar width, so the consumed mark stays a short marker and both marks keep their meat ratio when Größenbezug shortens a bar. A pair that no longer fits its segments is hidden; the numbers stay in the lines above.
- Größenbezug draws the true share of the reference level, and the Europe meat-waste bar shrinks with the other meat bars.


### Added (GiGi Vegan: Relation, bars to one level’s size)
- Each level — World, Europe, Germany — has a **Relation** button. Pressed, the bar charts on the levels after it are drawn to that level’s size: food, food waste and meat, each against the same measure. A shorter bar is a size comparison, not a share; the levels use different scopes and years. Press the button again to return every bar to full width.

### Fixed (GiGi Vegan: German unit “Mt”)
- The standalone unit “Mt” was translated as “Berg”. It now reads “Mio. t”.

### Added (GiGi Vegan: two world gaps, approximated)
- At the top of the page, two boxes: **≈ 20–40 Mt** meat lost or wasted at consumption (our scenario: about a quarter to a half of the 77.4 Mt; the 26.7% counts animals, not kilos) and **≈ 4%** meat’s share of global food loss and waste by weight (WRI, based on FAO 2011). The published gaps stay gaps. New sources [19] FAO 2011 and [20] WRI.

### Changed (GiGi Vegan: meat marks on the food bar)
- The hatched meat marks inside the food bar were the same length in the wasted and the consumed part, although the meat amounts differ (world: 77.4 Mt lost or wasted, ≈ 258 Mt consumed). Both marks now share one meat scale, so the longer mark is the larger amount. They stay marks, not a share of the food bar: that share is not reported, and the meat numbers are other models and years. Same treatment for Europe and Germany.

## 2026-12-13

### Changed (fonts are self-hosted)
- The four font families (Bricolage Grotesque, Inter Tight, Instrument Serif, JetBrains Mono; latin and latin-ext, woff2) now live in `assets/fonts/` and load through `assets/css/fonts.css`. No page contacts fonts.bunny.net any more, so the privacy text no longer needs a third-party fonts section.

### Added (legal notice and privacy)
- New page `legal.html` (EN/DE, `#impressum` and `#datenschutz`), linked from every footer instead of the empty `#` links. The Impressum names Andrea Rachetta as the person who runs the site (GiGi Ventures is a project, not a company); the address is Schützenstraße 42, 40211 Düsseldorf. The privacy text covers Netlify hosting and logs, the two browser storage keys and e-mail contact. The page is `noindex`.

### Added (company page: interns and working students)
- Seven future roles now say “Intern / working student welcome” (React Native Engineer, Product Designer, Wellbeing Signals Researcher, Outreach & Job Advisor, Employer Partnerships Manager, Evidence & Impact Analyst, Language Content Curator), and there is a filter for them.

### Changed (concept page: the leaf descriptions)
- **Gigolingo is about media, songs included:** “the media you consume anyway — songs, videos, articles, posts”; the words and posts you read can become lessons in your target language. Same wording in the tree panel, the apps section and the hero line.
- **4some:** the descriptions say the official app is on the App Store and also on Google Play (the link stays the homepage, 4some.social; no direct App Store link yet).
- **GiGi Social ↔ Gigolingo / 4some** now say what the link does (“lessons in your target language”, “a plan to meet”).
- **Looser connections are grouped, smaller and in italics** under “A looser fit” (`loose` in `assets/js/concept.js`): Social → DaySaver, the kitchen, campaigns and supporting institutions; Food → Social; DaySaver → Vegan; iDO → Social.

## 2026-12-09

### Changed (GiGi Vegan gate)
- The password is now shown on the gate itself, under the prompt, so visitors only have to type it.

### Changed (GiGi Vegan totals: the meat is the focus)
- **Total food waste card** (A.1, all foods) is smaller and in a muted colour, so the meat numbers below it read first.
- **Meat is connected, not only shown.** Two dashed connectors now run from the “meat inside” lines of the food bar to the two rows of the meat bar’s key: **lost or wasted — A.1 (77.4 Mt · 23%)** and **consumed — A.2 (≈ 258 Mt · 77%)**. They replace the single arrow that went to the meat total as a whole. Drawn from the real layout (`placeLinks` in `assets/js/glance.js`), in the left gutter, so they hold on phones.
- **The green connector (consumed — A.2) runs over the right side** of the card, ending at the value of the A.2 row; the coral one (lost or wasted — A.1) stays on the left.
- **Europe: the estimate bars no longer show black.** The meat marker inside an estimate segment was ink (black); it now takes the part’s own colour (coral for lost or wasted, green for consumed). The estimate meat bars get the same stripes as their boxes, in the lighter estimate tints.
- **The meat bar (both parts, and their key swatches) now has the same stripes as the meat boxes under it**; before, only the boxes had them.
- **The meat numbers carry the bar’s skin:** the same white diagonal stripes as the meat marker in the bar, in the legend colours (coral for lost or wasted, green for consumed).
- **Animal lives** (17.97 bn world · 2.76 bn Europe · ≈ 10.5 m Germany) are highlighted in ink, with a link back up to their column title (“↑ Meat lost or wasted”). Flagged with `hi: true` in `assets/data/vegan.js`.
- German for the new link. Checked in headless Chrome: connectors, highlights and skins render in both languages with no script errors. **Not checked by eye** on a phone or in a real browser.

## 2026-12-08 (wording)

### Changed (hero, words, food overlap, Gigolingo links)
- **Hero, second paragraph:** no longer “if we really wanted to, everyone could…”. It says “We think humanity could, with the right effort, have vegan food as infrastructure and a job for everyone”, then links “our approach” to **GiGi Food** and **GiGi Job**.
- **Words section lead:** “Words decide what gets built. A product that calls people “users” and their time “engagement” gets tuned to keep them scrolling. So we started with the words.” (replaces the slot-machine sentence).
- **Food diagram overlap:** “every bowl is vegan” → “each bowl spares animals”, about the impact, not the product. The headline on the food page (“Every bowl is vegan.”) and the company-page line were not changed.
- **Gigolingo links** point to `https://www.gigolingo.com` (concept page section and panel, company page, both footers). Note: `www` redirects to `gigolingo.com` (HTTP 301), so visitors end up on the same address.
- German for all four.

## 2026-12-08

### Removed (GiGi × YHM — YourHealthMatch)
- YourHealthMatch is no longer on the site, in any language, and is not in the production files. The tree leaf, branch and chip, the AI-orbit partner circle, the “06 — Health” section, the header and mobile “Health” links, the footer and company-page entries, the panel data, the tree and company copy, the `--p-yhm` colour and the German entries were removed. Sections below it renumbered: Food → 06, Join → 07.
- The removed code and text are kept **outside the repo**, in `archive/yhm/` next to the repo folder (`../archive/yhm/`), so no Netlify deploy (the publish folder is the repo root) can serve them. Git history still has them (last commit before the removal: `67cf948`).
- The CHANGELOG and README no longer mention YHM either; the entries about YHM were taken out, and the mixed ones lost only their YHM clause.
- The tree description and the orbit description say “the partner iDO × GiGi” only; the tree caption now says four groups, matching the leaves.

## 2026-12-06

### Changed (GiGi × 4some: official app, store page, open-source beta)
- 4some now links **Official app** (4some.social), **Google Play** (social.foursome.app) and **Open-source beta** (the web beta) — in the concept page section, the tree panel (new row of extra links) and the company page. The footer “GiGi × 4some” links point to the official site. No App Store link yet: the site and a web search showed none, so add it when you have it (`more` in `DATA.some` in `assets/js/concept.js`, and the three link rows).
- The company page no longer says “Gigi plans, people meet”; it says an AI helps with the planning (same as the concept page). German for all of it.

### Changed (concept page: order, tree captions, who is involved, accurate descriptions)
- **The three rules now come after the ecosystem tree** and are smaller (03 — Manifesto, after 02 — One ecosystem). The header and mobile menu list Ecosystem before Manifesto.
- **Tree caption:** the line “…so 4some already uses it and the other could” is gone. It now says AI is a layer that leaves can use: 4some already uses it to help plan meetups; the others can plug in where it helps.
- **Who is involved:** a leaf’s panel can show small dashed role placeholders under “People involved · placeholders” — roles only, no names: GiGi × 4some: business co-founder, CTO; GiGi AI: CTO; iDO × GiGi: CEO. Other leaves show none until roles are added (`people` in `DATA`).
- **Section 04** is now “The apps” (it repeated the tree’s “Connect · learn · meet” group), without “In one”. The line “we try to detect dopamine dips” moved from the section’s intro to GiGi Social’s own text, because it is only about GiGi Social. Gigolingo is described as starting with songs. 4some’s text says an AI helps with the planning (“Gigi plans” is gone); GiGi AI’s links say it could keep that planning on the device, as an idea.
- The hero says “Gigolingo: languages, starting with the songs you love”.
- **German:** all of these, and — missing until now — the panel texts of every leaf except the first (about 40 strings), which were shown in English.

### Changed (concept page: the hero text names the projects)
- The old line (“A social network that ends. Languages from the songs you love. Meetups that actually happen. An AI that stays on your phone. Vegan food as infrastructure. One ecosystem, grown bottom-up in Europe.”) is replaced by two short paragraphs. First, each project with its name and one phrase: GiGi Social (a healthier social network), Gigolingo (languages from the mass media you love), GiGi × 4some (meeting people organically, so meetups actually happen), GiGi AI (an AI that stays on your phone). Second, the bigger claim: big companies can build apps like these; we also go after the ethical problems — vegan food as infrastructure for everyone (GiGi Food), a job for everyone (GiGi Job) — as one venture and one ecosystem growing bottom-up in Europe, “trying to do exactly that”.
- The meta description of the concept page no longer says “a social network that ends”; it now ends with “a path from the street into a job”. German updated for both. Not changed: the company page lead still says “a social network that ends”.

## 2026-12-05

### Added (GiGi Job: who we need, and a corrected sum)
- **Section 06 “Who we need”** on `job.html`: eight partners — job centre, Bundesagentur für Arbeit, local advisory board, municipal housing-welfare office, Housing First provider, day centres and street work, health and pension insurance, employers — each with what it does and what we would need from it. Sources moved below it; new sources [9]–[12].
- **The sum is corrected.** The earlier “up to €324,000 a year” assumed every job saves the full benefit and left out the cost of subsidies. It is now a benchmark: of 100 people in the § 16i programme, about 21 were in unsubsidised work and about 15 in subsidised work half a year after the subsidy ended (BA, July 2024); a subsidised place cost about €22,000 a year on average, with Passiv-Aktiv-Transfer (BIAJ, 2022). Rough sum: about €237,000 a year per 100 people, before team costs, labelled as a benchmark and not a forecast.
- **Proposal for partners** in `docs/gigi-job-proposal.de.md` (German, draft, not sent): the numbers with their source and verification status, a partner table, the legal frame to check, the sum and its formula, risks, a 90-day pilot outline and the source list.
- **Checked against the documents, not summaries:** BA “Teilhabe am Arbeitsmarkt (§ 16i SGB II) – 5 Jahre nach der Einführung” (July 2024); BA Weisung § 16i (version of 29.11.2021); BIAJ cost table (16.12.2022); BMAS research report 534 (GISS, 2019); the Berlin Housing First reports 2021 and 2024 (the 40 housed people and the landlord confidentiality point); the Arbeitsagentur page on the 2026 reform.
- **Not verified yet:** the current text of § 16i and the Weisung after the reform of 1 July 2026 (the Weisung we read is from 2021); the AZAV obligation for a coaching tender; the reachability rule for people without an address (secondary sources only); the health-insurance clearing route (sources from 2007–2018).
- **Corrected in the Weisung reading:** coaching is mandatory for the subsidy. That conflicts with our rule of no pressure; the page now says so as an open question.
- German: 45 new entries for the partners, the benchmark and the sources; the replaced entries were removed.
- Not committed.

## 2026-11-28

### Added (GiGi Job — a new project page, and roles for it)
- **`job.html` — “From the street into a job”.** A concept for a small team that works like a sales team (pipeline, follow-up, numbers) but sells nothing: it meets people in day centres and on the street and works out, one person at a time, which job could fit. Sections: **the gap** (531,601 homeless people in Germany at the start of 2024, 47,270 without shelter; Housing First Berlin 97.3% housed but 13.1% in work; At Home/Chez Soi: no clear effect on employment), **the path** (five steps, each labelled measured / not measured; supported employment: first job after 138 vs 206 days, 34% vs 22% in a trial with recently housed people), **the team** (what a member does, who we would hire, rules we would start with — e.g. no pay per person placed), **cities** (places from the official lists of Berlin, Hamburg, München, Köln and Frankfurt; we run none), **the sum** (IAB: almost €27,000 per Bürgergeld recipient; a scenario labelled ours: 12 more jobs per 100 people, up to €324,000 a year, an upper bound).
- **Checked against the originals, not only search summaries:** the homelessness report, both Berlin Housing First documents (read from the PDFs), the IAB article, and the abstracts and full text of the studies. Not carried over because it could not be verified: a BAG estimate, Karlsruhe and Finnish per-person costs, and a “19 weeks” figure (the 138 vs 206 days from Campbell, Bond & Drake 2011 is used instead).
- **A third pill “Job”** next to Food | Vegan in every header, a “GiGi Job” entry in the mobile menus and footers, a card on the concept page, a “Work” group and a job-partners card on the company page. New project colour `--p-job`.
- **Roles on the company page (21 now, was 9):** six paid GiGi Job roles — Street-to-Job Sales Lead, Outreach & Job Advisor, Employer Partnerships Manager, Peer Mentor (lived experience, paid), Supervising Psychologist, Evidence & Impact Analyst — and **six new volunteer roles**: Café Companion, Skills Buddy, Employer Ambassador (GiGi Job), Kitchen & Prep Team (GiGi Food), Source Checker (GiGi Vegan), Translator & Reviewer (studio-wide); the existing Food serving-team role is a volunteer role too. New filters “Outreach & Coaching” and “Volunteer”.
- **German:** the whole page and all new roles are translated (EN | DE). Role counts no longer sit inside the label text, so adding a role does not break its translation. The German address is now “Sie” throughout: older entries that said “du” (role lists, parts of the concept page) were changed, and the filter labels that had been translated word for word (“Entwerfen Sie” for Design, “Recherchieren Sie” for Research) were fixed.
- **Header fit with three pills:** “Future roles” steps aside at 720–759 px and 1120–1199 px, and in German also at 720–839 px and 1120–1419 px; German links are tighter at 1120–1199 px. Checked from 375 to 1500 px on five pages in both languages: one line, nothing clipped.
- Checks: axe clean on job, company, index, food and levers in both languages at 1280 and 390 px; no duplicate ids, no broken anchors, console clean, no untranslated text on the new pages.
- **GiGi Job in the ecosystem tree** (concept page): a new leaf on the non-AI side, high up between Gigolingo and the trunk, with its own branch, a step icon and a project-coloured panel (links to `job.html`). A fourth chip group “Work” and updated wording (“four groups”). The “Next leaf” label moved to the right of its leaf to make room; in German it is set a little smaller so it stays clear of the 4some leaf. No label overlaps on desktop or phone, in either language.
- **Brand names stay brand names in German:** the German dictionaries had translated “GiGi Food” to “GiGi-Essen”, “GiGi AI” to “GiGi KI” and the iDO leaf to “ich tue”. All three are back to the brand name (four entries, in the common, concept and vegan dictionaries).


### Added (tracking the EU Protein Plan — levers page, section 06 “What to watch”)
- **A tracker for the initiatives in ProVeg’s press release of 7 July 2026** (EU Protein Plan). First, *how firm is the Plan?*: feed for animals has a measurable target (EU-produced protein in feed from 25.8% to 35% by 2035, drawn as a solid bar and a dashed stretch), food for people has none — taxation, procurement and promotion are options for member states (drawn as an empty dotted bar), plus the other measures the Plan names.
- **A four-stage board** — Published · Already moving · Still to come · Missing at EU level — with nine items: EU Protein Plan, EU Livestock Strategy, the CMO proposal COM(2024) 577 (before the co-legislators), stronger public procurement (announced), post-2027 CAP negotiations, Biotech Act II, national protein plans and Protein Dialogues, the missing EU plan for plant-based foods, and the Danish Action Plan. The stage is said in words and in a mark (✓ ● ○ +), and in the card border (solid, solid, dashed, dotted), never by colour. A tally above the board is counted from the data.
- **Honest about its limits:** every stage is the one the press release gives; we link only what it links, have not checked the Commission’s own documents, and print the release date and the date we last read it. Our own reading is marked as such: the food side is what matters for lever A; the feed target is about where animal feed comes from; nothing the release names is about wasting less food (lever B, whose goal is the EU waste law).
- Data in `assets/data/projection.js` (`policy`), renderer in `assets/js/projection.js`, styles in `assets/css/levers.css`; new source number 18 (added last, so no existing number moves); reachable from the mobile menu (“EU files”) and a link under the goals. Fully translated (EN | DE), 74 new German entries. axe clean in both languages at 1280 and 390 px; no duplicate ids, no broken anchors.

## 2026-11-26

### Added (German version, EN ⇄ DE)
- **Every page is available in German.** An EN | DE pill sits in the header (next to Concept | Company and Food | Vegan) and at the top of the footer block in the mobile menu. The choice is remembered (`localStorage`), a link can force it with `?lang=de`, English is the default.
- **How it works:** `assets/js/i18n.js` loads `assets/i18n/de.common.js` and `de.<page>.js` — plain `{ "English text": "German text" }` objects — and translates text, `aria-label`/`title`/`alt`, the page title and description, and the `mailto:` subject and body. Charts, panels and the mail hint are translated when they appear. No ids were added to the pages and the data files stay English-only; see README → “Languages”.
- **German number style** is applied automatically (1,050 → 1.050 · 4.6 → 4,6 · €0.11 → 0,11 € · bn → Mrd.); “SDG 12.3” stays as it is.
- **Header fit:** German labels are longer, so nav links no longer wrap (`white-space: nowrap`), and the “Future roles” button steps aside at 720–799 px (German only), 1120–1159 px, and 1120–1399 px (German); it is still in the mobile menu. Checked from 720 to 1500 px on Concept, Company, Food and the levers page in both languages: one line, nothing clipped.

## 2026-11-24

### Changed (the levers page starts from the goals, and says things in plain words)
- **The page now starts with the goals** — “01 — The goals”: four cards in two rows, one row per lever. *Lever A — eat less meat*: ProVeg, the Albert Schweitzer Foundation. *Lever B — waste less food*: the UN (SDG 12.3), the EU directive. Each card shows what they aim for, by when, and the animals a year that would spare (world, Europe, Germany); our assumptions are folded under “How we read it”. Then come “02 — The two levers” (the explainer), “03 — The total system”, “04 — Reach”, “05 — Projection”. The sources and number notes moved to the end of the page. The hero button is “Start with the goals”.
- **“Reach” without jargon:** the heading is now “Eating less can spare every animal. Wasting less, about one in five.” “The coral slice”, “not the same size”, “saves on its own” and “both together” are gone. The text says: of every 100 animals raised for meat, the meat of ≈ 22 is lost or wasted and of 78 is eaten. The charts read *One lever at a time: animals spared, of every 100* and *Both levers at the same time*, with *Eat less (A)* / *Waste less (B)* labels instead of “demand” / “waste only”.
- **Why 55.5 and not 61, counted with 100 animals** (new box under the charts): eat half as much meat → 50 spared (39 eaten + 11 wasted remain); halve that waste → 5.5 more; 50 + 5.5 = 55.5, and adding 50 + 11 = 61 would count 5.5 animals twice.
- Lever names everywhere on the page: “eat less meat” / “waste less food” (bar legends, projection legend, goal tags) instead of “reduce demand” / “reduce food waste”.
- Checked: axe clean, no duplicate ids, no heading-level skips, every anchor other pages and the data files use still resolves, console clean.

### Changed (the two levers live on the levers page; partner buttons open an email)
- **The two-levers explainer moved to the levers page** as its first section, “01 — The two levers” (the others are renumbered 02–05: total system, reach, projection, goals). It is in that page’s menu; its links now point to the projection on the same page and back to the totals on GiGi Vegan. The levers page’s hero no longer repeats the definitions.
- **GiGi Vegan keeps only a brief link:** a one-line band under the hero — “Two levers could spare them: eat less meat (lever A) or waste less food (lever B)… The two levers, explained →”. The hero button “See the two levers” is gone (it is “See the totals” again), and the menu’s “Two levers” goes to the levers page (it replaces the separate “Projection” entry).
- **“Partner with us” on the company page opens an email** (subject “Product partnership — GiGi Ventures”, with a short prefilled body) instead of only scrolling to the partners section.
- **Every email link now shows a hint** when clicked: “Opening your mail app. If nothing opens, write to contact@gigolingo.com” with a *Copy address* button (closes on × or Esc, hides after 14 s). In a browser without a mail app — such as an embedded preview — the click otherwise looks like nothing happened.
- Checked: axe clean on all five pages, no duplicate ids, no broken in-page or cross-page anchors (including the JS-rendered ones on the levers page), header nav on one row.

### Changed (one header on every page)
- **GiGi Vegan, GiGi Food and the projection page no longer swap the header out.** They now have the same header as the concept page: *Concept | Company* in the same place, the same “Future roles” button and menu. (Before, *Concept | Company* was replaced by *GiGi Food | GiGi Vegan*, and the button changed to “Eat with us” / “Partner”.)
- **Food and Vegan are a smaller bubble** to the right of *Concept | Company*; the selected project takes its own colour (Food orange, Vegan green; the projection page counts as Vegan). The bubble is on all five pages, unselected on the concept and company pages, so *Concept | Company* sits at the same spot everywhere. It is hidden below 720 px, where the menu already has the Food · Vegan row.
- The desktop nav on the concept page lost its “Food” and “Vegan” links (the bubble replaces them); on GiGi Food, GiGi Vegan and the projection page the “GiGi Ventures” / “GiGi Vegan” links were removed from the desktop nav (the logo and the switch do that job) so the nav and the bubble fit at 1120–1280 px.
- Open: the food pilot’s “Partner” button is no longer in the food page header (it is still in “The ask”, in the mobile menu and at the end of the page).
- Checked: no overflow or wrapped nav at 375–1440 px on all five pages, axe clean, no broken anchors.

### Changed (menus)
- **Concept page menu:** “Words” is gone; *Social · AI · Health* sit in one row, and *GiGi Food · GiGi Vegan* in another.
- **GiGi Vegan menu (and the same pattern on the projection page and GiGi Food):** it no longer looks like the home menu. A small “← GiGi Ventures” link goes up one level; *GiGi Food · GiGi Vegan* are a row with the current project underlined in the brand sun; the page’s own links sit under an “In GiGi Vegan” label with a sun-coloured rule: *Two levers · Waste · Consumption · Projection →*. “Totals” and “Anchors” were removed from the GiGi Vegan menus (also from the desktop header nav there); both sections are still on the page.
- Checked at 375 px and at the pane width: rows stay on one line, no horizontal overflow.

### Changed (read-through: the two levers made concrete, wording and consistency)
- **Two levers, reachable:** the header and mobile menu on GiGi Vegan now have “Two levers” → the explainer on the same page (it comes before “Totals”); the hero button is now “See the two levers”, and “Two levers” in the hero text is a link. The yearly projection page has its own link: “Projection” in the mobile menu, at the end of the explainer, and in the footer. (Before, “Two levers” in the menu jumped straight to the projection page and the explainer had no menu entry.) The projection page links back to the explainer.
- **Two levers, less abstract:** the explainer now says, for each lever, *where it cuts* (A: at the plate, what people choose to eat; B: at each of five steps where meat is lost, with the share of animal lives lost per step from Klaura 2023 — the plate is the largest at 26.7%), *how* (a plant-based meal instead of a meat one, ProVeg’s goal; better planning, storage and portions), *what it reaches* (every animal vs only the lost ≈ 22%) and a *Germany, a year* example (halve the meat eaten ≈ 373 m of 746 m animals, a scenario; end all household meat waste ≈ 10.5 m, advocacy source, households only). The “A below / A.1” cross-reference that mixed lever letters with section letters is gone.
- **Consistency:** the 4.6 Mt for Germany is called “calculated consumption — waste still inside”, not “eaten”, on the levers page bar and in GiGi Vegan’s household-waste box (the 1.62% now divides by the calculated consumption). The levers page’s Germany meat bar points to the estimate on GiGi Vegan.
- **Wording:** the concept page says the tree grows from “the same shared roots — our rules” (it said “four roots” right under “three rules”); the Food section no longer says “two projects” and has a third card for GiGi × DaySaver; the company page no longer lists Gigolingo (our own first project) among the partners we work with; on GiGi Food the “18 bn animal lives” are described as behind the meat lost or wasted — the 52.4 Mt plus 25.0 Mt of inedible parts — not “that lost meat”.
- Checked: axe clean on all five pages, no duplicate ids, no broken in-page or cross-page anchors, the header nav stays on one row at 1200–1440 px. Not changed: the Lever A/B letters and the section letters A–D on GiGi Vegan still share the alphabet (see the open question in the reply).

### Added (GiGi × DaySaver) and a smaller ecosystem tree
- **GiGi × DaySaver** — food and calorie tracking — is a new leaf in the Food group: in the ecosystem tree, as a chip, with a panel text, and on the company page (hero list and the Food card, now “Three projects”). Colour `--p-daysaver` (amber, validated against its tree neighbours food · lingo · vegan · social; the dark-surface value was not validated).
- The copy comes from the DaySaver research doc (`GigolingoConcept/DaySaver.md`): diet apps lose people because logging takes too long, the numbers overwhelm and the feedback feels like a verdict; personas want plain explanations, no scores and no punishment for logging late. The status is *concept*; it is not claimed to use AI (the panel says GiGi AI could help with the photo step later — an idea, not a feature).
- **Note:** the `daysaver` code folder on this machine is a different app (an iPhone “life-state” detector for home/bed), so none of its README was used.
- **Ecosystem tree made smaller:** leaves are about 15% smaller (ring 48→41, disc 40→34, glyphs and icons scaled to match), so the left side has room for a fourth leaf; the “Next leaf” label moved to the left of its leaf so it no longer touches “GiGi × 4some”, and GiGi × 4some has more space from its neighbours. Branch and link paths were re-fitted to the new radii.
- No AI claim, link, number or source was changed elsewhere; the orbit graphic in the GiGi AI section is unchanged (DaySaver is not shown as an AI user).

### Changed (logo)
- **The GiGi logo is now the blue “GiGi” wordmark PNG** (from the GiGi project folders on this Mac, `gigi-logo.png`; transparent, trimmed to the letters, scaled to 960 px wide → `assets/img/gigi-logo.png`, 50 kB).
  It replaces the typeset “GıGı” with the two coloured dots in the header of all five pages (company page: header and contact block) and the big footer mark on the concept page. “Ventures” stays next to it in the header.
- On the blue header (the manifesto section) the PNG is turned white by CSS so it does not vanish; on dark and light headers it stays brand blue. The old `.logo__word` / `.logo__i` styles were removed.
- Not changed: the tab icon (`assets/favicon.svg`, the two-dot mark), because a three-to-one wordmark is unreadable at 16–32 px.

## 2026-11-23

### Changed (three groups, AI as a layer)
- **Removed** the four-number strip on the company page (7 products and concepts · 3 groups · 160 vegan meals · 0 infinite feeds).
- **The same three groups on both pages:** *Connect · learn · meet* (GiGi Social, Gigolingo, GiGi × 4some) · *AI* (GiGi AI, iDO × GiGi) · *Food* (GiGi Food, GiGi Vegan).
  The company page already had them; the concept page now groups its chips and the panel text the same way, and the company hero panel lists them. “Non-AI core” is gone as a label.
- **AI is a layer, not a group of its own products:** GiGi × 4some is marked *Uses AI* (social meetups happen through an AI).
- **Naming:** GiGi Food and GiGi Vegan are *projects* (real-world projects, as opposed to apps); “Concept” stays only as a stage word on their status pills. Footer columns and labels say “Projects”.

### Changed (Germany's meat block estimated too)
- No bar is grey any more — the grey halves of Germany’s meat bar read like 50/50. The **4.6 Mt** (BZL, calculated consumption — waste still inside) is now the meat *total*, split with the EU-28 share (JRC, 2011: 23% wasted): **≈ 1.06 Mt wasted, ≈ 3.54 Mt consumed**, in lighter dashed shades, tagged *Estimate* (note ≠xvi).
  A.1 shows the estimate for the whole chain above the measured 74.6 kt (households only); A.2 shows ≈ 3.54 Mt, with the species mix under it.

### Changed (Europe and Germany: estimated food totals)
- The food total for **Europe** (≈ 219 Mt available, ≈ 177 Mt consumed) and **Germany** (≈ 47.6 Mt, ≈ 38.6 Mt) is now **estimated**, so their bars are filled in the two colours — in **lighter shades with a dashed edge**, tagged *Estimate* (note ≠xv).
  The assumption: the world’s 19% (UNEP) applies, to the retail-to-households part of the Eurostat waste (Europe 41.6 Mt of 57.5 Mt, Germany 9.04 Mt of 10.8 Mt — farm and processing left out, as UNEP leaves them out). It is a scenario, not a measurement, and it bends our rule of never dividing tonnes by a percentage of another model; hence the shades.

### Changed (two levers explained, numbers with small units, dashed rail)
- **“Two levers” is explained** before the numbers on `vegan.html` (new slim section): lever A — eat less meat — acts on the whole system; lever B — waste less food — acts only on the wasted part (≈ 22% of animal lives) and can never reach more; they do not simply add up (50% + 50% = 55.5%, not 61%). The nav says “Two levers”; the levers page opens with the same definition.
- **Numbers and units apart:** in every value box and bar total the digits are big and the unit (bn t, Mt, kt, m, kg, %) is small and muted, tight against them — one cluster that never breaks across lines.
- **A dashed rail** down the left side of each level card joins the “meat inside” lines of the food total to “Total meat — inside the food”; the dashed connectors under the bars are now stepped lines with arrow tips from the middle of each part to its column.

### Changed (meat totals back, wasted left, funnels, sources in the drill-downs)
- **The meat has its own total, like the food.** Each level now has two blocks built the same way — a total on top, its split on one bar, a check, dashed lines down to the two columns: **all food** (≈ 5.5 bn t = 1.05 bn t wasted + ≈ 4.5 bn t consumed) and **the meat inside it**
  (World 335 Mt produced in 2019 = 77.4 Mt lost + ≈ 258 Mt consumed; Europe 61.7 Mt available = 14.2 Mt wasted + 47.5 Mt consumed; Germany: no total). The 335 Mt and 61.7 Mt are back at the top with their labels; 374 Mt (2024) and 37.5 Mt (EU outlook) are the other-year line inside them.
- **A.2 shows meat consumed, not produced.** 374 Mt, 37.5 Mt and 4.6 Mt are production or calculated consumption — waste is still inside them (the OECD-FAO Outlook says so for its consumption figures; Germany’s 4.6 Mt are calculated from the supply balance). The consumed numbers are ≈ 258 Mt (derived, as on the levers page), 47.5 Mt (JRC, derived) and — for Germany — the calculated 4.6 Mt, labelled as such.
- **One order everywhere:** wasted (A.1) on the left, consumed (A.2) on the right — in the bar on top and in the columns below. Dashed funnels join each part of the bar to its column. Stage bars are coral (before the plate: the soft shade) so red no longer means two things.
- **Meat inside the food bar:** a hatched marker in the wasted and in the consumed part, with its numbers in words (not to scale: meat’s share of all food is not reported).
- **Weight before animal lives** in A.1 again; “Not published” boxes are small; the zoom row says what it does (“zoom into Europe — the same measures, one level closer”); in A the source lines of the meat boxes are plain footnote numbers, the full lines stay in B and C.
- **B:** the switch stays in view while you scroll; the Europe rows open with their country charts (food waste by country · chickens by country).
- **C:** opens with a sentence and the per-person comparison (moved out of A.2), then the known household waste. The Germany species mix moved up under the 4.6 Mt it explains; “Europe, from supply to plate” is deleted — it is the Europe meat block in A.

### Changed (total food, one waste section, drill-down colours)
- **A — Total food.** One card per level (World · Europe · Germany). On top the **total food** with a split bar (consumed | wasted) and a **check**: do waste and consumption add up to all the food there is?
  World: yes, inside UNEP’s scope (retail to households) — 1.05 bn t is 19% of the food available, so ≈ 5.5 bn t in all, ≈ 4.5 bn t consumed (derived by us, dashed, note ≠xiv; UNEP’s 2021 report gives the same order: 931 Mt = 17%).
  Not in either: about 13% of food lost before the shop (FAO, another model; new source 18). Europe and Germany: no — Eurostat counts waste from farm to home and nobody publishes the matching total, so those cells are dotted “not published”.
  For meat in Europe it does add up (JRC: 47.5 + 14.2 = 61.7 Mt).
- **A.1 | A.2 with the meat directly under each:** A.1 = all food wasted, with the meat lost (animal lives and weight) under it; A.2 = all food consumed, with the meat eaten and its per-person bar under it. The other-year / other-model number is one slim line inside its box (↳ ≠ other year: 335 Mt).
- **B — Waste is one section.** The tree, the matrix (dual grids), Europe by country and Germany’s two paths are gone as sections. The matrix repeated the tree and the totals; what it added — scope, gaps, the stage split, the drill-downs — now sits in one place, under **one switch: weight | animal lives**.
  Per level: the chain bars, what is known and what is a gap, and one foldable drill-down per row (by country, sector, product, species, stage, the Germany lane that belongs to the view). The assumptions A1–A6 and the “tonnes ≠ animal count” warning sit under both views.
- **Drill-downs by colour:** a number that drills down is underlined in the colour of where it goes — coral = waste by weight, blue = waste in animal lives, green = consumption — and each row has a “Drill down” line with the same destinations as named chips. The coral highlight on every wasted row is gone. Links into B open the right view (`#waste-lives-germany`, `#paths`, `#eu-chickens`).
- Wasted bars are coral and “before the plate” grey, consumed is green (the stage bars used to be green). The levers page’s “Drill down” links now lead to the matching row of B.
- Numbers: the data file was checked against the old one — nothing was dropped (the at-consumption sums are computed from the chain bars); new: ≈ 5.5 bn t, ≈ 4.5 bn t, the FAO 13%.

### Changed (A.1 | A.2 as a duo grid)
- **A · The totals is now a duo grid:** A.1 *Total food waste* and A.2 *Total meat consumption* stand **side by side**, one row per level — World, Europe, Germany — and the two panels share their rows, so World sits next to World and the
  bars line up. The zoom arrows now point **down** from level to level inside each panel (they pointed right before); the elbow connectors are unchanged. The space on the A.1 side above World and Europe is the room the A.2 “other year / model” tile needs, so the main numbers line up. The duo holds at **every** width, phones included: below 800 px the tiles, labels and bars switch to a compact size (checked at 430 and 360 px) instead of stacking. No number changed.

### Changed (restructure of GiGi Vegan)
- **`vegan.html` now starts with two totals, then two drill-downs on meat.**
  - **A The totals**: a 2 × 3 grid — **A.1** *Total food waste* first, **A.2** *Total meat consumption* second — for World · Europe · Germany. Under each number a bar:
    meat per person on one common scale (≈ 28.4 / 66.6 / 54.9 kg), and for waste *before the plate | at consumption* (87.5% / 64.3% / 76.7%).
  - **Relations you can see.** A **zoom →** between neighbouring numbers (1.05 bn t → 57.5 Mt → 10.8 Mt; ↓ on phones) and a 90° **elbow ↳** for a
    number that differs by year or model (Europe 61.7 Mt, EU-28 2011 ↳ 37.5 Mt, EU-27 2022–24; World 335 Mt 2019 ↳ 374 Mt 2024). The
    connectors are plain CSS (no overlay), hidden from screen readers; every one carries a text label and, where numbers differ, a mark.
  - **B Waste (meat)** = the tree, Europe, the waste matrix, the “at consumption” chain, Germany’s two paths. **C Consumption (meat)** =
    meat at the plate per person, what Germany’s 54.9 kg are made of (pork 28.3 · poultry 14.7 · beef & veal 9.7 · other 2.2 kg) and Europe from
    supply to plate (61.7 Mt available → 47.5 Mt consumed + 14.2 Mt wasted). The “all food waste” cells became the children of the totals. The page parts are lettered A–D (A totals · B waste · C consumption · D anchors).
  - The cell letters A–D (animal lives, weight, all food, plate) no longer show on the page — the tree, cards and chain name things in words, so the only letters left are A.1 / A.2 and the part letters. (The ids `cell-A-world` … stay, so links keep working.)
  - No number was changed or added — only re-arranged. New notes: **≠x** (Europe meat 37.5 / 47.5 / 61.7 Mt), **≠xi** (what the world food-waste
    figures cover), **≠xii** (ProVeg’s two wordings), **≠xiii** (waste goals read for meat).
- **The “Two levers” total-system bars moved to `levers.html`**, where they open the page (“01 — The total system”), ahead of the reach
  charts, the projection and the goals. Their “Drill down” links lead back into the waste matrix on GiGi Vegan.
- **One list of number notes** (`assets/data/notes.js`) for both pages; each page shows only the notes whose marks it uses, and the
  links inside notes are page-qualified. Five sources the bars cite (JRC, BZL, GfK, Thünen, food-service estimate) joined the levers page’s source list.
- Navigation: GiGi Vegan reads *Totals · Waste · Consumption · Levers*; the old `vegan.html#levers` and `#dashboard` anchors are now `levers.html#system`
  and `vegan.html#totals`.

### Added
- **GiGi Vegan — "Two levers", the new primary view** (`vegan.html#levers`, first analytical section).
  - Per region (World · Europe · Germany) one *total system* bar per measure — animal lives and meat weight —
    split into **consumed** (green) and **wasted** (coral). **Lever A**, reduce demand / plant-based, is drawn
    across the whole bar; **lever B**, reduce food waste, only under the wasted segment.
  - Solid = sourced, dashed = scenario, hatched grey = unknown or not harmonized. Germany's whole-chain
    figures are dashed (lives) or hatched (weight); Europe carries a "not harmonized" note (Europe-43 lives
    vs EU-28 weight).
  - **Lever impact**: grouped bars (waste only = f·x, demand only = x, with the dashed "max via waste" line
    at 22%) and a curve for both levers in sequence, saved = 1 − (1 − d)(1 − w·f), with 50% + 50% = 55.5%
    marked (not the additive 61%).
  - **Germany**: halving meat consumption ≈ 373 m fewer animals a year vs ending all household meat waste
    ≈ 10.5 m (≈ 35×). **Species note**: ≈ 200 chickens per bovine, fish excluded.
  - **Lever assumptions L1–L6**, next to the existing A1–A6 ledger. L2 states a limit of the 22%: the
    ≈ 18 bn include animals lost on the farm before slaughter, the ≈ 80 bn count slaughtered animals.
  - Every number comes from `assets/data/vegan.js` (`levers`); three new sources, numbered 15–17
    (FAO slaughter counts, Destatis 2025, research brief). Existing footnote numbers are unchanged.
  - Layout: three columns on desktop, a keyboard-focusable scroll-snap row on tablet (640–1099 px),
    one column on mobile. Table views for both charts.
- `netlify.toml`: publish the repo root, no build; security headers; assets revalidate on every visit.
- This changelog.

### Added (later the same day)
- **`levers.html` — how far can each lever go?** A page of its own, linked from the Two levers section on GiGi Vegan.
  The reach charts and the Germany / species notes moved here from `vegan.html`; new: a **yearly projection** (2025–2050) for the
  world, Europe and Germany with goal presets, two sliders per lever, per-year or cumulative view, a keyboard-readable chart and a
  table view; and **four goals read in animal lives** — ProVeg International (50% of animal products replaced by 2040), the Albert
  Schweitzer Foundation (no number or year of its own; cites a 70–80% cut in European meat), UN SDG 12.3 and the EU 2030 food-waste
  law. Waste goals are read as a share of the *wasted* lives with the world stage shares (SDG ≈ 24%, EU ≈ 16%). Each goal has a caveat;
  assumptions P1–P7 are on the page. Goals are paraphrased and sourced; the ProVeg wording is dated (June 2024).
- **“When a number changes”** (GiGi Vegan and the levers page): wherever the same thing appears with a different number — another
  year, model, scope or rounding — a Roman-numeral mark (≠i) points to a note that says what changed and links to every version
  (≈ 18 bn vs 17.97 bn; 335 Mt vs 374 Mt; 16% vs 16.7%; Europe-43 / EU-28 / EU-27; 10.5 m vs 39–85 m; 74.6 kt vs ≈ 125 kt; …).
- Drill-down links from the wasted figures in the Two levers bars into that region’s row of the waste matrix; the ≥ 39.3 m scenario
  card links to “Germany, two paths”.

### Changed (third pass)
- The tree links into the matrix: a “Drill down” on its Total, Animal lives and Weight rows, and every number that has a card
  (10.8 Mt, 74.6 kt, …) is a link to that card.
- In the waste matrix, “All food waste → the plate” sits one block up (right after “Meat lost or wasted”, before the chain); the
  blocks are separated by a rule and more space and carry a short visible title.
- The number-note marks are Roman numerals (≠i … ≠ix) so they no longer collide with the dimension letters A–D.

### Changed (later the same day)
- **GiGi Vegan, first section as an overview:** meat weight before animal lives in every region; each bar shows its shares and a
  “Drill down” link, the full list (numbers in right-hand columns, sources, tags) is folded under “Details”, with one “Show all
  details” switch; the assumptions L1–L6 are folded too.
- **Section order:** Two levers → Drill-down (the tree) → Europe → the waste matrix (dual grids, chain, warning) → Germany → anchors.
- The dual grids lost their block titles, intro lines and A/B, C/D column headings (the repetition); each cell carries its own
  small label, and the “Focus” tag stays on the plate.
- In the tree, wasted meat wears the coral of the two levers; meat eaten stays green.
- Bar-chart rows stack the label above the bar on phones.

### Changed
- **GiGi Vegan** order is now: Two levers → drill-down (the waste matrix) → Europe → Germany → anchors.
  The World → Europe → Germany matrix (tree, A|B and C|D dual grids, "at consumption" chain) is demoted to
  a drill-down; its warning ("tonnes ≠ animal count") stays. Europe moved before Germany.
- Drill-downs (species, stages, Germany's food waste by sector and by product, the all-food-to-animals flow)
  are data now and sit under the card they explain, as foldable panels.
- Europe charts get a hatched "Other N countries" row: the total minus the listed countries
  (food waste ≈ 10.3 Mt, chickens ≈ 867 m), marked derived.
- Germany's two paths (animal lives | weight) now sit side by side.
- **GiGi Food** is framed as an idea that starts with a €500 grain cooker, not a finished plan.
- **Home**: GiGi Social is a leaf next to 4some (the trunk is shared, not an app); the GiGi Vegan panel no
  longer calls Vegan a menu — it says the kitchen is one place we'd act on these facts; "Vegan facts" joins
  "Vegan kitchen" in the ticker.

### Fixed
- Bar-chart labels sit above their bars on phones, so the bars keep their length.

### Notes
- Units are English (bn, m, Mt, kt), consistent with the rest of the site. The site has no i18n layer;
  nothing was removed.
- Verified against sources this round: FAO 2024 (86.3 bn animals, 91% chickens), Destatis 2025
  (48.5 m + 697.3 m ≈ 746 m; the sum is ours), Eurostat env_wasfw (EU-27, Germany, 2022), UNEP 2024
  (631 / 290 / 131 Mt). **Not re-verified**: world production 335 Mt, Europe-43 total ≈ 12.5 bn,
  EU-27 poultry ≈ 6.4 bn, meat per animal (1.6 kg, 323 kg), food-service meat waste ≈ 85.8 kt,
  OECD-FAO ≈ 28.4 kg, FAO 374 Mt, EU outlook 66.6 kg. The "≈ 80 bn" for 2019 is a rounded figure.

## Earlier

- First public structure: Concept, Company, GiGi Food and GiGi Vegan pages; shared design system
  (`base.css`), economics calculator, source footnotes numbered from the data files.
