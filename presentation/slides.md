---
theme: default
addons:
  - '@/template-presentation'   # l'habillage commun des présentations (template-presentation/README.md)
deck:                           # les réglages de template-presentation
  seed: retraites               # la graine du halo des diapositives sans glowSeed
  parts:                        # la rotation de teinte du halo, par partie de l'exposé
    intro: 0          # bleu
    outil: -28        # bleu-vert
    injustices: 172   # ambre
    solution: -70     # vert
    regles: 68        # violet
    fin: 0            # bleu
  browser:                      # l'adresse affichée au-dessus des captures
    url: simulateur-retraite.html
    icon: i-ph-file-html-fill text-sky-300/80
  locale: fr-FR                 # nombres de CountUp à la française : 4,0 et 1 234
title: Retraites ? Le choix de la raison
info: |
  Présentation du simulateur « Retraites ? Le choix de la raison » : les deux systèmes, les injustices entre
  générations chiffrées, et la solution d'un système mixte par générations. Fait par Rudy Marty, PhD, et
  Claude Opus 5.5 (2026).
author: Rudy Marty, PhD, et Claude Opus 5.5
colorSchema: dark
highlighter: shiki
lineNumbers: false
transition: fade-out
mdc: true
routerMode: hash
duration: 50min
exportFilename: retraites-le-choix-de-la-raison
favicon: /logo.svg
fonts:
  sans: Nunito Variable
  mono: JetBrains Mono Variable
  provider: none
drawings:
  persist: false
glow: bottom
glowSeed: 7
part: intro
layout: center
---

<div class="flex flex-col items-center">
  <div class="opacity-60 -translate-y-4 scale-95">
    <IconReel :reels="[['i-ph-scales-duotone', 'i-ph-piggy-bank-duotone', 'i-ph-hourglass-medium-duotone', 'i-ph-users-three-duotone'], ['i-ph-chart-line-up-duotone', 'i-ph-coins-duotone', 'i-ph-bank-duotone', 'i-ph-calculator-duotone'], ['i-ph-hand-heart-duotone', 'i-ph-handshake-duotone', 'i-ph-lightbulb-duotone', 'i-ph-plant-duotone']]" label="Les retraites, l'épargne, les générations" />
  </div>
  <div class="kicker mt-4">Simulateur · données officielles · 1950–2100</div>
  <h1 class="font-cover !text-6xl !mt-3 !mb-0 text-center !leading-tight">Retraites ?<br>Le choix de la raison</h1>
  <div class="mt-4 text-2xl text-white/80">Une solution juste pour toutes les générations</div>
  <div class="mt-10 flex items-center gap-2 text-sm text-white/45">
    <span>Rudy Marty, PhD, et</span>
    <span class="i-ph-asterisk-bold text-[#D97757]" />
    <span>Claude Opus 5.5 · 2026</span>
  </div>
</div>

<!--
Bonjour à toutes et à tous. Pendant les cinquante prochaines minutes, je vais vous parler de nos retraites, avec des chiffres officiels et un outil que chacun peut ouvrir chez soi.

Le titre dit l'intention : sortir des slogans, regarder les faits, et choisir avec raison. Nous verrons comment fonctionnent nos retraites, ce que chaque génération y a gagné ou perdu, et surtout une solution : basculer, génération par génération, vers un système mixte.

Ce travail a été fait à deux mains : les idées et les choix sont les miens ; Claude Opus 5.5, un assistant d'intelligence artificielle, a écrit le code, rassemblé et vérifié les données.
-->

---
glow: right
glowSeed: 11
---

# Une question qui nous concerne tous

<div class="text-white/55 text-lg">Trois générations, un même système, des contrats très différents.</div>

<div class="grid grid-cols-3 gap-6 mt-12">
  <div v-click class="card !p-6">
    <span class="i-ph-armchair-duotone text-5xl text-sky-300" />
    <div class="mt-3 text-xl font-semibold">Les retraités</div>
    <div class="mt-2 text-white/60">Une pension promise, payée chaque mois par les actifs d'aujourd'hui.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-briefcase-duotone text-5xl text-teal-300" />
    <div class="mt-3 text-xl font-semibold">Les actifs</div>
    <div class="mt-2 text-white/60">28 % du salaire brut versés pour la retraite, salarié et employeur.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-student-duotone text-5xl text-amber-300" />
    <div class="mt-3 text-xl font-semibold">Les jeunes</div>
    <div class="mt-2 text-white/60">Le même effort, pour un rendement deux fois plus faible que leurs aînés.</div>
  </div>
</div>

<!--
Les retraites touchent tout le monde, mais pas de la même façon.

[click] Les retraités : ils touchent une pension promise, payée chaque mois par les cotisations des actifs.

[click] Les actifs : près de 28 % de leur salaire brut, part salariale et part patronale comprises, partent chaque mois vers les caisses de retraite.

[click] Et les jeunes, qui commencent leur carrière : ils feront le même effort que leurs aînés, mais nous allons voir que leurs cotisations leur rapporteront deux fois moins.

C'est cet écart, et la façon de le réparer, qui est au cœur de cette présentation.
-->

---
glow: left
glowSeed: 15
---

# Ce que nous allons voir

<div class="mt-8 flex flex-col gap-3">
  <div v-click class="layer"><span class="i-ph-scales-duotone text-sky-300" /><b>Les deux systèmes</b><span>répartition et capitalisation, et ce qui les fait tenir</span></div>
  <div v-click class="layer"><span class="i-ph-calculator-duotone text-teal-300" /><b>L'outil</b><span>un simulateur ouvert, 75 ans de données officielles</span></div>
  <div v-click class="layer"><span class="i-ph-warning-duotone text-amber-300" /><b>Les injustices</b><span>entre générations, entre métiers, entre régimes, chiffrées</span></div>
  <div v-click class="layer"><span class="i-ph-plant-duotone text-emerald-300" /><b>La solution</b><span>un système mixte, génération par génération, financé par les Français</span></div>
  <div v-click class="layer"><span class="i-ph-gavel-duotone text-violet-300" /><b>Des règles justes</b><span>un seul régime, l'espérance de vie du métier, la maladie grave</span></div>
</div>

<!--
Le plan, en cinq parties.

[click] D'abord, les deux grandes façons de payer les retraites.

[click] Ensuite, l'outil : un simulateur que j'ai construit, et qui repose sur les données officielles depuis 1950.

[click] Puis les injustices, avec leurs chiffres : entre générations, entre métiers, entre régimes.

[click] La partie la plus importante : la solution, un système mixte, mis en place génération par génération.

[click] Et pour finir, des règles nouvelles pour que la retraite soit juste aussi entre métiers et face à la maladie.
-->

---
glow: top-right
glowSeed: 19
---

# Deux façons de payer les retraites

<div class="grid grid-cols-2 gap-8 mt-12">
  <div v-click class="card !p-7" style="border-color: rgb(107 138 242 / 55%)">
    <div class="flex items-center gap-3"><span class="i-ph-arrows-left-right-duotone text-5xl text-[#8ea6f7]" /><span class="text-2xl font-bold">Répartition</span></div>
    <div class="mt-4 text-lg text-white/75">Les cotisations des actifs paient les pensions des retraités <b>du moment</b>.</div>
    <div class="mt-3 text-white/55">Rien n'est mis de côté : tout dépend du nombre de cotisants par retraité.</div>
  </div>
  <div v-click class="card !p-7" style="border-color: rgb(245 158 11 / 55%)">
    <div class="flex items-center gap-3"><span class="i-ph-piggy-bank-duotone text-5xl text-amber-300" /><span class="text-2xl font-bold">Capitalisation</span></div>
    <div class="mt-4 text-lg text-white/75">Chacun place ses cotisations sur un compte <b>à son nom</b>.</div>
    <div class="mt-3 text-white/55">À la retraite, l'épargne devient une rente ; elle dépend du rendement du placement.</div>
  </div>
</div>

<!--
Il existe deux grandes façons de financer les retraites.

[click] La répartition, notre système : les cotisations payées ce mois-ci par les actifs servent à payer, ce même mois, les pensions des retraités. Rien n'est mis de côté. La solidité du système dépend donc d'une chose : combien de cotisants pour chaque retraité.

[click] La capitalisation : chacun place ses cotisations sur un compte à son nom. Au moment de la retraite, cette épargne est transformée en rente. Elle ne dépend plus du nombre de cotisants, mais du rendement du placement.

Aucune des deux n'est parfaite. Toute la question est de savoir dans quelle proportion les combiner, et comment passer de l'une à l'autre sans léser personne.
-->

---
glow: bottom-left
glowSeed: 23
---

# La répartition dépend du nombre de cotisants

<div class="grid grid-cols-3 gap-6 mt-14 text-center">
  <div class="card !py-8">
    <div class="text-6xl font-bold text-sky-300"><CountUp :value="4" :decimals="1" /></div>
    <div class="mt-2 text-white/60">cotisants par retraité en 1960</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-6xl font-bold text-teal-300"><CountUp :value="1.7" :decimals="1" :from="4" /></div>
    <div class="mt-2 text-white/60">en 2026</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-6xl font-bold text-amber-300"><CountUp :value="1.2" :decimals="1" :from="1.7" /></div>
    <div class="mt-2 text-white/60">en 2070, scénario réaliste</div>
  </div>
</div>

<div class="footnote mt-8">Ordres de grandeur, tous régimes : COR, rapport annuel 2026 ; 2070 : hypothèse « réaliste » du simulateur.</div>

<!--
Voici le chiffre qui explique presque tout.

En 1960, il y avait environ quatre cotisants pour un retraité. Chaque retraité était payé par quatre actifs : la charge était légère.

[click] Aujourd'hui, il n'y en a plus que 1,7.

[click] Et vers 2070, dans le scénario réaliste du simulateur, on descend à 1,2.

Avec 1,2 cotisant par retraité, il n'y a que deux issues en répartition pure : des cotisations beaucoup plus lourdes, ou des pensions beaucoup plus basses. C'est mécanique, ce n'est pas une opinion.
-->

