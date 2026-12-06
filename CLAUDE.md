# CLAUDE.md : Retraites ? Le choix de la raison

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

Read this file first. It is self-contained: what the project is, the author's binding choices, how the code is laid
out, how to build, check and publish, and the traps already met. The chronological log of the work is in
[HISTORY.md](HISTORY.md).

## What it is

An interactive, single-page French pension simulator (France, 1950–2100). It compares répartition (PAYG) with
capitalisation (funded) for ten profile types and four situations in time, puts each generation in its economic context
(prices, wages, housing, loans, demography), and argues for a **generation-based mixed system** with sliding age bands
and savings lent to the State. The page is the author's advocacy tool: the facts must be sourced and honest, the
framing is the author's.

- Site title: « Retraites ? Le choix de la raison ». Signature: « Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026) » (the author holds
  to the PhD title). It appears in the page header (italic, small, under the title), as an HTML comment and
  `<meta name="author">` in the built file, in the header comment of **every** code file, in both READMEs and in
  `package.json`. Any new file gets the same line. Data files (CSV, JSON) are official figures and are not signed.
- Language: French for everything the reader sees; neutral forms (salarié·e, né·e, « cette personne »).
- Texts: simple for non-experts **but complete**. Simplify or complete sentences; never strip content. Long card
  introductions are clamped to three lines with « Lire la suite » (CSS + `clampSubs()`), not shortened.

## The author's binding choices (do not undo)

1. **Inputs on the left, results on the right**, one screen on desktop. Left panel groups: Profil, Époque (separate),
   Carrière, Économie, then the folded rule groups.
2. **Real data before 2026** (INSEE, Eurostat, COR, official texts), francs converted to euros, full contribution rates
   (employee + employer); three projections after 2026 (pessimiste, réaliste, optimiste).
3. **Constant euros are a choice**: top-right selector ipc / logement (IPC with 18 % home purchase, BIS prices) /
   salaire (net average wage), applied everywhere through `ECON.k(y)`. The official CPI alone is a bias the author
   cares about: keep the alternatives visible.
