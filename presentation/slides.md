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
    objections: -125  # vert-jaune
    regles: 68        # violet
    candidats: 130    # rose
    fin: 0            # bleu
  browser:                      # l'adresse affichée au-dessus des captures
    url: simulateur-retraite.html
    icon: i-ph-file-html-fill text-sky-300/80
  locale: fr-FR                 # nombres de CountUp à la française : 4,0 et 1 234
title: Retraites ? Le choix de la raison
info: |
  Présentation du simulateur « Retraites ? Le choix de la raison » : les deux systèmes, les injustices entre
  générations chiffrées, et la solution d'un système mixte par générations. Fait par Rudy Marty, PhD, et
  Claude Opus 5.5 / Fable 5.1 (2026).
author: Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1
colorSchema: dark
highlighter: shiki
lineNumbers: false
transition: fade-out
mdc: true
routerMode: hash
duration: 80min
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
    <span>Claude Opus 5.5 / Fable 5.1 · 2026</span>
  </div>
</div>

<!--
Bonjour à toutes et à tous. Pendant un peu plus d'une heure, je vais vous parler de nos retraites, avec des chiffres officiels et un outil que chacun peut ouvrir chez soi.

Le titre dit l'intention : sortir des slogans, regarder les faits, et choisir avec raison. Nous verrons comment fonctionnent nos retraites, ce que chaque génération y a gagné ou perdu, et surtout une solution : basculer, génération par génération, vers un système mixte.

Ce travail a été fait à deux mains : les idées et les choix sont les miens ; Claude Opus 5.5 / Fable 5.1, un assistant d'intelligence artificielle, a écrit le code, rassemblé et vérifié les données.
-->

---
glow: left
glowSeed: 9
---

# Ce que l'on attend d'une retraite

<div class="grid grid-cols-4 gap-5 mt-10 text-center">
  <div v-click class="card !py-6">
    <span class="i-ph-briefcase-duotone text-5xl text-sky-300" />
    <div class="mt-3 text-lg font-semibold">Une vie de travail</div>
  </div>
  <div v-click class="card !py-6">
    <span class="i-ph-armchair-duotone text-5xl text-teal-300" />
    <div class="mt-3 text-lg font-semibold">Un repos mérité</div>
  </div>
  <div v-click class="card !py-6">
    <span class="i-ph-coins-duotone text-5xl text-amber-300" />
    <div class="mt-3 text-lg font-semibold">Un montant à la hauteur du mérite</div>
  </div>
  <div v-click class="card !py-6">
    <span class="i-ph-scales-duotone text-5xl text-violet-300" />
    <div class="mt-3 text-lg font-semibold">L'égalité, en droits et en devoirs</div>
  </div>
</div>

<div v-click class="mt-10 text-center text-xl text-white/80">Avant tout, un défi : <b class="text-white">un pari sur l'humain</b>, tenu sur plus de soixante ans, qui doit résister</div>
<div v-after class="flex flex-wrap justify-center gap-3 mt-4">
  <span class="chip">au temps</span><span class="chip">à la démographie</span><span class="chip">à l'économie</span><span class="chip">aux crises sociales</span>
</div>

<!--
Avant les chiffres, une question simple : qu'attend-on d'une retraite ?

[click] Une vie de travail, d'abord : la retraite se gagne, année après année.

[click] Un repos mérité, au bout de cette vie de travail.

[click] Un montant à la hauteur du mérite : ce que l'on a versé doit se retrouver dans ce que l'on reçoit.

[click] Et l'égalité, en droits et en devoirs : les mêmes règles pour tous.

[click] Ces attentes sont simples ; les tenir est un défi. La retraite est un pari sur l'humain, tenu sur plus de soixante ans, entre le premier emploi et la fin de la vie. Il doit résister au temps, à la démographie, à l'économie et aux crises sociales. C'est avec cette grille que nous allons juger le système actuel, puis notre proposition.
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
    <div class="mt-2 text-white/60">Le même effort, pour un rendement plus de deux fois plus faible que celui des boomers, quatre fois plus faible que celui de la génération de 1930.</div>
  </div>
</div>

<!--
Les retraites touchent tout le monde, mais pas de la même façon.

[click] Les retraités : ils touchent une pension promise, payée chaque mois par les cotisations des actifs.

[click] Les actifs : près de 28 % de leur salaire brut, part salariale et part patronale comprises, partent chaque mois vers les caisses de retraite.

[click] Et les jeunes, qui commencent leur carrière : ils feront le même effort que leurs aînés, mais nous allons voir que leurs cotisations leur rapporteront plus de deux fois moins que celles des boomers, et quatre fois moins que celles de la génération de 1930.

C'est cet écart, et la façon de le réparer, qui est au cœur de cette présentation.
-->

---
glow: left
glowSeed: 15
---

# Ce que nous allons voir

<div class="mt-6 flex flex-col gap-2.5">
  <div v-click class="layer"><span class="i-ph-scales-duotone text-sky-300" /><b>Les deux systèmes</b><span>répartition et capitalisation, et ce qui les fait tenir</span></div>
  <div v-click class="layer"><span class="i-ph-calculator-duotone text-teal-300" /><b>L'outil</b><span>un simulateur ouvert, 75 ans de données officielles</span></div>
  <div v-click class="layer"><span class="i-ph-warning-duotone text-amber-300" /><b>Les injustices</b><span>entre générations, entre métiers, entre régimes, chiffrées</span></div>
  <div v-click class="layer"><span class="i-ph-plant-duotone text-emerald-300" /><b>La solution</b><span>un système mixte, génération par génération, financé par les Français</span></div>
  <div v-click class="layer"><span class="i-ph-chats-teardrop-duotone text-lime-300" /><b>Les objections</b><span>une par une, et nos réponses</span></div>
  <div v-click class="layer"><span class="i-ph-gavel-duotone text-violet-300" /><b>Des règles justes</b><span>un seul régime, le retour à 62 ans, l'âge selon le métier et la santé, les grands héritages</span></div>
  <div v-click class="layer"><span class="i-ph-check-square-offset-duotone text-rose-300" /><b>Les candidats 2027</b><span>les principaux candidats, leurs retraites, et la comparaison</span></div>
</div>

<!--
Le plan, en sept parties.

[click] D'abord, les deux grandes façons de payer les retraites.

[click] Ensuite, l'outil : un simulateur que j'ai construit, et qui repose sur les données officielles depuis 1950.

[click] Puis les injustices, avec leurs chiffres : entre générations, entre métiers, entre régimes.

[click] La partie la plus importante : la solution, un système mixte, mis en place génération par génération.

[click] Puis les objections, une par une, avec nos réponses.

[click] Puis des règles nouvelles pour que la retraite soit juste aussi entre métiers, face à la maladie, et devant l'héritage.

[click] Et pour finir, ce que proposent les principaux candidats de 2027, comparé à notre solution.
-->

---
glow: top-right
glowSeed: 19
---

# Deux façons de payer les retraites

<div class="grid grid-cols-2 gap-8 mt-12">
  <div v-click class="card !p-7" style="border-color: rgb(107 138 242 / 55%)">
    <div class="flex items-center gap-3"><span class="i-ph-arrows-left-right-duotone text-5xl text-[#8ea6f7]" /><span class="text-2xl font-bold">Répartition <span class="text-white/50 text-lg font-normal">· la cigale</span></span></div>
    <div class="mt-3 text-lg text-white/85"><b>Un héritage intergénérationnel à l'envers</b> : les actifs paient les pensions de leurs aînés.</div>
    <div class="mt-3 text-white/55">Rien n'est mis de côté : tout dépend du nombre de cotisants par retraité. Au décès, la pension s'arrête ; seule une réversion limitée revient au conjoint.</div>
  </div>
  <div v-click class="card !p-7" style="border-color: rgb(245 158 11 / 55%)">
    <div class="flex items-center gap-3"><span class="i-ph-piggy-bank-duotone text-5xl text-amber-300" /><span class="text-2xl font-bold">Capitalisation <span class="text-white/50 text-lg font-normal">· la fourmi</span></span></div>
    <div class="mt-3 text-lg text-white/85"><b>Un auto-héritage</b> : de soi aujourd'hui à soi demain, sur un compte à son nom.</div>
    <div class="mt-3 text-white/55">À la retraite, on se verse son épargne chaque mois. Au décès, le reste revient à la famille ; si la vie dure plus, l'État lisse les mensualités.</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">La proposition les réunit : <b class="text-white">la cigale et la fourmi</b>, un système mixte.</div>

<!--
Il existe deux grandes façons de financer les retraites. La fable de La Fontaine les illustre : la cigale dépense au jour le jour, la fourmi met de côté.

[click] La répartition, notre système, c'est la cigale : les cotisations payées ce mois-ci par les actifs servent à payer, ce même mois, les pensions des retraités. C'est un héritage intergénérationnel à l'envers : ce sont les enfants qui donnent à leurs parents. Rien n'est mis de côté, et la solidité du système dépend d'une chose : combien de cotisants pour chaque retraité. Au décès, la pension s'arrête ; seule une réversion, limitée en montant et en durée, revient au conjoint. Rien n'est transmis aux enfants.

[click] La capitalisation, c'est la fourmi : chacun place ses cotisations sur un compte à son nom. C'est un auto-héritage, de soi aujourd'hui à soi demain. À la retraite, on se verse cette épargne chaque mois, calculée pour durer jusqu'à l'âge prévu. Si l'on décède avant, le reste revient à la famille : pour un salaire médian né en 1977, 173 000 euros pour un décès cinq ans plus tôt. Si l'on vit plus longtemps, le capital s'épuise : il faut ajuster les mensualités, et l'État peut proposer des plans de lissage, une mensualité plus basse de 16 % dès le départ pour tenir cinq ans de plus, ou une rente viagère qui mutualise ce risque.

[click] Aucune des deux n'est parfaite. Notre proposition ne choisit pas l'une contre l'autre : elle les réunit, la cigale et la fourmi, dans un système mixte. Toute la question est de savoir dans quelle proportion les combiner, et comment y aller sans léser personne.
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
glowSeed: 29
---

# À votre niveau, que faire ?

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="card !p-6">
    <div class="kicker">Tout est compliqué</div>
    <ul class="mt-3 text-white/75 space-y-2 text-lg">
      <li>Des lois compliquées, réformées sans cesse</li>
      <li>1950–2026 : plus de 75 ans de lois et de chiffres</li>
      <li>Des régimes spéciaux, aux règles à part</li>
      <li>Des contextes sociaux, politiques et économiques complexes</li>
    </ul>
  </div>
  <div v-click class="card !p-6" style="border-color: rgb(45 212 191 / 55%)">
    <div class="kicker">Le seul invariant : vous</div>
    <ul class="mt-3 text-white/75 space-y-2 text-lg">
      <li>Votre travail, votre carrière</li>
      <li>Où en êtes-vous aujourd'hui ?</li>
      <li>Êtes-vous confiant pour votre avenir, et pour celui de vos enfants ?</li>
    </ul>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">Ce que vous avez versé, ce que vous recevrez : <b class="text-white">cela se calcule</b>.</div>

<!--
Deuxième partie : l'outil. Mais d'abord, une question : à votre niveau, que faire ?

[click] Tout est compliqué. Des lois réformées sans cesse, plus de 75 ans de règles et de chiffres depuis 1950, des régimes spéciaux aux règles à part, et des contextes sociaux, politiques et économiques qui changent tout le temps. Personne ne peut tout suivre.

[click] Au milieu de tout cela, une seule chose ne change pas : vous. Votre travail, votre carrière, ce que vous avez cotisé. Où en êtes-vous aujourd'hui ? Êtes-vous confiant pour votre avenir, et pour celui de vos enfants ?

[click] La bonne nouvelle : ce que vous avez versé et ce que vous recevrez, cela se calcule. C'est ce que fait l'outil.
-->

---
glow: top-left
glowSeed: 31
---

# Un simulateur pour en juger soi-même

<div class="grid grid-cols-[3fr_1.3fr] gap-7 mt-5 items-start">
  <BrowserFrame src="/screens/site.png" alt="Le simulateur, onglet Cycle de vie">
    <div v-mark="{ at: 1, type: 'box', color: '#fb923c' }" class="absolute" style="left: 1.1%; top: 15.6%; width: 23%; height: 82.6%" />
    <div v-mark="{ at: 2, type: 'box', color: '#fb923c' }" class="absolute" style="left: 25.1%; top: 23.4%; width: 73.7%; height: 36.6%" />
    <div v-mark="{ at: 3, type: 'box', color: '#fb923c' }" class="absolute" style="left: 25.1%; top: 15.1%; width: 73.7%; height: 7.6%" />
  </BrowserFrame>
  <div class="flex flex-col gap-4 mt-2">
    <div v-click="1" class="card"><b>À gauche, vos hypothèses</b><div class="text-sm text-white/60">Profil, époque, carrière, économie, règles.</div></div>
    <div v-click="2" class="card"><b>À droite, les résultats</b><div class="text-sm text-white/60">Pension, rendement, ce que donnerait l'épargne.</div></div>
    <div v-click="3" class="card"><b>Deux espaces, onze onglets</b><div class="text-sm text-white/60">Le constat : votre retraite, les générations, le contexte. La solution : le système mixte, les propositions.</div></div>
  </div>
</div>

<!--
Pour que chacun puisse vérifier, j'ai construit un simulateur. C'est une seule page web, un seul fichier, qui s'ouvre dans n'importe quel navigateur, sans serveur.

[click] À gauche, les hypothèses : le profil, l'année de naissance, la carrière, l'économie, les règles de la retraite.

[click] À droite, les résultats : la pension, le rendement réel de vos cotisations, et ce qu'aurait donné la même somme placée.

[click] Et deux espaces pour explorer. « Le constat », ce sont les faits : le cycle de vie, les générations, le coût de la vie, la démographie, la méthode avec toutes les sources. « La solution », c'est le système mixte, avec ses réglages et son effet pour la France, et les propositions.
-->

---
glow: bottom-right
glowSeed: 35
---

# Des données officielles, de 1950 à aujourd'hui

<div class="grid grid-cols-3 gap-6 mt-12 text-center">
  <div class="card !py-7">
    <div class="text-6xl font-bold text-sky-300"><CountUp :value="47" /></div>
    <div class="mt-2 text-white/60">séries de données</div>
  </div>
  <div class="card !py-7">
    <div class="text-6xl font-bold text-teal-300"><CountUp :value="74" /></div>
    <div class="mt-2 text-white/60">paramètres de la loi et de l'économie</div>
  </div>
  <div class="card !py-7">
    <div class="text-6xl font-bold text-amber-300"><CountUp :value="73" /></div>
    <div class="mt-2 text-white/60">sources citées, une par chiffre</div>
  </div>
</div>

<div v-click class="flex flex-wrap justify-center gap-3 mt-10">
  <span class="chip">Insee</span><span class="chip">Eurostat</span><span class="chip">COR</span><span class="chip">Drees</span><span class="chip">Banque de France</span><span class="chip">Agirc-Arrco</span><span class="chip">Urssaf</span><span class="chip">Légifrance</span>
</div>

<!--
Tout repose sur des données officielles. Avant 2026, ce sont les vrais chiffres : l'inflation, le SMIC depuis 1951 converti des francs en euros, les taux de cotisation complets, part patronale comprise, la population, l'espérance de vie.

47 séries de données, 74 paramètres, et 73 sources : chaque chiffre a la sienne, et l'onglet Méthode les donne toutes.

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
glow: bottom-left
glowSeed: 45
---

# Vous pouvez déjà compter vous-même

<div class="text-white/55 text-lg">Salaire médian, à 15 ans de la retraite : un mois de chaque année de la vie, en euros constants 2026.</div>

<div class="relative mx-auto w-fit mt-3">
  <img src="/screens/cycle-80.png" class="shot rounded-xl block" style="max-height: 240px" alt="Revenus, cotisations et pension par mois, année après année" />
  <div v-mark="{ at: 1, type: 'box', color: '#fb923c' }" class="absolute" style="left: 7.2%; top: 47%; width: 65.1%; height: 40.5%" />
  <div v-mark="{ at: 2, type: 'box', color: '#fb923c' }" class="absolute" style="left: 72.5%; top: 68.5%; width: 24.7%; height: 19%" />
  <div v-mark="{ at: 3, type: 'box', color: '#fb923c' }" class="absolute" style="left: 72.6%; top: 58.5%; width: 24.5%; height: 5.5%" />
</div>

<div class="grid grid-cols-3 gap-5 mt-3">
  <div v-click="1" class="card !py-3"><b>Combien vous avez payé</b><div class="text-sm text-white/60">en bleu, vos cotisations et celles de votre employeur, depuis votre premier emploi</div></div>
  <div v-click="2" class="card !py-3"><b>Combien vous devriez recevoir</b><div class="text-sm text-white/60">votre pension, chaque mois, jusqu'au décès</div></div>
  <div v-click="3" class="card !py-3"><b>Et maintenant ?</b><div class="text-sm text-white/60">la ligne orange : ce que les mêmes cotisations, placées, vous verseraient</div></div>
</div>

<!--
Voici ce que montre le simulateur pour un salaire médian à quinze ans de la retraite : né en 1977, il partira à 64 ans, en 2041. Pour l'exemple, je prends un décès à 80 ans, sans conjoint. Chaque colonne, c'est un mois de chaque année de sa vie, en euros constants : la hausse des prix est retirée, tout est comparable.

[click] À gauche, la carrière. En bleu, en haut de chaque colonne, ce que cette personne et son employeur ont versé pour la retraite, chaque mois, depuis son premier emploi. Vous pouvez le calculer pour vous : c'est sur vos fiches de paie.

[click] À droite, la retraite : la pension, chaque mois, jusqu'au décès.

[click] Et la ligne orange : ce que les mêmes cotisations, placées au lieu d'être versées aux retraités du moment, lui verseraient chaque mois. Et maintenant ? Lisons les chiffres.
-->

---
glow: right
glowSeed: 47
---

# Ce que rapportent vos cotisations

<div class="flex flex-wrap items-center gap-2 mt-1 text-sm">
  <span class="text-white/55">Les hypothèses :</span><span class="chip">Salaire médian, 2 000 € net</span><span class="chip">Né·e en 1977, départ en 2041</span><span class="chip">Décès à 80 ans</span><span class="chip">Sans réversion</span><span class="chip">Euros constants 2026</span>
</div>

<div class="grid grid-cols-[1fr_1.15fr] gap-6 mt-4 items-center">
  <img src="/screens/cycle-80.png" class="shot rounded-xl" alt="Revenus, cotisations et pension par mois" />
  <div class="grid grid-cols-2 gap-3 text-center">
    <div class="card !py-4"><div class="text-4xl font-bold text-sky-300"><CountUp :value="1706" /> €</div><div class="mt-1 text-xs text-white/60">de pension nette par mois, 70 % du dernier salaire</div></div>
    <div v-click class="card !py-4"><div class="text-4xl font-bold text-sky-300">+<CountUp :value="0.1" :decimals="1" /> %</div><div class="mt-1 text-xs text-white/60">par an au-dessus des prix ; placées, les mêmes cotisations : +2,1 %</div></div>
    <div v-click class="card !py-4"><div class="text-4xl font-bold text-teal-300"><CountUp :value="1.02" :decimals="2" /> €</div><div class="mt-1 text-xs text-white/60">reçus pour 1 € cotisé : 353 k€ versés, 361 k€ reçus</div></div>
    <div v-click class="card !py-4"><div class="text-4xl font-bold text-amber-300"><CountUp :value="583" /> k€</div><div class="mt-1 text-xs text-white/60">de capital au départ si tout avait été placé ; ce qui reste au décès revient à la famille</div></div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">Le but n'est pas d'être « rentable », ni défavorable : retrouver ce que l'on a versé, <b class="text-white">avec la croissance de l'économie</b>, comme les autres générations.</div>

<div class="footnote mt-2">Euros constants 2026 (prix Insee). Cotisations du salarié et de l'employeur au taux légal. Avec le réglage par défaut (décès à 86 ans, espérance de vie de l'Insee ; réversion de 28 %) : +1,3 % par an, 1,50 € pour 1 € ; ses parents, nés en 1947 : 2,37 €. Placement 50/50 : +2,4 % par an net de frais.</div>

<!--
Lisons les chiffres de cet exemple. Les hypothèses sont en haut : salaire médian, à quinze ans de la retraite, décès à 80 ans, sans réversion. Tous les montants sont en euros constants de 2026 : la hausse des prix est retirée. Un décès à 80 ans n'a rien d'exceptionnel : d'après les tables de mortalité de l'Insee, près d'une personne de 60 ans sur trois meurt avant 82 ans.

Sa pension sera de 1 706 euros net par mois, 70 % de son dernier salaire.

[click] Ce qu'on appelle le rendement : ce que rapporte chaque euro cotisé, par an, au-dessus de l'inflation, comme pour un placement. Ici, plus 0,1 % par an : presque rien. Placées, les mêmes cotisations auraient rapporté 2,1 % par an.

[click] En euros : 353 000 euros versés, salarié et employeur, et 361 000 euros reçus. 1,02 euro pour un euro : il récupère sa mise, à peine.

[click] Placées, ces cotisations auraient formé un capital de 583 000 euros à son départ. Et s'il décède tôt, ce qui reste revient à sa famille ; en répartition, rien.

[click] Attention au mot « rentable ». Le but d'une retraite n'est pas d'être rentable, comme un placement ; ce n'est pas non plus d'être défavorable. C'est de retrouver ce que l'on a versé, avec la croissance de l'économie, comme les générations précédentes. Avec le réglage par défaut du simulateur, un décès à 86 ans, l'espérance de vie de l'Insee dans son hypothèse basse, et une réversion de 28 %, ce profil obtient 1,3 % par an, 1,50 euro pour un euro. Ses parents, nés en 1947, ont reçu 2,37 euros. C'est cet écart que nous allons regarder maintenant.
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
glow: top-left
glowSeed: 57
---

# Ce qui marche, ce qui ne marche plus

<div class="grid grid-cols-2 gap-6 mt-3">
  <div class="card !p-5" style="border-color: rgb(52 211 153 / 50%)">
    <div class="kicker">Ce qui marche</div>
    <div class="mt-3 flex flex-col gap-2 text-[0.95rem] text-white/80">
      <div v-click="1"><b class="text-white">La pauvreté des retraités divisée par trois</b> : 35 % des 65 ans et plus en 1970, 10 % des retraités en 2022, moins que l'ensemble de la population (14,4 %).</div>
      <div v-click="2"><b class="text-white">Un niveau de vie égal à celui de tous</b> : 100,2 % en 2023.</div>
      <div v-click="3"><b class="text-white">La solidarité</b> : un minimum vieillesse de 1 044 € par mois (723 000 allocataires), 4,4 millions de pensions de réversion, des trimestres pour les enfants, le chômage, la maladie.</div>
      <div v-click="4"><b class="text-white">Une promesse tenue</b> : toutes les pensions ont été payées, chaque mois, à travers 1974, 2008 et 2020.</div>
    </div>
  </div>
  <div class="card !p-5" style="border-color: rgb(245 158 11 / 50%)">
    <div class="kicker">Ce qui ne marche plus</div>
    <div class="mt-3 flex flex-col gap-2 text-[0.95rem] text-white/80">
      <div v-click="5"><b class="text-white">La démographie</b> : 4 cotisants par retraité en 1960, 1,7 aujourd'hui, 1,2 en 2070.</div>
      <div v-click="5"><b class="text-white">Le rendement par génération</b> : 3,72 € reçus pour 1 € cotisé par la génération de 1930, 1,50 € par celle de 1977.</div>
      <div v-click="5"><b class="text-white">Le financement</b> : 2,4 % du PIB de déficit en 2070, et une réserve consommée.</div>
      <div v-click="5"><b class="text-white">Des règles inégales</b> : 42 régimes, des départs à 56 ans comme à 67, la même durée de cotisation pour l'ouvrier qui vit 6 ans de moins que le cadre.</div>
    </div>
  </div>
</div>

<div v-click="6" class="mt-3 text-center text-lg text-white/80">Reconnaître ce qui marche, pour pouvoir dire ce qui ne marche plus : <b class="text-white">la suite le chiffre, point par point</b>.</div>

<div class="footnote mt-1">Drees, Les retraités et les retraites, édition 2025 (pauvreté 2022, réversion, minimum vieillesse) ; CCSS, juin 2010, d'après l'Insee (1970) ; COR, rapport annuel 2026 ; Service-public.fr (Aspa 2026) ; étude d'impact du projet de loi de 2020 (42 régimes de base et complémentaires).</div>

<!--
Avant de pointer ce qui ne marche plus, disons ce qui marche. Un outil de raisonnement doit être juste avec le système qu'il critique.

[click] La pauvreté des retraités a été divisée par trois : 35 % des 65 ans et plus vivaient sous le seuil de pauvreté en 1970 ; 10 % des retraités en 2022, moins que l'ensemble de la population, 14,4 %. C'est l'œuvre de la répartition, des carrières complètes et du minimum vieillesse.

[click] Les retraités ont aujourd'hui, en moyenne, le même niveau de vie que l'ensemble des Français : 100,2 % en 2023.

[click] La solidarité tient : un minimum vieillesse de 1 044 euros par mois pour 723 000 personnes, 4,4 millions de pensions de réversion, des trimestres validés pour les enfants, le chômage, la maladie.

[click] Et une promesse tenue : toutes les pensions ont été payées, chaque mois, à travers le choc pétrolier de 1974, la crise de 2008 et le covid. Cela, personne ne doit l'oublier.