---
glow: right
glowSeed: 27
---

# Un poids considérable

<div class="grid grid-cols-3 gap-6 mt-14 text-center">
  <div class="card !py-8">
    <div class="text-6xl font-bold text-sky-300"><CountUp :value="422" /> <span class="text-3xl">Md€</span></div>
    <div class="mt-2 text-white/60">de pensions versées en 2025</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-6xl font-bold text-teal-300"><CountUp :value="14.1" :decimals="1" /> <span class="text-3xl">%</span></div>
    <div class="mt-2 text-white/60">de la richesse produite (PIB)</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-6xl font-bold text-amber-300"><CountUp :value="2.4" :decimals="1" /> <span class="text-3xl">%</span></div>
    <div class="mt-2 text-white/60">du PIB de déficit en 2070, projeté par le COR</div>
  </div>
</div>

<div class="footnote mt-8">Dépenses de retraite 2025 et déficit 2070 : Conseil d'orientation des retraites (COR), rapport annuel 2026.</div>

<!--
Les retraites, c'est le premier poste de dépense publique.

422 milliards d'euros de pensions versées en 2025.

[click] Soit 14,1 % de toute la richesse produite dans le pays en un an.

[click] Et le Conseil d'orientation des retraites projette un déficit de 2,4 % du PIB en 2070. Autrement dit, sans changement, le système tel qu'il est ne sait pas payer les promesses qu'il fait.

Gardez ce chiffre en tête : le statu quo n'est pas gratuit, il a déjà un coût.
-->

---
part: outil
glow: top-left
glowSeed: 31
---

# Un simulateur pour en juger soi-même

<div class="grid grid-cols-[3fr_1.3fr] gap-7 mt-5 items-start">
  <BrowserFrame src="/screens/site.png" alt="Le simulateur, onglet Cycle de vie">
    <div v-mark="{ at: 1, type: 'box', color: '#fb923c' }" class="absolute" style="left: 1.1%; top: 15.6%; width: 23%; height: 82.6%" />
    <div v-mark="{ at: 2, type: 'box', color: '#fb923c' }" class="absolute" style="left: 25.1%; top: 24.4%; width: 73.7%; height: 26.2%" />
    <div v-mark="{ at: 3, type: 'box', color: '#fb923c' }" class="absolute" style="left: 25.1%; top: 53.4%; width: 73.7%; height: 4.2%" />
  </BrowserFrame>
  <div class="flex flex-col gap-4 mt-2">
    <div v-click="1" class="card"><b>À gauche, vos hypothèses</b><div class="text-sm text-white/60">Profil, époque, carrière, économie, règles.</div></div>
    <div v-click="2" class="card"><b>À droite, les résultats</b><div class="text-sm text-white/60">Pension, rendement, ce que donnerait l'épargne.</div></div>
    <div v-click="3" class="card"><b>Onze onglets</b><div class="text-sm text-white/60">Générations, coût de la vie, démographie, système mixte, propositions…</div></div>
  </div>
</div>

<!--
Deuxième partie : l'outil. Pour que chacun puisse vérifier, j'ai construit un simulateur. C'est une seule page web, un seul fichier, qui s'ouvre dans n'importe quel navigateur, sans serveur.

[click] À gauche, les hypothèses : le profil, l'année de naissance, la carrière, l'économie, les règles de la retraite.

[click] À droite, les résultats : la pension, le rendement réel de vos cotisations, et ce qu'aurait donné la même somme placée.

[click] Et onze onglets pour explorer : le cycle de vie, les générations, le coût de la vie, la démographie, le système mixte, les propositions, la méthode avec toutes les sources.
-->

---
glow: bottom-right
glowSeed: 35
---

# Des données officielles, de 1950 à aujourd'hui

<div class="grid grid-cols-3 gap-6 mt-12 text-center">
  <div class="card !py-7">
    <div class="text-6xl font-bold text-sky-300"><CountUp :value="42" /></div>
    <div class="mt-2 text-white/60">séries de données</div>
  </div>
  <div class="card !py-7">
    <div class="text-6xl font-bold text-teal-300"><CountUp :value="50" /></div>
    <div class="mt-2 text-white/60">paramètres de la loi et de l'économie</div>
  </div>
  <div class="card !py-7">
    <div class="text-6xl font-bold text-amber-300"><CountUp :value="50" /></div>
    <div class="mt-2 text-white/60">sources citées, une par chiffre</div>
  </div>
</div>

<div v-click class="flex flex-wrap justify-center gap-3 mt-10">
  <span class="chip">Insee</span><span class="chip">Eurostat</span><span class="chip">COR</span><span class="chip">Drees</span><span class="chip">Banque de France</span><span class="chip">Agirc-Arrco</span><span class="chip">Urssaf</span><span class="chip">Légifrance</span>
</div>

<!--
Tout repose sur des données officielles. Avant 2026, ce sont les vrais chiffres : l'inflation, le SMIC depuis 1951 converti des francs en euros, les taux de cotisation complets, part patronale comprise, la population, l'espérance de vie.

42 séries de données, 50 paramètres, et 50 sources : chaque chiffre a la sienne, et l'onglet Méthode les donne toutes.

[click] Les séries viennent directement de l'Insee et d'Eurostat, par leurs services en ligne ; les projections, du Conseil d'orientation des retraites ; les règles, des textes de loi.

Après 2026, le simulateur propose trois projections : pessimiste, réaliste et optimiste.
-->

---
glow: left
glowSeed: 39
---

# Dix profils, quatre moments de vie

<div class="grid grid-cols-2 gap-8 mt-10">
  <div v-click class="card">
    <div class="kicker">Profils</div>
    <div class="flex flex-wrap gap-2 mt-3">
      <span class="chip">Smicard·e</span><span class="chip">Salaire médian, 2 000 € net</span><span class="chip">Ingénieur·e, 3 000 €</span><span class="chip">Cadre dirigeant·e</span><span class="chip">Carrière hachée</span><span class="chip">Professeur·e</span><span class="chip">Infirmier·e</span><span class="chip">Cheminot·e</span><span class="chip">Avocat·e</span><span class="chip">Agriculteur·rice</span>
    </div>
  </div>
  <div v-click class="card">
    <div class="kicker">Moments de vie</div>
    <div class="flex flex-col gap-2 mt-3 text-white/75">
      <div><span class="i-ph-armchair-duotone text-sky-300 mr-2" />Retraité·e depuis 15 ans</div>
      <div><span class="i-ph-hourglass-medium-duotone text-teal-300 mr-2" />À 15 ans de la retraite</div>
      <div><span class="i-ph-student-duotone text-amber-300 mr-2" />Après 10 ans de cotisation</div>
      <div><span class="i-ph-calendar-duotone text-violet-300 mr-2" />Toute année de naissance, de 1930 à 2006</div>
    </div>
  </div>
</div>

<!--
Pour que chacun s'y retrouve, le simulateur propose des profils types.

[click] Dix profils : du SMIC au cadre dirigeant, en passant par la carrière hachée, la fonction publique avec le professeur et l'infirmière, un régime spécial avec le cheminot, une profession libérale avec l'avocat, et l'agriculteur.

[click] Et quatre moments de vie : quelqu'un qui est retraité depuis quinze ans, quelqu'un à quinze ans de la retraite, quelqu'un qui commence, après dix ans de cotisation, ou n'importe quelle année de naissance.

Dans la suite, sauf mention contraire, je prends le profil du salaire médian : 2 000 euros net par mois.
-->

---
glow: top
glowSeed: 43
---

# Des euros constants… mais lesquels ?

<div class="text-white/55 text-lg">Comparer 1975 et 2026 impose de retirer la hausse d'un indice. Le choix de l'indice change la conclusion.</div>

<div class="grid grid-cols-3 gap-6 mt-10">
  <div v-click class="card !p-6">
    <span class="i-ph-shopping-cart-duotone text-4xl text-sky-300" />
    <div class="mt-3 text-xl font-semibold">Prix Insee</div>
    <div class="mt-2 text-white/60">La référence officielle : +4,1 % par an depuis 1950. Sans l'achat du logement.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-house-line-duotone text-4xl text-teal-300" />
    <div class="mt-3 text-xl font-semibold">Prix + logement</div>
    <div class="mt-2 text-white/60">L'achat du logement compté pour 18 % du budget, comme le propose la Banque de France.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-wallet-duotone text-4xl text-amber-300" />
    <div class="mt-3 text-xl font-semibold">Salaire moyen</div>
    <div class="mt-2 text-white/60">Les montants rapportés au niveau de vie des actifs de chaque époque.</div>
  </div>
</div>

<!--
Une précision de méthode, importante. Pour comparer une pension de 1975 à une pension de 2026, il faut retirer la hausse des prix. Mais quel indice choisir ?

[click] L'indice officiel de l'Insee : les prix ont augmenté de 4,1 % par an en moyenne depuis 1950. Mais cet indice ne compte pas l'achat du logement, qui pèse lourd pour les jeunes.

[click] Le simulateur propose donc un indice qui ajoute l'achat du logement, pour 18 % du budget, comme le fait la Banque de France pour les propriétaires.

[click] Et un troisième : le salaire moyen, pour comparer au niveau de vie des actifs de chaque époque.

Le bouton en haut à droite de la page recalcule tout avec l'indice choisi. Les conclusions que je vais présenter tiennent avec les trois.
-->

---
glow: right
glowSeed: 47
---

# Ce que rapportent vos cotisations

<div class="text-white/55 text-lg">Salaire médian, né·e en 1977, départ à 64 ans en 2041.</div>