4. **Système mixte** (the main message, tab title « Solution : basculer vers un système mixte »):
   - tranches **always sliding**: each generation keeps for its whole career the share of the age band it was in when
     the transition starts; new entrants take the youngest band's share. Never static age bands, never year-based;
   - default proposal: **7 bands of 6 years on a squared curve, 66 / 46 / 29 / 17 / 7 / 2 / 0 %**
     (`defaultBands(n)` = 66·((n−1−i)/(n−1))²); the linear 66→0 is kept as « En ligne droite »;
   - savings **lent to the State at a guaranteed real rate** (`guar`, prix + 1.5 % by default, an indexed loan like
     the OATi; the annuity and the transition debt use the same rate) — the State is the guarantor of the value of the
     savings, « sinon chacun pour soi »; in « marchés » mode the OAT nominal rate minus inflation applies;
   - the interest of all deficits is paid each year: **wages pay exactly their share (`levyWage`, **15 % by default since 2026-12-06**, 33 % at most, the
     slider is bounded) but only HIGH wages, on the part of each salary above `levyThresh` × SMIC brut (3.3 by default,
     ~10 % of employees; `wageExcess(k)` in the engine from the INSEE 2023 private-sector distribution, Pareto tail
     above P99, gives the share of the wage bill above the threshold, hence `levyRichRate`); the capped inheritances
     pay at most 25 % (`levyHerit`, slider bounded) out of the INCOME of the public fund that keeps the surplus
     (`heritCap` = 12 Md€/yr transferred from the start, growing with g; payout `FONDS_HERITAGES_RENDEMENT` 3 %/yr,
     `heritYield`; `heritFund` per year), company profits pay all the rest (the biggest part)**; the inheritance
     shortfall never falls on wages; only the wage part enters what generations pay (cohort average); the « Pour vous »
     card counts nothing paid when the user's salary stays under the threshold. The high-wage cut is the author's
     decision (2026-11-17): the biggest part is paid by companies, so it is not unfair; the threshold stays a slider.
     The author's argument: the market economy creates inflation, so its profits should pay the
     interest of the retirement capital;
   - death age = **INSEE life expectancy at 60, and INSEE's LOW hypothesis after 2025** (the precautionary principle
     the author asked for, 2026-12-02): 86 for the median profile of the generation aged 60 in 2026 and for the median
     born in 1977, 87 for 2000 (`AGE_DECES_HYPOTHESE` 86; `esperance_vie_60_2070` = 27.3 years at 60 in 2070, from
     Insee Première n° 2108, June 2026: 86.5 / 83.7 years at birth for women / men in 2070, converted to age 60 with the
     2000–2025 ratio; the central hypothesis would give about 29.5). Profiles keep their gaps; `deathDefault(p, b)`;
     `setBirth()` follows it unless the user moved the slider. History: 82 until 2026-11-17, INSEE central-ish (29.0 in
     2070) until 2026-12-02; on 2026-12-02 the author asked for INSEE − 4 years (82–83, « vie plus difficile ») then,
     the same day, for « la limite basse des prévisions… si ce n'est vraiment pas le cas, corrige, il faut être
     honnête »: checked, no INSEE projection goes below 86 for the 1977 median, and the median age at death after 60 is
     HIGHER than the mean (87.0 against 85.2 in 2022, `AGE_DECES_MEDIAN_60`, computed from the INSEE T69SUR table; a
     third die before 82), so the −4 was dropped (`DECES_PRUDENCE` removed). Do not bring it back without telling the
     author it sits below every official projection. The deck's personal example (slides 13–14) keeps a death at 80
     without survivor pension, the pessimistic case. Survivor pension: **half the
     regime's rate** (`REVERSION_PART` = 0.5: 28 % in the private sector instead of 55 %, author's decision 2026-12-02,
     not every pension leaves an eligible survivor) for 5 years (`survive`); the aggregate model's retirement length uses
     the same death age plus the future gains of the low hypothesis;
   - **life expectancy per generation**: the chosen death age is the user's own generation's (`params.birth`);
     `forBirth()` shifts it for every other generation by the gap in life expectancy at 60 (`D.LIFE_EXP_60`, INSEE to
     2025 then the 2070 hypothesis) measured in the year each turns 60 (`deathFor()`), blending the two integer death
     ages around a fractional one. The career start shifts the same way with the DREES average age of the first full
     year validated by generation (`D.CAREER_START`, `careerStart`, `startFor`: 19.2 for 1946, 19.1 for 1950, 22.7 from
     1976); `forBirth` blends up to four integer runs. Every cross-generation comparison goes through it (Générations
     tab, parents, `simFor()`/`ppFor()` in the hold-up and status quo texts, anchored on `SIM.b` with the user's death
     and start). With the default profile the crossing where the same effort placed beats PAYG is the 1960 generation
     (computed, `genSweep().cross`, never hard-coded; it depends mostly on the placement return). The author's point
     (2026-12-02): the crossing is not the main argument, the gap is: born before 1960, 2 to 5 % a year; after 1970, about
     1.3 %. The euros received per euro paid (recv / paid in constant euros, undiscounted: 3.72 € for 1930, 1.50 € for
     1977) is the author's preferred way to show the hold-up: it is quoted in the boomers callout and on slide 20 (a
     separate chart was tried and removed on 2026-11-17 at the author's request). Under it, `viewAt30()` draws three mini
     charts on the same birth-year axis, each read at age 30: inflation of the year, housing price in years of income
     (Friggit), net average wage in constant euros with prices only vs prices and housing (the housing-inclusive line
     flattens from the 1968 generation). The author asked to « feel » 1973 and 2003-2008: a lifetime average (a dashed
     « pour suivre le niveau de vie » line was tried) smooths them away. Two dashed third lines were tried on the rendement chart and removed at the author's request (« pour suivre le
     niveau de vie », then the wage's purchasing power over the career, housing included): neither showed what the
     1960-1975 generations really lived (end of the Trente Glorieuses for jobs and raises, then the post-2002 housing
     boom that raised their wealth). Keep the chart to two lines (charts.js keeps `series.dash`). `viewWealth()` adds
     the households' mean gross wealth by age (INSEE Focus 371: 2015, 2021, 2024, 2024 euros; no age tables are published
     before) and the mean wealth of the 30-34, 45-49 and 60-64 age bands from 1950 to 2024 (`D.WEALTH_BANDS`: INSEE surveys
     1998, 2004, 2010, 2018, 2021, 2024, interpolated; before 1998 an estimate: each band follows the WID mean net wealth
     per adult, `D.WEALTH_ADULT` from Garbinti, Goupille-Lebret and Piketty, with the 1998 age profile; the WID has no
     age split for France and the GGP Excel appendix with its age table B21 is no longer online). The whole check of
     this chart (data, independent IRR, COR replacement rates, INSEE Destinie comparison, sensitivity) is
     [VERIFICATION.md](VERIFICATION.md): update it when the model changes;
   - 1983 (retraite à 60 ans, ordonnance du 26 mars 1982) is quoted as the start of the hold-up, with the life-expectancy
     gains at 60 from the data (2.4 / 2.6 years over 1981–1995; 6.3 / 5.4 since 1983);
   - shared effort: pensions **frozen 24 months** (slider 0–60 months) **only for retirees aged 70 and over** at the
     start (`gelAge`, slider; younger retirees benefited less from the system) and **no transition contribution** (the
     slider was removed on 2026-11-16: the workers already pay their share through the interest; the engine keeps
     `o.surcot`, the page always passes 0); the rest is borrowed. No effort applies in the status quo;
   - « Statu quo financé » (preset `sqf`, `mixState.fundSq`, engine `o.fundSq`, link `fsq=1`): nothing placed, the
     whole COR deficit paid each year without debt by the inheritance fund's income then company profits, wages pay
     nothing; compared with the borrowed status quo (+0.4 % net for a 2070 departure; 77 Md€ of profits in 2070, 11 % of
     EBE). The author asked for it (2026-11-17) to answer « why not just fund the status quo ? » (OPPOSANT.md, attack 20);
   - each retiree's PAYG pension follows the share of **their own** career left in PAYG (`fP(R)`); the transition gap is
     always borrowed, **never** cut from earned rights (the « pensions baissent » mode was removed on purpose; the
     cut it would need is only quoted as the reason to borrow);
   - the intergenerational gap is an **injustice**, not a mere implicit debt: on demande aux plus modestes des futurs
     retraités de payer pour les plus aisés des retraités actuels. The « compensation d'équité » (parents' return for
     the young) is shown as **never paid** and far costlier than every solution;
   - the status quo is described as unjust to new retirees: it will never give back the capital their contributions
     would have formed, which their elders did enjoy;
   - « Dette et épargne » KPI shows the sign (`97 % < 111 %`);
   - wording the author insists on (2026-11-15): « hold-up social », « la cigale et la fourmi », « boomers », « smicard ».
     Keep them; the facts next to them must stay sourced. **Tone since 2026-12-02 (night)**, the author's request:
     « un ton moins agressif en général… tout en étant factuel sur les injustices ». No vote imputed to a generation,
     no « gérontocratie qui garde ses privilèges et fait payer ses enfants », no « grands gagnants » (« les mieux
     servis »), « profité » (« ceux que le système a le mieux servis »), « offertes » (« accordées »), « exigez »,
     « une fois de plus », « au profit des plus âgés ». « Gérontocratie » stays once, attributed (« certains parlent de
     gérontocratie »: slide 31 and the Système mixte list), because the manifesto (slide 86) names it among the
     deliberate words. The hold-up is « un transfert inscrit dans les règles », not a theft by people; the boomers also
     paid their parents' pensions and nobody chose their birth year (slide 19 notes). The facts carry the injustice:
     euros per euro paid, the same profile across generations, reforms that weighed on later generations (60 for the
     parents, up to 64 for their children; 2023, three years after covid), covid. Since 2026-11-17, with precise meanings: the **hold-up social** is that
     of the generations born before 1960 (the boomers) only, never « génération après génération »; **« la cigale et la
     fourmi »** names the mixed system itself (répartition and capitalisation together), the only alternative to get
     back a profitable pension in the long run, for all. Never « tout est cigale » for the status quo, never « la cigale
     a fait payer la fourmi ».