[click] Mais quatre choses ne marchent plus. La démographie : de quatre cotisants par retraité à 1,2. Le rendement par génération : 3,72 euros reçus pour un euro cotisé en 1930, 1,50 euro en 1977. Le financement : 2,4 % du PIB de déficit en 2070, et la réserve consommée. Et des règles inégales : 42 régimes, des départs à 56 ans comme à 67 ans, la même durée de cotisation pour un ouvrier qui vit six ans de moins qu'un cadre.

[click] Reconnaître ce qui marche, c'est pouvoir dire ce qui ne marche plus. La suite le chiffre, point par point.
-->

---
glow: right
glowSeed: 59
---

# Le rendement de la répartition a fondu

<div class="text-white/55 text-lg">Rendement réel des cotisations, salaire médian, selon l'année de naissance.</div>

<div class="grid grid-cols-4 gap-5 mt-10 text-center">
  <div class="card !py-7">
    <div class="text-5xl font-bold text-amber-300">+<CountUp :value="5.2" :decimals="1" /> %</div>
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
    <div class="text-5xl font-bold text-sky-300">+<CountUp :value="1.2" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">né·e en 2000</div>
  </div>
</div>

<div class="footnote mt-8">Par an, au-dessus des prix (Insee), réversion comprise, cotisations au taux légal. Chaque génération avec ses salaires, son inflation, ses taux de cotisation, ses règles, son âge moyen d'entrée dans la vie active (Drees : 17 ans pour 1950, 21 ans pour 1977) et l'espérance de vie à 60 ans de son époque (Insee ; après 2025, son hypothèse basse) : décès à 84 ans pour 1950, 86 ans pour 1977, 87 ans pour 2000. Simulateur, scénario réaliste après 2026.</div>

<!--
Premier constat : le rendement de la répartition a fortement baissé.

Pour une personne née vers 1930, chaque euro cotisé a rapporté l'équivalent de 5,2 % par an au-dessus de l'inflation. C'est un rendement exceptionnel, qu'aucun placement sûr n'a jamais offert.

[click] Née en 1950 : encore 2,8 %.

[click] Née en 1980 : 1,3 %.

[click] Née en 2000 : 1,2 %. Plus de deux fois moins que la génération du baby-boom, quatre fois moins que celle de 1930. Et ces chiffres comptent tout : la cotisation réellement versée aux caisses, allègements compris, puisque l'État les compense par la TVA ; la croissance des salaires et l'inflation de chaque époque, les Trente Glorieuses pour les aînés ; les taux de cotisation et les règles de chaque génération ; l'âge d'entrée dans la vie active, 17 ans pour les aînés, 21 ans aujourd'hui, selon la Drees ; et l'espérance de vie de l'Insee, dans son hypothèse basse pour l'avenir : décès à 84 ans pour la génération 1950, 87 ans pour celle de 2000. Après 1975, la courbe est presque plate : les jeunes vivront plus longtemps, sans retrouver le rendement de leurs aînés. L'Insee trouvait en 2015, avec son modèle Destinie, 2,5 % pour la génération 1950 et 1,75 % à partir de 1970, même avec sa croissance la plus faible : nos chiffres sont plus bas pour les jeunes, parce que nous retenons l'hypothèse basse d'espérance de vie de 2026, bien plus basse que celle de 2010, la réforme de 2023 et une réversion réduite de moitié.

Même travail, même salaire, même effort : un contrat très différent selon l'année de naissance.
-->

---
glow: left
glowSeed: 63
---

# Les « boomers », les mieux servis

<div class="grid grid-cols-[1.1fr_1fr] gap-8 mt-4 items-center">
  <img src="/screens/gen-chart.png" class="shot rounded-xl mx-auto" style="max-height: 390px" alt="Rendement réel selon l'année de naissance" />
  <div class="flex flex-col gap-3 text-base">
    <div v-click class="card !py-3"><b>Le bleu</b> : la répartition. Le rendement baisse pour chaque génération.</div>
    <div v-click class="card !py-3"><b>L'orange</b> : le même effort placé. Stable, autour de 2 %.</div>
    <div v-click class="card !py-3"><b>L'écart</b> : nés avant 1960, de 2 à 5 % par an, plus qu'un placement prudent ; après 1970, environ 1,3 %.</div>
  </div>
</div>

<!--
Voici la courbe complète, telle que la montre le simulateur.

[click] En bleu, le rendement de la répartition selon l'année de naissance : il descend génération après génération.

[click] En orange, ce qu'aurait rapporté le même effort placé : il est stable, autour de 2 % par an.

[click] L'essentiel n'est pas l'année où les deux courbes se croisent, vers 1960 : elle dépend du rendement supposé du placement. L'essentiel, c'est l'écart. Les générations nées avant 1960 ont obtenu de 2 à 5 % par an, plus qu'un placement prudent. Celles nées après 1970, environ 1,3 %, moins qu'un placement prudent. Ces chiffres tiennent compte de tout : la croissance des Trente Glorieuses, dont les aînés ont bénéficié pendant leur carrière, l'inflation, les taux de cotisation et les règles de chaque génération, l'âge d'entrée dans la vie active, et l'espérance de vie de chaque génération.

Personne n'a choisi l'année de sa naissance, et les boomers ont eux aussi payé les pensions de leurs parents. Mais les règles, puis les réformes, ont été faites de telle sorte que les générations nées avant 1960 ont reçu bien plus qu'elles n'ont versé, et que les suivantes, qui financent aujourd'hui le système, n'en retireront pas un tel rendement. C'est ce que j'appelle le hold-up social : celui des générations nées avant 1960.
-->

---
glow: top-right
glowSeed: 67
---

# Pour 1 € cotisé, combien reçu ?

<div class="grid grid-cols-4 gap-5 mt-12 text-center">
  <div class="card !py-8">
    <div class="text-5xl font-bold text-amber-300"><CountUp :value="3.72" :decimals="2" /> €</div>
    <div class="mt-2 text-white/60">né·e en 1930</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-5xl font-bold text-amber-200"><CountUp :value="2.25" :decimals="2" /> €</div>
    <div class="mt-2 text-white/60">né·e en 1950</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-5xl font-bold text-sky-300"><CountUp :value="1.50" :decimals="2" /> €</div>
    <div class="mt-2 text-white/60">né·e en 1977</div>
  </div>
  <div v-click class="card !py-8">
    <div class="text-5xl font-bold text-sky-300"><CountUp :value="1.48" :decimals="2" /> €</div>
    <div class="mt-2 text-white/60">né·e en 2000</div>
  </div>
</div>

<div v-click class="mt-10 text-center text-xl text-white/80">Même métier, même effort : la génération 1930 a reçu <b class="text-white">2,5 fois plus</b> que celle de 1977 pour chaque euro versé.</div>

<div class="footnote mt-2">Salaire médian, euros constants 2026 (prix Insee), sans actualisation : pensions reçues jusqu'au décès, réversion comprise, divisées par les cotisations du salarié et de l'employeur.</div>

<!--
Le rendement en pourcentage parle aux économistes. Voici le même calcul en euros, plus parlant : pour un euro cotisé, combien d'euros reçus, en euros d'aujourd'hui ?

Pour le salaire médian né en 1930 : 3,72 euros pour un euro versé.

[click] Né en 1950, un boomer : 2,25 euros.

[click] Né en 1977 : 1,50 euro.

[click] Né en 2000 : 1,48 euro, à peu près autant que la génération de 1977 : ils récupèrent leur mise, et un peu plus.

[click] Même métier, même effort : pour chaque euro versé, la génération de 1930 a reçu 2,5 fois plus que celle de 1977, celle de 1950 une fois et demie plus. C'est cela, le hold-up social des générations nées avant 1960, en euros.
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
  <div v-click class="layer !grid-cols-[2rem_17rem_1fr]"><span class="i-ph-calendar-check-duotone text-amber-300" /><b>Départ au taux plein</b><span class="!text-base">60 ans en 2007, <b class="text-white">64 ans en 2041</b></span></div>
  <div v-click class="layer !grid-cols-[2rem_17rem_1fr]"><span class="i-ph-trend-down-duotone text-amber-300" /><b>Rendement réel</b><span class="!text-base">+3,0 % par an, <b class="text-white">+1,3 %</b></span></div>
</div>

<!--
Mettons face à face une personne et ses parents, au même âge, 30 ans.

[click] La cotisation retraite : 15,5 % du salaire pour les parents en 1977 ; 26,2 % pour leur enfant en 2007. Presque le double.

[click] Se loger : un logement coûtait 2,6 années de revenu d'un ménage ; il en coûte 4,3.

[click] Le nombre de cotisants par retraité : 2,7, puis 1,9.

[click] L'âge du taux plein : les parents, entrés tôt dans la vie active, sont partis à 60 ans, en 2007 ; l'enfant partira à 64 ans, en 2041.

[click] Et au bout du compte, le rendement réel de toutes ces cotisations : 3,0 % par an pour les parents, 1,3 % pour l'enfant.

Plus de cotisations, un logement plus cher, un départ plus tard, et un rendement plus de deux fois plus faible, alors que l'enfant vivra plus longtemps que ses parents.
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
    <div v-click class="card"><b>Pas robuste aux crises démographiques</b><div class="text-white/60">Moins de naissances, et chaque actif paie pour plus de retraités : <b class="text-white">les générations les moins nombreuses sont lésées</b>.</div></div>
  </div>
</div>

<div class="footnote mt-4">Insee : pyramide des âges, espérance de vie à 60 ans (France métropolitaine), descendance finale par génération.</div>

<!--
Pourquoi le rendement baisse-t-il ? D'abord à cause de la démographie. Voici la pyramide des âges.

[click] On vit beaucoup plus longtemps à la retraite. À 60 ans, un homme pouvait espérer vivre encore 15,4 ans en 1950 ; 23,9 ans aujourd'hui. Une femme, 18,4 ans en 1950 ; 28 ans aujourd'hui. C'est une excellente nouvelle, mais c'est huit à dix ans de pension en plus à payer.

[click] Et les générations du baby-boom sont nombreuses, parce que leurs parents ont eu beaucoup d'enfants. Elles-mêmes en ont eu à peine de quoi se remplacer. Résultat : beaucoup de retraités, relativement peu d'actifs pour les financer.

[click] C'est la faiblesse de fond de la répartition : elle n'est pas robuste aux crises démographiques. Quand une génération est moins nombreuse, chacun de ses actifs paie pour plus de retraités, et reçoit moins à son tour. Ce sont toujours les générations les moins nombreuses qui sont lésées, sans y être pour rien. Résister à la démographie : c'était l'une des exigences du départ. La répartition seule n'y résiste pas.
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
glow: bottom-right
glowSeed: 81
---

# Le covid : un coût porté surtout par les jeunes

<div class="grid grid-cols-3 gap-6 mt-8">
  <div class="card !p-6">
    <div class="text-5xl font-bold text-sky-300"><CountUp :value="94" /> %</div>
    <div class="mt-2 text-white/65">des décès du covid en 2020 avaient 65 ans ou plus ; âge médian : 86 ans. Entre 18 et 29 ans, moins d'un décès à l'hôpital pour 100 000.</div>
  </div>
  <div v-click class="card !p-6">
    <div class="text-5xl font-bold text-amber-300"><CountUp :value="22" /> %</div>
    <div class="mt-2 text-white/65">des 18-24 ans en état dépressif en mai 2020, contre 10 % en 2019 ; 9 % des 18-24 ans qui travaillaient ont perdu leur emploi, contre 2 % après 30 ans.</div>
  </div>
  <div v-click class="card !p-6">
    <div class="text-5xl font-bold text-rose-300">+<CountUp :value="18" /> <span class="text-3xl">points</span></div>
    <div class="mt-2 text-white/65">de dette publique en un an : de 97,6 % à 115,7 % du PIB en 2020. Une dette que ces mêmes jeunes rembourseront.</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">Protéger les plus âgés était un choix de société. Son coût a surtout pesé <b class="text-white">sur les plus jeunes</b>, sans compensation.</div>

<div class="footnote mt-4">Drees, Études et résultats n° 1250 (2022) : causes de décès en 2020. Insee, France, portrait social 2021 : décès à l'hôpital par âge (mars 2020 à mars 2021), syndromes dépressifs (EHIS 2019, EpiCov mai 2020), pertes d'emploi au printemps 2020. Insee : dette publique 2019 et 2020.</div>

<!--
Une injustice plus récente, que chacun a vécue : le covid.

Les victimes du virus ont été, pour l'essentiel, les plus âgés : 94 % des décès de 2020 avaient 65 ans ou plus, à un âge médian de 86 ans. Entre 18 et 29 ans, moins d'un décès à l'hôpital pour 100 000 personnes.

[click] Mais ce sont les jeunes qui ont porté les restrictions : les étudiants seuls devant leurs cours à distance, les stages et les premiers emplois perdus. Au printemps 2020, 9 % des 18-24 ans qui travaillaient ont perdu leur emploi, contre 2 % après 30 ans. Et les états dépressifs des 18-24 ans ont plus que doublé : de 10 % en 2019 à 22 % en mai 2020.

[click] Et la dette publique a pris 18 points de PIB en une seule année. Ce sont ces mêmes jeunes qui la rembourseront.

[click] Nous aurions pu faire un autre choix. La France a choisi de protéger ses aînés : c'était un choix de société. Mais ce choix a eu un prix, et ce prix a surtout été payé par les plus jeunes. Il ne leur a jamais été compensé.
-->

---
glow: right
glowSeed: 83
---

# À profil égal, les jeunes reçoivent bien moins que leurs aînés

<div class="text-white/55 text-lg">Pour 1 € cotisé, combien reçu ; entre parenthèses, le rendement par an au-dessus des prix.</div>

<div class="mt-7 grid grid-cols-[14rem_16rem_16rem] gap-x-6 gap-y-4 items-center text-xl w-fit mx-auto">
  <span /><b class="text-white/60 text-base text-center">Né·e en 1947, parti·e en 2007</b><b class="text-white/60 text-base text-center">Né·e en 1995, départ vers 2060</b>
  <span>Smicard·e</span><span class="text-center"><b class="text-amber-300 text-3xl">2,44 €</b> <span class="text-white/50 text-base">(+3,2 %)</span></span><span v-click="1" class="text-center"><b class="text-sky-300 text-3xl">1,27 €</b> <span class="text-white/50 text-base">(+0,7 %)</span></span>
  <span>Salaire médian</span><span class="text-center"><b class="text-amber-300 text-3xl">2,37 €</b> <span class="text-white/50 text-base">(+3,0 %)</span></span><span v-click="1" class="text-center"><b class="text-sky-300 text-3xl">1,48 €</b> <span class="text-white/50 text-base">(+1,2 %)</span></span>
  <span>Cadre dirigeant·e</span><span class="text-center"><b class="text-amber-300 text-3xl">2,13 €</b> <span class="text-white/50 text-base">(+2,8 %)</span></span><span v-click="1" class="text-center"><b class="text-sky-300 text-3xl">1,15 €</b> <span class="text-white/50 text-base">(+0,5 %)</span></span>
</div>

<div v-click="2" class="mt-7 text-center text-lg text-white/80">Quel que soit le métier, <b class="text-white">chaque euro cotisé rapporte bien moins aux jeunes qu'à leurs aînés</b> : de 2,44 à 1,27 € pour le smicard, de 2,13 à 1,15 € pour le cadre dirigeant.</div>

<div class="footnote mt-3">Euros constants 2026 (prix Insee), sans actualisation ; cotisations du salarié et de l'employeur au taux légal ; réversion comprise. Chaque génération avec ses règles, son âge d'entrée dans la vie active (Drees) et l'espérance de vie à 60 ans de son époque (Insee). Simulateur, onglet Générations, profil par profil.</div>

<!--
Comparer un jeune salarié à un ancien cadre dirigeant, ce serait comparer des choses différentes. Alors comparons à profil égal : le même métier, le même salaire, à deux générations d'écart.

Nés en 1947, partis à la retraite en 2007 : le smicard a reçu 2,44 euros pour un euro cotisé, le salaire médian 2,37 euros, le cadre dirigeant 2,13 euros.

[click] Nés en 1995 : 1,27 euro pour le smicard, 1,48 pour le salaire médian, 1,15 pour le cadre dirigeant. En rendement, de 3,2 à 0,7 % par an pour le smicard, de 2,8 à 0,5 % pour le cadre dirigeant.

[click] La leçon est simple : quel que soit le métier, chaque euro cotisé rapporte bien moins aux jeunes qu'à leurs aînés, du SMIC au cadre dirigeant. Et comme les cotisations de tous les actifs paient toutes les pensions en cours, on demande aux plus modestes des futurs retraités de payer pour les plus aisés des retraités actuels. C'est, en euros, ce que j'appelle le hold-up social des boomers.
-->

---
glow: bottom-left
glowSeed: 87
---

# Les régimes spéciaux : partir plus tôt, avec l'aide de l'impôt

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
    <div class="mt-2 text-white/60">de subvention de l'État par an à la SNCF, pour 2,0 Md€ de cotisations : peu de cotisants pour beaucoup de retraités</div>
  </div>
</div>

<div class="footnote mt-8">Drees, Les retraités et les retraites, édition 2025 (fiche 15) ; COR, fiche régime de la SNCF.</div>

<!--
Les injustices ne sont pas qu'entre générations. Elles sont aussi entre régimes.

Fin 2023, dans les régimes de la RATP, de la SNCF et des industries électriques et gazières, on part en moyenne entre 56,2 et 59,8 ans.

[click] Au régime général, celui des salariés du privé : 63 ans et demi.

[click] Et c'est l'impôt de tous qui comble l'écart : le régime de la SNCF reçoit chaque année 3,2 milliards d'euros de subvention de l'État, pour 2 milliards de cotisations. Une grande part de cet écart vient de sa démographie, peu de cotisants pour beaucoup de retraités ; le reste, de règles plus favorables.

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

<div class="text-white/55 text-lg">Salaire médian, né·e en 1995, qui commence sa carrière, si rien ne change.</div>

<div class="grid grid-cols-4 gap-4 mt-6 text-center">
  <div class="card !py-5">
    <div class="text-4xl whitespace-nowrap font-bold text-rose-300"><CountUp :value="98" /> Md€</div>
    <div class="mt-2 text-sm text-white/60">de déficit en 2070 (COR) : non financé, il s'accumule en dette</div>
  </div>
  <div v-click class="card !py-5">
    <div class="text-4xl whitespace-nowrap font-bold text-sky-300"><CountUp :value="591" /> k€</div>
    <div class="mt-2 text-sm text-white/60">de pensions sur toute la retraite : +1,2 % par an, contre +1,9 % placées</div>
  </div>
  <div v-click class="card !py-5">
    <div class="text-4xl whitespace-nowrap font-bold text-amber-300"><CountUp :value="0" :from="663" /> €</div>
    <div class="mt-2 text-sm text-white/60">transmis aux héritiers ; placées, ses cotisations auraient formé 663 k€</div>
  </div>
  <div v-click class="card !py-5">
    <div class="text-4xl whitespace-nowrap font-bold text-rose-300">2,1 Md€</div>
    <div class="mt-2 text-sm text-white/60">par an retirés du Fonds de réserve depuis 2011 pour la dette sociale : une dette de plus</div>
  </div>
</div>

<div v-click class="mt-6 text-center text-lg text-white/80">Pas de réserve, pas de capital, un déficit non financé : la répartition seule ne rendra plus aux jeunes une retraite rentable.</div>

<div class="footnote mt-4">Déficit : COR, rapport annuel 2026. Fonds de réserve : rapports annuels du FRR. Euros constants 2026, cotisations au taux légal, espérance de vie de chaque génération ; simulateur, onglet Système mixte, scénario « Statu quo ».</div>

<!--
On entend souvent : ne touchons à rien, le système tient. Prenons un jeune, salaire médian, né en 1995, qui commence sa carrière, et regardons ce que le statu quo lui réserve.

D'abord, le système n'est pas financé : selon le COR, il manquera 98 milliards d'euros en 2070, 2,4 % du PIB, et ce déficit s'accumule en dette, année après année.

[click] Ce jeune recevra 591 000 euros de pensions sur toute sa retraite, en euros d'aujourd'hui : un rendement de 1,2 % par an, un tiers de moins qu'un placement prudent, qui donnerait 1,9 %.

[click] Et à son décès, rien ne sera transmis : zéro euro. Placées, les mêmes cotisations auraient formé un capital de 663 000 euros à son départ, qui continuerait de rapporter et reviendrait à ses enfants.

[click] Et ce qui avait été mis de côté pour les boomers a été consommé : depuis 2011, le Fonds de réserve pour les retraites verse 2,1 milliards d'euros par an pour rembourser la dette sociale. L'épargne prévue pour demain a payé les déficits d'aujourd'hui : c'est une dette de plus, que les jeunes rembourseront.

[click] Pas de réserve, pas de capital, un déficit que personne ne finance : la répartition seule ne rendra plus aux jeunes une retraite rentable.
-->

---
glow: bottom
glowSeed: 103
---

# Rendre justice coûterait 15 % du PIB, chaque année

<div class="text-white/70 text-lg">Rendre justice, ce serait augmenter les pensions de ceux qui partent à partir de 2027, pour que leurs cotisations leur rapportent autant qu'à leurs parents, nés trente ans plus tôt.</div>

<div class="mt-7 flex flex-col gap-3 text-lg">
  <div class="grid grid-cols-[13rem_1fr_5rem] items-center gap-4"><span>Statu quo</span><div class="h-5 rounded-r bg-white/45" style="width: 10%" /><b class="text-right">1,5 %</b></div>
  <div class="grid grid-cols-[13rem_1fr_5rem] items-center gap-4"><span>La proposition</span><div class="h-5 rounded-r bg-rose-400" style="width: 25.3%" /><b class="text-right">3,8 %</b></div>
  <div v-click class="grid grid-cols-[13rem_1fr_5rem] items-center gap-4"><span>Rendre justice <span class="text-white/50 text-sm">(personne ne le propose)</span></span><div class="h-5 rounded-r hatch" style="width: 100%" /><b class="text-right">15,0 %</b></div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">Donner aux jeunes le rendement de leurs parents coûterait <b class="text-white">près de quatre fois</b> la proposition. Personne ne le paiera.</div>

<div class="footnote mt-4">Coût moyen en % du PIB chaque année, de 2027 à 2100 : déficit du statu quo, plus la transition ou la compensation. Les parents : la génération née en 1955, celle des parents des actifs de 2027 (+2,1 % par an). Simulateur, onglet Système mixte.</div>

<!--
Alors, combien coûterait la justice ? Le simulateur le calcule : c'est ce que j'appelle la compensation d'équité. C'est ce qu'il faudrait verser aux générations qui partent à partir de 2027 pour que leurs cotisations leur rapportent autant qu'à leurs parents : la génération née vers 1955, les parents des actifs d'aujourd'hui, qui ont obtenu 2,1 % par an au-dessus des prix.

En moyenne chaque année, de 2027 à 2100 : le statu quo coûte 1,5 % du PIB, pour combler son déficit. La proposition que je vais vous présenter coûte 3,8 %, transition et retour à 62 ans compris.

[click] Rendre justice coûterait 15 % du PIB, chaque année.

[click] Près de quatre fois la proposition. Personne ne propose de verser cette compensation : personne ne peut la payer. Ce chiffre mesure l'ampleur de l'écart entre générations, pas une dépense ; et il montre que la transition, à côté, est raisonnable.
-->

---
glow: right
glowSeed: 105
---

# Les injustices, en un coup d'œil

<div class="grid grid-cols-3 gap-3 mt-5 text-sm">
  <div class="card !py-3"><b class="text-amber-300">Entre générations</b><div class="text-white/70 mt-1">3,72 € reçus pour 1 € cotisé par la génération de 1930, 1,50 € par celle de 1977</div></div>
  <div class="card !py-3"><b class="text-amber-300">Parents et enfants</b><div class="text-white/70 mt-1">à 30 ans, une cotisation de 15,5 % puis de 26,2 % du salaire ; un logement de 2,6 puis de 4,3 années de revenu</div></div>
  <div class="card !py-3"><b class="text-amber-300">La démographie</b><div class="text-white/70 mt-1">4 cotisants par retraité en 1960, 1,2 en 2070 : les générations les moins nombreuses paient</div></div>
  <div class="card !py-3"><b class="text-amber-300">Le niveau de vie</b><div class="text-white/70 mt-1">les retraités au niveau de vie moyen (100,2 %) ; les jeunes actifs paient plus cher logement et cotisations</div></div>
  <div class="card !py-3"><b class="text-amber-300">Le covid</b><div class="text-white/70 mt-1">94 % des décès après 65 ans ; les restrictions et la dette pour les jeunes</div></div>
  <div class="card !py-3"><b class="text-amber-300">À profil égal</b><div class="text-white/70 mt-1">cadre dirigeant : 2,13 € pour 1 € s'il est né en 1947, 1,15 € en 1995 ; smicard : 2,44 €, puis 1,27 €</div></div>
  <div class="card !py-3"><b class="text-rose-300">Les régimes spéciaux</b><div class="text-white/70 mt-1">départ entre 56 et 60 ans, contre 63,5 ans au régime général ; 3,2 Md€ de subvention par an à la SNCF</div></div>
  <div class="card !py-3"><b class="text-rose-300">L'espérance de vie</b><div class="text-white/70 mt-1">6,4 ans de moins pour un ouvrier que pour un cadre, pour la même durée de cotisation</div></div>
  <div class="card !py-3"><b class="text-rose-300">Le statu quo</b><div class="text-white/70 mt-1">98 Md€ de déficit en 2070, rien de transmis, le Fonds de réserve mis au service de la dette ; la justice coûterait 15 % du PIB par an</div></div>
</div>

<div v-click class="mt-5 text-center text-lg text-white/80">Neuf injustices, qui pèsent surtout sur les mêmes : <b class="text-white">les plus jeunes, et les plus modestes</b>.</div>

<!--
Je résume les injustices sur une seule diapositive.