<div class="grid grid-cols-4 gap-5 mt-10 text-center">
  <div class="card !py-6">
    <div class="text-5xl font-bold text-sky-300">+<CountUp :value="1.4" :decimals="1" /> %</div>
    <div class="mt-2 text-sm text-white/60">par an au-dessus des prix, en répartition</div>
  </div>
  <div v-click class="card !py-6">
    <div class="text-5xl font-bold text-amber-300">+<CountUp :value="1.9" :decimals="1" /> %</div>
    <div class="mt-2 text-sm text-white/60">si les mêmes cotisations avaient été placées</div>
  </div>
  <div v-click class="card !py-6">
    <div class="text-5xl font-bold text-teal-300"><CountUp :value="548" /> k€</div>
    <div class="mt-2 text-sm text-white/60">de pensions reçues, pour 353 k€ versés</div>
  </div>
  <div v-click class="card !py-6">
    <div class="text-5xl font-bold text-amber-300"><CountUp :value="583" /> k€</div>
    <div class="mt-2 text-sm text-white/60">de capital à 64 ans, si l'effort avait été placé</div>
  </div>
</div>

<div class="footnote mt-8">Euros constants 2026, prix Insee. Placement « portefeuille 50/50 » : +2,4 % par an net de frais ; rente à 1 %.</div>

<!--
Prenons un exemple concret : le salaire médian, né en 1977, qui partira à 64 ans en 2041.

Ses cotisations lui rapportent l'équivalent d'un placement à 1,4 % par an au-dessus de l'inflation.

[click] Placées dans un portefeuille prudent, moitié actions, moitié obligations, les mêmes cotisations auraient rapporté 1,9 %, rente comprise.

[click] En euros d'aujourd'hui, cette personne aura versé 353 000 euros de cotisations et recevra 548 000 euros de pensions.

[click] Mais si ces cotisations avaient été placées, elle aurait à 64 ans un capital de 583 000 euros, qui continuerait de rapporter, et qu'elle pourrait transmettre.
-->

---
glow: bottom
glowSeed: 51
---

# Un modèle simple, des ordres de grandeur

<div class="grid grid-cols-2 gap-8 mt-10">
  <div v-click class="card !p-6">
    <div class="flex items-center gap-2"><span class="i-ph-check-circle-duotone text-3xl text-emerald-300" /><b class="text-lg">Ce qu'il calcule</b></div>
    <ul class="mt-3 text-white/70 space-y-1">
      <li>Cotisations et droits, année par année</li>
      <li>Règles de chaque génération : âge, trimestres, décote</li>
      <li>Impôt, CSG, réversion, complémentaire</li>
      <li>Placement avec ses aléas de marché</li>
    </ul>
  </div>
  <div v-click class="card !p-6">
    <div class="flex items-center gap-2"><span class="i-ph-info-duotone text-3xl text-sky-300" /><b class="text-lg">Ce qu'il simplifie</b></div>
    <ul class="mt-3 text-white/70 space-y-1">
      <li>Pas de majorations pour enfants</li>
      <li>Pas de carrières longues ni de catégories actives</li>
      <li>Régimes spéciaux et agricoles approchés</li>
      <li>Vos droits réels : <b>info-retraite.fr</b></li>
    </ul>
  </div>
</div>

<!--
Un mot d'honnêteté sur l'outil.

[click] Il calcule, année par année, les cotisations et les droits, avec les règles de chaque génération : l'âge de départ, le nombre de trimestres, la décote, les 25 meilleures années. Il compte l'impôt, la CSG, la réversion, les complémentaires, et pour le placement, il simule les bons et les mauvais marchés.

[click] Mais c'est un modèle pédagogique. Il ne compte pas les majorations pour enfants, ni les carrières longues, et les régimes spéciaux sont approchés. Il donne des ordres de grandeur solides, pas votre pension au centime : pour cela, il y a info-retraite.fr.
-->

---
part: injustices
layout: center
glow: full
glowSeed: 55
---

<div class="flex flex-col items-center text-center">
  <div class="kicker">Troisième partie</div>
  <h1 class="font-cover !text-5xl !mt-3">Les injustices</h1>
  <div class="mt-4 text-xl text-white/70">Toutes les générations n'ont pas eu le même contrat</div>
</div>

<!--
Troisième partie : les injustices. Je vais vous montrer des chiffres, génération par génération, métier par métier. Ils ne sont pas là pour accuser qui que ce soit : personne n'a choisi l'année de sa naissance. Mais ils montrent que le contrat n'a pas été le même pour tous.
-->

---
glow: right
glowSeed: 59
---

# Le rendement de la répartition a fondu

<div class="text-white/55 text-lg">Rendement réel des cotisations, salaire médian, selon l'année de naissance.</div>

<div class="grid grid-cols-4 gap-5 mt-10 text-center">
  <div class="card !py-7">
    <div class="text-5xl font-bold text-amber-300">+<CountUp :value="5.8" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">né·e vers 1930</div>
  </div>
  <div v-click class="card !py-7">
    <div class="text-5xl font-bold text-amber-200">+<CountUp :value="2.8" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">né·e en 1950</div>
  </div>
  <div v-click class="card !py-7">
    <div class="text-5xl font-bold text-sky-300">+<CountUp :value="1.3" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">né·e en 1980</div>
  </div>
  <div v-click class="card !py-7">
    <div class="text-5xl font-bold text-sky-300">+<CountUp :value="1.3" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">né·e en 2000</div>
  </div>
</div>

<div class="footnote mt-8">Par an, au-dessus des prix (Insee), réversion comprise. Simulateur, scénario réaliste après 2026.</div>

<!--
Premier constat : le rendement de la répartition s'est effondré.

Pour une personne née vers 1930, chaque euro cotisé a rapporté l'équivalent de 5,8 % par an au-dessus de l'inflation. C'est un rendement exceptionnel, qu'aucun placement sûr n'a jamais offert.

[click] Née en 1950 : encore 2,8 %.

[click] Née en 1980 : 1,3 %.

[click] Née en 2000 : 1,3 %. Deux fois moins que la génération du baby-boom, quatre fois moins que celle de 1930.

Même travail, même salaire, même effort : un contrat très différent selon l'année de naissance.
-->

---
glow: left
glowSeed: 63
---

# Les « boomers », grands gagnants

<div class="grid grid-cols-[1.1fr_1fr] gap-8 mt-4 items-center">
  <img src="/screens/gen-chart.png" class="shot rounded-xl mx-auto" style="max-height: 390px" alt="Rendement réel selon l'année de naissance" />
  <div class="flex flex-col gap-4">
    <div v-click class="card"><b>Le bleu</b> : la répartition. Le rendement baisse pour chaque génération.</div>
    <div v-click class="card"><b>L'orange</b> : le même effort placé. Stable, autour de 2 %.</div>
    <div v-click class="card"><b>Le croisement</b> : à partir des générations des années 1960, placer aurait rapporté davantage.</div>
  </div>
</div>

<!--
Voici la courbe complète, telle que la montre le simulateur.

[click] En bleu, le rendement de la répartition selon l'année de naissance : il descend génération après génération.

[click] En orange, ce qu'aurait rapporté le même effort placé : il est stable, autour de 2 % par an.

[click] Les deux courbes se croisent pour les générations nées dans les années 1960. Avant, la répartition était une affaire en or. Après, elle rapporte moins qu'un placement prudent.

Les générations nées avant 1960 ont donc tout intérêt au maintien du système tel qu'il est. Les plus jeunes, qui le financent, n'en retireront jamais un tel rendement.
-->

---
glow: top-right
glowSeed: 67
---

# Pour 1 € cotisé, combien reçu ?

<div class="grid grid-cols-3 gap-6 mt-14 text-center">
  <div class="card !py-8">
    <div class="text-6xl font-bold text-amber-300"><CountUp :value="2.33" :decimals="2" /> €</div>
    <div class="mt-2 text-white/60">né·e en 1949, retraité·e depuis 15 ans</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-6xl font-bold text-sky-300"><CountUp :value="1.55" :decimals="2" /> €</div>
    <div class="mt-2 text-white/60">né·e en 1977, à 15 ans de la retraite</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-6xl font-bold text-sky-300"><CountUp :value="1.50" :decimals="2" /> €</div>
    <div class="mt-2 text-white/60">né·e en 1995, en début de carrière</div>
  </div>
</div>

<div class="footnote mt-8">Salaire médian, euros constants 2026 (prix Insee) : pensions reçues jusqu'au décès, divisées par les cotisations versées.</div>

<!--
Autre façon de le dire, plus parlante : pour un euro cotisé, combien d'euros reçus, en euros d'aujourd'hui ?

Pour le salaire médian né en 1949, aujourd'hui retraité depuis quinze ans : 2,33 euros pour un euro versé.

[click] Né en 1977 : 1,55 euro.

[click] Né en 1995 : 1,50 euro.

Les plus jeunes récupèrent encore un peu plus que leur mise, mais beaucoup moins que leurs aînés, et beaucoup moins que ce que leur mise aurait produit placée.
-->

---
glow: bottom-right
glowSeed: 71
---

# À 30 ans, vous et vos parents

<div class="text-white/55 text-lg">Salaire médian : né·e en 1977, à 30 ans en 2007 ; ses parents, nés en 1947, à 30 ans en 1977.</div>

<div class="mt-6 flex flex-col gap-2 text-lg">
  <div v-click class="layer !grid-cols-[2rem_17rem_1fr]"><span class="i-ph-percent-duotone text-amber-300" /><b>Cotisation retraite</b><span class="!text-base">15,5 % du salaire chez les parents, <b class="text-white">26,2 %</b> pour vous</span></div>
  <div v-click class="layer !grid-cols-[2rem_17rem_1fr]"><span class="i-ph-house-line-duotone text-amber-300" /><b>Un logement</b><span class="!text-base">2,6 années de revenu, <b class="text-white">4,3 années</b></span></div>
  <div v-click class="layer !grid-cols-[2rem_17rem_1fr]"><span class="i-ph-users-three-duotone text-amber-300" /><b>Cotisants par retraité</b><span class="!text-base">2,7, puis <b class="text-white">1,9</b></span></div>
  <div v-click class="layer !grid-cols-[2rem_17rem_1fr]"><span class="i-ph-calendar-check-duotone text-amber-300" /><b>Départ au taux plein</b><span class="!text-base">61 ans en 2008, <b class="text-white">64 ans en 2041</b></span></div>
  <div v-click class="layer !grid-cols-[2rem_17rem_1fr]"><span class="i-ph-trend-down-duotone text-amber-300" /><b>Rendement réel</b><span class="!text-base">+3,2 % par an, <b class="text-white">+1,4 %</b></span></div>