5. **Propositions tab** (`#regles`): one single regime for all (special regimes too favoured, to disappear
   progressively, sliding bands, rights kept); contribution length set by the occupation's life expectancy (4 quarters
   per year, capped at ±8, favourable direction first; the author also wants women — 4.1 more years at 60 — to get the
   same rule, with the EU-law and couple-splitting conditions stated); early full-rate retirement for a serious illness
   (ALD based); the mixed system; capping inheritances at 2–3 M€ per child (surplus to France in kind, Bpifrance; CAE
   figures); limiting survivor pensions in favour of splitting rights.
6. **One file to share**: `dist/` holds only `simulateur-retraite.html`, a complete HTML document.

## Layout

| Path | Role |
|---|---|
| `index.html` | Page structure, fixed texts (method, propositions skeleton). Loads `build/donnees.js` then `src/*.js`. |
| `src/engine.js` | Pure calculation (Node-testable): economy and deflators `econ()`, rules per generation, contributions, taxes, `simulate()`, `forBirth()`, the mixed-system model `mixCore()/mixTransition()`. No DOM. |
| `src/charts.js` | Hand-made SVG charts: `columns`, `lines`, `pyramid`, `divBars`, tooltips. No business logic. |
| `src/app.js` | Interface: inputs, KPIs, one `view*()` per tab, mixed-system controls, propositions, CSV export. |
| `src/style.css` | Tokens (light and dark), layout, components. |
| `data/` | `officiel/` (CSV with `# titre/unite/statut/source/consulte/note` headers), `estimations/`, `hypotheses/`, `parametres-2026.json`, `sources.json`. Every source must be cited by a dataset or a parameter (test). |
| `tools/` | `build.mjs`, `load-data.cjs`, `fetch-officiel.mjs` (INSEE BDM + Eurostat, no key), check scripts (`verifier-*.sh`, `captures.sh`, `chrome.sh`), INSEE helpers (Python). See `tools/README.md`. |
| `tests/` | `node:test`, no dependency: data consistency and engine. |
| `presentation/` | The talk (Slidev, template-presentation 1.1.0, French numbers with `deck.locale: fr-FR`): 87 slides in seven parts (about 90 minutes), speaker notes, `components/SlidingBands.vue`, screenshots from `tools/captures.sh`. See its README (every figure with its source). |
| `README.md`, `DEVELOPPEMENT.md` | The README is short and for visitors (the three links, the finding, the proposal); the technical detail (open, build, data, commands, limits) is in DEVELOPPEMENT.md. |
| `website/` | The project's web page (template-website 1.1.1, French only): `site/index.html` summarises the ideas and links the simulator and the deck, copied into `site/docs/` (built, out of git) by `website/tools/sync.sh`; `--images` turns the deck's screenshots into WebP. See its README and CLAUDE.md. |
| `.github/workflows/pages.yml` | GitHub Pages: tests, builds the simulator and the deck, runs `website/tools/sync.sh`, publishes `website/site`. Live since 2026-12-06: repository `github.com/rudymarty/retirement-simulator` (remote `origin`, SSH key `~/.ssh/id_ed25519_github`), site https://rudymarty.github.io/retirement-simulator/ (simulator and deck under `docs/`). **The repository is in SHA-256 format** (GitHub created it so; the local one was converted): `actions/checkout` must be v6.0.3 or later (v7 used). Commits are signed (SSH signing key, `commit.gpgsign`). Push only when the author asks. |