Entre générations : 3,72 euros reçus pour un euro cotisé par la génération de 1930, 1,50 euro par celle de 1977. Entre parents et enfants : à 30 ans, une cotisation presque doublée, un logement presque deux fois plus cher. La démographie : de quatre cotisants par retraité à 1,2, et ce sont les générations les moins nombreuses qui paient. Le niveau de vie : les retraités ont rejoint la moyenne, les jeunes actifs paient plus cher. Le covid : les plus âgés protégés, les jeunes qui en portent le coût. À profil égal, chaque métier perd d'une génération à l'autre. Les régimes spéciaux, qui partent plus tôt, avec l'aide de l'impôt. L'espérance de vie : l'ouvrier cotise autant que le cadre, pour une retraite plus courte. Et le statu quo, qui ne finance rien et ne transmet rien.

[click] Neuf injustices, qui pèsent surtout sur les mêmes : les plus jeunes, et les plus modestes.
-->

---
glow: left
glowSeed: 107
---

# Un hold-up social : les générations nées avant 1960

<div class="mt-4 flex flex-col gap-2 text-lg">
  <div v-click class="card"><span class="i-ph-scales-duotone text-amber-300 mr-3" />Pour chaque euro cotisé, les générations nées avant 1960 ont reçu bien plus que les suivantes.</div>
  <div v-click class="card"><span class="i-ph-hand-coins-duotone text-amber-300 mr-3" />On demande encore aux plus modestes des futurs retraités de payer pour les plus aisés des retraités actuels.</div>
  <div v-click class="card"><span class="i-ph-calendar-x-duotone text-amber-300 mr-3" />1983 : la retraite à 60 ans au lieu de 65, cinq années de pension accordées sans épargne, pendant que l'espérance de vie à 60 ans gagnait encore 2,4 et 2,6 ans sur les deux septennats de François Mitterrand, puis 6,3 et 5,4 ans depuis.</div>
  <div v-click class="card"><span class="i-ph-users-three-duotone text-amber-300 mr-3" />Nombreux, les boomers votent plus que les jeunes : certains parlent de gérontocratie. En 2023, trois ans après le covid, la réforme a encore reporté l'effort sur les suivants.</div>
  <div v-click class="card"><span class="i-ph-hourglass-medium-duotone text-amber-300 mr-3" />Le hold-up est derrière nous : place à la cigale et la fourmi.</div>
</div>

<!--
Je résume cette partie, et je pèse mes mots.

[click] Pour chaque euro cotisé, les générations nées avant 1960, les boomers, ont reçu bien plus que celles qui ont suivi.

[click] Et aujourd'hui encore, on demande aux plus modestes des futurs retraités de payer pour les plus aisés des retraités actuels. C'est ce que j'appelle un hold-up social, celui des boomers : non pas un vol commis par des personnes, mais un transfert inscrit dans les règles, que les jeunes paient chaque mois.

[click] Le point de départ date de 1983. L'ordonnance du 26 mars 1982 abaisse l'âge de la retraite de 65 à 60 ans : cinq années de pension accordées d'un coup, sans épargne en face. Et pendant les deux septennats de François Mitterrand, de 1981 à 1995, l'espérance de vie à 60 ans gagne encore 2,4 ans pour les hommes et 2,6 ans pour les femmes ; depuis 1983, 6,3 et 5,4 ans. Chaque année gagnée est une année de pension en plus, jamais financée.

[click] Les boomers sont nombreux, et ils votent plus que les jeunes : certains parlent de gérontocratie. Le mot est fort ; les chiffres que vous venez de voir montrent le déséquilibre. Et la réforme de 2023, trois ans à peine après les efforts demandés aux jeunes pendant le covid, a encore reporté l'effort sur les générations suivantes : jusqu'à 64 ans pour les plus jeunes, quand leurs parents partaient à 60.

[click] Le hold-up est derrière nous : on ne le réparera pas en reprenant aux aînés leurs droits, qui seront respectés. Mais pour toutes les générations nées après 1960, la répartition seule ne rendra plus une retraite rentable. La seule alternative : la cigale et la fourmi, ensemble. Et chaque année d'attente alourdit la facture des plus jeunes. Voici comment.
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
  <div class="mt-4 text-xl text-white/70">La cigale et la fourmi, génération par génération, sans léser personne</div>
  <div class="mt-8 text-base text-white/50">T0 : la première année après la loi. Dans les chiffres qui suivent, T0 = 2027.</div>
</div>

<!--
Quatrième partie, la plus importante : la solution. Basculer vers un système mixte, la cigale et la fourmi ensemble, répartition et capitalisation, génération par génération, sans retirer à personne les droits qu'il a acquis. C'est la seule alternative pour retrouver, à terme, une retraite rentable pour tous.

Une convention pour la suite : T0, c'est la première année après le vote de la loi. Le simulateur a besoin d'une date : dans les chiffres, T0 est 2027. Si la loi arrive plus tard, tout se décale d'autant, et nous verrons ce que coûte chaque année de retard.
-->

---
glow: right
glowSeed: 115
---

# Le principe : la cigale et la fourmi

<div class="mt-10 card !p-6">
  <div class="flex h-14 rounded-xl overflow-hidden text-lg font-bold">
    <div class="flex items-center justify-center bg-amber-500/80" style="width: 66%">66 % placés sur un compte à son nom</div>
    <div class="flex items-center justify-center bg-[#6B8AF2]/80" style="width: 34%">34 % en répartition</div>
  </div>
  <div class="mt-3 text-white/60 text-center">À terme, la cotisation retraite de chaque actif</div>
</div>

<div class="grid grid-cols-2 gap-6 mt-8">
  <div v-click class="card"><b>La fourmi, la capitalisation,</b> ne dépend pas du nombre de cotisants : elle rend la retraite à nouveau rentable.</div>
  <div v-click class="card"><b>La cigale, la répartition,</b> garde la solidarité entre générations : pensions minimales, réversion, accidents de la vie.</div>
</div>

<!--
Le principe est simple. À terme, la cotisation retraite de chaque actif est partagée en deux : 66 % placés sur un compte de retraite à son nom ; 34 % qui restent en répartition et paient les pensions en cours.

C'est l'équilibre que la Suisse a choisi depuis 1985.

[click] La fourmi, la part capitalisée, ne dépend plus du nombre de cotisants par retraité : elle protège les générations futures du choc démographique, et rend la retraite à nouveau rentable.

[click] La cigale, la part en répartition, garde ce que la répartition fait de mieux : la solidarité. Les pensions minimales, la réversion, les accidents de la vie.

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
    <div v-click class="flex justify-between text-white/70"><span>Coût de la transition en 2030</span><b class="text-white">68 Md€</b></div>
  </div>
  <div class="card !p-6 opacity-80">
    <div class="kicker">En ligne droite</div>
    <div class="mt-3 text-2xl font-bold text-white/70 whitespace-nowrap">66 · 55 · 44 · 33 · 22 · 11 · 0 %</div>
    <div v-click="1" class="mt-4 flex justify-between text-white/60"><span>Part placée en 2027</span><b>30 %</b></div>
    <div v-click="2" class="flex justify-between text-white/60"><span>Coût de la transition en 2030</span><b>98 Md€</b></div>
  </div>
</div>

<div v-click class="mt-8 text-center text-lg text-white/80">Le même but, 66 % pour tous ; un départ plus doux : près d'un tiers de besoin en moins les premières années.</div>

<!--
Pourquoi une courbe ? Les parts suivent une courbe au carré : 66, 46, 29, 17, 7, 2 et 0 %. Comparez avec une ligne droite : 66, 55, 44, 33, 22, 11, 0.

[click] Avec la courbe, la part placée de toutes les cotisations n'est que de 19 % en 2027, contre 30 % en ligne droite.

[click] Et le coût de la transition en 2030 tombe à 68 milliards, contre 98, retour à 62 ans compris.

[click] Le but est le même, 66 % pour tous à terme. Mais le départ est plus doux : ceux qui sont proches de la retraite placent très peu, et le besoin de financement des premières années baisse de près d'un tiers.
-->

---
glow: left
glowSeed: 131
---

# Les droits de chacun sont respectés

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6">
    <div class="kicker">Départ à T0 (2027)</div>
    <div class="mt-3 text-3xl font-bold whitespace-nowrap text-sky-300">100 %</div>
    <div class="mt-2 text-white/60">de la pension par répartition : rien n'a été placé.</div>
  </div>
  <div v-click class="card !p-6">
    <div class="kicker">Départ en 2045</div>
    <div class="mt-3 text-3xl font-bold whitespace-nowrap"><span class="text-sky-300">97 %</span> <span class="text-amber-300">+ 5 %</span></div>
    <div class="mt-2 text-white/60">7 % placés pendant 18 ans : la pension par répartition, plus une rente de 5 %. Au total, <b class="text-white">101 %</b>.</div>
  </div>
  <div v-click class="card !p-6">
    <div class="kicker">Départ en 2070</div>
    <div class="mt-3 text-3xl font-bold whitespace-nowrap"><span class="text-sky-300">34 %</span> <span class="text-amber-300">+ 115 %</span></div>
    <div class="mt-2 text-white/60">66 % placés toute la carrière : la rente dépasse à elle seule la pension du statu quo. Au total, <b class="text-white">149 %</b>.</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">Le manque de cotisations est <b class="text-white">prêté à l'État par les cotisants eux-mêmes</b>, jamais retiré des droits acquis.</div>

<div class="footnote mt-4">En % de la première pension du statu quo, salaire moyen, salarié du privé, euros constants, arrondis. Agent public, dont seules les cotisations au taux commun sont placées : 99 % + 2 % en 2045, 74 % + 46 % en 2070. La rente vient de l'épargne prêtée à l'État (prix + 1,5 %). Simulateur, onglet Système mixte.</div>

<!--
Un principe non négociable : les droits de chacun sont respectés. Et pour que personne ne croie toucher moins, voici la pension en pourcentage de celle du statu quo, rente comprise.

[click] Quelqu'un qui part à T0 n'a rien placé : il touche 100 % de sa pension par répartition, exactement comme prévu.

[click] Quelqu'un qui part en 2045 a placé 7 % pendant ses 18 dernières années : il garde 97 % de sa pension par répartition, et touche en plus une rente d'environ 5 % : 101 % au total.

[click] Et quelqu'un qui part en 2070 a placé 66 % toute sa carrière : il ne garde que 34 % de pension par répartition, mais sa rente vaut 115 % de la pension du statu quo. Au total, 149 %. C'est le cas d'un salarié du privé, dont les cotisations financent la pension. Pour un agent public, seules les cotisations au taux commun sont placées, environ 40 % de ce qui finance sa pension : il garde 74 % de sa pension et touche une rente de 46 %, 120 % au total.

[click] Pendant la transition, il manque des cotisations dans les caisses, puisqu'une partie est placée. Ce manque, ce sont les cotisants eux-mêmes qui le prêtent à l'État, par leur épargne. Il n'est jamais retiré des droits acquis. Sans emprunt, il faudrait baisser toutes les pensions de 13 % dès 2027, y compris celles de ceux qui n'ont rien placé : ce serait leur faire payer deux fois.
-->

---
glow: right
glowSeed: 135
---

# L'épargne prêtée à l'État

<div class="grid grid-cols-[1fr_1.2fr] gap-8 mt-10 items-center">
  <div class="card !py-8 text-center">
    <div class="text-5xl font-bold text-emerald-300">prix + <CountUp :value="1.5" :decimals="1" /> %</div>
    <div class="mt-2 text-white/60">par an, garantis par l'État : un prêt indexé sur l'inflation (comme les OATi), la valeur de l'épargne conservée, plus une marge</div>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card">L'épargne des comptes de retraite est <b>prêtée à l'État</b>, qui s'en sert pour payer les pensions pendant la transition.</div>
    <div v-click class="card">Ni risque de marché, ni risque d'inflation : <b>l'État est le garant du mécanisme</b>. Sans cette garantie, aucune capitalisation ne tient face à une inflation comme celle de 1974-1984.</div>
    <div v-click class="card">Comme le Livret A finance le logement social : les Français financent leur propre transition. <b>Les intérêts reçus par le fonds sont placés</b> : plus de 500 Md€ en 2052, un fonds souverain géré publiquement.</div>
  </div>
</div>

<!--
Où va l'épargne ? C'est le point central de la proposition.

L'épargne placée sur les comptes de retraite est prêtée à l'État, par un prêt indexé sur l'inflation, comme les OATi qui existent déjà : la valeur de l'argent placé est conservée, plus une marge de 1,5 % par an. Pour repère, l'OAT à dix ans rapportait 3,4 % en 2025, soit 1,6 % au-dessus des prix.

[click] L'État s'en sert pour payer les pensions en cours pendant la transition. L'argent qui manque dans les caisses de répartition, ce sont les épargnants eux-mêmes qui le prêtent.

[click] Ni risque de marché, ni risque d'inflation : l'État est le garant du mécanisme. C'est la condition de tout le système : sans garantie de la valeur de l'épargne, il n'y a que « chacun pour soi, et advienne que pourra ».

[click] C'est le même mécanisme que le Livret A, qui finance le logement social par la Caisse des dépôts. C'est un pari de confiance : les Français ont confiance en leur propre économie. Et les intérêts que le fonds reçoit chaque année, il les place, dans une gestion publique à bas coût : plus de 500 milliards d'euros en 2052, 2 700 en 2070. C'est la part de l'épargne qui devient du capital réel, et le fonds devient un fonds souverain ; l'épargnant n'en porte pas le risque, l'État garantit.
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
      <div class="text-5xl font-bold"><span class="text-rose-300">97 %</span> <span class="text-white/70">&lt;</span> <span class="text-amber-300">111 %</span></div>
      <div class="mt-2 text-white/60">du PIB en 2052 : dette de transition &lt; épargne des Français</div>
    </div>
    <div v-click class="card"><b>L'écart, 15 % du PIB</b> : les intérêts reçus par le fonds, qu'il place. <b>Règle d'or</b> : le fonds ne peut jamais être en déficit ; sinon, le prélèvement comble l'écart.</div>
    <div v-click class="card"><b>52 Md€</b> d'intérêts versés aux épargnants français en 2052, au lieu de prêteurs étrangers.</div>
  </div>
</div>

<!--
Voici le graphique qui le montre. En orange, l'épargne retraite des Français ; en rouge, la dette de transition, celle que l'État contracte pour payer les pensions pendant que les cotisations partent vers l'épargne ; en gris, la dette que le statu quo accumule de toute façon.

En 2052, la dette de transition atteint 97 % du PIB. Mais l'épargne des Français atteint 111 % : elle est plus grande que la dette qu'elle finance.

[click] Pourquoi l'épargne dépasse-t-elle la dette ? Pendant les premières décennies, les deux avancent presque ensemble : chaque euro placé est prêté à l'État. L'écart, c'est l'intérêt : payé chaque année par un prélèvement affiché, jamais empilé dans la dette, il est versé au fonds, crédité sur les comptes, et le fonds le place. Ces intérêts accumulés font 15 % du PIB en 2052, 67 % en 2070 : c'est le portefeuille du fonds, en plus de sa créance sur l'État, un fonds souverain géré publiquement, qui doit rapporter au moins la garantie ; s'il rapportait moins, l'État compléterait. Et une règle d'or, inscrite dans la loi : le fonds ne peut jamais être en déficit, sa créance sur l'État et son portefeuille couvrent toujours les comptes ; sinon, le prélèvement comble l'écart. Avec les réglages par défaut, elle n'a jamais à se déclencher. Si le fonds reprêtait tout à l'État au lieu de placer, la dette serait égale à l'épargne et le prélèvement devrait en payer tous les intérêts : nous le chiffrerons dans les objections.

[click] En 2052, ce sont 52 milliards d'euros d'intérêts qui sont versés à des épargnants français, au lieu de prêteurs étrangers. La dette existe, elle est due, elle est payée, et elle est détenue par ceux qui la financent : les futurs retraités.
-->

---
glow: left
glowSeed: 142
---

# Ce que c'est, ce que ce n'est pas

<div class="grid grid-cols-3 gap-5 mt-4 text-[0.95rem]">
  <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 50%)">
    <div class="kicker">Ce que c'est</div>
    <div class="mt-2 text-white/85">Un compte à votre nom, garanti par l'État en valeur réelle (prix + 1,5 %), transmissible. Les cotisations placées sont prêtées à l'État, qui paie les pensions en cours. Les intérêts, payés chaque année par les bénéfices, les gros salaires et les grands héritages, sont placés par le fonds : <b>un fonds souverain</b>, plus de 500 Md€ en 2052.</div>
  </div>
  <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)">
    <div class="kicker">Ce que ce n'est pas</div>
    <div class="mt-2 text-white/85">Pas des comptes en Bourse : aucun frais, aucun fonds à choisir, aucun risque pour l'épargnant ; rien du Chili. Pas de l'argent nouveau pendant la transition : les cotisations placées paient les pensions en cours, comme aujourd'hui. <b>Ce qui change, ce sont les règles</b> : le rendement garanti, le compte à soi, et qui paie.</div>
  </div>
  <div v-click class="card !p-4" style="border-color: rgb(56 189 248 / 50%)">
    <div class="kicker">Ce à quoi cela ressemble</div>
    <div class="mt-2 text-white/85">Aux <b>comptes notionnels de la Suède</b> (1999) : des droits inscrits sur un compte, financés au jour le jour, avec un frein automatique. Trois différences : une garantie en valeur réelle plutôt qu'une indexation sur les salaires ; un compte transmissible ; un surcoût payé par les bénéfices, les gros salaires et les grands héritages plutôt que par les cotisants.</div>
  </div>
</div>

<div v-click class="mt-5 text-center text-lg text-white/80">Pas de magie : un gain chiffré et décomposé, <b class="text-white">+21 % de la capitalisation seule, +20 % de la marge garantie, +8 % de qui paie les intérêts</b>.</div>

<div class="footnote mt-2">Suède : comptes notionnels (inkomstpension, 16 points de cotisation) et mécanisme d'équilibrage automatique depuis 1999 ; 2,5 points placés (premiepension). Décomposition : simulateur, onglet Système mixte (garantie égale à la croissance et intérêts payés par tous les salaires ; puis la marge ; puis qui paie).</div>

<!--
Disons nous-mêmes ce que c'est, avant qu'un économiste ne le dise à notre place.

[click] Ce que c'est : un compte à votre nom, garanti par l'État en valeur réelle, prix plus 1,5 %, et transmissible. Les cotisations placées sont prêtées à l'État, qui s'en sert pour payer les pensions en cours. Les intérêts, payés chaque année par les bénéfices, les gros salaires et les grands héritages, sont placés par le fonds : un fonds souverain, plus de 500 milliards d'euros en 2052.

[click] Ce que ce n'est pas : des comptes en Bourse. Aucun frais, aucun fonds à choisir, aucun risque pour l'épargnant ; rien du Chili. Et ce n'est pas de l'argent nouveau pendant la transition : les cotisations placées paient les pensions en cours, exactement comme aujourd'hui. Ce qui change, ce sont les règles : le rendement garanti, le compte à soi, et qui paie les intérêts.

[click] Ce à quoi cela ressemble : aux comptes notionnels de la Suède, depuis 1999. Des droits inscrits sur un compte, financés au jour le jour, avec un frein automatique quand les comptes ne sont plus couverts. Trois différences : une garantie en valeur réelle plutôt qu'une indexation sur les salaires ; un compte transmissible ; et un surcoût payé par les bénéfices, les gros salaires et les grands héritages plutôt que par les cotisants. Et, en plus, le fonds place les intérêts : c'est là que se construit du capital réel.

[click] Pas de magie. Le gain d'un salarié du privé, 49 %, est chiffré et décomposé : vingt et un points viennent de la capitalisation seule, ce qu'elle rend quand la garantie égale la croissance et que tous les salariés paient les intérêts ; vingt de la marge garantie ; huit de qui paie les intérêts. Un agent public gagne environ 20 % : ses cotisations au taux commun ne financent qu'une part de sa pension, et seule cette part est placée. Le dire, c'est le rendre discutable, donc crédible.
-->

---
glow: bottom
glowSeed: 143
---

# Comment financer la transition

<div class="text-white/70 text-lg">Une part des cotisations part sur les comptes : il manque de quoi payer les pensions en cours. Ce manque est <b class="text-white">prêté à l'État par les cotisants eux-mêmes</b>, sur leur épargne ; chaque année, on en paie les intérêts, et chacun fait un effort selon ses moyens.</div>

<div class="grid grid-cols-3 gap-6 mt-5 text-center">
  <div v-click class="card !py-4">
    <span class="i-ph-armchair-duotone text-3xl text-sky-300" />
    <div class="mt-1 text-lg font-semibold leading-tight">Les retraités de 70 ans et plus</div>
    <div class="mt-2 text-sm text-white/60">pensions gelées 24 mois : −3,5 % de pouvoir d'achat, <b class="text-white">52 € par mois</b> sur une pension de 1&nbsp;486 € ; les 20 % de pensions les plus petites épargnées</div>
  </div>
  <div v-click class="card !py-4">
    <span class="i-ph-briefcase-duotone text-3xl text-teal-300" />
    <div class="mt-1 text-lg font-semibold leading-tight">Les actifs</div>
    <div class="mt-2 text-sm text-white/60">aucune cotisation en plus ; seule la part des salaires au-dessus de 3,3 SMIC brut paie une part des intérêts. Salaire médian : <b class="text-white">0 €</b></div>
  </div>
  <div v-click class="card !py-4">
    <span class="i-ph-bank-duotone text-3xl text-emerald-300" />
    <div class="mt-1 text-lg font-semibold leading-tight">Les entreprises et les grands héritages</div>
    <div class="mt-2 text-sm text-white/60">au moins <b class="text-white">85 %</b> des intérêts, par les bénéfices et par les revenus du fonds des héritages</div>
  </div>
</div>

<div v-click class="mt-5 text-center text-lg text-white/80">Pas de cotisation de transition : personne ne paie deux fois.</div>

<!--
Comment financer la transition ? En une phrase : une partie des cotisations part sur les comptes de chacun ; il manque donc de quoi payer les pensions en cours ; ce manque, les cotisants le prêtent eux-mêmes à l'État, et chaque année, on en paie les intérêts. Reste à dire qui fait l'effort : chacun selon ses moyens, et d'abord ceux que le système a le mieux servis.

[click] Les retraités de 70 ans et plus : leurs pensions sont gelées pendant 24 mois. Avec l'inflation, c'est 3,5 % de pouvoir d'achat en moins, une fois pour toutes : 52 euros par mois sur une pension de 1 486 euros. Les 20 % de pensions les plus petites sont épargnées, et la perte est plafonnée à 4 %. Les retraités plus jeunes, partis récemment, ont été moins bien servis par le système : ils ne sont pas gelés. Au total, 65 milliards d'euros sur quinze ans : un effort symbolique autant que financier.

[click] Les actifs : pas un point de cotisation en plus. Leur part des intérêts, 15 % au plus, n'est payée que par la part des salaires au-dessus de 3,3 SMIC brut : un salarié sur dix. Pour un salaire médian : zéro euro.

[click] Les 85 % restants, au moins, sont payés par les bénéfices des entreprises et par les revenus du fonds des héritages. Voyons pourquoi eux.

[click] Et pas de cotisation de transition : elle ferait payer les actifs deux fois, une fois par la cotisation, une fois par les intérêts.
-->

---
glow: top-right
glowSeed: 141
---

# Qui paie les intérêts, et pourquoi eux

<div class="text-white/55 text-lg">63 Md€ d'intérêts en 2052, payés chaque année, jamais empruntés.</div>

<div class="grid grid-cols-3 gap-5 mt-3 text-sm">
  <div v-click class="card !p-4">
    <div class="flex items-baseline gap-2"><span class="text-3xl font-bold text-emerald-300">68 %</span><b class="text-base">Les entreprises</b></div>
    <div class="text-white/60 mt-1">43 Md€ en 2052, 7,2 % de leur excédent brut, 13 % en 2070 : la plus grosse part.</div>
    <div class="mt-3 text-white/85"><b>Pourquoi elles.</b> Leurs bénéfices viennent de la consommation de tous, retraités compris. Payer ces intérêts, c'est investir dans le pouvoir d'achat de leurs clients de demain, et lisser les à-coups de l'économie. Et l'inflation, elles l'ont peu subie : elles l'ont répercutée sur le consommateur final, qui l'a prise de plein fouet.</div>
  </div>
  <div v-click class="card !p-4">
    <div class="flex items-baseline gap-2"><span class="text-3xl font-bold text-teal-300">15 %</span><b class="text-base">Les gros salaires</b></div>
    <div class="text-white/60 mt-1">au plus, sur la seule part au-dessus de 3,3 SMIC brut (un salarié sur dix) : 50 € par mois pour 1 000 € au-dessus du seuil en 2052, 10 % au plus en 2082.</div>
    <div class="mt-3 text-white/85"><b>Pourquoi eux.</b> Une plus grande capacité à contribuer ; et un salaire de cadre ou de dirigeant repose aussi sur le travail d'équipes plus modestes. Leur part est un juste retour vers les retraites de tous.</div>
  </div>
  <div v-click class="card !p-4">
    <div class="flex items-baseline gap-2"><span class="text-3xl font-bold text-violet-300">17 %</span><b class="text-base">Les grands héritages</b></div>
    <div class="text-white/60 mt-1">11 Md€ en 2052, 25 % en 2100, 25 % au plus, par les revenus du fonds public qui garde le surplus.</div>
    <div class="mt-3 text-white/85"><b>Pourquoi eux.</b> Le mérite d'un patrimoine revient à ceux qui l'ont bâti, pas à leurs enfants ; et il s'est formé au moment propice, celui des générations les mieux servies par la retraite. À terme, le fonds devient un fonds souverain : ses revenus paient une part croissante.</div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">Gain net d'un départ en 2070 : <b class="text-emerald-300">+49 %</b> pour un salarié du privé (+21 % de la capitalisation seule, +20 % de la marge garantie, +8 % de qui paie les intérêts), +20 % pour un agent public.</div>