</div>

<!--
Mettons face à face une personne et ses parents, au même âge, 30 ans.

[click] La cotisation retraite : 15,5 % du salaire pour les parents en 1977 ; 26,2 % pour leur enfant en 2007. Presque le double.

[click] Se loger : un logement coûtait 2,6 années de revenu d'un ménage ; il en coûte 4,3.

[click] Le nombre de cotisants par retraité : 2,7, puis 1,9.

[click] L'âge du taux plein : les parents sont partis à 61 ans, en 2008 ; l'enfant partira à 64 ans, en 2041.

[click] Et au bout du compte, le rendement réel de toutes ces cotisations : 3,2 % par an pour les parents, 1,4 % pour l'enfant.

Plus de cotisations, un logement plus cher, un départ plus tard, et un rendement deux fois plus faible.
-->

---
glow: left
glowSeed: 75
---

# Moins d'enfants, des retraites plus longues

<div class="grid grid-cols-[1.2fr_1fr] gap-8 mt-4 items-center">
  <img src="/screens/demo.png" class="shot rounded-xl" alt="Pyramide des âges" />
  <div class="flex flex-col gap-4">
    <div v-click class="card"><b>Espérance de vie à 60 ans</b><div class="text-white/60">15,4 ans pour les hommes et 18,4 pour les femmes en 1950 ; <b class="text-white">23,9 et 28,0</b> en 2025.</div></div>
    <div v-click class="card"><b>Les boomers, nombreux</b><div class="text-white/60">Leurs parents ont eu beaucoup d'enfants ; eux en ont eu à peine de quoi se remplacer.</div></div>
  </div>
</div>

<div class="footnote mt-4">Insee : pyramide des âges, espérance de vie à 60 ans (France métropolitaine), descendance finale par génération.</div>

<!--
Pourquoi le rendement baisse-t-il ? D'abord à cause de la démographie. Voici la pyramide des âges.

[click] On vit beaucoup plus longtemps à la retraite. À 60 ans, un homme pouvait espérer vivre encore 15,4 ans en 1950 ; 23,9 ans aujourd'hui. Une femme, 18,4 ans en 1950 ; 28 ans aujourd'hui. C'est une excellente nouvelle, mais c'est huit à dix ans de pension en plus à payer.

[click] Et les générations du baby-boom sont nombreuses, parce que leurs parents ont eu beaucoup d'enfants. Elles-mêmes en ont eu à peine de quoi se remplacer. Résultat : beaucoup de retraités, relativement peu d'actifs pour les financer.
-->

---
glow: top
glowSeed: 79
---

# Les retraités vivent aussi bien que les actifs

<div class="grid grid-cols-[1fr_1.4fr] gap-10 mt-12 items-center">
  <div class="card !py-10 text-center">
    <div class="text-7xl font-bold text-amber-300"><CountUp :value="100.2" :decimals="1" /> %</div>
    <div class="mt-3 text-white/60">niveau de vie moyen des retraités, rapporté à celui de toute la population, en 2023</div>
  </div>
  <div class="flex flex-col gap-4">
    <div v-click class="card">Pour la première fois, les retraités ont en moyenne le même niveau de vie que l'ensemble des Français.</div>
    <div v-click class="card">Les jeunes actifs, eux, paient plus cher leur logement et leurs cotisations.</div>
  </div>
</div>

<div class="footnote mt-6">COR, rapport annuel 2026 : 100,2 % en 2023.</div>

<!--
Un chiffre qui surprend souvent : en 2023, le niveau de vie moyen des retraités est égal à celui de l'ensemble de la population : 100,2 %, selon le Conseil d'orientation des retraites.

[click] C'est un succès historique : les retraités ne sont plus, en moyenne, une population pauvre.

[click] Mais pendant ce temps, les jeunes actifs paient leur logement bien plus cher, et des cotisations bien plus lourdes. Il ne s'agit pas d'opposer les uns aux autres : il s'agit de constater que l'effort n'est plus réparti équitablement.
-->

---
glow: right
glowSeed: 83
---

# Les plus modestes paient pour les plus aisés

<div class="grid grid-cols-2 gap-8 mt-12">
  <div class="card !p-7 text-center">
    <span class="i-ph-student-duotone text-5xl text-sky-300" />
    <div class="mt-3 text-white/60">Un salarié au SMIC né en 1996</div>
    <div class="mt-2 text-6xl font-bold text-sky-300">+<CountUp :value="0.8" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">par an, de ses cotisations</div>
  </div>
  <div v-click class="card !p-7 text-center">
    <span class="i-ph-crown-duotone text-5xl text-amber-300" />
    <div class="mt-3 text-white/60">Un cadre dirigeant né en 1947, parti en 2011</div>
    <div class="mt-2 text-6xl font-bold text-amber-300">+<CountUp :value="2.4" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">par an, de ses cotisations</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">Les cotisations des plus modestes financent aussi les pensions les plus élevées.</div>

<!--
Voici sans doute le chiffre le plus dur.

Un salarié au SMIC, né en 1996, qui commence sa carrière : ses cotisations lui rapporteront 0,8 % par an au-dessus de l'inflation.

[click] Un cadre dirigeant né en 1947, parti à la retraite en 2011 : ses cotisations lui ont rapporté 2,4 % par an.

[click] Or en répartition, ce sont les cotisations de tous les actifs, y compris les plus modestes, qui paient toutes les pensions en cours, y compris les plus élevées. On demande donc aux plus modestes des futurs retraités de payer pour les plus aisés des retraités actuels. Ce n'est pas une dette abstraite : c'est une injustice.
-->

---
glow: bottom-left
glowSeed: 87
---

# Les régimes spéciaux : partir plus tôt, payé par les autres

<div class="grid grid-cols-3 gap-6 mt-12 text-center">
  <div class="card !py-7">
    <div class="text-5xl font-bold text-amber-300"><CountUp :value="56.2" :decimals="1" />–59,8</div>
    <div class="mt-2 text-white/60">ans : âge moyen de départ à la RATP, à la SNCF, aux industries électriques et gazières</div>
  </div>
  <div v-click class="card !py-7">
    <div class="text-5xl font-bold text-sky-300"><CountUp :value="63.5" :decimals="1" /></div>
    <div class="mt-2 text-white/60">ans au régime général, fin 2023</div>
  </div>
  <div v-click class="card !py-7">
    <div class="text-5xl font-bold text-rose-300"><CountUp :value="3.2" :decimals="1" /> Md€</div>
    <div class="mt-2 text-white/60">de subvention de l'État par an à la SNCF, pour 2,0 Md€ de cotisations</div>
  </div>
</div>

<div class="footnote mt-8">Drees, Les retraités et les retraites, édition 2025 (fiche 15) ; COR, fiche régime de la SNCF.</div>

<!--
Les injustices ne sont pas qu'entre générations. Elles sont aussi entre régimes.

Fin 2023, dans les régimes de la RATP, de la SNCF et des industries électriques et gazières, on part en moyenne entre 56,2 et 59,8 ans.

[click] Au régime général, celui des salariés du privé : 63 ans et demi.

[click] Et ces avantages sont payés par les autres : le régime de la SNCF reçoit chaque année 3,2 milliards d'euros de subvention de l'État, pour 2 milliards de cotisations. C'est l'impôt de tous qui comble l'écart.

La loi de 2023 a fermé ces régimes aux nouveaux embauchés, mais les agents en poste y restent : ils verseront des pensions pendant des décennies.
-->

---
glow: right
glowSeed: 91
---

# Les ouvriers vivent moins longtemps que les cadres

<div class="grid grid-cols-3 gap-6 mt-12 text-center">
  <div class="card !py-7">
    <div class="text-6xl font-bold text-amber-300"><CountUp :value="6.4" :decimals="1" /> ans</div>
    <div class="mt-2 text-white/60">d'espérance de vie en moins à 35 ans, ouvriers face aux cadres (hommes)</div>
  </div>
  <div v-click class="card !py-7">
    <div class="text-6xl font-bold text-amber-200"><CountUp :value="3.2" :decimals="1" /> ans</div>
    <div class="mt-2 text-white/60">chez les femmes</div>
  </div>
  <div v-click class="card !py-7">
    <div class="text-6xl font-bold text-rose-300"><CountUp :value="13" /> ans</div>
    <div class="mt-2 text-white/60">entre les 5 % d'hommes les plus aisés et les 5 % les plus modestes</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">La même durée de cotisation pour tous : l'ouvrier touche sa retraite moins longtemps.</div>

<div class="footnote mt-4">Insee Première n° 1584 (2016, mortalité 2009-2013) et n° 1687 (2018, 2012-2016).</div>

<!--
Une autre injustice, plus silencieuse : celle de l'espérance de vie.

À 35 ans, un homme cadre peut espérer vivre encore 49 ans ; un homme ouvrier, 42,6 ans. 6,4 ans d'écart.

[click] Chez les femmes, l'écart est de 3,2 ans.

[click] Et selon le niveau de vie, l'écart atteint 13 ans entre les 5 % d'hommes les plus aisés et les 5 % les plus modestes.

[click] Pourtant, la loi demande la même durée de cotisation à tous. L'ouvrier touche donc sa retraite moins longtemps que le cadre, et ses cotisations financent en partie la retraite plus longue du cadre.
-->

---
glow: top-left
glowSeed: 95
---

# Le statu quo n'est pas une solution

<div class="grid grid-cols-2 gap-8 mt-10">
  <div v-click class="card !p-6">
    <span class="i-ph-chart-line-down-duotone text-4xl text-rose-300" />
    <div class="mt-3 text-xl font-semibold">Il n'est pas financé</div>
    <div class="mt-2 text-white/65">Il manque <b class="text-white">98 Md€</b> en 2070, 2,4 % du PIB, selon le COR. Ce déficit s'accumule en dette.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-mask-sad-duotone text-4xl text-amber-300" />
    <div class="mt-3 text-xl font-semibold">Il cache la dette du passé</div>
    <div class="mt-2 text-white/65">Les pensions promises sans épargne en face sont payées par les jeunes, sous forme d'un rendement plus faible.</div>
  </div>