Tabs: `cycle rend gen ctx cost demo mix regles prof table meth`; a tab opens from the address (`index.html#mix`).
Adding a tab: button + `<section class="view">` in `index.html`, entry in `VIEWS`, and the `TABS` lists in
`tools/verifier-pages.sh` and `tools/captures.sh`.

## Commands

```
npm test            # 29 tests (data + engine)
npm run build       # dist/simulateur-retraite.html (share) + build/donnees.js (index.html) + build/artefact.html (a fragment once published on claude.ai)
npm run check       # every tab × every deflator in headless Chromium, no JavaScript error
npm run links       # every link of data/sources.json answers
npm run charts      # every chart stays inside its card, every tab, nine screen sizes (real-time Chrome via CDP)
npm run fetch-data  # refresh official series (internet)
bash tools/verifier-debordement.sh 500 mix   # horizontal overflow at a width, for a tab
bash tools/verifier-export.sh                # CSV export
```

Published: GitHub Pages, https://rudymarty.github.io/retirement-simulator/ (the site, with the simulator and the deck
under `docs/`), rebuilt at each push on `main`. The old claude.ai artifact was deleted by the author: ask before
publishing one again (`build/artefact.html` is still produced: a fragment without doctype/html/head/body).

## Presentation

`presentation/` follows the `project-presentation` skill. Work there with Node 24 (`nvm use`), `npm ci`,
`npm run dev`; `npm run export-html` builds `standalone/retraites-le-choix-de-la-raison.html` (the file to share, never
committed); walk every click with `~/Projects/tools/templates/template-presentation/verify/deckshots.mjs`. Figures on the
slides come from the simulator: when the model or the data change, re-read them in the page, update `slides.md`
and the source table of `presentation/README.md`, and retake the screenshots (`bash tools/captures.sh`). Rules:
cover title on two lines (« Retraites ? » / « Le choix de la raison »), last slide « Questions ? » only, signature
« Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 · 2026 » on the cover and the last slide. Box marks over screenshots use
`v-mark="{ at, type: 'box' }"` without `v-click` (the reveal moves the element and offsets the mark); they are placed
in percent of the screenshot, so when a note or a card is added above, re-measure them (slides 9, 13 and 84). The
headless Chromium is the Playwright « headless shell » that `npm run export-browser` installs; `tools/chrome.sh` finds it
(the full Playwright Chromium was gone from `~/.cache/ms-playwright` on 2026-12-01).