<div class="footnote mt-1">Simulateur, onglet Système mixte. Insee Première n° 2020 (salaires) et n° 2105 (excédent brut) ; CAE, note n° 69 (2021).</div>

<!--
Le point que tout opposant attaquera, alors disons-le nous-mêmes : qui paie les intérêts, et pourquoi eux ? En 2052, 63 milliards d'euros, payés chaque année ; le simulateur montre la répartition année par année jusqu'en 2100.

[click] La plus grosse part revient aux entreprises : 68 %, 43 milliards en 2052, 7,2 % de leur excédent brut d'exploitation, 13 % en 2070. Pourquoi elles ? Parce que leurs bénéfices viennent de la consommation de tous, retraités compris : un retraité qui a les moyens de vivre est un client. Payer ces intérêts, c'est investir dans le pouvoir d'achat de leurs clients de demain, et lisser les à-coups de l'économie. Et l'inflation, les entreprises l'ont peu subie : elles l'ont répercutée dans leurs prix, et c'est le consommateur final qui l'a prise de plein fouet, épargne comprise. Il est logique que leurs bénéfices paient les intérêts des capitaux de retraite.

[click] Les gros salaires paient 15 % au plus, et seulement sur la part de chaque salaire au-dessus de 3,3 SMIC brut, environ 6 260 euros brut par mois : un salarié sur dix. En 2052, 50 euros par mois pour chaque tranche de 1 000 euros au-dessus du seuil ; 10 % au plus en 2082, dont 3 points pour les intérêts du déficit du statu quo, que le système actuel exige de toute façon. Pourquoi pas davantage ? Parce qu'au seuil, le taux marginal est déjà de 42 à 54 %, cotisations, CSG et impôt compris : avec un tiers des intérêts, il aurait dépassé les deux tiers que le Conseil constitutionnel tient pour confiscatoires. Pourquoi eux ? Ils ont une plus grande capacité à contribuer ; et un salaire de cadre ou de dirigeant repose aussi sur le travail d'équipes plus modestes. Leur part est un juste retour vers les retraites de tous.

[click] Les grands héritages, enfin : le fonds public qui garde le surplus des héritages plafonnés paie avec ses revenus, 11 milliards en 2052, 17 % des intérêts, 25 % en 2100, un quart au plus. Pourquoi eux ? Parce que le mérite d'un patrimoine revient à ceux qui l'ont bâti, pas à leurs enfants, qui n'y sont pour rien ; et ce patrimoine s'est formé au moment propice, celui des générations les mieux servies par la retraite, les boomers aujourd'hui. À terme, ce fonds, qui reçoit des parts d'entreprises, des titres, des immeubles, devient un fonds souverain : ses revenus paient une part croissante.

[click] Le gain des générations futures est calculé net de ce qu'elles paient : plus 49 % pour un départ en 2070, pour un salarié du privé. Vingt et un points viennent de la capitalisation elle-même, de ce qu'elle ne dépend plus du nombre de cotisants ; vingt de la marge garantie au-dessus de la croissance ; huit de qui paie les intérêts, les bénéfices, les gros salaires et les grands héritages plutôt que tous les salariés. Pour un agent public, dont les cotisations au taux commun ne financent qu'une part de la pension, le gain est d'environ 20 %. Nous ne le promettons pas : nous le montrons, et nous le décomposons.
-->

---
glow: right
glowSeed: 147
---

# La dette des choix passés, mise au grand jour

<div class="grid grid-cols-[1fr_1.35fr] gap-7 mt-5">
  <div class="card !py-6 text-center self-start">
    <div class="kicker">La transition</div>
    <div class="mt-2 text-5xl font-bold text-rose-300"><CountUp :value="103" /> Md€</div>
    <div class="mt-1 text-white/60">de plus que le statu quo en 2030 ; 197 Md€ en 2052</div>
    <div class="mt-4 text-white/70">une dette de 97 % du PIB en 2052, <b class="text-white">face à 111 % d'épargne</b></div>
  </div>
  <div class="flex flex-col gap-2 text-sm">
    <div class="kicker">Ce qui existe déjà, sans épargne en face</div>
    <div v-click class="card !py-2"><b class="text-white">Près de 10 000 Md€</b> de pensions déjà promises par les droits acquis, fin 2021 : quatre années de PIB, que paieront les cotisations futures.</div>
    <div v-click class="card !py-2"><b class="text-white">1 573 Md€</b> pour les seuls fonctionnaires de l'État, fin 2024, hors bilan.</div>
    <div v-click class="card !py-2"><b class="text-white">396,5 Md€</b> de dette sociale reprise par la CADES depuis 1996 : les années de déficit, remboursées jusqu'en 2033.</div>
    <div v-click class="card !py-2"><b class="text-white">150 Md€</b> promis au Fonds de réserve pour 2020 ; 31 Md€ reçus, puis 2,1 Md€ par an reversés à la CADES dès 2011.</div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">La transition ne crée pas cette dette : elle en met une part au bilan, <b class="text-white">adossée à une épargne</b>. Retraités comme actifs, nous devons l'absorber ensemble.</div>