</div>

<!--
On entend souvent : ne touchons à rien, le système tient. C'est faux, pour deux raisons.

[click] D'abord, il n'est pas financé : selon le COR, il manquera 98 milliards d'euros en 2070, soit 2,4 % du PIB, et ce déficit s'accumule en dette, année après année.

[click] Ensuite, et c'est plus grave, il cache une dette : les pensions promises par les choix passés, sans aucune épargne en face. Le statu quo ne les paie pas : il les fait payer aux jeunes, sous forme d'un rendement plus faible, que personne ne voit sur sa fiche de paie.
-->

---
glow: right
glowSeed: 99
---

# Pour les jeunes, un capital qui ne reviendra jamais

<div class="text-white/55 text-lg">Salaire médian, né·e en 1995, qui commence sa carrière, dans le statu quo.</div>

<div class="grid grid-cols-2 gap-8 mt-10 text-center">
  <div class="card !py-8">
    <div class="text-6xl font-bold text-sky-300"><CountUp :value="600" /> k€</div>
    <div class="mt-2 text-white/60">de pensions reçues, toute la retraite</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-6xl font-bold text-amber-300"><CountUp :value="663" /> k€</div>
    <div class="mt-2 text-white/60">de capital à son départ, si les mêmes cotisations avaient été placées</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-lg text-white/80">Ses aînés nés en 1950 ont obtenu +2,8 % par an, plus qu'un placement. Rien ne reviendra à ses héritiers.</div>

<div class="footnote mt-4">Euros constants 2026. Rendement : +1,3 % par an en répartition, +1,9 % placé.</div>

<!--
Prenons maintenant un jeune, salaire médian, né en 1995, qui commence sa carrière. Si rien ne change, il recevra 600 000 euros de pensions sur toute sa retraite, en euros d'aujourd'hui.

[click] Mais si ses cotisations avaient été placées, il aurait à son départ un capital de 663 000 euros. La répartition ne lui rendra jamais ce capital. Et à son décès, rien n'en reviendra à ses héritiers.

[click] Ses aînés nés en 1950, eux, ont obtenu 2,8 % par an : plus qu'un placement. Ces rendements-là sont payés par les cotisations des plus jeunes.
-->

---
glow: bottom
glowSeed: 103
---

# Rendre justice coûterait 24 % du PIB, chaque année

<div class="mt-8 flex flex-col gap-3 text-lg">
  <div class="grid grid-cols-[13rem_1fr_5rem] items-center gap-4"><span>Statu quo</span><div class="h-5 rounded-r bg-white/45" style="width: 5.7%" /><b class="text-right">1,4 %</b></div>
  <div class="grid grid-cols-[13rem_1fr_5rem] items-center gap-4"><span>La proposition</span><div class="h-5 rounded-r bg-rose-400" style="width: 18%" /><b class="text-right">4,4 %</b></div>
  <div v-click class="grid grid-cols-[13rem_1fr_5rem] items-center gap-4"><span>Rendre justice <span class="text-white/50 text-sm">(jamais versé)</span></span><div class="h-5 rounded-r hatch" style="width: 100%" /><b class="text-right">24,4 %</b></div>
</div>

<div v-click class="mt-10 text-center text-xl text-white/80">Donner aux jeunes le rendement de leurs parents coûterait <b class="text-white">six fois</b> la proposition. Personne ne le paiera.</div>

<div class="footnote mt-4">Coût moyen en % du PIB chaque année, de 2027 à 2100 : déficit du statu quo, plus la transition ou la compensation. Simulateur, onglet Système mixte.</div>

<!--
Alors, combien coûterait la justice ? Le simulateur le calcule : c'est ce que j'appelle la compensation d'équité. C'est ce qu'il faudrait verser aux générations qui partent à partir de 2027 pour que leurs cotisations leur rapportent autant qu'à leurs parents.

En moyenne chaque année, de 2027 à 2100 : le statu quo coûte 1,4 % du PIB, pour combler son déficit. La proposition que je vais vous présenter coûte 4,4 %, transition comprise.

[click] Rendre justice coûterait 24,4 % du PIB, chaque année.

[click] Six fois la proposition. Cette compensation ne sera jamais versée : personne ne peut la payer. Mais elle mesure l'ampleur de ce que l'on doit aux jeunes, et elle montre que la transition, à côté, est raisonnable.
-->

---
glow: left
glowSeed: 107
---

# Une injustice, pas seulement une dette

<div class="mt-10 flex flex-col gap-4 text-xl">
  <div v-click class="card"><span class="i-ph-scales-duotone text-amber-300 mr-3" />On a donné trop à certaines générations, et pas assez à d'autres.</div>
  <div v-click class="card"><span class="i-ph-hand-coins-duotone text-amber-300 mr-3" />On demande encore aux plus modestes des futurs retraités de payer pour les plus aisés des retraités actuels.</div>
  <div v-click class="card"><span class="i-ph-hourglass-medium-duotone text-amber-300 mr-3" />Chaque année d'attente alourdit la facture des plus jeunes.</div>
</div>

<!--
Je résume cette partie.

[click] On a donné trop à certaines générations, et pas assez à d'autres.

[click] Et on demande encore aux plus modestes des futurs retraités de payer pour les plus aisés des retraités actuels. Ce n'est pas une dette implicite que personne ne serait tenu de payer : c'est une injustice, et ce sont les jeunes qui la paient, chaque mois.

[click] Chaque année d'attente alourdit leur facture. Il faut donc agir maintenant. Voici comment.
-->

---
part: solution
layout: center
glow: full
glowSeed: 111
---

<div class="flex flex-col items-center text-center">
  <div class="kicker">Quatrième partie · la solution</div>
  <h1 class="font-cover !text-5xl !mt-3">Basculer vers un système mixte</h1>
  <div class="mt-4 text-xl text-white/70">Génération par génération, sans léser personne</div>
</div>

<!--
Quatrième partie, la plus importante : la solution. Basculer vers un système mixte, mi-répartition, mi-capitalisation, génération par génération, sans retirer à personne les droits qu'il a acquis.
-->

---
glow: right
glowSeed: 115
---

# Le principe

<div class="mt-10 card !p-6">
  <div class="flex h-14 rounded-xl overflow-hidden text-lg font-bold">
    <div class="flex items-center justify-center bg-amber-500/80" style="width: 66%">66 % placés sur un compte à son nom</div>
    <div class="flex items-center justify-center bg-[#6B8AF2]/80" style="width: 34%">34 % en répartition</div>
  </div>
  <div class="mt-3 text-white/60 text-center">À terme, la cotisation retraite de chaque actif</div>
</div>

<div class="grid grid-cols-2 gap-6 mt-8">
  <div v-click class="card"><b>La capitalisation</b> ne dépend pas du nombre de cotisants : elle protège les générations futures.</div>
  <div v-click class="card"><b>La répartition</b> garde la solidarité entre générations : pensions minimales, réversion, accidents de la vie.</div>
</div>

<!--
Le principe est simple. À terme, la cotisation retraite de chaque actif est partagée en deux : 66 % placés sur un compte de retraite à son nom ; 34 % qui restent en répartition et paient les pensions en cours.

C'est l'équilibre que la Suisse a choisi depuis 1985.

[click] La part capitalisée ne dépend plus du nombre de cotisants par retraité : elle protège les générations futures du choc démographique.

[click] La part en répartition garde ce que la répartition fait de mieux : la solidarité. Les pensions minimales, la réversion, les accidents de la vie.

Toute la difficulté est la transition : comment y aller sans faire payer deux fois une génération.
-->

---
glow: left
glowSeed: 119
---

# Des tranches qui glissent avec les générations

<div class="grid grid-cols-3 gap-6 mt-10">
  <div v-click class="card !p-6">
    <span class="i-ph-users-four-duotone text-4xl text-emerald-300" />
    <div class="mt-3 text-lg font-semibold">7 tranches de 6 ans</div>
    <div class="mt-2 text-white/60">La carrière, de 22 à 63 ans, découpée selon l'âge au début de la transition.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-lock-key-duotone text-4xl text-emerald-300" />
    <div class="mt-3 text-lg font-semibold">Une part pour la vie</div>
    <div class="mt-2 text-white/60">Chaque génération garde toute sa carrière la part de sa tranche : 0 % près de la retraite, 66 % pour les plus jeunes.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-arrow-fat-lines-up-duotone text-4xl text-emerald-300" />
    <div class="mt-3 text-lg font-semibold">Les nouveaux à 66 %</div>
    <div class="mt-2 text-white/60">Chaque nouvel entrant prend la part des plus jeunes ; la part placée monte d'elle-même.</div>
  </div>
</div>

<!--
La clé de la transition, ce sont des tranches glissantes.

[click] On découpe la carrière, de 22 à 63 ans, en sept tranches de six ans, selon l'âge de chacun au moment où la transition commence.

[click] Chaque génération garde, pendant toute sa carrière, la part de sa tranche. Celui qui est à quelques années de la retraite ne place rien : sa retraite reste entièrement en répartition, comme prévu. Le plus jeune place 66 %.

[click] Et chaque nouvel entrant sur le marché du travail prend la part des plus jeunes, 66 %. La part placée de l'ensemble monte ainsi d'elle-même, génération après génération, sans à-coup.
-->

---
glow: top
glowSeed: 123
---

# Chaque génération garde sa part

<SlidingBands class="mt-2" />

<!--
Voici comment cela se passe, concrètement. Chaque ligne est une génération, chaque colonne une année, tous les six ans.

En haut, les 58-63 ans de 2027 : ils ne placent rien, et partent à la retraite dans les années qui suivent. Les 52-57 ans placent 2 %, les 46-51 ans 7 %, et ainsi de suite jusqu'aux 22-27 ans, qui placent 66 %.

