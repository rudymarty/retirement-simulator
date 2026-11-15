<script setup lang="ts">
/**
 * Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
 * Les tranches glissantes de la proposition, pour la scène sombre : une ligne par génération (tranche d'âge en 2027,
 * puis nouveaux entrants), une colonne tous les six ans. Chaque génération garde sa part toute sa carrière ; les
 * nouveaux entrants prennent celle des plus jeunes. En bas : la part placée de toutes les cotisations (modèle du
 * simulateur, scénario réaliste). Slidev active l'attributify d'UnoCSS : tailles dans style, couleurs en hex.
 */
const years = [2027, 2033, 2039, 2045, 2051, 2057, 2063]
const bands = [66, 46, 29, 17, 7, 2, 0]                 // de la plus jeune (22-27 ans en 2027) à la plus âgée (58-63 ans)
const total = [19, 29, 40, 49, 58, 63, 66]              // part placée de toutes les cotisations, chaque année
const x0 = 200, cw = 104, y0 = 44, rh = 25

// les tranches de 2027, de la plus âgée à la plus jeune, puis les nouveaux entrants
const rows = [
  ...bands.map((share, k) => ({ label: `${22 + 6 * k}–${27 + 6 * k} ans en 2027`, share, from: 0, to: 6 - k })).reverse(),
  ...years.slice(1).map((y, i) => ({ label: `entrés en ${y}`, share: 66, from: i + 1, to: 6 })),
]
const cells = rows.flatMap((r, i) => years.map((_, c) => ({ r: i, c, on: c >= r.from && c <= r.to, share: r.share })))
const fillOpacity = (s: number) => 0.12 + 0.8 * s / 66
const bottom = y0 + rows.length * rh + 14
</script>

<template>
  <svg :viewBox="`0 0 ${x0 + years.length * cw + 10} ${bottom + 44}`" class="w-full" fill="none" font-family="Nunito Variable, sans-serif">
    <text v-for="(y, c) in years" :key="'y' + y" :x="x0 + c * cw + cw / 2" :y="y0 - 14" text-anchor="middle" fill="#ffffffb3" style="font-size: 15px; font-weight: 700">{{ y }}</text>
    <g v-for="(r, i) in rows" :key="'r' + i">
      <text :x="x0 - 12" :y="y0 + i * rh + 17" text-anchor="end" :fill="r.from ? '#fbbf24' : '#ffffffa6'" style="font-size: 13px">{{ r.label }}</text>
    </g>
    <g v-for="cl in cells" :key="cl.r + '-' + cl.c">
      <rect v-if="cl.on" :x="x0 + cl.c * cw + 3" :y="y0 + cl.r * rh + 2" :width="cw - 6" :height="rh - 4" rx="5"
        fill="#f59e0b" :style="{ fillOpacity: fillOpacity(cl.share) }" />
      <text v-if="cl.on" :x="x0 + cl.c * cw + cw / 2" :y="y0 + cl.r * rh + 17" text-anchor="middle" fill="#fff" style="font-size: 12.5px; font-weight: 700">{{ cl.share }} %</text>
    </g>
    <line :x1="x0" :x2="x0 + years.length * cw" :y1="bottom - 6" :y2="bottom - 6" stroke="#ffffff33" />
    <text :x="x0 - 12" :y="bottom + 20" text-anchor="end" fill="#5eead4" style="font-size: 13px; font-weight: 700">toutes les cotisations</text>
    <text v-for="(t, c) in total" :key="'t' + c" :x="x0 + c * cw + cw / 2" :y="bottom + 21" text-anchor="middle" fill="#5eead4" style="font-size: 18px; font-weight: 800">{{ t }} %</text>
  </svg>
</template>