<div class="footnote mt-1">Insee, tableau 29 des comptes nationaux : droits à pension acquis fin 2021, 9 964 Md€ (8 324 à 12 173 selon le taux d'actualisation). Compte général de l'État 2024. CADES, rapport 2024. FRR : COR (2016), rapports annuels.</div>

<!--
Un mot sur le coût de la transition, car c'est l'objection la plus fréquente : 68 milliards d'euros de plus que le statu quo en 2030, 197 milliards en 2052, retour à 62 ans compris. Cela paraît énorme. Comparons-le à ce qui existe déjà.

[click] Fin 2021, les pensions déjà promises au titre des droits acquis, tous régimes confondus, valent près de 10 000 milliards d'euros selon l'Insee : quatre années de toute la richesse produite. Aucune épargne en face : ce sont les cotisations futures, celles des jeunes, qui les paieront. Le statu quo ne paie pas cette dette : il la cache, et les jeunes la paient par un rendement plus faible.

[click] Rien que pour les fonctionnaires de l'État, 1 573 milliards d'euros, inscrits hors bilan dans les comptes de l'État.

[click] Les années de déficit, elles, sont déjà devenues de la dette : 396,5 milliards d'euros de dette sociale repris par la CADES depuis 1996, que nous remboursons encore, par la CRDS et une part de la CSG, jusqu'en 2033.

[click] Et le seul fonds qui devait préparer le choc des boomers, le Fonds de réserve pour les retraites, devait atteindre 150 milliards en 2020. Il n'a reçu que 31 milliards, et depuis 2011, il reverse 2,1 milliards par an à la CADES.

[click] La transition ne crée pas cette dette : elle en met une part au bilan, au grand jour, adossée à une épargne qui appartient aux Français. C'est une dette des choix passés : retraités comme actifs, nous devons l'absorber ensemble.
-->

---
glow: top-right
glowSeed: 151
---

# Qui gagne, qui perd, net de ce que chacun paie

<img src="/screens/mix-gen.png" class="shot rounded-xl mt-3 mx-auto" style="max-height: 280px" alt="Gains et pertes nets selon la génération" />

<div class="grid grid-cols-2 gap-6 mt-6">
  <div v-click class="card"><b class="text-rose-300">Perdent un peu</b> : les retraités de 70 ans et plus, par le gel : jusqu'à −3 %. Les autres, jusqu'aux départs de 2029, sont à l'équilibre.</div>
  <div v-click class="card"><b class="text-emerald-300">Gagnent</b> : tous les départs à partir de 2030, un peu d'abord, puis jusqu'à <b>+49 %</b> de pensions nettes sur toute la retraite pour un salarié du privé, +20 % pour un agent public.</div>
</div>

<!--
Le bilan, génération par génération : ce graphique compare les pensions reçues sur toute la retraite, moins ce que chaque génération paie pendant sa carrière (sa part des intérêts, payée par ses gros salaires), au statu quo traité de la même façon.

[click] En rouge : les retraités de 70 ans et plus perdent un peu, c'est le gel, 3 % au pire, et nous l'assumons. Les retraités plus jeunes ne sont pas gelés. Les départs de 2027 à 2029 sont à l'équilibre : ce qu'ils paient en intérêts, leur petite épargne le leur rend. Sans cotisation de transition, personne ne paie deux fois.

[click] En vert : toutes les générations qui partent à partir de 2030 gagnent. Les premières, de peu, moins de 1 % pour les départs de 2030 : une partie part plus tôt avec le retour à 62 ans, et leur petite épargne rapporte. Puis le gain monte, 24 % pour les départs de 2060, jusqu'à 49 % de pensions nettes en plus sur toute la retraite pour celles qui ont fait toute leur carrière dans le nouveau système. Ce graphique est celui d'un salarié du privé, dont les cotisations financent la pension ; pour un agent public, dont les cotisations au taux commun n'en financent qu'une part, le gain est d'environ 20 %.
-->

---
glow: left
glowSeed: 155
---

# Une première pension plus élevée

<img src="/screens/mix-new.png" class="shot rounded-xl mt-2 mx-auto" style="max-height: 285px" alt="Première pension selon l'année de départ" />

<div class="grid grid-cols-3 gap-5 mt-5">
  <div v-click class="card text-center"><div class="text-4xl font-bold text-emerald-300">2 383 €</div><div class="text-sm text-white/60">brut par mois, nouveau retraité de 2060 (salaire moyen)</div></div>
  <div v-click class="card text-center"><div class="text-4xl font-bold text-white/70">1 930 €</div><div class="text-sm text-white/60">dans le statu quo : <b class="text-white">+23 %</b></div></div>
  <div v-click class="card text-center"><div class="text-4xl font-bold text-emerald-300">+980 €</div><div class="text-sm text-white/60">net par mois en moyenne, salaire médian parti en 2070 : 1 946 € dans le statu quo, <b class="text-white">+50 %</b></div></div>
</div>

<!--
Autre angle : la première pension d'un nouveau retraité, au salaire moyen, selon son année de départ. En bleu, la part répartition ; en orange, la rente de l'épargne ; la ligne blanche, c'est le statu quo.

Les premières années, presque tout est en répartition, et la pension est égale à celle du statu quo. Puis la rente de l'épargne grandit.

[click] Un nouveau retraité de 2060 touchera 2 383 euros brut par mois, en euros d'aujourd'hui.

[click] Contre 1 930 euros dans le statu quo : 23 % de plus. Et l'écart continue de croître pour les générations suivantes.

[click] En euros, pour un salaire médian qui part en 2070 : 1 946 euros net par mois dans le statu quo, et près de 1 000 euros de plus en moyenne sur sa retraite avec le système mixte, 50 % de plus. Il n'a rien payé pour les intérêts : son salaire reste sous le seuil. Ces montants sont ceux d'un salarié du privé.
-->

---
glow: bottom-left
glowSeed: 159
---

# Comparer les scénarios

<div class="mt-4 text-lg">
  <div class="grid grid-cols-[12rem_repeat(5,1fr)] gap-x-4 gap-y-3 items-center whitespace-nowrap">
    <span />
    <b class="text-white/60 text-sm whitespace-normal">Financement en plus, 2027–2052</b><b class="text-white/60 text-sm whitespace-normal">Dette / épargne en 2052</b><b class="text-white/60 text-sm whitespace-normal">Gros salaires : taux au plus</b><b class="text-white/60 text-sm whitespace-normal">Gain net, départ 2070</b><b class="text-white/60 text-sm whitespace-normal">Gagnants dès</b>
    <b class="text-emerald-300">La proposition (62 ans)</b><span>133 Md€/an</span><span><b>97 % &lt; 111 %</b></span><span>10 % en 2082</span><span><b>+49 %</b></span><span>2030</span>
    <span v-click>La même, à 64 ans</span><span v-click="1">120 Md€/an</span><span v-click="1">87 % &lt; 111 %</span><span v-click="1">9 % en 2081</span><span v-click="1">+48 %</span><span v-click="1">2040</span>
    <span v-click>En ligne droite</span><span v-click="2">152 Md€/an</span><span v-click="2">110 % &lt; 130 %</span><span v-click="2">9 % en 2082</span><span v-click="2">+49 %</span><span v-click="2">2030</span>
    <span v-click>En 3 tranches</span><span v-click="3">158 Md€/an</span><span v-click="3">114 % &lt; 133 %</span><span v-click="3">9 % en 2080</span><span v-click="3">+49 %</span><span v-click="3">2030</span>
    <span v-click>Plus prudent (33 %)</span><span v-click="4">83 Md€/an</span><span v-click="4">60 % &lt; 65 %</span><span v-click="4">7 % en 2100</span><span v-click="4">+26 %</span><span v-click="4">2030</span>
    <span v-click class="text-white/80">Statu quo financé</span><span v-click="5">—</span><span v-click="5">pas de dette</span><span v-click="5">aucun</span><span v-click="5">+0,4 %*</span><span v-click="5">—</span>
  </div>
</div>

<div v-click="5" class="mt-4 text-sm text-white/70">* Les pensions ne changent pas : le gain vient seulement de ce que les salariés ne paient plus les intérêts du déficit. Et il ne vaut que sans crise démographique ou économique, sans guerre ni autre choc : la répartition y perd aussitôt ; la capitalisation aussi, mais moins, son épargne ne dépendant pas du nombre de cotisants.</div>

<div class="footnote mt-2">Mêmes hypothèses pour tous : épargne prêtée à l'État (prix + 1,5 %), intérêts payés chaque année, gel de 24 mois à partir de 70 ans, retour à 62 ans (sauf la deuxième ligne et le statu quo financé), scénario réaliste ; gains d'un salarié du privé. Taux au plus : le point haut du taux payé par les gros salaires sur leur part au-dessus de 3,3 SMIC brut, et son année.</div>

<!--
Le simulateur compare plusieurs façons de faire, avec les mêmes hypothèses.

La proposition, en courbe, avec le retour à 62 ans : 133 milliards par an de financement supplémentaire en moyenne jusqu'en 2052, une dette de transition qui reste sous l'épargne, un taux sur les gros salaires qui culmine à 10 % de leur part au-dessus du seuil en 2082 (c'est le sens de « au plus » : le point haut de la courbe, et l'année), 49 % de gain net pour un départ en 2070 (salarié du privé), des gagnants nets dès 2030.

[click] La même, à 64 ans : un peu moins chère pendant la transition, 120 milliards par an, et presque le même gain final, 48 % ; mais des gagnants nets seulement à partir de 2040. Le retour à 62 ans coûte surtout pendant la transition.

[click] En ligne droite : plus cher au début, le même gain.

[click] En trois grandes tranches de quatorze ans : encore plus cher au début, et pas mieux à l'arrivée.

[click] Une version prudente, qui ne vise que 33 % de capitalisation : moins chère, et un gain bien moindre, 25 %.

[click] Le statu quo financé : on ne place rien, et le déficit est payé chaque année par les entreprises et le fonds des héritages, 53 milliards en 2052, 98 milliards en 2070, dont 77 par les entreprises, 11 % de leur excédent brut. Pas de dette, et les actifs ne paient plus rien : un gain de 0,4 %. Ce gain ne vient pas des pensions, qui ne changent pas : il vient seulement de ce que les salariés ne paient plus les intérêts du déficit. Et il ne vaut que s'il n'y a ni crise démographique, ni crise économique, ni guerre : au premier choc, la répartition perd aussitôt ; la capitalisation aussi, mais moins, parce que son épargne ne dépend pas du nombre de cotisants. Les règles restent, et les jeunes gardent leur rendement : on évite la dette, on ne répare rien.

Dans tous les cas, la dette de transition reste inférieure à l'épargne des Français. La proposition est le meilleur compromis entre le coût de départ et le gain final.
-->

---
glow: right
glowSeed: 162
---

# Ce qui existe déjà en France

<div class="grid grid-cols-3 gap-6 mt-10">
  <div v-click class="card !p-6">
    <span class="i-ph-buildings-duotone text-4xl text-emerald-300" />
    <div class="mt-3 text-lg font-semibold">Le RAFP, depuis 2005</div>
    <div class="mt-2 text-white/60">Les fonctionnaires ont déjà un régime obligatoire par capitalisation, sur leurs primes : 47,8 Md€ d'actifs fin 2024, pour 0,08 % de frais par an.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-vault-duotone text-4xl text-emerald-300" />
    <div class="mt-3 text-lg font-semibold">85,6 Md€ de réserves</div>
    <div class="mt-2 text-white/60">L'Agirc-Arrco, la complémentaire du privé, gère des réserves placées, fin 2024.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-warning-circle-duotone text-4xl text-amber-300" />
    <div class="mt-3 text-lg font-semibold">Le Fonds de réserve, 1999</div>
    <div class="mt-2 text-white/60">Créé pour lisser le choc des boomers, mis au service de la dette sociale dès 2011 : 20,4 Md€ restent fin 2024. La leçon : sanctuariser.</div>
  </div>
</div>

<div class="footnote mt-8">ERAFP, rapport annuel 2024 (loi du 21 août 2003, en vigueur en 2005) ; Agirc-Arrco, communiqué du 27 mars 2025 ; FRR, rapport annuel 2024 ; loi de financement de la sécurité sociale pour 1999 et réforme de 2010.</div>

<!--
La capitalisation n'est pas une idée étrangère à la France.

[click] Les fonctionnaires ont déjà un régime obligatoire par capitalisation depuis 2005 : le RAFP, sur leurs primes, géré par un établissement public, l'ERAFP. 47,8 milliards d'euros d'actifs fin 2024, pour 0,08 % de frais par an. Personne n'a crié à la privatisation.

[click] L'Agirc-Arrco, la retraite complémentaire de tous les salariés du privé, gère 85,6 milliards d'euros de réserves placées, fin 2024. C'est déjà de la capitalisation collective.

[click] Et le Fonds de réserve pour les retraites, créé en 1999 pour lisser le choc des boomers, a été mis dès 2011 au service du remboursement de la dette sociale ; il n'en reste que 20,4 milliards. C'est la leçon la plus importante : l'épargne doit être hors de portée du budget. D'où la règle d'or, et un compte au nom de chacun.
-->

---
glow: top
glowSeed: 163
---

# Ailleurs : ce qu'ils ont fait, ce qui a coincé

<div class="grid grid-cols-5 gap-2 mt-1" style="font-size: 0.66rem; line-height: 1.3">
  <div v-click class="card !p-2.5"><b class="text-sm text-rose-300">Suisse</b><div class="mt-1"><b>Fait :</b> depuis 1985, un deuxième pilier obligatoire par capitalisation à côté de l'AVS par répartition.</div><div class="mt-1 text-white/60"><b>Coincé :</b> un taux de conversion garanti trop haut face aux taux bas, et une réforme rejetée par le peuple en 2024.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-sky-300">Suède</b><div class="mt-1"><b>Fait :</b> depuis 1999, 2,5 points des 18,5 % de cotisation placés sur des comptes individuels, le reste en comptes notionnels.</div><div class="mt-1 text-white/60"><b>Coincé :</b> le libre choix parmi des centaines de fonds a laissé passer des fraudes (Falcon Funds, Allra) ; depuis 2018, une sélection publique des fonds.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-amber-300">Pays-Bas</b><div class="mt-1"><b>Fait :</b> des fonds de pension collectifs quasi obligatoires par branche, des actifs supérieurs à une fois et demie le PIB.</div><div class="mt-1 text-white/60"><b>Coincé :</b> les taux bas ont forcé des gels d'indexation et des baisses ; depuis 2023, bascule vers des contrats à cotisations définies.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-emerald-300">Canada</b><div class="mt-1"><b>Fait :</b> en 1997, le régime public par répartition est partiellement capitalisé, cotisations relevées, un office public d'investissement.</div><div class="mt-1 text-white/60"><b>Coincé :</b> peu de chose ; le fonds vit des marchés mondiaux, pas d'une garantie de l'État.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-violet-300">Singapour</b><div class="mt-1"><b>Fait :</b> depuis 1955, des comptes individuels obligatoires gérés par l'État, à taux d'intérêt garantis.</div><div class="mt-1 text-white/60"><b>Coincé :</b> l'épargne est largement absorbée par le logement, et les pensions des bas salaires restent faibles.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-rose-300">Australie</b><div class="mt-1"><b>Fait :</b> depuis 1992, une cotisation employeur obligatoire sur des comptes individuels, 3 % puis 12 % en 2025.</div><div class="mt-1 text-white/60"><b>Coincé :</b> des frais, des comptes en double, des retraits en capital et de grands écarts entre femmes et hommes ; réformes depuis 2021.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-sky-300">Royaume-Uni</b><div class="mt-1"><b>Fait :</b> depuis 2012, l'adhésion automatique à un plan d'épargne retraite d'entreprise, avec un fonds public à bas coût.</div><div class="mt-1 text-white/60"><b>Coincé :</b> 8 % de cotisation jugés insuffisants ; et, dans les années 1990, un scandale de ventes abusives de pensions privées.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-amber-300">Allemagne</b><div class="mt-1"><b>Fait :</b> en 2001, l'épargne retraite volontaire subventionnée (Riester) pour compenser la baisse des pensions publiques.</div><div class="mt-1 text-white/60"><b>Coincé :</b> faible souscription, frais élevés, rendements maigres : le dispositif stagne et une refonte est en débat.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-emerald-300">Chili</b><div class="mt-1"><b>Fait :</b> en 1981, la répartition remplacée par des comptes individuels obligatoires gérés par des sociétés privées.</div><div class="mt-1 text-white/60"><b>Coincé :</b> frais élevés, carrières incomplètes, pensions très faibles, émeutes en 2019 ; la réforme de 2025 ajoute 7 points de cotisation employeur et un pilier solidaire.</div></div>
  <div v-click class="card !p-2.5"><b class="text-sm text-violet-300">Pologne, Hongrie</b><div class="mt-1"><b>Fait :</b> dans les années 1990, un pilier obligatoire par capitalisation dans des fonds privés.</div><div class="mt-1 text-white/60"><b>Coincé :</b> l'État a repris l'épargne pour réduire sa dette : la Hongrie en 2010, la Pologne en 2014 (51,5 % des actifs) ; d'où notre règle d'or.</div></div>
</div>

<div v-click class="mt-2 text-center text-sm text-white/80">Ce qui échoue : frais privés, choix sans contrôle, garanties trop hautes, États qui se servent.<br>Ce qui tient : l'obligation, une gestion publique à bas coût, une garantie crédible.</div>

<!--
Ce n'est pas une utopie : beaucoup de pays ont intégré la capitalisation, et chacun nous apprend quelque chose, en une phrase sur ce qu'ils ont fait, une autre sur ce qui a coincé.

[click] La Suisse, depuis 1985 : un deuxième pilier obligatoire à côté de la répartition. Ce qui a coincé : un taux de conversion garanti trop haut quand les taux ont baissé, et une réforme rejetée par votation en 2024.

[click] La Suède, depuis 1999 : 2,5 points placés sur des comptes individuels. Ce qui a coincé : des centaines de fonds au libre choix, des fraudes, Falcon Funds et Allra ; depuis 2018, une agence publique sélectionne les fonds.

[click] Les Pays-Bas : des fonds collectifs par branche, plus d'une fois et demie le PIB d'actifs. Ce qui a coincé : les taux bas, des gels d'indexation ; depuis 2023, bascule vers des cotisations définies.

[click] Le Canada, en 1997 : le régime public partiellement capitalisé, avec un office public d'investissement. Peu de chose a coincé ; mais le fonds dépend des marchés, pas d'une garantie de l'État.

[click] Singapour, depuis 1955 : des comptes obligatoires gérés par l'État, à taux garantis ; c'est le plus proche de notre proposition. Ce qui a coincé : l'épargne absorbée par le logement, des pensions faibles pour les bas salaires.

[click] L'Australie, depuis 1992 : une cotisation employeur obligatoire, 12 % aujourd'hui. Ce qui a coincé : les frais, les comptes en double, les retraits en capital, l'écart femmes-hommes.

[click] Le Royaume-Uni, depuis 2012 : l'adhésion automatique, avec un fonds public à bas coût. Ce qui a coincé : 8 % jugés insuffisants, et le souvenir des ventes abusives des années 1990.

[click] L'Allemagne, en 2001 : l'épargne volontaire subventionnée. Ce qui a coincé : trop peu de souscripteurs, trop de frais, trop peu de rendement.

[click] Le Chili, en 1981 : la répartition remplacée par des comptes privés. Ce qui a coincé : frais, carrières incomplètes, pensions très faibles, émeutes en 2019 ; en 2025, 7 points de cotisation employeur et un pilier solidaire ont été ajoutés.

[click] La Pologne et la Hongrie : un pilier capitalisé dans des fonds privés, puis l'État a repris l'épargne pour réduire sa dette. C'est de là que vient notre règle d'or, et le compte hors de portée du budget.

[click] Ce qui échoue partout : les frais privés, le choix sans contrôle, les garanties trop hautes, les États qui se servent. Ce qui tient : l'obligation, une gestion publique à bas coût, et une garantie crédible. Notre proposition a été construite sur ces leçons.
-->
---
glow: bottom-left
glowSeed: 165
---

# Ce que chacun y gagne : vos garanties

<div class="mt-5 flex flex-col gap-2 text-base">
  <div v-click class="layer !grid-cols-[2rem_14rem_1fr]"><span class="i-ph-identification-card-duotone text-emerald-300" /><b>Un compte à votre nom</b><span>votre épargne vous appartient ; un relevé chaque année ; il vous suit d'un métier à l'autre, du privé au public</span></div>
  <div v-click class="layer !grid-cols-[2rem_14rem_1fr]"><span class="i-ph-lock-key-duotone text-emerald-300" /><b>Incessible, insaisissable</b><span>ni un créancier ni l'État ne peuvent la prendre : la règle d'or et le compte sont inscrits dans une loi organique</span></div>
  <div v-click class="layer !grid-cols-[2rem_14rem_1fr]"><span class="i-ph-users-three-duotone text-emerald-300" /><b>Transmissible</b><span>au décès, avant ou pendant la retraite, ce qui reste revient à votre famille : ce que la répartition ne fera jamais</span></div>
  <div v-click class="layer !grid-cols-[2rem_14rem_1fr]"><span class="i-ph-chart-line-up-duotone text-emerald-300" /><b>Un rendement garanti</b><span>prix + 1,5 % par an, indexé sur l'inflation comme les OATi : ni krach ni inflation ne la rongent</span></div>
  <div v-click class="layer !grid-cols-[2rem_14rem_1fr]"><span class="i-ph-coins-duotone text-emerald-300" /><b>Des frais quasi nuls</b><span>un fonds public, gouverné paritairement et contrôlé par le Parlement : 0,08 % par an au RAFP</span></div>
  <div v-click class="layer !grid-cols-[2rem_14rem_1fr]"><span class="i-ph-sliders-horizontal-duotone text-emerald-300" /><b>Une sortie à votre choix</b><span>mensualités, rente viagère, ou plans de lissage si la vie dure plus longtemps que prévu</span></div>
  <div v-click class="layer !grid-cols-[2rem_14rem_1fr]"><span class="i-ph-users-four-duotone text-emerald-300" /><b>À l'abri de la démographie</b><span>votre retraite ne dépend plus du nombre de cotisants : pas besoin d'une « immigration de retraite » pour faire payer à d'autres nos erreurs</span></div>
</div>

<!--
Ce que chacun y gagne, personnellement. Ce sont les garanties que la loi doit donner, pour que l'épargne ne connaisse jamais le sort du Fonds de réserve.

[click] Un compte à votre nom : votre épargne vous appartient, vous la voyez chaque année sur un relevé, et elle vous suit d'un métier à l'autre, du privé au public.

[click] Incessible et insaisissable : ni un créancier ni l'État ne peuvent la prendre. La règle d'or et le compte sont inscrits dans une loi organique, plus difficile à défaire qu'une loi de finances.

[click] Transmissible : au décès, avant la retraite ou pendant, ce qui reste revient à votre famille. C'est ce que la répartition ne fera jamais.

[click] Un rendement garanti : prix plus 1,5 % par an, par un prêt indexé sur l'inflation, comme les OATi qui existent déjà. Ni un krach ni une inflation comme celle de 1974-1984 ne la rongent.

[click] Des frais quasi nuls : un fonds public, gouverné paritairement, qui rend compte au Parlement chaque année. Le RAFP des fonctionnaires coûte 0,08 % de ses actifs par an ; les fonds privés en prennent souvent dix fois plus.

[click] Et une sortie à votre choix : des mensualités, une rente viagère, ou des plans de lissage si la vie dure plus longtemps que prévu.

[click] Et une retraite à l'abri de la démographie : votre épargne ne dépend plus du nombre de cotisants par retraité. Plus besoin de compter sur une « immigration de retraite » pour payer nos pensions, et faire payer à d'autres nos erreurs.
-->

---
glow: right
glowSeed: 166
---

# Le calendrier

<div class="mt-8 flex flex-col gap-3">
  <div v-click class="layer !grid-cols-[2rem_11rem_1fr]"><span class="i-ph-gavel-duotone text-emerald-300" /><b>Année T0 − 1</b><span>la loi, la loi organique, le fonds public ; les comptes sont ouverts</span></div>
  <div v-click class="layer !grid-cols-[2rem_11rem_1fr]"><span class="i-ph-play-duotone text-emerald-300" /><b>Année T0</b><span>premiers versements sur les comptes ; le gel de 24 mois commence, à partir de 70 ans ; les intérêts sont payés dès la première année</span></div>
  <div v-click class="layer !grid-cols-[2rem_11rem_1fr]"><span class="i-ph-hourglass-medium-duotone text-emerald-300" /><b>T0 + 2 à T0 + 8</b><span>l'âge légal baisse de six mois tous les deux ans, jusqu'à 62 ans ; premiers gagnants nets dès les départs de T0 + 3 (2030)</span></div>
  <div v-click class="layer !grid-cols-[2rem_11rem_1fr]"><span class="i-ph-trophy-duotone text-emerald-300" /><b>T0 + 36 et après</b><span>tous les actifs placent 66 % ; générations à carrière complète : +49 %</span></div>
</div>

<div v-click class="mt-7 text-center text-lg text-white/80">Chaque année de retard : <b class="text-white">une génération de plus part sans avoir rien placé</b>.</div>
<div v-after class="mt-3 flex flex-wrap justify-center gap-3 text-sm">
  <span class="chip">T0 = 2027 : gagnants dès 2030, +49 % en 2070</span><span class="chip">T0 = 2032 : dès 2035, +45 %</span><span class="chip">T0 = 2037 : dès 2040, +28 %</span>
</div>

<!--
Le calendrier, en quatre temps ; T0 est la première année après la loi.

[click] L'année qui précède : la loi, la loi organique, la création du fonds public, l'ouverture des comptes.

[click] T0 : les premiers versements ; le gel de 24 mois commence pour les retraités de 70 ans et plus, et les intérêts de la dette sont payés dès la première année. Aucune cotisation en plus.

[click] De T0 plus 2 à T0 plus 8, l'âge légal baisse de six mois tous les deux ans, jusqu'à 62 ans. Les premiers gagnants nets arrivent dès les départs de T0 plus 3, 2030 si la loi s'applique en 2027 : ils partent plus tôt. Les intérêts restent payés chaque année.

[click] À partir de T0 plus 36, tous les actifs placent 66 % ; puis viennent les générations qui ont fait toute leur carrière dans le nouveau système : 49 % de plus.

[click] Le simulateur dit 2027 parce qu'il lui faut une date. Ce qui compte : chaque année de retard ajoute une génération qui part sans avoir rien placé. Commencer en 2032 au lieu de 2027 : les premiers gagnants arrivent en 2035 au lieu de 2030, et le gain d'un départ en 2070 tombe de 48 à 44 %. Commencer en 2037 : 2040, et 28 % seulement.
-->

---
glow: right
glowSeed: 167
---

# Les conditions de la réussite

<div class="mt-8 flex flex-col gap-3">
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-percent-duotone text-emerald-300" /><b>Le taux de la dette</b><span>plus il dépasse la croissance, plus les intérêts pèsent : d'où une garantie modérée, fixée par la loi</span></div>
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-lock-key-duotone text-emerald-300" /><b>L'épargne sanctuarisée</b><span>un compte au nom de chacun, que l'État ne peut pas reprendre</span></div>
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-shield-check-duotone text-emerald-300" /><b>Les droits garantis</b><span>la pension par répartition suit la part restée en répartition, rien de moins ; la règle d'or encadre la dette</span></div>
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-gavel-duotone text-emerald-300" /><b>Des lois à changer</b><span>une révision constitutionnelle pour plafonner les héritages, le droit européen de l'égalité pour la règle des femmes, une contribution nouvelle sur les bénéfices</span></div>
  <div v-click class="layer !grid-cols-[2rem_15rem_1fr]"><span class="i-ph-chart-bar-duotone text-emerald-300" /><b>Des ordres de grandeur</b><span>un modèle d'ensemble, pas une prévision : à affiner par le COR</span></div>
</div>

<!--
Pour réussir, quatre conditions.

[click] Le taux de la dette. Plus il dépasse la croissance de l'économie, plus les actifs paient d'intérêts ; mais plus elle rapporte aux épargnants. Nous le verrons avec les objections : c'est un équilibre à surveiller, pas un risque caché.

[click] L'épargne doit être sanctuarisée : un compte au nom de chacun, que l'État ne peut pas reprendre, même s'il en est l'emprunteur.

[click] Les droits doivent être garantis par la loi : la pension par répartition de chacun suit la part de sa carrière restée en répartition, rien de moins.

[click] Des lois à changer, et nous le disons : plafonner les grands héritages demandera sans doute une révision de la Constitution ; la règle des femmes devra passer l'examen du droit européen de l'égalité ; et la contribution sur les bénéfices est un prélèvement nouveau, à voter. Ce sont des points de la loi à modifier, pas des obstacles cachés.

[click] Et l'honnêteté : ce sont des ordres de grandeur, issus d'un modèle d'ensemble. Une limite, dite dans le simulateur : le modèle compte toutes les ressources du système comme des cotisations, alors qu'elles n'en font que les deux tiers ; les montants en milliards sont donc majorés, et le gain d'un fonctionnaire, dont la pension est payée bien au-delà de ses cotisations, est plus faible que celui d'un salarié du privé. Le Conseil d'orientation des retraites a les moyens de les affiner. L'outil est ouvert, chacun peut vérifier.
-->

---
part: objections
layout: center
glow: full
glowSeed: 168
---

<div class="flex flex-col items-center text-center">
  <div class="kicker">Cinquième partie</div>
  <h1 class="font-cover !text-5xl !mt-3">Les objections, et nos réponses</h1>
  <div class="mt-4 text-xl text-white/70">Ne pas y répondre, c'est laisser l'opposant le faire</div>
</div>

<!--
Cinquième partie. Une proposition qui touche aux retraites sera attaquée, et c'est sain. Voici les dix objections que nous entendrons, une par une, chacune avec sa réponse. Ne pas y répondre nous-mêmes, ce serait laisser l'opposant le faire à notre place.
-->

---
glow: left
glowSeed: 170
---

<div class="kicker">Objection 1 sur 10</div>

# « Le gain est payé par la dette. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Non : les intérêts sont payés chaque année, et le gain est compté net.</div>

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6"><b class="text-white text-xl">Payés, jamais empruntés</b><div class="mt-3 text-lg text-white/70">63 Md€ en 2052 : 68 % par les bénéfices des entreprises, 15 % au plus par les gros salaires, 17 % par le fonds des héritages.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Un gain net</b><div class="mt-3 text-lg text-white/70">+49 % de pensions pour un départ en 2070 (salarié du privé ; +20 % pour un agent public), une fois déduit ce que la génération a payé en intérêts pendant sa carrière.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Dont +25 % sans aucune marge</b><div class="mt-3 text-lg text-white/70">avec une garantie égale à la croissance : le gain propre de la capitalisation, qui ne dépend plus du nombre de cotisants.</div></div>
</div>

<!--
« Votre gain est payé par la dette. » C'est l'objection la plus sérieuse, et la réponse est non.

[click] Les intérêts sont payés chaque année, jamais empruntés : 63 milliards en 2052, par les bénéfices des entreprises pour plus des deux tiers, par les gros salaires pour 15 % au plus, et par le fonds des héritages.

[click] Et le gain est compté net : plus 49 % de pensions pour un départ en 2070 pour un salarié du privé, 20 % pour un agent public, une fois déduit ce que cette génération a payé en intérêts pendant toute sa carrière.

[click] Mieux : si la garantie était simplement égale à la croissance, sans aucune marge, il resterait 25 % de gain. C'est le gain propre de la capitalisation : elle ne dépend plus du nombre de cotisants par retraité.
-->

---
glow: right
glowSeed: 171
---

<div class="kicker">Objection 2 sur 10</div>

# « Vous doublez la dette publique. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Une dette adossée à une épargne plus grande, et détenue par les Français.</div>

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6"><b class="text-white text-xl">97 % &lt; 111 %</b><div class="mt-3 text-lg text-white/70">en 2052, la dette de transition reste sous l'épargne des comptes ; l'écart, 15 % du PIB, ce sont les intérêts placés par le fonds : un fonds souverain.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Pour le pays, rien ne change</b><div class="mt-3 text-lg text-white/70">chaque euro emprunté est un euro d'épargne sur le compte d'un Français, et autant de pensions promises sans épargne en moins.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Les intérêts restent en France</b><div class="mt-3 text-lg text-white/70">52 Md€ versés en 2052 à des épargnants français, au lieu de prêteurs étrangers.</div></div>
</div>

<!--
« Vous doublez la dette publique. » La dette de transition existe, elle est due, et nous la montrons : 97 % du PIB en 2052, parce que seules les vraies cotisations sont placées, les deux tiers des ressources du système. Mais elle ne ressemble à aucune autre.

[click] Elle est adossée à une épargne plus grande qu'elle : en 2052, 97 % du PIB de dette, face à 111 % d'épargne sur les comptes. L'écart, 15 % du PIB, ce sont les intérêts que le fonds a reçus et placés : un fonds souverain, qui appartient aux épargnants. Et la règle d'or interdit au fonds d'être en déficit.

[click] Pour le pays, rien ne change : chaque euro emprunté est un euro d'épargne sur le compte d'un Français. Et c'est autant de pensions promises sans épargne en moins : la dette cachée de près de 10 000 milliards diminue d'autant.

[click] Enfin, les intérêts restent en France : 52 milliards en 2052, versés à des épargnants français, au lieu de prêteurs étrangers.
-->

---
glow: left
glowSeed: 180
---

<div class="kicker">Objection 3 sur 10</div>

# « Et le capital de la dette, qui le rembourse ? »

<div class="mt-2 text-lg font-semibold text-lime-300">Personne n'a besoin de le rembourser : l'épargne des suivants le refinance, comme toute dette de l'État.</div>

<div class="grid grid-cols-[0.85fr_1.5fr] gap-6 mt-4">
  <div class="card !p-4 text-sm">
    <div class="kicker">La dette de transition, en euros de 2026</div>
    <div class="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-base">
      <span class="text-white/60">T0 = 2027</span><b>50 Md€</b>
      <span class="text-white/60">2052</span><b>3 468 Md€</b>
      <span class="text-white/60">2083, au plus</span><b>7 064 Md€</b>
      <span class="text-white/60">ensuite</span><span>elle baisse</span>
    </div>
    <div class="mt-2 text-white/70">À comparer aux <b class="text-white">9 964 Md€</b> de pensions déjà promises sans épargne : une part de la dette cachée, devenue visible.</div>
  </div>
  <div class="self-center">
    <div class="grid grid-cols-[13rem_repeat(3,1fr)] gap-x-3 gap-y-2.5 items-center">
      <span /><b class="text-white/60 text-sm">Payé par an, au plus (% du PIB)</b><b class="text-white/60 text-sm">Gros salaires, au plus</b><b class="text-white/60 text-sm">Gain net, départ 2070</b>
      <b class="text-emerald-300">Refinancé : la proposition</b><span>3,4 %</span><span>10 %</span><b>+49 %</b>
      <span v-click>Remboursé en 60 ans</span><span v-click="1">5,2 %</span><span v-click="1">13 %</span><span v-click="1">+48 %</span>
      <span v-click>Remboursé en 40 ans</span><span v-click="2">5,9 %</span><span v-click="2">16 %</span><span v-click="2">+47 %</span>
      <span v-click>Remboursé en 25 ans</span><span v-click="3">6,2 %</span><span v-click="3" class="text-amber-300">16 %</span><span v-click="3">+46 %</span>
    </div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">Rembourser, c'est faire payer deux fois la transition : <b class="text-white">les pensions des aînés, puis la dette</b>.</div>

<div class="footnote mt-2">Simulateur, onglet Système mixte, « Le capital de la dette de transition » : chaque emprunt annuel remboursé en parts égales, par le fonds des héritages d'abord. « Payé par an » : intérêts de toute la dette et remboursement. Insee, tableau 29 (droits acquis fin 2021).</div>

<!--
« Et le capital de la dette, qui le rembourse ? » C'est la question d'un économiste, et elle mérite une réponse précise : personne n'a besoin de le rembourser.

L'épargne placée à T0, 50 milliards d'euros, est prêtée à l'État, qui s'en sert pour payer les pensions de l'année. Quand ces épargnants partent à la retraite, leur rente est payée par le fonds, avec les placements des plus jeunes : l'État rembourse les anciens épargnants en empruntant aux nouveaux, comme il rembourse aujourd'hui une OAT arrivée à échéance par une nouvelle OAT. La dette grandit pendant la transition, 3 470 milliards en 2052, 7 060 au plus vers 2083, puis elle baisse d'elle-même, quand la répartition ne porte plus que sa part du déficit démographique. C'est à comparer aux près de 10 000 milliards de pensions déjà promises sans épargne : la répartition ne rembourse jamais cette dette-là non plus, elle la fait payer à chaque génération suivante. La transition la rend visible, et la confie aux épargnants. C'est ce que fait Singapour depuis des décennies.

[click] Et si l'on voulait quand même la rembourser ? Le simulateur le permet. Chaque emprunt remboursé en 60 ans : on paie jusqu'à 5,2 % du PIB par an au lieu de 3,4 %, les gros salaires jusqu'à 13 % de leur part au-dessus du seuil, et le gain d'un départ en 2070 tombe à 48 %.

[click] En 40 ans : 5,9 % du PIB, 16 % pour les gros salaires ; le gain tombe à 47 %.

[click] En 25 ans : 6,2 % du PIB, 16 % de la part des gros salaires au-dessus du seuil, et 46 % de gain.

[click] Rembourser, c'est faire payer deux fois les générations de la transition : les pensions de leurs aînés, puis la dette. Le vrai risque est ailleurs : que les placements des jeunes ne suffisent plus un jour à payer les rentes, après un effondrement des naissances par exemple. C'est ce que surveille la règle d'or, qui ferait alors rembourser l'excédent.
-->

---
glow: top
glowSeed: 172
---

<div class="kicker">Objection 4 sur 10</div>

# « Et si les taux montent ? »

<div class="mt-2 text-xl font-semibold text-lime-300">Le taux est fixé par la loi, pas par les marchés ; et le gain reste positif dans tous les cas.</div>

<div class="mt-5 text-lg">
  <div class="grid grid-cols-[23rem_repeat(3,1fr)] gap-x-4 gap-y-2 items-center">
    <span /><b class="text-white/60 text-sm">Dette / épargne en 2052</b><b class="text-white/60 text-sm">Gros salaires : taux au plus</b><b class="text-white/60 text-sm">Gain net, départ 2070</b>
    <b class="text-emerald-300">La proposition : garantie prix + 1,5 %</b><span>97 % &lt; 111 %</span><span>10 %</span><span><b>+49 %</b></span>
    <span v-click>Garantie prix + 0,5 %</span><span v-click="1">96 % &lt; 100 %</span><span v-click="1">3 %</span><span v-click="1">+20 %</span>
    <span v-click>Garantie égale à la croissance (+0,7 %)</span><span v-click="2">97 % &lt; 102 %</span><span v-click="2">5 %</span><span v-click="2">+25 %</span>
    <span v-click>Garantie prix + 2,5 %</span><span v-click="3">97 % &lt; 125 %</span><span v-click="3">16 %</span><span v-click="3">+90 %</span>
    <span v-click class="text-amber-300">Au taux de l'OAT de novembre 2026 (4,8 %)</span><span v-click="4">97 % &lt; 131 %</span><span v-click="4" class="text-amber-300">19 %</span><span v-click="4">+111 %</span>
    <span v-click>Scénario pessimiste</span><span v-click="5">100 % &lt; 117 %</span><span v-click="5">13 %</span><span v-click="5">+63 %</span>
    <span v-click>Scénario optimiste</span><span v-click="6">93 % &lt; 105 %</span><span v-click="6">7 %</span><span v-click="6">+34 %</span>
    <span v-click class="text-amber-300">Tout reprêté à l'État : le fonds ne place rien</span><span v-click="7">111 % = 111 %</span><span v-click="7" class="text-amber-300">14 %</span><span v-click="7">+49 %</span>
  </div>
</div>

<div class="footnote mt-3">Simulateur, « Robustesse ». OAT à 10 ans : 4,77 % en novembre 2026, prix + 2,9 %. Taux au plus : sur la part des salaires au-dessus de 3,3 SMIC brut. La règle d'or ne se déclenche que quatre années, avec la garantie la plus basse. Dernière ligne : 166 Md€ de prélèvement en 2070 au lieu de 129. Gains d'un salarié du privé, face au statu quo du même scénario.</div>

<!--
« Et si les taux montent ? Vos hypothèses sont optimistes. » Première réponse : le taux n'est pas celui des marchés. L'épargne est prêtée à l'État à un taux fixé par la loi, prix plus 1,5 %. Seconde réponse : le gain reste positif dans tous les cas. Voici la proposition sous d'autres hypothèses.

[click] Si l'État ne garantit que prix plus 0,5 % : le gain tombe à 20 %, et le taux payé par les gros salaires à 3 % au plus.

[click] Si la garantie égale exactement la croissance : 25 % de gain, 5 % au plus pour les gros salaires. C'est le gain propre de la capitalisation, celui qui ne dépend d'aucun taux.

[click] Si la garantie monte à prix plus 2,5 % : 90 % de gain, mais 16 % pour les gros salaires et un quart de l'excédent brut des entreprises en 2070.

[click] Et si l'on alignait la garantie sur le taux de l'OAT de novembre 2026, 4,8 %, soit prix plus 2,9 % : le gain monterait à 111 %, mais le prélèvement atteindrait 6,7 % du PIB, 29 % de l'excédent brut des entreprises en 2070 : intenable. C'est le même argent : ce que la dette rapporte aux épargnants, les gros salaires, les entreprises et les héritages le paient. D'où une garantie modérée, fixée par la loi, qui ne suit pas les marchés.

[click] Dans le scénario pessimiste, croissance de 0,3 % et démographie dégradée : 63 % de gain net. Pourquoi plus que dans le scénario réaliste ? Parce que la répartition s'y effondre : l'avantage relatif de la capitalisation, dont le rendement est garanti, est plus grand.

[click] Dans le scénario optimiste, à l'inverse : 34 % seulement. L'économie va mieux, la répartition aussi, donc l'avantage relatif du mixte est plus petit, alors que les pensions sont plus hautes dans les deux systèmes. Dans tous les cas, le gain reste positif, et la dette reste sous l'épargne.

[click] Dernière ligne : si le fonds reprêtait à l'État les intérêts qu'il reçoit au lieu de les placer, la dette serait égale à l'épargne, 111 % du PIB en 2052, et le prélèvement devrait en payer tous les intérêts : 166 milliards en 2070 au lieu de 129, les gros salaires à 14 % au plus. Le gain ne change pas ; c'est le coût qui change, et c'est pourquoi le fonds place.
-->

---
glow: bottom-left
glowSeed: 173
---

<div class="kicker">Objection 5 sur 10</div>

# « Un cadeau à la finance : voyez le Chili. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Pas un euro pour la finance privée : l'épargne est prêtée à l'État, gérée par un fonds public.</div>

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6"><b class="text-white text-xl">Le Chili, 1981</b><div class="mt-3 text-lg text-white/70">la répartition supprimée, des comptes gérés par des sociétés privées, des frais élevés, aucun socle : des pensions très faibles, des émeutes en 2019.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Notre proposition</b><div class="mt-3 text-lg text-white/70">la répartition garde 34 % et toute la solidarité ; l'épargne est prêtée à l'État à un taux garanti ; un fonds public, sans actionnaire.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Des frais quasi nuls</b><div class="mt-3 text-lg text-white/70">le RAFP, régime public des fonctionnaires, coûte 0,08 % de ses actifs par an ; aucune commission, aucun démarchage.</div></div>
</div>

<!--
« Un cadeau à la finance : voyez le Chili. » C'est exactement l'inverse.

[click] Le Chili, en 1981, a supprimé la répartition et confié l'épargne à des sociétés privées, avec des frais élevés et aucun socle commun : des pensions très faibles, et des émeutes en 2019.

[click] Notre proposition garde 34 % en répartition, et toute la solidarité qui va avec. L'épargne est prêtée à l'État, à un taux garanti, par un fonds public sans actionnaire.

[click] Et les frais sont quasi nuls : le RAFP, le régime public par capitalisation des fonctionnaires, coûte 0,08 % de ses actifs par an. Pas de commission, pas de démarchage : pas un euro pour la finance privée. Les intérêts que le fonds place le sont dans une gestion publique, indicielle, sans commission.
-->

---
glow: right
glowSeed: 174
---

<div class="kicker">Objection 6 sur 10</div>

# « Et la crise de 2008 ? Un krach, et tout est perdu. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Prêtée à l'État, l'épargne ne dépend pas des marchés.</div>

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6"><b class="text-white text-xl">Un rendement garanti</b><div class="mt-3 text-lg text-white/70">prix + 1,5 % par an, quel que soit le cours de la Bourse : un krach ne retire rien aux comptes.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">À l'abri de l'inflation</b><div class="mt-3 text-lg text-white/70">le prêt est indexé sur les prix, comme les OATi : l'épargne de 1974-1984, rongée par l'inflation, ne se reproduirait pas.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">La répartition aussi subit les crises</b><div class="mt-3 text-lg text-white/70">moins d'emplois, moins de cotisations, des déficits. Une option marchés viendrait plus tard : publique, indicielle, sécurisée en fin de carrière.</div></div>
</div>

<!--
« Et la crise de 2008 ? Un krach, et tout est perdu. » Pas ici.

[click] Prêtée à l'État, l'épargne rapporte un rendement garanti, prix plus 1,5 % par an, quel que soit le cours de la Bourse. Un krach ne retire rien aux comptes : c'est le portefeuille du fonds, constitué des intérêts reçus, qui subit les marchés, et l'État le garantit.

[click] Et elle est à l'abri de l'inflation : le prêt est indexé sur les prix, comme les OATi. Ce qu'a connu l'épargne de 1974 à 1984, rongée par une inflation à deux chiffres, ne se reproduirait pas.

[click] N'oublions pas que la répartition aussi subit les crises : moins d'emplois, moins de cotisations, des déficits. Si une option marchés venait un jour, elle serait publique, indicielle, et sécuriserait l'épargne dans les dix dernières années de la carrière.
-->

---
glow: top-left
glowSeed: 175
---

<div class="kicker">Objection 7 sur 10</div>

# « La Suisse a dit non en 2024. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Les Suisses ont refusé de baisser leurs rentes, pas leur deuxième pilier.</div>

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6"><b class="text-white text-xl">22 septembre 2024</b><div class="mt-3 text-lg text-white/70">67,1 % de non à la réforme du 2e pilier (LPP), qui baissait le taux de conversion de 6,8 % à 6 % : des rentes plus basses.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Le 2e pilier demeure</b><div class="mt-3 text-lg text-white/70">obligatoire depuis 1985, à côté de l'AVS par répartition : il n'a jamais été remis en cause.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">La leçon</b><div class="mt-3 text-lg text-white/70">ne pas promettre un taux trop haut, qu'il faudrait baisser ensuite. Notre garantie est modérée et fixée d'avance : prix + 1,5 %.</div></div>
</div>

<!--
« La Suisse a dit non en 2024. » Regardons à quoi.

[click] Le 22 septembre 2024, 67,1 % des Suisses ont refusé la réforme de leur deuxième pilier. Elle baissait le taux de conversion du capital en rente, de 6,8 à 6 % : des rentes plus basses. C'est cela qu'ils ont refusé.

[click] Le deuxième pilier lui-même, obligatoire depuis 1985, à côté de l'AVS par répartition, n'a jamais été remis en cause. C'est le modèle de la cigale et la fourmi.

[click] La leçon pour nous : ne pas promettre un taux trop haut, qu'il faudrait baisser ensuite. Notre garantie est modérée, et fixée d'avance : prix plus 1,5 %.
-->

---
glow: bottom
glowSeed: 176
---

<div class="kicker">Objection 8 sur 10</div>

# « La génération de la transition paie deux fois. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Non : aucune cotisation en plus, et personne ne perd ses droits.</div>

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6"><b class="text-white text-xl">Aucune cotisation de transition</b><div class="mt-3 text-lg text-white/70">le manque de cotisations est prêté à l'État par les cotisants eux-mêmes ; les intérêts sont payés surtout par les entreprises.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Les droits suivent la carrière</b><div class="mt-3 text-lg text-white/70">chaque pension par répartition suit la part de carrière restée en répartition ; jamais de baisse uniforme (sans emprunt : −13 % pour tous).</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">À l'équilibre, puis gagnants</b><div class="mt-3 text-lg text-white/70">les départs de 2027 à 2029 sont à l'équilibre, les suivants gagnent ; le salaire médian ne paie rien pour les intérêts.</div></div>
</div>

<!--
« La génération de la transition paiera deux fois : pour les retraites de ses parents, et pour la sienne. » C'est vrai de beaucoup de projets ; pas de celui-ci.

[click] Il n'y a aucune cotisation de transition : le manque de cotisations est prêté à l'État par les cotisants eux-mêmes, et les intérêts sont payés surtout par les entreprises.

[click] Les droits suivent la carrière de chacun : la pension par répartition suit la part de carrière restée en répartition, rien de moins. Jamais de baisse uniforme : sans emprunt, il faudrait baisser toutes les pensions de 13 % dès 2027, et cela, nous le refusons.

[click] Résultat : les départs de 2027 à 2029 sont à l'équilibre, les suivants gagnent. Et le salaire médian ne paie rien pour les intérêts.
-->

---
glow: right
glowSeed: 178
---

<div class="kicker">Objection 9 sur 10</div>

# « Vous gelez les pensions des pauvres. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Non : seulement à partir de 70 ans, les plus petites pensions épargnées, la perte plafonnée.</div>

<div class="grid grid-cols-3 gap-6 mt-5">
  <div v-click class="card !p-6"><b class="text-white text-xl">70 ans et plus seulement</b><div class="mt-2 text-base text-white/70">ceux que le système a le mieux servis ; les retraités partis récemment ne sont pas gelés.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Les petites pensions épargnées</b><div class="mt-2 text-base text-white/70">les 20 % de pensions les plus petites ne sont pas gelées.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Une perte plafonnée</b><div class="mt-2 text-base text-white/70">−3,5 % de pouvoir d'achat une fois pour toutes, 4 % au plus : 52 € par mois sur 1 486 €. Les retraités vivent en moyenne aussi bien que les actifs (100,2 %).</div></div>
</div>

<div v-click class="mt-5 text-center text-lg text-white/80">Épargner les petites pensions est déjà sur la table : pour 2027, le gouvernement proposait de ne revaloriser pleinement que les pensions <b class="text-white">jusqu'à 1 260 € par mois</b> (4,1 Md€).</div>

<div class="footnote mt-3">PLFSS 2027, article 35 : +1,8 % jusqu'à 1 260 € de pension totale ; supprimé par le Sénat le 18 novembre, échec de la commission mixte paritaire le 26 novembre 2026 (JeChange, 27 novembre).</div>

<!--
« Vous gelez les pensions des pauvres. » Non.

[click] Le gel ne touche que les retraités de 70 ans et plus : ceux que le système a le mieux servis. Les retraités partis récemment ne sont pas gelés.

[click] Les 20 % de pensions les plus petites sont épargnées.

[click] Et la perte est plafonnée : 3,5 % de pouvoir d'achat une fois pour toutes, 4 % au plus. 52 euros par mois sur une pension de 1 486 euros. Rappelons que les retraités vivent aujourd'hui, en moyenne, aussi bien que l'ensemble des Français.

[click] Et l'idée d'épargner les petites pensions est déjà sur la table : pour 2027, le gouvernement proposait de ne revaloriser pleinement, de 1,8 %, que les pensions jusqu'à 1 260 euros par mois, pour 4,1 milliards d'économies. Le Sénat l'a refusé, le débat continue. Notre gel est plus juste : il ne touche que les plus âgés, ceux que le système a le mieux servis.
-->

---
glow: top
glowSeed: 179
---

<div class="kicker">Objection 10 sur 10</div>

# « Des chiffres d'intelligence artificielle. »

<div class="mt-3 text-2xl font-semibold text-lime-300">Code et données ouverts : chacun peut refaire le calcul.</div>

<div class="grid grid-cols-3 gap-6 mt-8">
  <div v-click class="card !p-6"><b class="text-white text-xl">Une source par chiffre</b><div class="mt-3 text-lg text-white/70">47 séries officielles, 74 paramètres, 73 sources : l'onglet Méthode les donne toutes, avec leur lien.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Les résultats de l'Insee</b><div class="mt-3 text-lg text-white/70">son modèle Destinie donnait 2,5 % pour la génération 1950 et 1,75 % à partir de 1970 ; le simulateur, 2,8 % et 1,3 % : la même pente, plus basse pour les jeunes.</div></div>
  <div v-click class="card !p-6"><b class="text-white text-xl">Des choix humains</b><div class="mt-3 text-lg text-white/70">les idées et les choix sont ceux de l'auteur ; l'intelligence artificielle a écrit le code et vérifié les données. Le COR peut refaire le calcul : nous le lui demandons.</div></div>
</div>

<!--
« Des chiffres d'intelligence artificielle. » Le code et les données sont ouverts : chacun peut refaire le calcul.

[click] Chaque chiffre a sa source : 47 séries officielles, 74 paramètres, 73 sources, toutes dans l'onglet Méthode, avec leur lien.

[click] Et les résultats rejoignent ceux de l'Insee : avec son modèle Destinie, l'Insee trouvait 2,5 % pour la génération 1950 et 1,75 % à partir de 1970 ; le simulateur trouve 2,8 % et 1,3 % : la même pente, plus basse pour les jeunes. Et ce n'est pas un hasard : nous retenons l'espérance de vie des projections de l'Insee de 2026, dans leur hypothèse basse, bien plus basse que celle de 2010 qu'utilisait Destinie, la réforme de 2023 et une réversion réduite de moitié. Même dans sa variante de croissance la plus faible, Destinie restait à 1,75 %.

[click] Les idées et les choix sont les miens ; l'intelligence artificielle a écrit le code, rassemblé et vérifié les données. Le Conseil d'orientation des retraites peut refaire le calcul avec ses propres modèles : nous le lui demandons.
-->

---
part: regles
layout: center
glow: full
glowSeed: 171
---

<div class="flex flex-col items-center text-center">
  <div class="kicker">Sixième partie</div>
  <h1 class="font-cover !text-5xl !mt-3">Des règles justes pour tous</h1>
  <div class="mt-4 text-xl text-white/70">Les mêmes règles, ajustées seulement à ce que personne ne choisit</div>
</div>

<!--
Sixième partie. Le système mixte répare l'injustice entre générations, et il permet de revenir à 62 ans. Mais il en reste d'autres : entre régimes, entre métiers, face à la maladie. Le principe de ces propositions : les mêmes règles pour tous, ajustées seulement à ce que personne ne choisit. Son année de naissance, l'espérance de vie de son métier, sa santé.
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
    <div class="mt-2 text-white/60">Les régimes spéciaux, aux règles plus favorables, s'éteignent par tranches d'âge glissantes.</div>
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

[click] Les régimes spéciaux ont des règles plus favorables, que l'impôt de tous aide à financer. Ils doivent disparaître progressivement, avec la même méthode que le système mixte : par tranches d'âge glissantes. Les plus proches de la retraite gardent leurs règles ; les plus jeunes passent aux règles communes pour le reste de leur carrière.

[click] Et chaque trimestre acquis reste acquis. On ne retire rien à personne : on arrête d'ajouter des inégalités.
-->

---
glow: right
glowSeed: 181
---

# Revenir à 62 ans, grâce au système mixte

<div class="grid grid-cols-[1.1fr_1fr] gap-7 mt-6">
  <div class="card !p-5">
    <div class="kicker">Six mois de moins tous les deux ans, pour tous</div>
    <div class="mt-3 grid grid-cols-[1fr_auto_auto] gap-x-5 gap-y-1.5">
      <b class="text-white/60 text-sm">Départs</b><b class="text-white/60 text-sm text-right">Âge légal</b><b class="text-white/60 text-sm text-right">Trimestres</b>
      <span>T0 et T0 + 1</span><span class="text-right">64 ans au plus</span><span class="text-right">172</span>
      <span>T0 + 2 et 3</span><span class="text-right">63,5 ans</span><span class="text-right">170</span>
      <span>T0 + 4 et 5</span><span class="text-right">63 ans</span><span class="text-right">168</span>
      <span>T0 + 6 et 7</span><span class="text-right">62,5 ans</span><span class="text-right">166</span>
      <b class="text-emerald-300">Dès T0 + 8</b><b class="text-emerald-300 text-right">62 ans</b><b class="text-emerald-300 text-right">164</b>
    </div>
    <div class="mt-3 text-sm text-white/60">La base : l'âge de chacun dépend ensuite de l'ajustement selon le métier, l'espérance de vie réelle et la pénibilité.</div>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card !py-3"><b>L'âge légal ne dit pas l'âge réel</b><div class="text-sm text-white/65">En 2025, 47 % des nouveaux retraités sont partis avant l'âge légal : carrières longues, invalidité, retraite progressive, catégories actives (Cour des comptes).</div></div>
    <div v-click class="card !py-3"><b>Le système mixte le finance</b><div class="text-sm text-white/65">Coût : 19 Md€ en 2035, 14 Md€ en 2070, contre 20 à 25 Md€ par an pour toujours dans le statu quo, comme le chiffre la Cour des comptes. Chacun finance de plus en plus ses années en plus avec sa propre épargne.</div></div>
    <div v-click class="card !py-3"><b>Et le gain demeure</b><div class="text-sm text-white/65">Dette de 97 % &lt; épargne de 111 % du PIB en 2052 ; gain net d'un départ en 2070 : +49 %, contre +48 % à 64 ans, et des gagnants dès 2030.</div></div>
  </div>
</div>

<div class="footnote mt-4">T0 = 2027 : 62 ans dès 2035. Cour des comptes, note sur les retraites (23 novembre 2026). Coût calé sur la Cour des comptes (février et mars 2025) : 10,4 Md€ en 2035 pour l'âge légal, 3,9 Md€ par année de durée requise en moins. Simulateur, la proposition (retour à 62 ans compris).</div>

<!--
Deuxième règle, et c'est un choix fort : revenir à 62 ans. Progressivement : l'âge légal est d'abord plafonné à 64 ans, puis il baisse de six mois tous les deux ans, pour tout le monde, jusqu'à 62 ans, qui reste la base. La durée requise suit le même rythme, de 172 à 164 trimestres. 62 ans, c'est la base : l'âge de chacun dépend ensuite de l'ajustement selon son métier, son espérance de vie réelle et la pénibilité de son travail, que nous verrons dans un instant.

[click] Pourquoi ? D'abord parce que l'âge légal ne dit plus l'âge réel. La Cour des comptes l'a montré en novembre 2026 : en 2025, près d'un nouveau retraité sur deux est parti avant l'âge légal, par une porte d'exception : carrières longues, invalidité, retraite progressive, catégories actives. Un âge légal à 64 ans, et des exceptions pour la moitié : mieux vaut une règle claire, 62 ans, et des ajustements justes, que nous verrons ensuite.

[click] Ensuite, parce que le système mixte le rend finançable. Dans le statu quo, revenir à 62 ans coûterait 20 à 25 milliards d'euros chaque année, 0,6 % du PIB, pour toujours : c'est le chiffrage de la Cour des comptes, et le simulateur le retrouve. Avec le système mixte, le coût est de 19 milliards en 2035, puis il baisse à 14 milliards en 2070, 0,3 % du PIB : à mesure que la part placée grandit, chacun finance ses années de retraite en plus avec sa propre épargne. C'est l'économie que permet la fourmi.

[click] Et le gain demeure : la dette de transition reste sous l'épargne, 97 % contre 111 % du PIB en 2052, et le gain net d'un départ en 2070 atteint 49 %, contre 48 % à 64 ans.
-->

---
glow: bottom-left
glowSeed: 182
---

# La pension calculée sur toute la carrière

<div class="text-white/55 text-lg">Plus juste que les 25 meilleures années ou les six derniers mois : chaque année de travail compte.</div>

<div class="grid grid-cols-[1fr_1.45fr] gap-7 mt-5">
  <div class="flex flex-col gap-3">
    <div class="card !py-4 text-center"><div class="text-white/60 text-sm">Taux du régime de base</div><div class="mt-1 text-4xl font-bold"><span class="text-white/60">50 %</span> → <span class="text-emerald-300">56 %</span></div><div class="mt-1 text-sm text-white/60">de la moyenne de toute la carrière, pour que la pension moyenne ne baisse pas</div></div>
    <div v-click class="card !py-3 text-sm"><b>Dans la fonction publique</b>, garder la même pension demanderait <b class="text-white">105 %</b> du traitement moyen de la carrière, au lieu de 75 % du dernier : c'est dire l'avantage des six derniers mois. Elle y vient par le régime unique.</div>
  </div>
  <div v-click>
    <div class="kicker mb-2">Règles proposées, à 15 ans de la retraite, avant l'ajustement selon le métier</div>
    <div class="grid grid-cols-[11rem_auto_auto_auto] gap-x-5 gap-y-1.5 items-center">
      <b class="text-white/60 text-sm">Profil</b><b class="text-white/60 text-sm">Départ</b><b class="text-white/60 text-sm text-right">Pension nette</b><b class="text-white/60 text-sm text-right">Écart</b>
      <span>Smicard·e</span><span>64 → 62 ans</span><span class="text-right">1 288 €</span><b class="text-right text-emerald-300">+4 %</b>
      <span>Carrière hachée</span><span>64 → 62 ans</span><span class="text-right">1 428 €</span><b class="text-right text-emerald-300">+2 %</b>
      <span>Salaire médian</span><span>64 → 62 ans</span><span class="text-right">1 689 €</span><span class="text-right">−1 %</span>
      <span>Ingénieur·e</span><span>66 → 64 ans</span><span class="text-right">2 344 €</span><span class="text-right text-amber-300">−3 %</span>
      <span>Cadre dirigeant·e</span><span>67 → 65 ans</span><span class="text-right">3 969 €</span><span class="text-right">0 %</span>
    </div>
  </div>
</div>

<div class="footnote mt-4">Taux neutre pour le salaire médian (nés en 1977 et en 1995). Pension nette du premier mois, euros constants 2026, avec les règles proposées (départ au taux plein deux ans plus tôt, pension sur toute la carrière à 56 %), comparée aux règles actuelles. Simulateur, onglet Propositions.</div>

<!--
Avec le retour à 62 ans, un calcul plus juste : la pension sur toute la carrière. Aujourd'hui, le privé retient les 25 meilleures années, la fonction publique les six derniers mois : ceux dont la carrière monte le plus sont avantagés. Prendre toute la carrière fait mécaniquement baisser la moyenne ; le taux du régime de base passe donc de 50 à 56 %, pour que la pension moyenne ne baisse pas.

[click] Dans la fonction publique, la même règle demanderait 105 % du traitement moyen de la carrière, au lieu de 75 % du dernier traitement : c'est dire l'avantage que donnent les six derniers mois. Elle rejoindra ce calcul par le régime unique.

[click] Ce que cela donne, tout compris, pour des personnes à quinze ans de la retraite. Le smicard part deux ans plus tôt, avec 4 % de plus par mois ; la carrière hachée gagne 2 % ; le salaire médian part deux ans plus tôt avec 1 % de moins, et touche donc sa pension deux ans de plus ; l'ingénieur, dont la carrière monte, perd 3 % ; le cadre dirigeant ne perd rien, son salaire dépassant le plafond du régime de base. Tous partent deux ans plus tôt ; l'ajustement selon le métier, l'espérance de vie réelle et la pénibilité vient ensuite, dans un sens ou dans l'autre.
-->

---
glow: top
glowSeed: 177
---

# Âge de départ : tous égaux ?

<div class="mt-6 text-2xl text-center"><span class="text-white/80">Égaux en droits et en devoirs : <b class="text-emerald-300">oui</b>.</span> <span v-click class="text-white/80 ml-4">Égaux tout court : <b class="text-rose-300">non</b>.</span></div>

<div class="grid grid-cols-3 gap-6 mt-10">
  <div v-click class="card !p-6">
    <span class="i-ph-heartbeat-duotone text-4xl text-violet-300" />
    <div class="mt-3 text-lg font-semibold">L'espérance de vie du métier</div>
    <div class="mt-2 text-white/60">6,4 ans de moins à 35 ans pour un ouvrier que pour un cadre.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-barbell-duotone text-4xl text-violet-300" />
    <div class="mt-3 text-lg font-semibold">La pénibilité du travail</div>
    <div class="mt-2 text-white/60">Charges lourdes, postures pénibles, vibrations : retirées du compte de prévention en 2017, qui ne retient plus que six facteurs.</div>
  </div>
  <div v-click class="card !p-6">
    <span class="i-ph-first-aid-kit-duotone text-4xl text-violet-300" />
    <div class="mt-3 text-lg font-semibold">La santé</div>
    <div class="mt-2 text-white/60">Une maladie grave réduit l'espérance de vie, quelle que soit son origine.</div>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl text-white/80">Différencier les âges pivots, pour ne pénaliser personne : <b class="text-white">la même durée de retraite espérée</b>, plutôt que la même durée de cotisation.</div>

<div class="footnote mt-4">Insee Première n° 1584 (2016). Compte professionnel de prévention : ordonnance n° 2017-1389 du 22 septembre 2017 (manutention de charges lourdes, postures pénibles, vibrations mécaniques et agents chimiques retirés).</div>

<!--
Avant les règles suivantes, une question de principe : devant l'âge de départ, sommes-nous tous égaux ?

Égaux en droits et en devoirs : oui, c'est la règle que nous venons de voir, un seul régime pour tous.

[click] Mais égaux tout court : non. Nous ne vivons pas tous aussi longtemps, et nous ne travaillons pas tous dans les mêmes conditions.

[click] L'espérance de vie dépend du métier : à 35 ans, un ouvrier peut espérer vivre 6,4 ans de moins qu'un cadre.

[click] La pénibilité use le corps. Depuis 2017, le compte de prévention ne retient plus que six facteurs : le port de charges lourdes, les postures pénibles, les vibrations et les agents chimiques en ont été retirés.

[click] Et la santé : une maladie grave réduit l'espérance de vie, qu'elle vienne du travail ou non.

[click] Il faut donc différencier les âges pivots, pour ne pénaliser personne. Le but : la même durée de retraite espérée pour tous, plutôt que la même durée de cotisation. Voici comment.
-->

---
glow: right
glowSeed: 179
---

# Partir selon l'espérance de vie de son métier

<div class="text-white/55">Quatre trimestres de moins à cotiser par année d'espérance de vie en moins, quatre de plus par année en plus ; huit au plus. Agriculteurs, artisans, commerçants : 172, comme aujourd'hui.</div>

<div class="grid grid-cols-2 gap-6 mt-4">
  <div class="card !p-5" style="border-color: rgb(52 211 153 / 50%)">
    <div class="kicker">D'abord : partir plus tôt</div>
    <div class="mt-3 flex flex-col gap-3">
      <div class="flex items-center gap-4"><span class="text-4xl font-bold text-emerald-300 w-20 text-right">164</span><div><b class="text-lg">Ouvriers</b><div class="text-sm text-white/60">trimestres : jusqu'à 2 ans plus tôt</div></div></div>
      <div class="flex items-center gap-4"><span class="text-4xl font-bold text-emerald-300 w-20 text-right">169</span><div><b class="text-lg">Employés</b><div class="text-sm text-white/60">trimestres : 9 mois plus tôt</div></div></div>
    </div>
  </div>
  <div v-click class="card !p-5">
    <div class="kicker">Ensuite, après évaluation</div>
    <div class="mt-3 flex flex-col gap-3">
      <div class="flex items-center gap-4"><span class="text-4xl font-bold text-amber-300 w-20 text-right">175</span><div><b class="text-lg">Professions intermédiaires</b><div class="text-sm text-white/60">trimestres : 9 mois plus tard</div></div></div>
      <div class="flex items-center gap-4"><span class="text-4xl font-bold text-amber-300 w-20 text-right">180</span><div><b class="text-lg">Cadres</b><div class="text-sm text-white/60">trimestres : jusqu'à 2 ans plus tard</div></div></div>
    </div>
  </div>
</div>

<div v-click class="mt-4 card !py-3 text-center">Au prorata des années dans chaque métier : <b class="text-white">20 ans ouvrier, puis 22 ans technicien → 170 trimestres</b>.</div>

<div v-click class="mt-3 text-center text-white/80">Les femmes, qui vivent 4,1 ans de plus à 60 ans : la même règle, jusqu'à huit trimestres de plus, à condition de passer l'examen du droit européen de l'égalité.</div>

<div class="footnote mt-2">Ordre de grandeur : espérance de vie à 35 ans par catégorie (Insee, 2009-2013), moyenne femmes-hommes ; la loi la mesurerait métier par métier. Femmes : Insee (espérance de vie à 60 ans).</div>

<!--
Troisième règle : partir selon l'espérance de vie de son métier. Le principe : pour chaque année d'espérance de vie en moins que la moyenne, quatre trimestres de moins à cotiser pour le taux plein ; pour chaque année en plus, quatre de plus ; huit trimestres au plus dans chaque sens. Le but : la même durée de retraite espérée pour tous.

Et dans cet ordre. D'abord le sens favorable, financé par la caisse commune : un ouvrier cotiserait 164 trimestres et pourrait partir jusqu'à deux ans plus tôt ; un employé, neuf mois plus tôt.

[click] Ensuite seulement, après évaluation, l'allongement pour les métiers à vie longue : neuf mois pour les professions intermédiaires, jusqu'à deux ans pour les cadres.

[click] Et personne n'est enfermé dans une catégorie : la mesure serait faite par l'Insee, métier par métier, et chacun cumulerait ses trimestres au prorata des années passées dans chaque métier. Vingt ans ouvrier, puis vingt-deux ans technicien : 170 trimestres.

[click] Et les femmes ? À 60 ans, elles vivent 4,1 ans de plus que les hommes. À durée de retraite égale, la même règle leur demanderait jusqu'à huit trimestres de plus. Nous l'assumons, à une condition : passer l'examen du droit européen de l'égalité, car la règle corrige une durée de retraite et non un sexe.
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
      <li>Quatre trimestres de moins par année de vie perdue, sur la base des affections de longue durée déjà reconnues</li>
      <li>Un droit acquis, qui n'est pas repris</li>
    </ul>
  </div>
</div>

<!--
Quatrième règle : la maladie grave.

[click] Aujourd'hui, les dispositifs sont étroits. L'inaptitude au travail donne le taux plein, mais pas avant 62 ans. Le handicap permet de partir dès 55 ans, avec au moins 50 % d'incapacité et sous conditions de durée. L'incapacité permanente, seulement après un accident du travail ou une maladie professionnelle. Une personne atteinte d'un cancer ou d'une insuffisance grave cotise souvent toute sa carrière pour une retraite qu'elle touchera peu, ou pas.

[click] Proposé : une maladie grave reconnue, qui réduit l'espérance de vie, ouvre droit à un départ anticipé au taux plein, quelle que soit son origine. Avec le même calcul que pour les métiers : quatre trimestres de moins par année d'espérance de vie perdue, estimée par une commission médicale. Et c'est un droit acquis : il n'est pas repris si la santé s'améliore.
-->

---
glow: right
glowSeed: 185
---

# Plafonner les grands héritages

<div class="grid grid-cols-3 gap-6 mt-8 text-center">
  <div class="card !py-6">
    <div class="text-5xl font-bold text-violet-300"><CountUp :value="300" /> Md€</div>
    <div class="mt-2 text-white/60">transmis chaque année, plus de 15 % du PIB ; 15 Md€ de droits seulement</div>
  </div>
  <div v-click class="card !py-6">
    <div class="text-5xl font-bold text-violet-300"><CountUp :value="4.2" :decimals="1" /> M€</div>
    <div class="mt-2 text-white/60">reçus en moyenne par le top 1 % des héritiers d'une génération ; 13 M€ pour le top 0,1 % ; moins de 70 000 € pour la moitié des Français</div>
  </div>
  <div v-click class="card !py-6" style="border-color: rgb(167 139 250 / 55%)">
    <div class="text-5xl font-bold text-violet-300">2 à 3 M€</div>
    <div class="mt-2 text-white/60">par enfant, sur la vie : au-delà, le surplus revient à un fonds public, en nature (10 à 15 Md€ par an) ; ses revenus paient jusqu'à 25 % des intérêts</div>
  </div>
</div>

<div v-click class="mt-6 text-center text-lg text-white/80">Ce sont les gens qui capitalisent, pas leurs enfants. Immeubles, titres et parts d'entreprise sont cédés à un fonds public (Bpifrance), en gestion patiente : aucune entreprise démembrée.</div>

<div class="footnote mt-4">Conseil d'analyse économique, « Repenser l'héritage », note n° 69 (2021). Estimation du produit : d'après les moyennes du CAE, à mesurer. Une loi, et sans doute une révision constitutionnelle.</div>

<!--
Cinquième règle : les grands héritages. Le Conseil d'analyse économique a fait les comptes : 300 milliards d'euros sont transmis chaque année, plus de 15 % du PIB, et les droits de succession n'en rapportent que 15 milliards.

[click] La concentration est extrême. La moitié des Français hériteront de moins de 70 000 euros dans leur vie ; le top 1 % des héritiers d'une génération recevra 4,2 millions d'euros en moyenne, net de droits, et le top 0,1 % 13 millions. Ce capital, c'est celui accumulé par les générations qui ont eu les meilleurs rendements de retraite.

[click] La règle : ce qu'un enfant peut recevoir au cours de sa vie, donations et successions cumulées, est plafonné entre 2 et 3 millions d'euros. Au-delà, le surplus revient à la France, en nature : immeubles, titres, parts d'entreprise cédés à un fonds public comme Bpifrance, qui les garde en gestion patiente. Aucune entreprise n'est démembrée, aucune vente forcée. Le fonds reçoit de l'ordre de 10 à 15 milliards par an ; ses revenus, les bénéfices des entreprises qu'il détient, les dividendes, les loyers, paient jusqu'à un quart des intérêts des comptes de retraite : 11 milliards en 2052, davantage ensuite, à mesure qu'il grandit.

[click] Le principe : ce sont les gens qui capitalisent, pas leurs enfants, qui n'y sont pour rien. Il faudra une loi, et sans doute une révision constitutionnelle ; le plafond ne vaut que pour les transmissions futures.
-->

---
part: candidats
layout: center
glow: full
glowSeed: 193
---

<div class="flex flex-col items-center text-center">
  <div class="kicker">Septième partie</div>
  <h1 class="font-cover !text-5xl !mt-3">Et les candidats de 2027 ?</h1>
  <div class="mt-4 text-xl text-white/70">Les principaux candidats, leurs retraites, et la nôtre</div>
</div>

<!--
Septième partie. L'élection présidentielle a lieu en avril 2027. Les principaux candidats ont tous une réponse sur les retraites ; Éric Zemmour a précisé la sienne le 26 novembre. Regardons-les honnêtement : ce qu'ils proposent, ce qui rejoint notre solution, et ce qui ne tient pas.
-->

---
glow: right
glowSeed: 197
---

# Six programmes en un coup d'œil

<div class="mt-4 text-sm">
  <div class="grid grid-cols-[11rem_1fr_1fr_1fr] gap-x-4 gap-y-1.5 items-start">
    <span /><b class="text-white/60">Âge de départ</b><b class="text-white/60">Capitalisation</b><b class="text-white/60">Financement et coût</b>
    <b class="text-rose-300">Le Pen · RN</b><span>60 à 62 ans selon l'âge d'entrée, 40 à 42 annuités</span><span>un 2e pilier obligatoire, Caisse des dépôts, 4 à 6 % visés, sans garantie</span><span>18,6 Md€ en 2032 selon le RN, 23 Md€ selon le ministère du Travail ; décote de 5 % par trimestre</span>
    <b v-click class="text-rose-300">Mélenchon · LFI</b><span v-click="1">60 ans, 40 annuités</span><span v-click="1">refusée</span><span v-click="1">27 Md€ selon LFI ; 70 à 86 Md€ par an selon l'Institut Montaigne (même mesure, 2022)</span>
    <b v-click class="text-rose-300">Philippe · Horizons</b><span v-click="2">65 ans et 45 annuités en moins de dix ans</span><span v-click="2">collective, pour tous les salariés ; 500 € de l'État au premier emploi</span><span v-click="2">par le travail plus long, sans hausse de cotisation</span>
    <b v-click class="text-rose-300">Glucksmann · PP</b><span v-click="3">retour à 62 ans, départs selon la pénibilité</span><span v-click="3">refusée</span><span v-click="3">non chiffré ; le retour à 62 ans coûte 10 à 14 Md€ par an (Cour des comptes)</span>
    <b v-click class="text-rose-300">Lisnard · NE</b><span v-click="4">65 ans, 43,5 annuités</span><span v-click="4">40 % au programme ; 3 points de cotisation sur 27 à 28 d'abord</span><span v-click="4">gel des pensions au-dessus de 2 000 à 2 200 € par mois</span>
    <b v-click class="text-rose-300">Retailleau · LR</b><span v-click="5">63 ans au plus tôt (décote de 7 % par an), taux plein à 65 ans, lié à l'espérance de vie</span><span v-click="5">pour les jeunes, au moins 4 % promis</span><span v-click="5">heures supplémentaires exonérées de cotisations</span>
  </div>
</div>

<div class="footnote mt-2">Programmes et déclarations au 5 décembre 2026 : Public Sénat, LCP, franceinfo (30/11), sites des candidats. Chiffrages : Institut Montaigne (2022, 2024), Cour des comptes (2025) ; ceux de 2027 sont attendus début 2027.</div>

<!--
Voici les six principaux candidats.

Marine Le Pen, pour le Rassemblement national, a présenté sa réforme le 17 novembre : départ de 60 à 62 ans selon l'âge d'entrée dans la vie active, 40 à 42 annuités, et, c'est nouveau, un deuxième pilier de capitalisation obligatoire, géré par la Caisse des dépôts. Coût annoncé : 18,6 milliards en 2032, financé notamment par une décote portée à 5 % par trimestre manquant.

[click] Jean-Luc Mélenchon : la retraite à 60 ans avec 40 annuités, sans capitalisation. LFI chiffre la mesure à 27 milliards ; l'Institut Montaigne chiffrait la même mesure, en 2022, entre 70 et 86 milliards par an.

[click] Édouard Philippe : 65 ans et 45 annuités en moins de dix ans, et une capitalisation collective pour tous les salariés, avec 500 euros versés par l'État au premier emploi.

[click] Raphaël Glucksmann : le retour à 62 ans, des départs anticipés selon la pénibilité, pas de capitalisation, et pas de chiffrage. Selon la Cour des comptes, revenir à 62 ans coûte 10 à 14 milliards par an.

[click] David Lisnard : 65 ans et 43,5 annuités, et un système mixte : 40 % des cotisations sur un compte individuel dans son programme, mais, depuis le 22 novembre, trois points de cotisation sur 27 à 28 pour commencer, 25 à 30 % à terme ; et le gel des pensions au-dessus de 2 000 à 2 200 euros.

[click] Bruno Retailleau : 63 ans au plus tôt avec une décote de 7 % par an, le taux plein à 65 ans, lié à l'espérance de vie, une capitalisation pour les jeunes, et des heures supplémentaires exonérées de cotisations.
-->

---
glow: left
glowSeed: 200
---

# Marine Le Pen : la fourmi, sans garantie

<div class="grid grid-cols-[1fr_1.05fr] gap-6 mt-4">
  <div class="card !p-5">
    <div class="kicker">Ce qu'elle propose · RN, 17 novembre 2026</div>
    <ul class="mt-3 text-[0.95rem] text-white/75 space-y-1.5">
      <li>Un départ de 60 à 62 ans selon l'âge d'entrée dans la vie active, 40 à 42 annuités</li>
      <li>Un deuxième pilier de capitalisation obligatoire, géré par la Caisse des dépôts : 4 à 6 % de rendement visés</li>
      <li>Financé par des cotisations aujourd'hui affectées au logement et à la formation</li>
      <li>Une décote portée à 5 % par trimestre manquant ; 18,6 Md€ en 2032 selon le RN</li>
    </ul>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 45%)"><div class="kicker">Ce qui rejoint notre proposition</div><div class="mt-2 text-[0.95rem] text-white/80">Un pilier de capitalisation obligatoire et universel, géré par un organisme public : le principe de la fourmi.</div></div>
    <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)"><div class="kicker">Ce qui ne tient pas</div><div class="mt-2 text-[0.95rem] text-white/80">Un rendement visé, pas garanti ; un coût contesté (18,6 Md€ en 2032 selon le RN, 23 Md€ selon une note du ministère du Travail, que le RN conteste), payé par les carrières incomplètes ; l'épargne prise sur le logement et la formation.</div></div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">La fourmi entre enfin dans le débat ; il lui manque <b class="text-white">la garantie de l'État et un financement crédible</b>.</div>