Lisez une ligne : la part ne change jamais. Personne ne voit ses règles changer en cours de route.

En jaune, les nouveaux entrants : 66 %, toujours.

Et en bas, la part placée de toutes les cotisations : 19 % en 2027, 49 % en 2045, et 66 % à partir de 2063, quand toutes les générations de la transition sont parties. Les jeunes pèsent moins qu'on ne le croit, parce qu'ils sont moins nombreux et moins payés : c'est pour cela qu'on démarre à 19 %, pas à 66.
-->

---
glow: bottom-right
glowSeed: 127
---

# En courbe, pour ménager ceux qui partent bientôt

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="card !p-6">
    <div class="kicker">La proposition : en courbe (x²)</div>
    <div class="mt-3 text-2xl font-bold text-emerald-300 whitespace-nowrap">66 · 46 · 29 · 17 · 7 · 2 · 0 %</div>
    <div v-click class="mt-4 flex justify-between text-white/70"><span>Part placée en 2027</span><b class="text-white">19 %</b></div>
    <div v-click class="flex justify-between text-white/70"><span>Coût de la transition en 2030</span><b class="text-white">69 Md€</b></div>
  </div>
  <div class="card !p-6 opacity-80">
    <div class="kicker">En ligne droite</div>
    <div class="mt-3 text-2xl font-bold text-white/70 whitespace-nowrap">66 · 55 · 44 · 33 · 22 · 11 · 0 %</div>
    <div v-click="1" class="mt-4 flex justify-between text-white/60"><span>Part placée en 2027</span><b>30 %</b></div>
    <div v-click="2" class="flex justify-between text-white/60"><span>Coût de la transition en 2030</span><b>115 Md€</b></div>
  </div>
</div>

<div v-click class="mt-8 text-center text-lg text-white/80">Le même but, 66 % pour tous ; un départ plus doux, et des premiers gagnants dès les départs de 2040.</div>

<!--
Pourquoi une courbe ? Les parts suivent une courbe au carré : 66, 46, 29, 17, 7, 2 et 0 %. Comparez avec une ligne droite : 66, 55, 44, 33, 22, 11, 0.

[click] Avec la courbe, la part placée de toutes les cotisations n'est que de 19 % en 2027, contre 30 % en ligne droite.

[click] Et le coût de la transition en 2030 tombe à 69 milliards, contre 115.

[click] Le but est le même, 66 % pour tous à terme. Mais le départ est plus doux : ceux qui sont proches de la retraite placent très peu, et le besoin de financement des premières années est presque divisé par deux. En contrepartie, les premiers gagnants arrivent un peu plus tard : les départs de 2040, au lieu de 2034.
-->

---
glow: left
glowSeed: 131
---

# Les droits de chacun sont respectés

<div class="grid grid-cols-2 gap-8 mt-10">
  <div v-click class="card !p-6">
    <div class="kicker">Départ en 2027</div>
    <div class="mt-3 text-5xl font-bold text-sky-300">100 %</div>
    <div class="mt-2 text-white/60">de la pension par répartition : rien n'a été placé.</div>
  </div>
  <div v-click class="card !p-6">
    <div class="kicker">Départ en 2045</div>
    <div class="mt-3 text-5xl font-bold text-sky-300">97 % <span class="text-3xl text-amber-300">+ rente</span></div>
    <div class="mt-2 text-white/60">7 % placés pendant 18 ans : la pension par répartition, plus la rente de son épargne.</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">Le manque de cotisations est <b class="text-white">emprunté</b>, jamais retiré des droits acquis.</div>

<!--
Un principe non négociable : les droits de chacun sont respectés.

[click] Quelqu'un qui part en 2027 n'a rien placé : il touche 100 % de sa pension par répartition, exactement comme prévu.

[click] Quelqu'un qui part en 2045 a placé 7 % pendant ses 18 dernières années : il garde 97 % de sa pension par répartition, et touche en plus la rente de son épargne.

[click] Pendant la transition, il manque des cotisations dans les caisses, puisqu'une partie est placée. Ce manque est emprunté. Il n'est jamais retiré des droits acquis. Sans emprunt, il faudrait baisser toutes les pensions de 13 % dès 2027, y compris celles de ceux qui n'ont rien placé : ce serait leur faire payer deux fois.
-->

---
glow: right
glowSeed: 135
---

# L'épargne prêtée à l'État

<div class="grid grid-cols-[1fr_1.2fr] gap-8 mt-10 items-center">
  <div class="card !py-8 text-center">
    <div class="text-6xl font-bold text-emerald-300"><CountUp :value="3.4" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">par an : le taux de l'emprunt d'État à 10 ans (OAT, moyenne 2025), soit <b class="text-white">+1,6 %</b> au-dessus des prix</div>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card">L'épargne des comptes de retraite est <b>prêtée à l'État</b>, qui s'en sert pour payer les pensions pendant la transition.</div>
    <div v-click class="card">Pas de risque de marché : le rendement est celui de la dette publique.</div>
    <div v-click class="card">Comme le Livret A finance le logement social : les Français financent leur propre transition.</div>
  </div>
</div>

<!--
Où va l'épargne ? C'est le point central de la proposition.

L'épargne placée sur les comptes de retraite est rémunérée au taux de l'emprunt d'État à dix ans : 3,4 % par an en moyenne en 2025, soit 1,6 % au-dessus de l'inflation.

[click] Elle est prêtée à l'État, qui s'en sert pour payer les pensions en cours pendant la transition. L'argent qui manque dans les caisses de répartition, ce sont les épargnants eux-mêmes qui le prêtent.

[click] Pas de risque de marché : le rendement est celui de la dette publique, sans les krachs boursiers.

[click] C'est le même mécanisme que le Livret A, qui finance le logement social par la Caisse des dépôts. C'est un pari de confiance : les Français ont confiance en leur propre économie.
-->

---
glow: top-left
glowSeed: 139
---

# La France finance sa propre transition

<div class="grid grid-cols-[1.1fr_1fr] gap-8 mt-4 items-center">
  <img src="/screens/mix-fin.png" class="shot rounded-xl" alt="Épargne des Français et dette de transition" />
  <div class="flex flex-col gap-4">
    <div class="card !py-6 text-center">
      <div class="text-5xl font-bold"><span class="text-rose-300">132 %</span> <span class="text-white/70">&lt;</span> <span class="text-amber-300">168 %</span></div>
      <div class="mt-2 text-white/60">du PIB en 2052 : dette de transition &lt; épargne des Français</div>
    </div>
    <div v-click class="card">L'épargne couvre la dette de transition <b>jusqu'en 2100</b>.</div>
    <div v-click class="card"><b>74 Md€</b> d'intérêts versés aux épargnants français en 2052, au lieu de prêteurs étrangers.</div>
  </div>
</div>

<!--
Voici le graphique qui le montre. En orange, l'épargne retraite des Français ; en rouge, la dette de transition, celle que l'État contracte pour payer les pensions pendant que les cotisations partent vers l'épargne ; en gris, la dette que le statu quo accumule de toute façon.

En 2052, la dette de transition atteint 132 % du PIB. Mais l'épargne des Français atteint 168 % : elle est plus grande que la dette qu'elle finance.

[click] Et cela reste vrai jusqu'en 2100 : l'épargne couvre toujours la dette de transition. 

[click] En 2052, ce sont 74 milliards d'euros d'intérêts qui sont versés à des épargnants français, au lieu de prêteurs étrangers. La dette existe, elle est due, mais elle est détenue par ceux qui la financent : les futurs retraités.
-->

---
glow: bottom
glowSeed: 143
---

# Un effort partagé, retraités comme actifs

<div class="grid grid-cols-3 gap-6 mt-10 text-center">
  <div v-click class="card !py-7">
    <span class="i-ph-armchair-duotone text-4xl text-sky-300" />
    <div class="mt-2 text-5xl font-bold text-sky-300"><CountUp :value="24" /> mois</div>
    <div class="mt-2 text-white/60">de gel des pensions en cours : −3,5 % de pouvoir d'achat, <b class="text-white">139 Md€</b> sur 15 ans</div>
  </div>
  <div v-click class="card !py-7">
    <span class="i-ph-briefcase-duotone text-4xl text-teal-300" />
    <div class="mt-2 text-5xl font-bold text-teal-300">+<CountUp :value="1.5" :decimals="1" /> pt</div>
    <div class="mt-2 text-white/60">de cotisation pendant 25 ans, actifs et employeurs : <b class="text-white">359 Md€</b> sur 15 ans</div>
  </div>
  <div v-click class="card !py-7">
    <span class="i-ph-bank-duotone text-4xl text-emerald-300" />
    <div class="mt-2 text-5xl font-bold text-emerald-300"><CountUp :value="24" /> %</div>
    <div class="mt-2 text-white/60">du besoin de financement des 15 premières années ; l'emprunt fait le reste</div>
  </div>
</div>

<!--
La transition a un coût. Qui le paie ? Tout le monde, un peu.

[click] Les retraités actuels : leurs pensions sont gelées pendant 24 mois. Avec l'inflation, c'est 3,5 % de pouvoir d'achat en moins, une fois pour toutes. Cela représente 139 milliards d'euros sur quinze ans.

[click] Les actifs et leurs employeurs : 1,5 point de cotisation en plus, pendant 25 ans. 359 milliards sur quinze ans.

[click] Ensemble, cet effort couvre 24 % du besoin de financement des quinze premières années. Le reste est emprunté, auprès des épargnants eux-mêmes.

Personne ne porte tout. Chacun porte une part.
-->

---
glow: right
glowSeed: 147
---

# La dette des choix passés, absorbée ensemble