The seventh part, « Et les candidats de 2027 ? » (slides 71–81, rose): the table of the programmes (72), then **one
slide per candidate** (author's request, 2026-12-02: each gets the same detail): Le Pen, Mélenchon, Philippe,
Glucksmann, Lisnard, Retailleau, Zemmour (all re-checked on 6 December 2026: Labour Ministry note on the RN plan, 23 Md€; LFI–Écologistes deal of 30 November; Lisnard's 65 years, 43.5 annuities and varying funded share), each with « Ce qu'il propose »,
« Ce qui rejoint notre proposition », « Ce qui ne tient pas » and a one-line verdict (slides 73–79); Libération's two
flaws of the campaign's capitalisation promises with our two answers (80), with what joins the proposal, what does not hold for the budget, and a five-criteria grid that is the author's
reading (said in the footnote). Sources and costings are in the README source table. Programmes move: refresh these
slides when a candidate publishes or changes a programme, and when the independent costings come out (expected early
2027). No poll percentages on the slides (author's request, 2026-12-01: off topic; « les principaux candidats »). Stay fair: quote each camp's own figure next to the independent one.

The author's choices for the deck (2026-12-01), to keep:
- slide 2 « Ce que l'on attend d'une retraite » (une vie de travail, un repos mérité, un montant à la hauteur du mérite,
  l'égalité en droits et en devoirs; a bet on people that must withstand time, demography, the economy, social crises)
  is the grid the talk comes back to (demography on slide 22, crises on the « statu quo financé » asterisk);
- the tool part opens with « À votre niveau, que faire ? » and shows the median profile at 15 years from retirement with
  a **death at 80 and no survivor pension** (slides 13–14, capture `cycle-80.png`: +0.1 % a year, 1.02 € per 1 €); the
  default (death at 86, INSEE's low hypothesis, survivor pension 28 %: +1.3 %, 1.50 €) is quoted next to it, with the
  INSEE fact that a third of the people aged 60 die before 82; « Le but n'est pas d'être rentable, ni
  défavorable » is the author's line;
- injustices: compare **the same profile** across generations (slide 25: 1947 vs 1995 for SMIC, median, cadre dirigeant),
  never a young median against an old executive; one synthesis slide (30) before the hold-up; the covid slide (23) says
  the young paid to protect the old. The author also suggested that letting the epidemic run would have « considérablement
  réduit le problème du nombre de retraités »: not kept on the slide (≈ 145 000 excess deaths 2020–2022 against ~17
  million retirees, under 1 %, and it would discredit the deck); the notes keep « Nous aurions pu faire un autre
  choix »;
- solution: « T0 = la première année après la loi » (T0 = 2027 in the figures) and the cost of each year of delay
  (slide 50); the rente shown as a share of the status quo pension (slide 37: 97 % + 5 % in 2045, 34 % + 115 % in 2070);
  « Comment financer la transition » comes before « Qui paie les intérêts, et pourquoi eux » (the author's reasons for
  companies, high wages, big inheritances and the future sovereign fund); the transition cost is set against the hidden
  debt (slide 43: 9 964 Md€ of accrued pension rights, Insee table 29);
- objections: **one slide per objection** (ten), their own part (lime glow, `objections: -125`); objection 3 answers « Et le
  capital de la dette, qui le rembourse ? » (refinanced by the next savers like any State debt; repaying it in 60/40/25
  years is shown with its cost, from the simulator's amortization setting); the robustness table lives in objection 4
  with the « OAT de novembre 2026 » row; the old robustness slide is gone;
- the return to 62 (author's request, 2026-12-02, « grâce aux économies »): slides 65–66 and Propositions tab
  proposition 5: legal age 64 at most, then six months less every two years (63.5, 63, 62.5, 62 from T0 + 8, the
  ultimate base), quarters 172 → 164 at the same pace, for every departure; the pension computed on the whole career at
  the neutral rate (régime général 50 → 56 %; the fonction publique would need ~105 % of its career average instead of
  75 % of the last salary: it joins through the single regime). **Part of the default proposal since 2026-12-02**
  (author: « applique-le par défaut, c'est très important »): preset « La proposition » carries `age62`, « La
  proposition à 64 ans » (`p64`) is the comparison; the left-panel « Règles proposées » box stays unchecked (the
  injustice analysis is about today's rules). Its cost is calibrated on the Cour des comptes (2026-12-02: 10.4 Md€ in
  2035 for the legal age, 3.9 Md€ per year of required duration less; `RETOUR_62_PART` = 0.3 of the 62–63 year-olds
  really leave earlier, the model's « everyone leaves two years earlier » gave 2.1 % of GDP, four times the Cour): 19 Md€
  in 2035, 14 Md€ in 2070 (0.3 % of GDP), against 20 then 25 Md€ a year (0.6 % of GDP) for ever in the status quo; gain 2070 +49 %, against
  +48 % at 64 (private employee); the golden rule never triggers with the defaults; slides 65–66 say that 62 is the
  base, each person's age then follows the adjustment by occupation (real life expectancy, arduousness); the Cour des
  comptes' 47 % of 2025 retirees leaving before the legal age backs it;
- the end: « Diffusez ce simulateur » is the first ask, and « Portez ces propositions » lists un seul régime, le retour
  à 62 ans, l'espérance de vie du métier, la maladie grave, le système mixte, la règle d'or, les grands héritages;
  « Pourquoi ce travail » (slide 86) is
  the author's manifesto, first person, signed « Rudy Marty, PhD », **in the author's own words** (given on 2026-12-02,
  night; only spelling, agreement and punctuation fixed, « covid » in lower case like slide 24): « Père de deux
  enfants, 41 ans… ayant la chance d'avoir une bonne éducation », the words « boomers », « hold-up social »,
  « gérontocratie » are « des détonateurs, choisis pour faire réagir », « Vous êtes né avant 1960 et piqué au vif ?
  C'est voulu… », « Je demande justice, pas une revanche », a paragraph on transparency, covid, the crisis and the 2027
  vote (« la solidarité ne s'achète pas : elle se mérite »), and « Ne votez pas pour vous, ni pour cinq ans… ». The
  cancer-cure joke went with the old text. Do not rewrite this slide without the author;
- survivor pensions: the reform idea (limit réversion, split rights) is **not on the slides** any more (author,
  2026-12-02); it stays in the Propositions tab and in the calculations. Facts about today's réversion stay; the
  « partage des droits dans le couple » condition of the women's rule is off the slides too (2026-12-02);
- wording and content asked on 2026-12-02: the transition gap is « prêté à l'État par les cotisants eux-mêmes », not
  « emprunté »; the status quo slide (28) shows the Fonds de réserve drained since 2011 (2.1 Md€ a year to the social
  debt: one more debt); the hold-up slide (31) links covid and the 2023 reform (three years later, it again shifted the effort to
  the following generations; softened on 2026-12-02, night); the interest slide (42) says companies passed inflation on to the final consumer, who took it in full;
  the scenario table (46) has no plain status-quo row any more; the guarantees slide (49) adds « à l'abri de la
  démographie : pas besoin d'une immigration de retraite pour faire payer à d'autres nos erreurs »; slide 25 ends on
  « quel que soit le métier, chaque euro cotisé rapporte bien moins aux jeunes » (the SMIC profile of 1995 gets
  less than the median, its life expectancy being shorter: the « redistribue vers le bas » sentence no longer held);
- no short version: the talk may run over an hour, but keep it concise and avoid repeating a figure on two slides.

## Open issues (state on 2026-12-06)

What remains is listed, by order of importance, in [AMELIORATIONS.md](AMELIORATIONS.md) (rewritten on 2026-12-06: the
current state, no longer the analysis of 15 November). The main ones: an independent review of the mixed-system model
(the author wants it after the launch); the share of a public agent's pension financed by contributions, regime by
regime; the return and risk of the fund's portfolio; the incidence of the levy on profits; the legal questions
(inheritance cap, women's rule, organic law); newer life-expectancy data by occupation; phone layout and accessibility;
a contact link on the site; the push to the author's Forgejo (SSH not reachable yet). No short deck (author's decision).

[OPPOSANT.md](OPPOSANT.md) gives twenty-six attacks, each with its answer and what remains; update both files when the
model or the proposal changes.

## The review of 2026-12-06 (author: « un outil national de raisonnement, de critique et de réflexion »)

The author's goal since 2026-12-06: a national tool to reason about pensions, to point at what works and what does not,
for a resilient system that benefits everyone and smooths injustices; the proposals are the author's own choices, and the
final aim is to get them accepted. Warn the author before any big change or when a big problem is found. Four decisions
taken that day, all binding:

1. **The fund invests the interest it receives (reading « b »).** The contributions placed are lent to the State
   (`trans`, the principal); the interest paid each year by the levy goes to the fund, is credited to the accounts and
   is **invested by the fund**, publicly managed: the savings exceed the claim on the State by exactly this accumulated
   interest (`fundOther`, Md€: 531 in 2052 = 15 % of GDP, 2 722 in 2070 = 67 %). The model assumes this portfolio earns at
   least the guaranteed rate; the saver bears no market risk, the State does. The fund becomes a sovereign fund, and this
   is the part of the savings that becomes real capital. The other reading, « everything lent back to the State », is the
   robustness row `levyOnAssets` (engine `o.levyOnAssets`: interest paid on all the savings; 166 Md€ in 2070 instead of
   129, high wages 14 % at most, gain unchanged). The golden rule is worded « le fonds ne peut jamais être en déficit »:
   « la dette ne dépasse jamais l'épargne » was a tautology. Never write again that the savings « cover » the debt as a
   safety margin: the gap is the fund's own portfolio.
2. **High wages pay 15 % of the interest, not 33 %.** At 33 % the rate on the slice above 3.3 SMIC peaked at 28 % (2079);
   added to contributions, CSG and income tax (marginal rate already 42 % at the threshold, 50 % at 10 000 € gross a month,
   54 % at 15 600 €), it passed the two thirds the Conseil constitutionnel treats as confiscatory (decisions of December
   2012 and 2013). At 15 %: 5 % in 2052 (50 € a month per 1 000 € above the threshold), 9.7 % at most in 2082.
   Companies then pay 68 % (43 Md€ in 2052, 7.2 % of EBE; 13 % in 2070: say both). Gain 2070 +49 % (private).
3. **Say what it is** (slide 40, « Ce que c'est, ce que ce n'est pas »): an account guaranteed by the State, economically
   close to Sweden's notional accounts (1999), with three differences (real-value guarantee, transmissible account, extra
   cost paid by profits, high wages and big inheritances), plus the fund's invested interest. The gain is always shown
   decomposed: **+21 % from capitalisation alone** (guarantee = growth, interest paid by all wages), **+20 % from the
   guaranteed margin**, **+8 % from who pays** (private employee) (computed on the page: `gCap`, `gMarge`).
5. **« Comment raisonner »** (slide 82 and a card at the top of the Propositions tab, `#raison-table`, author's request of
   2026-12-06): the four expectations and the four tests of slide 2, answered for the current system and for the
   proposal, **with the proposal's price in the same cell** (interest in % of GDP, share of EBE, laws to change). Any new
   proposal or candidate should be read through these eight questions.
4. **« Ce qui marche, ce qui ne marche plus »** (slide 17, and a paragraph on the website): poverty of the 65+ from 35 % in
   1970 to 10.0 % of retirees in 2022 (14.4 % for all), living standard 100.2 %, Aspa 1 043.59 € (723 020 recipients), 4.4
   million survivor pensions, every pension always paid; against demography, return by generation, financing, unequal
   rules (42 regimes). Parameters `TAUX_PAUVRETE_RETRAITES`, `TAUX_PAUVRETE_AGES_1970`, `ASPA_2026`.

The author asked the same day whether the guarantee could be prix + 2.5 % (the State borrows above 4 %): answered with
the figures (2 %: +67 %, 5.7 % of GDP in 2070, 26 % of EBE; 2.5 %: +88 %, 7.1 % of GDP, 33 % of EBE, high wages 21 %),
the author kept **prix + 1.5 %** (2026-12-06).

Also decided on 2026-12-06: the CSG/CRDS rule wording is validated; « quand vous, vous ne serez plus là » in the manifesto
is deliberate (the author wants retirees to react); no short version of the talk (« le sujet est complexe, le résumer
serait une erreur »); legal obstacles are presented as « des lois à changer » (conditions slide); licence MIT; the
independent review will come after the launch; the author handles the GitHub publication. **Public and private are separated since 2026-12-06 (evening)**: only the true contributions are
placed (`o.contribShare` = `RESSOURCES_RETRAITE_2025`, 277 / 417 = 66 % of the system's resources), which scales every
aggregate (transition debt 97 % < savings 111 % of GDP in 2052, interest 63 Md€, extra cost 68 Md€ in 2030, capital at most
7 064 Md€ in 2083, average cost 3.8 % of GDP); per generation, the fields without suffix are a private employee's
(contributions finance the pension: +49 % in 2070, decomposed +21 / +20 / +8) and the `Pub` fields a public agent's
(`o.kappaPub` = `PART_COTISATIONS_PUBLIC` 0.4, an estimate: +20 %). The page (`mixRun`) shows the sector of the chosen
profile (`mixPublic()`, regime kind `fp`) and always quotes both; the deck and the site quote the private employee and
add the public agent.

**One file, two spaces** (author's choice, 2026-12-06): above the results, « Le constat » (cycle, rend, gen, ctx, cost,
demo, prof, table, meth) and « La solution » (mix, regles; `data-space="solution"` on the tab buttons); `select()` shows
only the open space's tabs; tab ids and addresses are unchanged. In « Le constat » the main row shows six entries: cycle, rend, gen, prof, and two group buttons (`.grp`, `data-group`): « Contexte » (ctx « Économie », cost, demo) and « Données et méthode » (table, meth), whose tabs sit in a second row (`#subtabs`). The Système mixte tab has a contents bar (`#mix-toc`)
and section headings (`.mix-h`, `#mix-p1`…`#mix-p4`): nothing is hidden, so charts keep their size.

## Clean repository

After work, remove what the work created: `build/`, `captures/`, `presentation/node_modules/` (and `dist/`,
`.slidev/` there if made). Only `dist/simulateur-retraite.html` and
`presentation/standalone/retraites-le-choix-de-la-raison.html` stay on disk; both are git-ignored, never committed. Run `npm run build` before opening `index.html` (it needs `build/donnees.js`).

## Model notes (mixed system)

- Aggregate cohort model: career 22–63 (42 years), departure at 64, retirement length = life expectancy at 60 (INSEE's
  low hypothesis after 2025).
  Contributions by age weighted by cohort size (2025 pyramid), employment rate and relative wage (Eurostat): the young
  are fewer and paid less, so 66 % for them is far less than 66 % of all contributions.
- Status quo balanced in 2026 and calibrated (`mixCalibration`, bisection on `f2070`) to the COR deficit of 2.4 % of
  GDP in 2070.
- Debt and savings are both measured at year end (`assetsAt(t + 1)`, debt `(d + gap)(1 + r)`); with no effort and the
  same rate everywhere, the transition debt equals the savings at the start (test).
- `o.gel` is in years in the engine; the page passes months / 12. The freeze applies to people retired before
  `o.start`, counted from `o.start`.
- Equity compensation: pension that would give the young their parents' real return; the parents' return is computed
  by `forBirth()` for the selected profile, born in `parentsGen()` (not a setting). Since 2026-11-18 (author's
  correction: « pour mes parents, on est plus proche de 1955 ») the parents' generation is that of the parents of the
  workers at the start of the transition: start − 42.5 (mean age of the 22–63 career, `ACTIF_MOYEN`) − 30, i.e. 1955
  for 2027, +2.1 % a year, compensation 15.0 % of GDP (more than 3 times the proposal). It no longer follows the selected
  profile's birth year (which gave 1947 and +3.2 % for the default 1977 profile, 24.4 % of GDP). The Générations tab
  and slides 19–21 keep « vos parents » = the profile's own parents, 30 years earlier.
- Costs compared in the equity bars: average of yearly gaps / GDP from the start to 2100.
- `o.service = 'preleve'` (page default): in BOTH worlds the deficit is borrowed and its interest is paid each year by a
  levy on wages (`levy`, `levyPt`; status quo: `levySq`, `levySqPt`); the transition principal `trans` carries no
  compound interest. `o.golden`: repay through the levy what would exceed the savings. Cohorts carry `lifeNet` =
  (pensions − surcot − levy paid during the career) / (status quo pensions − its own levy) − 1; the page shows net
  gains everywhere (gross in tooltips). `o.gelExempt` (share of pension mass spared) and `o.gelCap` (max loss).
  Life sums run to death even past `o.end`.
- Interest split: `o.levyWage`, `o.levyProfit`, `o.heritCap`; per year `levyWage`, `levyProfit`, `levyHerit`,
  `heritCap` (Md€) and `levyWagePt` (points of wages); the status quo's own interest is split the same way
  (`levySqWage`…). `EBE_SNF` grown at g gives the profits comparison.
- Note severities use classes `n-info` / `n-warn`: `.info` alone is the help-button class (16 px) and once squeezed the
  note under the tabs.
- Transition debt principal (author's question, 2026-12-02): by default it is **refinanced**, never repaid (the next
  savers' placements pay the first savers' annuities, like maturing OATs; it peaks at 7 064 Md€ in 2083, to compare with the
  9 964 Md€ of accrued rights, then falls by itself). Setting « Le capital de la dette de transition »
  (`mixState.amort` 0/60/40/25, `amortSrc` 'fonds'|'preleve', link `am`/`ams`; engine `o.amortYears`, `o.amortSrc`, years
  `amort`, `amortFund`): each yearly loan repaid in N equal instalments, paid like the interest, the inheritance fund's
  capital first. Repaying costs a lot (40 years: 5.9 % of GDP a year at most instead of 3.4 %, high wages 16 %, gain 2070 +47 % instead of +49 %).
- Return to 62 (2026-12-02). Engine: `rulesFor(b, regime, prop)` with `prop = {from, tauxPrive}` (`propAge`, `propQ`,
  `propAgeYear`; whole career = `best: 43` and `taux: prop.tauxPrive` for the `prive` kind only); `neutralTaux(params,
  E)`; `params.prop` reaches `forBirth()` and `profileParams()`. Page: `state.propRules` (left panel, rules group),
  `propCfg()` = `{from: mixState.start + mixState.age62Lag, tauxPrive: propTaux().prive}` (median 1977 and 1995,
  rounded: 56). Mixed model: `o.age62From` (page `mixState.age62`, **true by default**, `age62Lag` 2, link `a62`/`a62l`;
  presets carry `age62`: `p7` and the other mixed presets true, `p64` false, the status quo ones false):
  the share of the 62–63 year-olds already retired in year t (`earlyAt`) draws its PAYG pension (`rhoSq(t)` × `fP` of
  its generation) and stops contributing; years carry `early62` (Md€) and `ageLegal`; cohorts get the extra pension
  years. Only `o.age62Share` (default `P.RETOUR_62_PART` = 0.3) of the 62–63 year-olds advance their departure, calibrated
  on the Cour des comptes (half the departures already happen before the legal age, others keep working);
  simplifications said on the page: the funded savings simply pay out earlier, the benefits the 62–63 year-olds without
  a job drew are not deducted. The status quo
  keeps 64.
- CSG and CRDS (Propositions tab, proposition 8, author's request 2026-12-02): wages 9.53 % of gross from the first euro
  (`SAL_RATES`), pensions 0 to 9.1 % by household income (`CSG_PENSION`); CRDS created in 1996 for thirteen years,
  extended to 2033 (`CADES_DETTE`: 396.5 Md€ taken over, 258.6 repaid at end 2024). The stated rule (same levy at
  equal income, protecting small incomes; CRDS ends in 2033) is my wording of the author's view: check with the author.
- `S.allege` (page default **false** since 2026-11-17): employer pension contributions reduced for wages under 1.6 SMIC
  (general relief; 1.33 SMIC and 60 % of the old-age part for 1996–2002; complementary since 2019). Off by default
  because the State compensates the relief to the funds with VAT (fully for Agirc-Arrco): the cost of a pension is
  the legal contribution. Counting it made only recent generations look better and bent the generations curve upward
  after 1970 (the user spotted it). The checkbox stays as the employer's view.
- `pts(v)` writes « 1,5 point » / « 2,7 points » (plural from 2).
- Death (author's request, 2026-11-17): in répartition nothing is left at death but a limited, temporary survivor
  pension; in capitalisation the remaining capital goes to the family, and if life lasts longer the monthly drawdown
  must be adjusted (smoothing plans offered by the State, or a life annuity). The two formulas the author uses:
  « La répartition, c'est un héritage intergénérationnel à l'envers » and « La capitalisation, c'est un auto-héritage :
  de soi aujourd'hui à soi demain ». The end of `viewCycle()` adds a note for the chosen profile: capital left at a death
  five years early (`early.K`), and the cut of the monthly payment that makes the capital last five years longer
  (annuity factors at the placement rate `S.rd`, survivor pension `S.rev` % for `S.survive` years when in couple): 173 k€
  and 16 % for the median 1977 profile.

## Traps already met

- Headless Chromium: `requestAnimationFrame` fires late with `--virtual-time-budget`; a slider test must trigger a
  synchronous render (click a segmented button) before reading the DOM. Minimum window width is ~485 px.
- `NB` in `app.js` must stay a real no-break space (`' '`), or « 22 % » breaks across lines.
- Shell edits: `$` inside `sed`/`grep` patterns of template literals; prefer small Python replacements with a count
  assertion. Re-serialising JSON with Python reformats the whole file: insert text instead.
- Charts drawn before their card exists get a zero size: draw after the layout (two passes in the context tab).
- Charts take their host's size when drawn (`reset()`), and the SVG is absolutely placed: it never makes its card
  grow, so a card smaller than its content lets the chart spill out. Never give a flex card a fixed `min-height`
  (its automatic minimum is its content); `#view-cycle` is `flex: 1 0 auto` (fills the screen, never shrinks below
  its cards). Cards built at each render (context minis) must get their « Lire la suite » (`clampSubs`) before their
  charts are drawn, or the chart keeps the row's old height. `npm run charts` checks both, in real time:
  `--virtual-time-budget` does not deliver ResizeObserver notifications like a browser (false alarms).
- The quarters formula of the propositions table: a longer life expectancy means **more** quarters
  (`qRef + 4 × (LE − mean)`).