<div class="footnote mt-2">Public Sénat, 17 novembre 2026 ; franceinfo et France Inter, 30 novembre 2026 (note de l'entourage du ministre du Travail, non publiée) ; Institut Montaigne (35 Md€ par an pour le programme législatif de 2024).</div>

<!--
Marine Le Pen, pour le Rassemblement national, a présenté sa réforme le 17 novembre : un départ de 60 à 62 ans selon l'âge d'entrée dans la vie active, 40 à 42 annuités, et un deuxième pilier de capitalisation obligatoire, géré par la Caisse des dépôts, qui vise 4 à 6 % de rendement, financé par des cotisations aujourd'hui affectées au logement et à la formation. Coût annoncé : 18,6 milliards en 2032, avec une décote portée à 5 % par trimestre manquant.

[click] Ce qui nous rejoint : un pilier de capitalisation obligatoire et universel, géré par un organisme public. C'est le principe de la fourmi.

[click] Ce qui ne tient pas : un rendement visé n'est pas un rendement garanti. Le coût est contesté : 18,6 milliards en 2032 selon le RN ; 23 milliards selon une note de l'entourage du ministre du Travail, révélée le 30 novembre, que le RN conteste et dont il demande la publication ; l'Institut Montaigne chiffrait un programme proche à 35 milliards par an en 2024. Et la facture est payée surtout par les carrières incomplètes. Et l'épargne est prise sur le logement et la formation.

[click] La fourmi entre enfin dans le débat ; il lui manque la garantie de l'État et un financement crédible.
-->

---
glow: right
glowSeed: 201
---

# Jean-Luc Mélenchon : la cigale seule

<div class="grid grid-cols-[1fr_1.05fr] gap-6 mt-4">
  <div class="card !p-5">
    <div class="kicker">Ce qu'il propose · LFI</div>
    <ul class="mt-3 text-[0.95rem] text-white/75 space-y-1.5">
      <li>La retraite à 60 ans, avec 40 annuités</li>
      <li>Pas de capitalisation</li>
      <li>L'égalité salariale entre femmes et hommes</li>
      <li>Un coût de 27 Md€ selon LFI</li>
      <li>Accord avec les Écologistes (30 novembre) : abrogation de la réforme de 2023 et retour à 60 ans ; vote des adhérents du 10 au 13 décembre</li>
    </ul>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 45%)"><div class="kicker">Ce qui rejoint notre proposition</div><div class="mt-2 text-[0.95rem] text-white/80">L'égalité salariale entre femmes et hommes : des cotisations en plus, sans rien prendre à personne.</div></div>
    <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)"><div class="kicker">Ce qui ne tient pas</div><div class="mt-2 text-[0.95rem] text-white/80">70 à 86 Md€ par an selon l'Institut Montaigne (2022), trois fois le chiffrage de LFI ; les jeunes paieraient plus, pour une retraite qui ne rapporte pas davantage ; rien contre le choc démographique.</div></div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">Plus tôt pour les aînés, plus cher pour les jeunes : <b class="text-white">l'écart entre générations s'aggrave</b>.</div>