<div class="grid grid-cols-2 gap-8 mt-10">
  <div class="card !py-8 text-center">
    <div class="text-6xl font-bold text-rose-300"><CountUp :value="69" /> Md€</div>
    <div class="mt-2 text-white/60">de plus que le statu quo en 2030</div>
    <div class="mt-4 text-4xl font-bold text-rose-200"><CountUp :value="274" /> Md€</div>
    <div class="mt-1 text-white/60">en 2052</div>
  </div>
  <div class="flex flex-col gap-4 justify-center">
    <div v-click class="card">Ce n'est pas une dépense nouvelle : ce sont les pensions promises <b>sans épargne en face</b>.</div>
    <div v-click class="card">Le statu quo ne les paie pas, il les cache : les jeunes les paient par un rendement plus faible.</div>
    <div v-click class="card">Retraités comme actifs, <b>nous devons l'absorber tous ensemble</b>.</div>
  </div>
</div>

<!--
Un mot sur le coût de la transition, car c'est l'objection la plus fréquente. La transition coûte 69 milliards d'euros de plus que le statu quo en 2030, et 274 milliards en 2052.

[click] Mais ce n'est pas une dépense nouvelle. Ce sont les pensions promises par les choix passés, sans aucune épargne en face.

[click] Le statu quo ne les paie pas : il les cache. Ce sont les jeunes qui les paient, par un rendement deux fois plus faible que leurs aînés.

[click] La transition met cette dette sur la table, au grand jour. Et c'est une dette des choix passés : retraités comme actifs, nous devons l'absorber tous ensemble.
-->

---
glow: top-right
glowSeed: 151
---

# Qui gagne, qui perd

<img src="/screens/mix-gen.png" class="shot rounded-xl mt-4 mx-auto" style="max-height: 300px" alt="Gains et pertes selon la génération" />

<div class="grid grid-cols-2 gap-6 mt-6">
  <div v-click class="card"><b class="text-rose-300">Perdent un peu</b> : les retraités actuels, jusqu'à −3 % sur le reste de leur retraite (le gel).</div>
  <div v-click class="card"><b class="text-emerald-300">Gagnent</b> : tous les départs à partir de 2040, jusqu'à <b>+44 %</b> de pensions sur toute la retraite.</div>
</div>

<!--
Le bilan, génération par génération : ce graphique compare les pensions reçues sur toute la retraite, avec le système mixte, à celles du statu quo.

[click] En rouge, à gauche : les retraités actuels perdent un peu, jusqu'à 3 % de ce qui leur reste à recevoir. C'est le gel de 24 mois.

[click] En vert : toutes les générations qui partent à partir de 2040 gagnent, et le gain monte jusqu'à 44 % de pensions en plus sur toute la retraite pour celles qui ont fait toute leur carrière dans le nouveau système.

Entre les deux, les départs de 2027 à 2039 sont à l'équilibre : ils ne perdent rien.
-->

---
glow: left
glowSeed: 155
---

# Une première pension plus élevée

<img src="/screens/mix-new.png" class="shot rounded-xl mt-2 mx-auto" style="max-height: 285px" alt="Première pension selon l'année de départ" />

<div class="grid grid-cols-2 gap-6 mt-5">
  <div v-click class="card text-center"><div class="text-4xl font-bold text-emerald-300">2 365 €</div><div class="text-white/60">par mois, nouveau retraité de 2060 (salaire moyen)</div></div>
  <div v-click class="card text-center"><div class="text-4xl font-bold text-white/70">1 933 €</div><div class="text-white/60">dans le statu quo : <b class="text-white">+22 %</b></div></div>
</div>

<!--
Autre angle : la première pension d'un nouveau retraité, au salaire moyen, selon son année de départ. En bleu, la part répartition ; en orange, la rente de l'épargne ; la ligne blanche, c'est le statu quo.

Les premières années, presque tout est en répartition, et la pension est égale à celle du statu quo. Puis la rente de l'épargne grandit.

[click] Un nouveau retraité de 2060 touchera 2 365 euros brut par mois, en euros d'aujourd'hui.

[click] Contre 1 933 euros dans le statu quo : 22 % de plus. Et l'écart continue de croître pour les générations suivantes.
-->

---
glow: bottom-left
glowSeed: 159
---

# Comparer les scénarios

<div class="mt-6 text-base">
  <div class="grid grid-cols-[13rem_repeat(4,1fr)] gap-x-4 gap-y-2 items-center">
    <span />
    <b class="text-white/60 text-sm">Financement en plus, 2027–2052</b><b class="text-white/60 text-sm">Dette / épargne en 2052</b><b class="text-white/60 text-sm">Gain, départ 2070</b><b class="text-white/60 text-sm">Gagnants dès</b>
    <b class="text-emerald-300">La proposition (courbe)</b><span>154 Md€/an</span><span><b>132 % &lt; 168 %</b></span><span><b>+44 %</b></span><span>2040</span>
    <span v-click>En ligne droite</span><span v-click="1">183 Md€/an</span><span v-click="1">159 % &lt; 196 %</span><span v-click="1">+44 %</span><span v-click="1">2034</span>
    <span v-click>En 3 tranches</span><span v-click="2">191 Md€/an</span><span v-click="2">167 % &lt; 201 %</span><span v-click="2">+44 %</span><span v-click="2">2042</span>
    <span v-click>Plus prudent (33 %)</span><span v-click="3">77 Md€/an</span><span v-click="3">67 % &lt; 99 %</span><span v-click="3">+22 %</span><span v-click="3">2037</span>
  </div>
</div>

<div class="footnote mt-8">Mêmes hypothèses pour tous : épargne prêtée à l'État, gel de 24 mois, +1,5 point pendant 25 ans, scénario réaliste.</div>

<!--
Le simulateur compare plusieurs façons de faire, avec les mêmes hypothèses.

La proposition, en courbe : 154 milliards par an de financement supplémentaire en moyenne jusqu'en 2052, une dette de transition toujours inférieure à l'épargne, 44 % de gain pour un départ en 2070, des gagnants dès 2040.

[click] En ligne droite : plus cher au début, des gagnants un peu plus tôt, en 2034.

[click] En trois grandes tranches de quatorze ans : encore plus cher, des gagnants plus tard.

[click] Et une version prudente, qui ne vise que 33 % de capitalisation : moitié moins chère, mais un gain moitié moindre.

Dans tous les cas, la dette de transition reste inférieure à l'épargne des Français. La proposition est le meilleur compromis entre le coût de départ et le gain final.
-->

---
glow: top
glowSeed: 163
---

# D'autres pays l'ont fait

<div class="grid grid-cols-2 gap-8 mt-12">
  <div v-click class="card !p-7">
    <div class="flex items-center gap-3"><span class="i-ph-mountains-duotone text-5xl text-rose-300" /><span class="text-2xl font-bold">Suisse, depuis 1985</span></div>
    <div class="mt-4 text-white/70">Trois piliers : l'AVS en répartition, la prévoyance professionnelle obligatoire en capitalisation, l'épargne individuelle.</div>
  </div>
  <div v-click class="card !p-7">
    <div class="flex items-center gap-3"><span class="i-ph-tree-evergreen-duotone text-5xl text-sky-300" /><span class="text-2xl font-bold">Suède, depuis 1999</span></div>
    <div class="mt-4 text-white/70">Sur 18,5 % de cotisation, 2,5 points sont placés sur des comptes individuels ; le reste en répartition.</div>
  </div>
</div>

<!--
Ce n'est pas une utopie : d'autres pays l'ont fait.

[click] La Suisse, depuis 1985 : la retraite repose sur trois piliers. L'AVS, en répartition, pour la solidarité ; la prévoyance professionnelle, obligatoire et en capitalisation ; et l'épargne individuelle.

[click] La Suède, depuis 1999 : sur 18,5 % de cotisation retraite, 2,5 points sont placés sur des comptes individuels, et le reste reste en répartition.

Ces pays ont fait la transition. Nous pouvons la faire, avec notre propre méthode : par générations, et en prêtant l'épargne à l'État.
-->

---
glow: right
glowSeed: 167
---

# Les conditions de la réussite

<div class="mt-8 flex flex-col gap-3">
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-percent-duotone text-emerald-300" /><b>Le taux de la dette</b><span>plus il dépasse la croissance, plus la transition coûte ; il rapporte d'autant aux épargnants</span></div>
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-lock-key-duotone text-emerald-300" /><b>L'épargne sanctuarisée</b><span>un compte au nom de chacun, que l'État ne peut pas reprendre</span></div>
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-shield-check-duotone text-emerald-300" /><b>Les droits garantis</b><span>la pension par répartition suit la part restée en répartition, rien de moins</span></div>
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-chart-bar-duotone text-emerald-300" /><b>Des ordres de grandeur</b><span>un modèle d'ensemble, pas une prévision : à affiner par le COR</span></div>
</div>

<!--
Pour réussir, quatre conditions.

[click] Le taux de la dette. Plus il dépasse la croissance de l'économie, plus la transition coûte à l'État ; mais plus elle rapporte aux épargnants. C'est un équilibre à surveiller.

[click] L'épargne doit être sanctuarisée : un compte au nom de chacun, que l'État ne peut pas reprendre, même s'il en est l'emprunteur.

[click] Les droits doivent être garantis par la loi : la pension par répartition de chacun suit la part de sa carrière restée en répartition, rien de moins.

[click] Et l'honnêteté : ce sont des ordres de grandeur, issus d'un modèle d'ensemble. Le Conseil d'orientation des retraites a les moyens de les affiner. L'outil est ouvert, chacun peut vérifier.
-->

---
part: regles
layout: center
glow: full
glowSeed: 171
---

<div class="flex flex-col items-center text-center">
  <div class="kicker">Cinquième partie</div>
  <h1 class="font-cover !text-5xl !mt-3">Des règles justes pour tous</h1>
  <div class="mt-4 text-xl text-white/70">Les mêmes règles, ajustées seulement à ce que personne ne choisit</div>
</div>

<!--
Cinquième partie. Le système mixte répare l'injustice entre générations. Mais il en reste d'autres : entre régimes, entre métiers, face à la maladie. Le principe de ces propositions : les mêmes règles pour tous, ajustées seulement à ce que personne ne choisit. Son année de naissance, l'espérance de vie de son métier, sa santé.
-->

---
glow: left
glowSeed: 175
---

# Un seul régime pour tous