<div class="footnote mt-2">Programme de LFI ; franceinfo avec AFP, 1er décembre 2026 ; Institut Montaigne, chiffrages de la présidentielle et des législatives de 2022.</div>

<!--
Jean-Luc Mélenchon propose la retraite à 60 ans avec 40 annuités, sans capitalisation, et l'égalité salariale entre femmes et hommes. LFI chiffre la mesure à 27 milliards. Le 30 novembre, un accord avec les Écologistes a repris l'abrogation de la réforme de 2023 et le retour à 60 ans ; leurs adhérents votent du 10 au 13 décembre.

[click] Ce qui nous rejoint : l'égalité salariale entre femmes et hommes. Ce sont des cotisations en plus, sans rien prendre à personne ; nous la soutenons.

[click] Ce qui ne tient pas : l'Institut Montaigne chiffrait la même mesure, en 2022, entre 70 et 86 milliards par an, trois fois le chiffrage de LFI. Les jeunes paieraient plus, pour une retraite qui ne leur rapporte pas davantage, et rien n'est prévu contre le choc démographique.

[click] Plus tôt pour les aînés, plus cher pour les jeunes : l'écart entre générations s'aggrave.
-->

---
glow: top-left
glowSeed: 202
---

# Édouard Philippe : le bon cap, payé par l'âge

<div class="grid grid-cols-[1fr_1.05fr] gap-6 mt-4">
  <div class="card !p-5">
    <div class="kicker">Ce qu'il propose · Horizons</div>
    <ul class="mt-3 text-[0.95rem] text-white/75 space-y-1.5">
      <li>65 ans et 45 annuités, en moins de dix ans</li>
      <li>Une capitalisation collective pour tous les salariés, sur le modèle de celle des fonctionnaires</li>
      <li>500 € versés par l'État au premier emploi</li>
      <li>L'équilibre par le travail plus long, sans hausse de cotisation</li>
    </ul>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 45%)"><div class="kicker">Ce qui rejoint notre proposition</div><div class="mt-2 text-[0.95rem] text-white/80">Un système mixte : la capitalisation collective étendue à tous ; un financement chiffré.</div></div>
    <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)"><div class="kicker">Ce qui ne tient pas</div><div class="mt-2 text-[0.95rem] text-white/80">L'équilibre payé par les plus jeunes, qui travaillent plus longtemps sans meilleur rendement ; une capitalisation d'appoint ; la garantie de l'épargne n'est pas précisée.</div></div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">Le bon cap, la capitalisation ; <b class="text-white">le mauvais levier, l'âge</b>.</div>

<div class="footnote mt-2">edouardphilippe.fr/programme/retraites ; CNews, 15 novembre 2026.</div>

<!--
Édouard Philippe propose 65 ans et 45 annuités en moins de dix ans, une capitalisation collective pour tous les salariés, sur le modèle de celle qui existe pour les fonctionnaires, et 500 euros versés par l'État au premier emploi. L'équilibre vient du travail plus long, sans hausse de cotisation.

[click] Ce qui nous rejoint : un système mixte, la capitalisation collective étendue à tous, et un financement chiffré.

[click] Ce qui ne tient pas : l'équilibre est payé par les plus jeunes, qui travaillent plus longtemps sans meilleur rendement ; la capitalisation reste d'appoint, et la garantie de l'épargne n'est pas précisée.

[click] Le bon cap, la capitalisation ; le mauvais levier, l'âge.
-->

---
glow: bottom-right
glowSeed: 203
---

# Raphaël Glucksmann : 62 ans, sans la fourmi

<div class="grid grid-cols-[1fr_1.05fr] gap-6 mt-4">
  <div class="card !p-5">
    <div class="kicker">Ce qu'il propose · Place publique</div>
    <ul class="mt-3 text-[0.95rem] text-white/75 space-y-1.5">
      <li>Le retour à 62 ans</li>
      <li>Des départs anticipés selon la pénibilité</li>
      <li>Pas de capitalisation</li>
      <li>Une fiscalité rééquilibrée vers le capital et l'héritage ; pas de chiffrage</li>
    </ul>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 45%)"><div class="kicker">Ce qui rejoint notre proposition</div><div class="mt-2 text-[0.95rem] text-white/80">La pénibilité, comme notre règle du métier ; l'héritage, comme notre plafonnement ; le retour à 62 ans, que nous finançons par le système mixte.</div></div>
    <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)"><div class="kicker">Ce qui ne tient pas</div><div class="mt-2 text-[0.95rem] text-white/80">10 à 14 Md€ par an selon la Cour des comptes, pour toujours, sans financement ; rien pour rendre la retraite des jeunes à nouveau rentable.</div></div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">De bons objectifs, <b class="text-white">sans la fourmi pour les financer</b>.</div>

<div class="footnote mt-2">Programme de Place publique ; Cour des comptes, simulation présentée au Sénat (2025).</div>

<!--
Raphaël Glucksmann propose le retour à 62 ans, des départs anticipés selon la pénibilité, pas de capitalisation, et une fiscalité rééquilibrée vers le capital et l'héritage. Rien n'est chiffré.

[click] Ce qui nous rejoint : la pénibilité, comme notre règle par métier ; l'héritage, comme notre plafonnement ; et le retour à 62 ans, que nous finançons par le système mixte.

[click] Ce qui ne tient pas : revenir à 62 ans coûte 10 à 14 milliards par an selon la Cour des comptes, pour toujours, et rien ne le finance. Rien non plus pour rendre la retraite des jeunes à nouveau rentable.

[click] De bons objectifs, sans la fourmi pour les financer.
-->

---
glow: left
glowSeed: 204
---

# David Lisnard : le plus proche, sans le mode d'emploi

<div class="grid grid-cols-[1fr_1.05fr] gap-6 mt-4">
  <div class="card !p-5">
    <div class="kicker">Ce qu'il propose · Nouvelle Énergie</div>
    <ul class="mt-3 text-[0.95rem] text-white/75 space-y-1.5">
      <li>65 ans et 43,5 annuités</li>
      <li>Au programme, 40 % des cotisations sur un compte individuel, au-dessus d'un socle de 1 000 € par répartition ; depuis le 22 novembre : 3 points de cotisation sur 27 à 28 d'abord, 25 à 30 % à terme</li>
      <li>Une caisse unique</li>
      <li>Le gel des pensions au-dessus de 2 000 à 2 200 € par mois</li>
    </ul>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 45%)"><div class="kicker">Ce qui rejoint notre proposition</div><div class="mt-2 text-[0.95rem] text-white/80">Le plus proche : un compte à son nom, jusqu'à 40 % des cotisations, un socle par répartition, une caisse unique.</div></div>
    <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)"><div class="kicker">Ce qui ne tient pas</div><div class="mt-2 text-[0.95rem] text-white/80">65 ans ; une part placée qui varie d'une annonce à l'autre, une transition chiffrée à 30 Md€ sans dire qui la paie ; un gel dès 2 000 € quel que soit l'âge ; aucune garantie décrite.</div></div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">La bonne architecture ; il manque <b class="text-white">la transition, la garantie, et l'âge</b>.</div>

<div class="footnote mt-2">unenouvelleenergie.fr (FAQ, 29 novembre 2025 ; compte rendu du Grand Oral BFMTV-Le Figaro, 23 novembre 2026) ; Économie Matin. Le détail est annoncé pour décembre ou janvier.</div>

<!--
David Lisnard propose 65 ans et 43,5 annuités, une caisse unique, et le gel des pensions au-dessus de 2 000 à 2 200 euros par mois. Son programme place 40 % des cotisations sur un compte individuel, au-dessus d'un socle de 1 000 euros par répartition ; le 22 novembre, il a parlé de trois points de cotisation sur 27 à 28 pour commencer, puis de 25 à 30 % à terme. Le détail est annoncé pour décembre ou janvier.

[click] Ce qui nous rejoint : c'est le plus proche de notre proposition. Un compte à son nom, jusqu'à 40 % des cotisations, un socle par répartition, une caisse unique.

[click] Ce qui ne tient pas : 65 ans ; une part placée qui varie d'une annonce à l'autre, et une transition chiffrée à 30 milliards sans dire qui la paie ; un gel des pensions dès 2 000 euros, quel que soit l'âge, quand notre gel ne touche que les retraités de 70 ans et plus ; et aucune garantie de l'épargne.

[click] La bonne architecture ; il manque la transition, la garantie, et l'âge.
-->

---
glow: top-right
glowSeed: 205
---

# Bruno Retailleau : un rendement promis, pas garanti

<div class="grid grid-cols-[1fr_1.05fr] gap-6 mt-4">
  <div class="card !p-5">
    <div class="kicker">Ce qu'il propose · Les Républicains</div>
    <ul class="mt-3 text-[0.95rem] text-white/75 space-y-1.5">
      <li>63 ans au plus tôt, avec 7 % de décote par an ; le taux plein à 65 ans</li>
      <li>L'âge lié à l'espérance de vie</li>
      <li>Une capitalisation pour les jeunes, au moins 4 % promis</li>
      <li>Des heures supplémentaires exonérées de cotisations</li>
    </ul>
  </div>
  <div class="flex flex-col gap-3">
    <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 45%)"><div class="kicker">Ce qui rejoint notre proposition</div><div class="mt-2 text-[0.95rem] text-white/80">L'âge lié à l'espérance de vie ; une part de capitalisation pour les jeunes.</div></div>
    <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)"><div class="kicker">Ce qui ne tient pas</div><div class="mt-2 text-[0.95rem] text-white/80">7 % de décote par an avant 65 ans ; 4 % promis sans garantie ; des heures supplémentaires exonérées, autant de cotisations en moins pour les caisses.</div></div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">Une promesse de rendement <b class="text-white">n'est pas une garantie</b>.</div>

<div class="footnote mt-2">LCP, 22 septembre 2026 ; LCI, 16 novembre 2026.</div>

<!--
Bruno Retailleau propose 63 ans au plus tôt avec 7 % de décote par an, le taux plein à 65 ans, un âge lié à l'espérance de vie, une capitalisation pour les jeunes avec au moins 4 % promis, et des heures supplémentaires exonérées de cotisations.

[click] Ce qui nous rejoint : l'âge lié à l'espérance de vie, et une part de capitalisation pour les jeunes.

[click] Ce qui ne tient pas : 7 % de décote par an avant 65 ans ; un rendement d'au moins 4 % promis, sans dire qui le garantit ; et des heures supplémentaires exonérées, autant de cotisations en moins pour les caisses.

[click] Une promesse de rendement n'est pas une garantie.
-->

---
glow: left
glowSeed: 198
---

# Éric Zemmour : sortir de la répartition

<div class="grid grid-cols-[1fr_1.05fr] gap-6 mt-4">
  <div class="card !p-5">
    <div class="kicker">Ce qu'il propose · Reconquête, 26 novembre 2026</div>
    <ul class="mt-3 text-[0.95rem] text-white/75 space-y-1.5">
      <li>Sortir de la répartition, « insauvable », en 20 à 30 ans</li>
      <li>Nés avant 1980 : en répartition ; les autres basculent peu à peu vers des comptes individuels</li>
      <li>64 ans, puis 65 ans dès 2032</li>
      <li>La CSG supprimée sur les revenus d'activité : 90 Md€</li>
    </ul>
  </div>
  <div class="flex flex-col gap-3">
  <div v-click class="card !p-4" style="border-color: rgb(52 211 153 / 45%)"><div class="kicker">Ce qui rejoint notre proposition</div><div class="mt-2 text-[0.95rem] text-white/80">Le diagnostic démographique ; des comptes individuels pour les générations nées après 1980 ; une transition progressive.</div></div>
  <div v-click class="card !p-4" style="border-color: rgb(244 63 94 / 45%)">
    <div class="kicker">Ce qui ne tient pas</div>
    <ul class="mt-2 text-white/80 space-y-1 text-sm">
      <li>La transition payée par des économies non détaillées : forte hausse de la dette (iFRAP)</li>
      <li>Aucune garantie : l'épargne suit les marchés</li>
      <li>65 ans : les jeunes paient la transition et travaillent plus longtemps</li>
      <li>Sans répartition, plus de solidarité entre générations</li>
    </ul>
  </div>
  </div>
</div>

<div v-click class="mt-4 text-center text-lg text-white/80">Le bon diagnostic, la démographie ; le mauvais remède : <b class="text-white">la fourmi sans la cigale, et sans garantie</b>.</div>

<div class="footnote mt-3">Europe 1 et CNews, « Objectif Élysée 2027 », 26 novembre 2026 ; MonVote2027 ; chiffrage de l'iFRAP cité par Europe 1.</div>

<!--
Éric Zemmour a précisé sa proposition le 26 novembre. Il veut sortir de la répartition, qu'il juge insauvable, en vingt à trente ans. Les générations nées avant 1980 y resteraient ; les suivantes basculeraient peu à peu vers des comptes individuels. L'âge passerait à 64 ans, puis 65 ans dès 2032. Et il supprimerait la CSG sur les revenus d'activité, 90 milliards d'euros.

[click] Ce qui nous rejoint : le diagnostic démographique, des comptes individuels pour les générations nées après 1980, une transition progressive.