<div class="grid grid-cols-3 gap-6 mt-10">
  <div v-click class="card !p-6">
    <span class="i-ph-buildings-duotone text-4xl text-violet-300" />
    <div class="mt-3 text-lg font-semibold">Une caisse unique</div>
    <div class="mt-2 text-white/60">Les mêmes cotisations et le même calcul pour tous : privé, fonctionnaires, indépendants.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-sliders-duotone text-4xl text-violet-300" />
    <div class="mt-3 text-lg font-semibold">Une fin progressive</div>
    <div class="mt-2 text-white/60">Les régimes spéciaux, trop favorisés, s'éteignent par tranches d'âge glissantes.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-seal-check-duotone text-4xl text-violet-300" />
    <div class="mt-3 text-lg font-semibold">Les droits gardés</div>
    <div class="mt-2 text-white/60">Chaque trimestre acquis dans un régime reste acquis.</div>
  </div>
</div>

<!--
Première règle : un seul régime pour tous.

[click] Une caisse unique, avec les mêmes cotisations et le même calcul pour tous : salariés du privé, fonctionnaires, indépendants, professions libérales.

[click] Les régimes spéciaux sont trop favorisés : leurs avantages sont payés par tous les autres. Ils doivent disparaître progressivement, avec la même méthode que le système mixte : par tranches d'âge glissantes. Les plus proches de la retraite gardent leurs règles ; les plus jeunes passent aux règles communes pour le reste de leur carrière.

[click] Et chaque trimestre acquis reste acquis. On ne retire rien à personne : on arrête d'ajouter des inégalités.
-->

---
glow: right
glowSeed: 179
---

# Partir selon l'espérance de vie de son métier

<div class="text-white/55 text-lg">Quatre trimestres de moins à cotiser par année d'espérance de vie en moins, quatre de plus par année en plus.</div>

<div class="mt-6 grid grid-cols-[1fr_auto_auto] gap-x-10 gap-y-2 text-lg w-fit mx-auto">
  <b class="text-white/60 text-sm">Catégorie sociale</b><b class="text-white/60 text-sm text-right">Trimestres pour le taux plein</b><b class="text-white/60 text-sm text-right">Départ</b>
  <span>Ouvriers</span><b class="text-right text-emerald-300">162</b><span class="text-right">2 ans 6 mois plus tôt</span>
  <span>Employés</span><b class="text-right text-emerald-300">169</b><span class="text-right">9 mois plus tôt</span>
  <span>Agriculteurs, artisans, commerçants</span><b class="text-right">172</b><span class="text-right">comme aujourd'hui</span>
  <span>Professions intermédiaires</span><b class="text-right text-amber-300">175</b><span class="text-right">9 mois plus tard</span>
  <span>Cadres</span><b class="text-right text-amber-300">181</b><span class="text-right">2 ans 3 mois plus tard</span>
</div>

<div class="footnote mt-6">Ordre de grandeur : espérance de vie à 35 ans par catégorie (Insee, 2009-2013), moyenne femmes-hommes ; la loi la mesurerait métier par métier.</div>

<!--
Deuxième règle : partir selon l'espérance de vie de son métier.

Le principe : pour chaque année d'espérance de vie en moins que la moyenne, quatre trimestres de moins à cotiser pour le taux plein ; pour chaque année en plus, quatre trimestres de plus. Le but : la même durée de retraite espérée pour tous, au lieu de la même durée de cotisation.

Ce que cela donnerait, par grande catégorie sociale : un ouvrier cotiserait 162 trimestres et partirait deux ans et demi plus tôt. Un cadre cotiserait 181 trimestres, et partirait un peu plus de deux ans plus tard.

La mesure serait faite par l'Insee, métier par métier, la même pour les femmes et les hommes, et chacun cumulerait ses trimestres au prorata des années passées dans chaque métier.
-->

---
glow: bottom
glowSeed: 183
---

# Une maladie grave ouvre le droit de partir plus tôt

<div class="grid grid-cols-2 gap-8 mt-10">
  <div v-click class="card !p-6">
    <div class="kicker">Aujourd'hui</div>
    <ul class="mt-3 text-white/70 space-y-2">
      <li>Inaptitude : taux plein, mais <b class="text-white">pas avant 62 ans</b></li>
      <li>Handicap : dès 55 ans, avec au moins 50 % d'incapacité</li>
      <li>Incapacité : seulement après un accident du travail ou une maladie professionnelle</li>
    </ul>
  </div>
  <div v-click class="card !p-6" style="border-color: rgb(167 139 250 / 55%)">
    <div class="kicker">Proposé</div>
    <ul class="mt-3 text-white/70 space-y-2">
      <li>Une maladie grave qui réduit l'espérance de vie ouvre le droit au <b class="text-white">taux plein</b>, quelle que soit son origine</li>
      <li>Quatre trimestres de moins par année de vie perdue</li>
      <li>Un droit acquis, qui n'est pas repris</li>
    </ul>
  </div>
</div>

<!--
Troisième règle : la maladie grave.

[click] Aujourd'hui, les dispositifs sont étroits. L'inaptitude au travail donne le taux plein, mais pas avant 62 ans. Le handicap permet de partir dès 55 ans, avec au moins 50 % d'incapacité et sous conditions de durée. L'incapacité permanente, seulement après un accident du travail ou une maladie professionnelle. Une personne atteinte d'un cancer ou d'une insuffisance grave cotise souvent toute sa carrière pour une retraite qu'elle touchera peu, ou pas.

[click] Proposé : une maladie grave reconnue, qui réduit l'espérance de vie, ouvre droit à un départ anticipé au taux plein, quelle que soit son origine. Avec le même calcul que pour les métiers : quatre trimestres de moins par année d'espérance de vie perdue, estimée par une commission médicale. Et c'est un droit acquis : il n'est pas repris si la santé s'améliore.
-->

---
part: fin
glow: top-left
glowSeed: 187
---

# Ce qu'il faut retenir

<div class="mt-8 flex flex-col gap-3 text-lg">
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-warning-duotone text-amber-300" /><b>Le statu quo est injuste</b><span>+2,8 % par an pour les boomers, +1,3 % pour leurs enfants</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-coins-duotone text-amber-300" /><b>Et il n'est pas financé</b><span>98 Md€ de déficit en 2070 ; la justice coûterait 24 % du PIB par an</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-plant-duotone text-emerald-300" /><b>Le système mixte</b><span>7 tranches glissantes en courbe, 66 % placés à terme, droits respectés</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-bank-duotone text-emerald-300" /><b>Financé par les Français</b><span>épargne prêtée à l'État : 132 % de dette &lt; 168 % d'épargne en 2052</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-users-three-duotone text-violet-300" /><b>Un effort partagé</b><span>24 mois de gel, 1,5 point pendant 25 ans ; +44 % de pensions pour les générations futures</span></div>
</div>

<!--
Je conclus.

[click] Le statu quo est injuste : les cotisations des boomers leur ont rapporté 2,8 % par an, celles de leurs enfants leur rapporteront 1,3 %.

[click] Et il n'est pas financé : 98 milliards de déficit en 2070. Rendre justice coûterait 24 % du PIB chaque année : personne ne le paiera.

[click] La solution : un système mixte, avec sept tranches glissantes en courbe, 66 % placés à terme, et les droits de chacun respectés.

[click] Financé par les Français eux-mêmes : l'épargne est prêtée à l'État, et en 2052, la dette de transition, 132 % du PIB, reste inférieure à l'épargne, 168 %.

[click] Et un effort partagé : 24 mois de gel pour les retraités, 1,5 point pour les actifs pendant 25 ans. En échange, 44 % de pensions en plus pour les générations futures.
-->

---
glow: right
glowSeed: 191
---

# Vérifiez par vous-même

<div class="grid grid-cols-[3fr_1.3fr] gap-7 mt-5 items-start">
  <BrowserFrame src="/screens/site-mix.png" alt="L'onglet Système mixte du simulateur">
    <div v-mark="{ at: 1, type: 'box', color: '#fb923c' }" class="absolute" style="left: 26%; top: 68.8%; width: 71.8%; height: 13.4%" />
  </BrowserFrame>
  <div class="flex flex-col gap-4 mt-2">
    <div v-click="1" class="card"><b>Les scénarios</b><div class="text-sm text-white/60">La proposition, la ligne droite, 3 tranches, plus prudent, le statu quo.</div></div>
    <div v-click="2" class="card"><b>Un seul fichier</b><div class="text-sm text-white/60"><code>simulateur-retraite.html</code> : il s'ouvre dans tout navigateur, sans installation.</div></div>
    <div v-click="3" class="card"><b>Toutes les sources</b><div class="text-sm text-white/60">L'onglet Méthode donne chaque série, chaque paramètre et son origine.</div></div>
  </div>
</div>

<!--
Ne me croyez pas sur parole : vérifiez.

[click] L'onglet Système mixte permet de choisir un scénario, de régler les tranches, le gel, la cotisation de transition, le taux de la dette, et de voir les effets sur chaque génération.

[click] Le simulateur tient dans un seul fichier, simulateur-retraite.html, qui s'ouvre dans n'importe quel navigateur, sans installation ni connexion.

[click] Et l'onglet Méthode donne toutes les sources, série par série. Changez les hypothèses, mettez-vous dans le scénario pessimiste : les conclusions tiennent.
-->

---
layout: center
glow: full
glowSeed: 199
---

<div class="flex flex-col items-center">
  <span class="i-ph-chats-circle-duotone text-7xl text-white/70" />
  <h1 class="font-cover !text-5xl !mt-6">Questions ?</h1>
  <div class="mt-4 text-xl text-white/70">Retraites ? Le choix de la raison</div>
  <div class="mt-8 flex items-center gap-2 text-white/50">
    <span>Rudy Marty, PhD, et</span>
    <span class="i-ph-asterisk-bold text-[#D97757]" />
    <span>Claude Opus 5.5 · 2026</span>
  </div>
</div>

<!--
Merci de votre attention. Je suis prêt à répondre à vos questions, et à ouvrir le simulateur pour tester ensemble les hypothèses qui vous intéressent.
-->