[click] Ce qui ne tient pas : la transition serait payée par des économies non détaillées et par plus d'emploi ; l'iFRAP, cité par Europe 1, chiffre une forte hausse de la dette publique. Aucune garantie de rendement n'est annoncée : l'épargne suivrait les marchés. Les jeunes paieraient la transition, et travailleraient jusqu'à 65 ans. Et sans répartition, il n'y a plus de solidarité entre générations : plus de pension minimale, plus de filet pour les accidents de la vie.

[click] Le bon diagnostic, la démographie ; le mauvais remède : la fourmi sans la cigale, et sans garantie.
-->

---
glow: top-right
glowSeed: 212
---

# Deux failles, deux réponses

<div class="text-white/55 text-lg">Six candidats promettent une part de capitalisation ; Libération y voit deux failles.</div>

<div class="grid grid-cols-2 gap-7 mt-6">
  <div class="card !p-5">
    <div class="kicker">Faille 1 : des rendements pas garantis</div>
    <div class="mt-2 text-white/70">4 à 6 % « visés » par le RN, 4 % « promis » par LR, les marchés pour Reconquête : aucun n'est garanti.</div>
    <div v-click class="mt-4 text-white/90"><b class="text-emerald-300">Notre réponse :</b> l'épargne est prêtée à l'État, à prix + 1,5 % garantis par la loi ; ni krach ni inflation ne la rongent.</div>
  </div>
  <div class="card !p-5">
    <div class="kicker">Faille 2 : le financement de la transition</div>
    <div class="mt-2 text-white/70">Pendant la transition, il faut payer les pensions en cours et épargner pour soi : qui paie deux fois ?</div>
    <div v-click class="mt-4 text-white/90"><b class="text-emerald-300">Notre réponse :</b> le manque est prêté à l'État par les épargnants eux-mêmes ; les intérêts sont payés chaque année, surtout par les bénéfices ; aucune cotisation en plus ; la règle d'or.</div>
  </div>
</div>

<div class="footnote mt-5">Libération, « Retraite par capitalisation : derrière les promesses présidentielles, des rendements pas garantis et un problème de financement », Frantz Durupt, 28 novembre 2026. Proposent une part de capitalisation : G. Attal, É. Philippe, B. Retailleau, D. Lisnard, M. Le Pen, É. Zemmour.</div>

<!--
Le 28 novembre, Libération a résumé les deux failles des promesses de capitalisation de la campagne. Six candidats en proposent une part, de Gabriel Attal à Éric Zemmour.

Première faille : des rendements qui ne sont pas garantis. Le RN vise 4 à 6 %, LR promet au moins 4 %, Reconquête s'en remet aux marchés ; personne ne garantit rien.

[click] Notre réponse : l'épargne est prêtée à l'État, à prix plus 1,5 %, garantis par la loi. Ni un krach ni une inflation ne la rongent.

Deuxième faille : le financement de la transition. Pendant des années, il faut payer les pensions en cours et épargner pour soi : qui paie deux fois ?

[click] Notre réponse : le manque est prêté à l'État par les épargnants eux-mêmes, les intérêts sont payés chaque année, surtout par les bénéfices des entreprises, aucune cotisation n'augmente, et la règle d'or empêche la dette de dépasser l'épargne. Ce sont précisément les deux points que notre proposition règle.
-->

---
glow: top
glowSeed: 223
---

# La cigale et la fourmi, la seule qui coche tout

<div class="mt-4 text-sm">
  <div class="grid grid-cols-[14rem_repeat(8,1fr)] gap-x-2 gap-y-2 items-center text-center">
    <span /><b class="text-emerald-300">Notre<br>proposition</b><b class="text-white/70">Le Pen</b><b class="text-white/70">Mélenchon</b><b class="text-white/70">Philippe</b><b class="text-white/70">Glucksmann</b><b class="text-white/70">Lisnard</b><b class="text-white/70">Retailleau</b><b class="text-white/70">Zemmour</b>
    <span class="text-left">Une retraite rentable à terme, pour tous</span><b class="text-emerald-300">oui, 66 %</b><span class="text-amber-300">en partie</span><span class="text-rose-300">non</span><span class="text-amber-300">en partie</span><span class="text-rose-300">non</span><span class="text-emerald-300">oui, jusqu'à 40 %</span><span class="text-amber-300">les jeunes</span><span class="text-amber-300">sans solidarité</span>
    <span v-click class="text-left">Une épargne garantie par l'État</span><b v-click="1" class="text-emerald-300">prix + 1,5 %</b><span v-click="1" class="text-rose-300">non</span><span v-click="1" class="text-white/40">sans objet</span><span v-click="1" class="text-white/40">non précisé</span><span v-click="1" class="text-white/40">sans objet</span><span v-click="1" class="text-white/40">non précisé</span><span v-click="1" class="text-rose-300">non</span><span v-click="1" class="text-rose-300">non</span>
    <span v-click class="text-left">L'âge de départ, et son financement</span><b v-click="2" class="text-emerald-300">62 ans, financé</b><span v-click="2" class="text-amber-300">60-62, contesté</span><span v-click="2" class="text-amber-300">60, non financé</span><span v-click="2" class="text-rose-300">65 ans</span><span v-click="2" class="text-amber-300">62, non financé</span><span v-click="2" class="text-rose-300">65 ans</span><span v-click="2" class="text-rose-300">63-65 ans</span><span v-click="2" class="text-rose-300">65 ans</span>
    <span v-click class="text-left">Chiffré, sans dette cachée</span><b v-click="3" class="text-emerald-300">oui, règle d'or</b><span v-click="3" class="text-amber-300">contesté</span><span v-click="3" class="text-rose-300">non</span><span v-click="3" class="text-emerald-300">oui</span><span v-click="3" class="text-rose-300">non</span><span v-click="3" class="text-amber-300">en partie</span><span v-click="3" class="text-amber-300">en partie</span><span v-click="3" class="text-rose-300">non</span>
    <span v-click class="text-left">Répare l'écart entre générations</span><b v-click="4" class="text-emerald-300">+49 % en 2070</b><span v-click="4" class="text-amber-300">en partie</span><span v-click="4" class="text-rose-300">l'aggrave</span><span v-click="4" class="text-amber-300">en partie</span><span v-click="4" class="text-rose-300">non</span><span v-click="4" class="text-amber-300">en partie</span><span v-click="4" class="text-amber-300">en partie</span><span v-click="4" class="text-amber-300">en partie</span>
  </div>
</div>

<div v-click class="mt-6 text-center text-lg text-white/80">Garder la solidarité de la cigale, ajouter l'épargne de la fourmi, garantie par l'État : <b class="text-white">la seule alternative pour une retraite rentable, pour tous</b>.</div>

<div class="footnote mt-3">Lecture de l'auteur, d'après les programmes publiés au 5 décembre 2026. « Sans objet » : pas de capitalisation proposée ; « non précisé » : la garantie n'est pas décrite.</div>

<!--
Mettons tout côte à côte, sur cinq critères.

Une retraite rentable à terme, pour tous : notre proposition y arrive avec 66 % placés ; David Lisnard avec une part qui irait jusqu'à 40 % ; le RN, Édouard Philippe et Bruno Retailleau en partie ; LFI et Raphaël Glucksmann non ; Éric Zemmour y arrive, mais sans la solidarité de la répartition.

[click] Une épargne garantie par l'État : c'est notre proposition, prix plus 1,5 %, par un prêt indexé. Le RN vise 4 à 6 % sans garantie, Bruno Retailleau promet 4 % sans dire comment, Éric Zemmour s'en remet aux marchés ; les autres ne la décrivent pas.

[click] L'âge de départ, et son financement : nous revenons à 62 ans, financé par le système mixte, ajusté par l'espérance de vie du métier ; le RN, LFI et Raphaël Glucksmann promettent 60 ou 62 ans sans financement crédible ; Édouard Philippe, David Lisnard, Bruno Retailleau et Éric Zemmour vont à 65 ans.

[click] Chiffré, sans dette cachée : nous payons les intérêts chaque année, avec une règle d'or. Le chiffrage du RN est contesté, celui de LFI trois fois inférieur à celui de l'Institut Montaigne, celui de Raphaël Glucksmann absent.

[click] Et l'essentiel : réparer l'écart entre générations. Notre proposition donne 49 % de pensions nettes en plus aux départs de 2070. Revenir à 60 ou 62 ans sans épargne l'aggrave ou le laisse tel quel : les jeunes paieraient encore plus, pour une retraite qui ne leur rapporte pas davantage. Les candidats qui ajoutent un peu de capitalisation le réduisent en partie.

[click] Garder la solidarité de la cigale, ajouter l'épargne de la fourmi, garantie par l'État : c'est la seule alternative pour retrouver, à terme, une retraite rentable pour tous.
-->

---
part: fin
glow: left
glowSeed: 186
---

# Comment raisonner : la grille du départ

<div class="mt-2" style="font-size: 0.78rem; line-height: 1.3">
  <div class="grid grid-cols-[13rem_1fr_1fr] gap-x-5 gap-y-1.5 items-start">
    <span /><b class="text-white/60 text-sm">Le système actuel</b><b class="text-emerald-300 text-sm">La proposition</b>
    <span v-click="1" class="text-left"><b class="text-white">Une vie de travail</b></span><span v-click="1" class="text-left text-white/70">des droits acquis par les cotisations ; 42 régimes, les 25 meilleures années ici, les six derniers mois là</span><span v-click="1" class="text-left text-white/90">chaque année compte : la pension sur toute la carrière, un seul régime</span>
    <span v-click="1" class="text-left"><b class="text-white">Un repos mérité</b></span><span v-click="1" class="text-left text-white/70">64 ans ; la même durée pour l'ouvrier, qui vit 6,4 ans de moins que le cadre</span><span v-click="1" class="text-left text-white/90">62 ans, puis l'âge selon l'espérance de vie du métier et la santé</span>
    <span v-click="1" class="text-left"><b class="text-white">Un montant à la hauteur du mérite</b></span><span v-click="1" class="text-left text-white/70">1,50 € reçu pour 1 € cotisé, contre 3,72 € pour la génération de 1930 ; rien de transmis</span><span v-click="1" class="text-left text-white/90">+49 % de pensions pour un départ en 2070 (privé), +20 % (public) ; un compte transmissible</span>
    <span v-click="1" class="text-left"><b class="text-white">L'égalité, en droits et en devoirs</b></span><span v-click="1" class="text-left text-white/70">des départs entre 56 et 60 ans dans les régimes spéciaux, 63,5 ans au régime général</span><span v-click="1" class="text-left text-white/90">les mêmes règles, ajustées à ce que personne ne choisit</span>
    <span v-click="2" class="text-left"><b class="text-white">Résister au temps</b></span><span v-click="2" class="text-left text-white/70">cinq réformes depuis 1993 ; les règles changent en cours de carrière</span><span v-click="2" class="text-left text-white/90">une part gardée toute la carrière, un compte à son nom, une loi organique</span>
    <span v-click="2" class="text-left"><b class="text-white">Résister à la démographie</b></span><span v-click="2" class="text-left text-white/70">1,7 cotisant par retraité, 1,2 en 2070 ; 2,4 % du PIB de déficit</span><span v-click="2" class="text-left text-white/90">66 % des cotisations ne dépendent plus du nombre de cotisants</span>
    <span v-click="2" class="text-left"><b class="text-white">Résister à l'économie</b></span><span v-click="2" class="text-left text-white/70">suit l'emploi et les salaires ; une réserve consommée</span><span v-click="2" class="text-left text-white/90">garantie prix + 1,5 % ; un gain de +20 à +111 % selon les hypothèses ; en face, 3 % du PIB d'intérêts à payer en 2070</span>
    <span v-click="2" class="text-left"><b class="text-white">Résister aux crises sociales</b></span><span v-click="2" class="text-left text-white/70">chaque réforme est un conflit, et l'effort va aux plus jeunes</span><span v-click="2" class="text-left text-white/90">droits acquis respectés, effort partagé ; en face, des lois à changer et 13 % de l'excédent brut des entreprises en 2070</span>
  </div>
</div>

<div v-click="3" class="mt-3 text-center text-lg text-white/80">Huit questions, à poser à toute réforme : <b class="text-white">que répond-elle à chacune, et à quel prix ?</b></div>

<div class="footnote mt-2">Les chiffres sont ceux des diapositives précédentes : Générations, Système mixte, Propositions ; COR, Drees, Insee.</div>

<!--
Avant de conclure, revenons à la grille du départ : ce que l'on attend d'une retraite, et ce à quoi elle doit résister. C'est une façon de raisonner, et elle vaut pour toute réforme, la nôtre comprise.

[click] Les quatre attentes. Une vie de travail : le système actuel donne bien des droits par les cotisations, mais avec 42 régimes et des calculs différents ; la proposition compte chaque année de la carrière, dans un seul régime. Un repos mérité : 64 ans aujourd'hui, et la même durée pour l'ouvrier qui vit 6,4 ans de moins que le cadre ; 62 ans demain, puis un âge selon l'espérance de vie du métier et la santé. Un montant à la hauteur du mérite : 1,50 euro reçu pour un euro cotisé, contre 3,72 pour la génération de 1930, et rien de transmis ; avec la proposition, 49 % de pensions en plus pour un départ en 2070 dans le privé, 20 % dans le public, et un compte transmissible. L'égalité : des départs entre 56 et 60 ans dans les régimes spéciaux, 63 ans et demi au régime général ; demain, les mêmes règles, ajustées seulement à ce que personne ne choisit.

[click] Les quatre épreuves. Le temps : cinq réformes depuis 1993, des règles qui changent en cours de carrière ; demain, une part gardée toute la carrière, un compte à son nom, une loi organique. La démographie : 1,7 cotisant par retraité, 1,2 en 2070, et 2,4 % du PIB de déficit ; demain, 66 % des cotisations ne dépendent plus du nombre de cotisants. L'économie : la répartition suit l'emploi et les salaires, et sa réserve a été consommée ; la proposition garantit prix plus 1,5 %, avec un gain de 20 à 111 % selon les hypothèses, et, en face, 3 % du PIB d'intérêts à payer en 2070. Les crises sociales : chaque réforme est un conflit, et l'effort va aux plus jeunes ; la proposition respecte les droits acquis et partage l'effort, mais elle demande des lois nouvelles et 13 % de l'excédent brut des entreprises en 2070. Nous donnons aussi le prix : une grille honnête a deux colonnes pleines.

[click] Huit questions, à poser à toute réforme, y compris à celles des candidats : que répond-elle à chacune, et à quel prix ? C'est cela, raisonner.
-->

---
glow: top-left
glowSeed: 187
---

# Ce qu'il faut retenir

<div class="mt-4 flex flex-col gap-2 text-base">
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-warning-duotone text-amber-300" /><b>Un hold-up social, avant 1960</b><span>3,72 € reçus pour 1 € cotisé par la génération de 1930, 2,25 € par les boomers, 1,50 € par leurs enfants ; 1983, la retraite à 60 ans</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-coins-duotone text-amber-300" /><b>Et il n'est pas financé</b><span>98 Md€ de déficit en 2070 ; la justice coûterait 15 % du PIB par an</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-plant-duotone text-emerald-300" /><b>La cigale et la fourmi</b><span>le système mixte, seule alternative pour une retraite rentable à terme, pour tous : 7 tranches glissantes en courbe, 66 % placés, droits respectés</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-bank-duotone text-emerald-300" /><b>Financé par les Français</b><span>épargne prêtée à l'État, garantie prix + 1,5 % ; 97 % de dette &lt; 111 % d'épargne en 2052 ; intérêts payés surtout par les bénéfices</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-calendar-check-duotone text-emerald-300" /><b>Revenir à 62 ans</b><span>progressivement, grâce au système mixte : 0,3 % du PIB en 2070, contre 0,6 % pour toujours dans le statu quo</span></div>
  <div v-click class="layer !grid-cols-[2rem_16rem_1fr]"><span class="i-ph-users-three-duotone text-violet-300" /><b>Un effort partagé</b><span>24 mois de gel à partir de 70 ans (petites pensions épargnées), aucune cotisation en plus ; +49 % net pour les générations futures</span></div>
</div>

<!--
Je conclus.

[click] Le hold-up social est celui des générations nées avant 1960 : pour un euro cotisé, la génération de 1930 a reçu 3,72 euros, les boomers 2,25 euros, leurs enfants 1,50 euro, soit 5,2 %, 2,8 % et 1,3 % par an, même métier, même effort ; et 1983, la retraite à 60 ans, cinq années de pension accordées sans épargne.

[click] Et il n'est pas financé : 98 milliards de déficit en 2070. Rendre justice coûterait 15 % du PIB chaque année : personne ne le paiera.

[click] La solution, c'est la cigale et la fourmi ensemble : un système mixte, la seule alternative pour retrouver, à terme, une retraite rentable pour tous, avec sept tranches glissantes en courbe, 66 % placés à terme, et les droits de chacun respectés.

[click] Financé par les Français eux-mêmes : l'épargne est prêtée à l'État, qui en garantit la valeur, prix plus 1,5 % ; les intérêts sont payés chaque année, surtout par les bénéfices des entreprises, 15 % au plus par les gros salaires, un quart au plus par les revenus du fonds des héritages ; et la règle d'or garantit qu'en 2052 comme après, la dette de transition reste sous l'épargne : 97 % contre 111 % du PIB.

[click] Et parce que la fourmi finance une part croissante des retraites, nous pouvons revenir à 62 ans, progressivement : le coût baisse à 0,3 % du PIB en 2070, contre 0,6 % pour toujours dans le statu quo. Avec une pension calculée sur toute la carrière, plus juste.

[click] Et un effort partagé : 24 mois de gel pour les retraités de 70 ans et plus, petites pensions épargnées ; pour les actifs, aucune cotisation en plus, et seuls les gros salaires paient une part des intérêts. En échange, 49 % de pensions nettes en plus pour les générations futures.
-->

---
glow: right
glowSeed: 191
---

# Vérifiez par vous-même

<div class="grid grid-cols-[3fr_1.3fr] gap-7 mt-5 items-start">
  <BrowserFrame src="/screens/site-mix.png" alt="L'onglet Système mixte du simulateur">
    <div v-mark="{ at: 1, type: 'box', color: '#fb923c' }" class="absolute" style="left: 25.1%; top: 83.4%; width: 73.7%; height: 15.8%" />
  </BrowserFrame>
  <div class="flex flex-col gap-4 mt-2">
    <div v-click="1" class="card"><b>Les scénarios</b><div class="text-sm text-white/60">La proposition, avec ou sans retour à 62 ans, la ligne droite, 3 tranches, plus prudent, le statu quo, financé ou non.</div></div>
    <div v-click="2" class="card"><b>Un seul fichier</b><div class="text-sm text-white/60"><code>simulateur-retraite.html</code> : il s'ouvre dans tout navigateur, sans installation.</div></div>
    <div v-click="3" class="card"><b>Toutes les sources, un lien par scénario</b><div class="text-sm text-white/60">L'onglet Méthode donne chaque série et sa source ; chaque réglage se copie en un lien.</div></div>
  </div>
</div>

<!--
Ne me croyez pas sur parole : vérifiez.

[click] L'onglet Système mixte permet de choisir un scénario, avec ou sans le retour à 62 ans, de régler les tranches, le gel, qui paie les intérêts, le taux de la dette, et de voir les effets sur chaque génération.

[click] Le simulateur tient dans un seul fichier, simulateur-retraite.html, qui s'ouvre dans n'importe quel navigateur, sans installation ni connexion.

[click] Et l'onglet Méthode donne toutes les sources, série par série. Chaque scénario que vous réglez se copie en un lien, à envoyer. Changez les hypothèses, mettez-vous dans le scénario pessimiste : les conclusions tiennent.
-->

---
glow: top-left
glowSeed: 195
---

# Ce que nous vous demandons

<div v-click class="mt-4 card !p-5" style="border-color: rgb(56 189 248 / 55%)">
  <div class="flex items-center gap-3"><span class="i-ph-share-network-duotone text-3xl text-sky-300" /><span class="text-xl font-semibold">Diffusez ce simulateur</span></div>
  <div class="mt-2 text-white/75">Pour que le débat s'appuie sur des chiffres vérifiables, et que les responsables politiques adoptent au moins les règles de bonne gestion : épargner plutôt que promettre, payer les intérêts plutôt que les reporter, sanctuariser l'épargne de chacun. C'est ainsi que cessera une injustice annoncée depuis des décennies.</div>
</div>

<div class="grid grid-cols-3 gap-5 mt-4">
  <div v-click class="card !p-4">
    <div class="flex items-center gap-2"><span class="i-ph-magnifying-glass-duotone text-2xl text-sky-300" /><b class="text-lg">Vérifiez</b></div>
    <div class="mt-1 text-sm text-white/60">Ouvrez le simulateur, mettez vos chiffres, cherchez l'erreur. Si vous la trouvez, dites-le.</div>
  </div>
  <div v-click class="card !p-4">
    <div class="flex items-center gap-2"><span class="i-ph-megaphone-duotone text-2xl text-teal-300" /><b class="text-lg">Demandez le calcul au COR</b></div>
    <div class="mt-1 text-sm text-white/60">Le Conseil d'orientation des retraites a les moyens de refaire ces projections : demandez-lui de le faire, publiquement.</div>
  </div>
  <div v-click class="card !p-4">
    <div class="flex items-center gap-2"><span class="i-ph-handshake-duotone text-2xl text-amber-300" /><b class="text-lg">Portez ces propositions</b></div>
    <div class="mt-1 text-sm text-white/60">Un seul régime, le retour à 62 ans, l'espérance de vie du métier, la maladie grave, le système mixte, la règle d'or, les grands héritages : auprès de vos élus.</div>
  </div>
</div>

<!--
Pour finir, quatre demandes.

[click] La première, la plus importante : diffusez ce simulateur, et cette présentation. Plus nous serons nombreux à savoir compter, plus le débat s'appuiera sur des chiffres vérifiables, et plus les responsables politiques devront adopter au moins les règles de bonne gestion : épargner plutôt que promettre, payer les intérêts plutôt que les reporter, sanctuariser l'épargne de chacun. C'est ainsi que cessera une injustice que chacun voit venir depuis des décennies.

[click] Vérifiez. Ouvrez le simulateur, mettez vos propres chiffres, cherchez l'erreur. Si vous la trouvez, dites-le : l'outil est fait pour cela.

[click] Demandez le calcul au Conseil d'orientation des retraites. Il a les données et les modèles pour refaire ces projections avec plus de finesse : demandons-lui de le faire, publiquement.

[click] Et portez ces propositions auprès de vos élus : un seul régime pour tous, le retour à 62 ans, l'espérance de vie du métier, la maladie grave, le système mixte, la règle d'or qui protège l'épargne, et le plafonnement des grands héritages. C'est le choix de la raison.
-->

---
glow: bottom-right
glowSeed: 196
---

# Pourquoi ce travail

<div class="mt-3 flex flex-col gap-3 text-white/80 max-w-4xl">
  <div class="text-lg"><b class="text-white">Ce travail n'est pas un programme politique.</b> Père de deux enfants, 41 ans, inquiet pour leur avenir et ayant la chance d'avoir une bonne éducation, je le livre comme un manifeste : fidèle aux chiffres, et assumé dans le ton.</div>
  <div v-click>« Boomers », « hold-up social », « gérontocratie » : ces mots sont des détonateurs, choisis pour faire réagir. Les chiffres, eux, sont sourcés et vérifiables. Vous êtes né avant 1960 et piqué au vif ? C'est voulu : il s'agit de reconnaître les injustices chiffrées, et de donner une chance à notre futur, quand vous, vous ne serez plus là.</div>
  <div v-click class="text-2xl font-semibold text-white">Je demande justice, pas une revanche.</div>
  <div v-click>On le sait tous, la transparence et la clarté politiques et économiques ne sont pas le fer de lance de notre pays, malheureusement. Mais maintenant, entre le covid, la crise et les retraites, <b class="text-white">vous savez</b>. Quand vous voterez en 2027, n'oubliez pas cela. Après tout, un autre covid est vite arrivé, et la solidarité ne s'achète pas : elle se mérite.</div>
  <div v-click class="text-xl font-semibold text-white">Ne votez pas pour vous, ni pour cinq ans. Votez pour votre vie, et pour celle de vos proches.</div>
</div>

<div class="mt-3 text-white/50">Rudy Marty, PhD</div>

<!--
Un mot plus personnel, pour finir.

Ce travail n'est pas un programme politique. Je suis père de deux enfants, j'ai 41 ans, je suis inquiet pour leur avenir, et j'ai eu la chance de recevoir une bonne éducation. Je le livre comme un manifeste : fidèle aux chiffres, et assumé dans le ton.

[click] « Boomers », « hold-up social », « gérontocratie » : ces mots sont des détonateurs, choisis pour faire réagir. Les chiffres, eux, sont sourcés, et chacun peut les vérifier. Si vous êtes né avant 1960 et que vous vous sentez piqué au vif : c'est voulu. Il s'agit de reconnaître les injustices chiffrées, et de donner une chance à notre futur, quand vous, vous ne serez plus là.

[click] Je demande justice, pas une revanche.

[click] On le sait tous, la transparence et la clarté, en politique comme en économie, ne sont pas le fer de lance de notre pays, malheureusement. Mais maintenant, entre le covid, la crise et les retraites, vous savez. Quand vous voterez en 2027, ne l'oubliez pas. Après tout, un autre covid est vite arrivé, et la solidarité ne s'achète pas : elle se mérite.

[click] Alors ne votez pas pour vous, ni pour cinq ans. Votez pour votre vie, et pour celle de vos proches.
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
    <span>Claude Opus 5.5 / Fable 5.1 · 2026</span>
  </div>
</div>

<!--
Merci de votre attention. Je suis prêt à répondre à vos questions, et à ouvrir le simulateur pour tester ensemble les hypothèses qui vous intéressent.
-->
