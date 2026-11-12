/* Données du simulateur de retraite.
   Uniquement des constantes : séries historiques, paramètres 2026, règles par génération,
   profils types, scénarios de projection. Aucun calcul ici (voir engine.js).
   Montants en euros ; les francs sont convertis à 6,55957 F = 1 €. */
(function (root) {
'use strict';

const DATA = {
  Y0: 2026,     // année de référence : tous les montants « constants » sont en euros 2026
  YMIN: 1950,
  YMAX: 2150,

  /* ---------- Paramètres 2026 ---------- */
  P: {
    PASS: 48060,              // plafond annuel de la Sécurité sociale
    SMIC_BRUT_M: 1867.02,     // SMIC mensuel brut au 1er juin 2026
    SMIC_NET_M: 1477.93,
    NETMOY_M: 2802,           // salaire net moyen du privé, € 2026 (Insee : 2 733 € en 2024)
    AA_REND: 7.126,           // Agirc-Arrco : 1,4386 € / 20,1877 €
    CNBF_BASE: 19154,         // CNBF : retraite de base forfaitaire, carrière complète, €/an
    CNBF_REND: 8.19,          // CNBF complémentaire : 1,0262 € / 12,5229 €
    RCO_REND: 6.0,            // MSA, retraite complémentaire obligatoire (approximation)
    RAFP_REND: 3.885,         // RAFP : 0,05671 € / 1,4596 €
    MSA_MIN_M: 1214.40,       // minimum agricole, 85 % du SMIC net agricole
    MICO_M: 905,              // minimum contributif majoré (approximation)
    MICO_CAP_M: 1410,         // plafond de pension pour en bénéficier
    CSG_CRDS_SAL: 0.0953,     // 9,7 % sur 98,25 % du brut
    OTHER_EMPLOYER_LOW: 0.194, // autres cotisations patronales, salaire ≤ 2,25 SMIC
    OTHER_EMPLOYER_HIGH: 0.27,
    OTHER_EMPLOYER_FP: 0.15,
    OTHER_CNBF: 0.20,         // maladie, famille, CSG-CRDS d'un libéral (ordre de grandeur)
    OTHER_MSA: 0.17,
    CNBF_FORFAIT: [363, 730, 1145, 1558, 1558, 1988], // cotisation forfaitaire selon l'ancienneté
    CNBF_PROP: 0.032, CNBF_PROP_CAP: 297549,
    CNBF_TRANCHE: 42507, CNBF_RATES: [0.07, 0.104, 0.122, 0.14, 0.158],
    MSA_AVI: 0.0332, MSA_AVA_PLAF: 0.1155, MSA_AVA_DEPLAF: 0.0224, MSA_RCO: 0.04, MSA_RCO_MIN: 22404,
    SNCF_EMPLOYER: 37.51,     // T1 23,41 % + T2 14,10 %
    // Impôt sur le revenu, barème 2026 (revenus 2025)
    IR_BRACKETS: [[11600, 0], [29579, 0.11], [84577, 0.30], [181917, 0.41], [Infinity, 0.45]],
    IR_DECOTE_SINGLE: 897, IR_DECOTE_COUPLE: 1483,
    // CSG sur les pensions : seuils de revenu fiscal de référence pour une part (approx. 2026)
    CSG_PENSION: [[12817, 0, 0], [16755, 0.043, 0.038], [26004, 0.074, 0.042], [Infinity, 0.091, 0.059]], // [plafond RFR, taux total CSG+CRDS+Casa, part déductible]
  },

  /* ---------- Séries historiques ---------- */
  // Inflation annuelle moyenne (Insee, prix à la consommation), %
  INFL: {1950:10.0,1951:16.3,1952:11.9,1953:-1.7,1954:0.4,1955:0.9,1956:2.0,1957:3.1,1958:15.1,1959:5.7,
    1960:4.1,1961:2.4,1962:4.7,1963:4.8,1964:3.4,1965:2.5,1966:2.7,1967:2.7,1968:4.5,1969:6.4,
    1970:5.2,1971:5.5,1972:6.2,1973:7.3,1974:13.7,1975:11.8,1976:9.6,1977:9.4,1978:9.1,1979:10.8,
    1980:13.6,1981:13.4,1982:11.8,1983:9.6,1984:7.4,1985:5.8,1986:2.5,1987:3.3,1988:2.7,1989:3.5,
    1990:3.4,1991:3.2,1992:2.4,1993:2.1,1994:1.7,1995:1.8,1996:2.0,1997:1.2,1998:0.7,1999:0.5,
    2000:1.7,2001:1.6,2002:1.9,2003:2.1,2004:2.1,2005:1.7,2006:1.7,2007:1.5,2008:2.8,2009:0.1,
    2010:1.5,2011:2.1,2012:2.0,2013:0.9,2014:0.5,2015:0.0,2016:0.2,2017:1.0,2018:1.8,2019:1.1,
    2020:0.5,2021:1.6,2022:5.2,2023:4.9,2024:2.0,2025:0.9,2026:1.6},

  // SMIG (1950-1969) puis SMIC : taux horaire brut en euros, moyenne annuelle pondérée par les dates d'effet
  SMIC_H: {1950:0.12,1951:0.14,1952:0.15,1953:0.15,1954:0.18,1955:0.19,1956:0.19,1957:0.20,1958:0.22,1959:0.24,
    1960:0.25,1961:0.25,1962:0.26,1963:0.28,1964:0.29,1965:0.30,1966:0.31,1967:0.32,1968:0.41,1969:0.48,
    1970:0.52,1971:0.57,1972:0.64,1973:0.75,1974:0.93,1975:1.11,1976:1.27,1977:1.43,1978:1.62,1979:1.82,
    1980:2.09,1981:2.48,1982:2.92,1983:3.28,1984:3.58,1985:3.88,1986:4.04,1987:4.20,1988:4.32,1989:4.50,
    1990:4.70,1991:4.93,1992:5.12,1993:5.25,1994:5.37,1995:5.53,1996:5.73,1997:5.90,1998:6.07,1999:6.17,
    2000:6.31,2001:6.54,2002:6.75,2003:7.01,2004:7.40,2005:7.82,2006:8.15,2007:8.36,2008:8.61,2009:8.77,
    2010:8.86,2011:9.02,2012:9.31,2013:9.43,2014:9.53,2015:9.61,2016:9.67,2017:9.76,2018:9.88,2019:10.03,
    2020:10.15,2021:10.31,2022:10.85,2023:11.44,2024:11.69,2025:11.88,2026:12.19},
  // Durée mensuelle de référence du SMIC : 40 h, 39 h (1982), puis 35 h (garantie mensuelle jusqu'en 2005)
  SMIC_HOURS: [[1950, 173.33], [1982, 169], [2003, 165], [2004, 160], [2005, 151.67]],

  // Croissance réelle du salaire net moyen, % par an (Insee : ×3,0 de 1951 à 1980, +7,8 % de 2000 à 2024)
  NET_GROWTH: [[1950, 4.2], [1968, 5.0], [1974, 2.3], [1980, 1.5], [1984, 0.7], [2000, 0.4],
    [2020, -0.5], [2021, 1.0], [2022, -1.0], [2023, -0.8], [2024, 1.0], [2025, 0.8], [2026, 0.4]],
  // Le brut a crû plus vite que le net : la part salariale des cotisations est passée d'environ 6 % à 21 %
  BRUT_EXTRA_GROWTH: [[1950, 0.23], [1980, 0.54], [2000, 0]],

  // Cotisations vieillesse du régime général (barème CNAV, COR) :
  // [date d'effet, salarié plafonné, salarié déplafonné, employeur plafonné, employeur déplafonné] en %.
  // Avant le 1/10/1967, la vieillesse était fondue dans les « assurances sociales » : part estimée.
  CNAV: [[1950,3.0,0,5.5,0],[1970.58,3.0,0,5.75,0],[1974,3.0,0,7.25,0],[1976,3.25,0,7.5,0],[1976.75,3.45,0,7.7,0],
    [1979,4.7,0,8.2,0],[1981,4.7,0.1,8.2,0],[1984,5.7,0.1,8.2,0],[1986.58,6.4,0.1,8.2,0],[1987.5,6.6,0.1,8.2,0],[1989,7.6,0.1,8.2,0],
    [1991.08,6.55,0.1,8.2,1.6],[1998.5,6.55,0,8.2,1.6],[2004.5,6.55,0.1,8.2,1.6],[2006,6.65,0.1,8.3,1.6],[2012.83,6.75,0.1,8.4,1.6],
    [2014,6.8,0.25,8.45,1.75],[2015,6.85,0.3,8.5,1.8],[2016,6.9,0.35,8.55,1.85],[2017,6.9,0.4,8.55,1.9],[2024,6.9,0.4,8.55,2.02],[2025,6.9,0.4,8.55,2.11]],
  // Complémentaire sous le plafond (UNIRS/ARRCO puis Agirc-Arrco) : [année, taux payé ouvrant des points, taux sans points (AGFF, CEG)]
  COMPL_T1: [[1950,1.0,0],[1957,2.0,0],[1962,4.0,0],[1973,4.0,0],[1979,4.8,0],[1985,5.0,0],[1990,5.4,0],[1993,6.0,0],[1996,6.9,0],[1999,7.5,0],[2000.99,7.5,0],
    [2001,7.5,2.0],[2015.99,7.5,2.0],[2016,7.75,2.0],[2018.99,7.75,2.0],[2019,7.87,2.15]],
  // Au-dessus du plafond (AGIRC puis Agirc-Arrco tranche 2)
  COMPL_T2: [[1950,8,0],[1970,12,0],[1980,14,0],[1990,16,0],[1996,18.5,0],[1996.99,18.5,0],[1997,18.5,0.35],[2000.99,19.5,0.35],
    [2001,20.25,2.55],[2015.99,20.25,2.55],[2016,20.55,2.55],[2018.99,20.55,2.55],[2019,21.59,3.05]],
  COMPL_EMPLOYEE_SHARE_T1: 0.4, COMPL_EMPLOYEE_SHARE_T2: 0.38,
  APPEL: [[1950,1.0],[1978,1.0],[1979,1.10],[1993,1.20],[1996,1.25],[2015,1.25],[2016,1.27]], // taux d'appel
  // Rendement du point de complémentaire (valeur de service / prix d'achat), %
  AA_REND: [[1950,10.8],[1972,10.8],[1985,10.3],[1993,9.3],[1996,8.5],[2000,7.9],[2010,7.6],[2015,7.3],[2019,7.2],[2026,7.126]],

  // Fonction publique
  FP_EMPLOYEE: [[1950,6.0],[1990,6.0],[1991,7.85],[2010,7.85],[2020,11.10]],          // retenue pension civile, %
  SNCF_EMPLOYEE: [[1950,7.85],[2010,7.85],[2026,10.95]],
  FPE_EMPLOYER: [[1950,49.9],[2006,49.9],[2007,50.74],[2008,55.71],[2009,60.14],[2010,62.14],[2011,65.39],[2012,68.59],[2013,74.28],[2024,74.28],[2025,78.28],[2026,82.28]],
  CNRACL_EMPLOYER: [[1950,25],[2003,27.3],[2012,27.4],[2013,28.85],[2014,30.4],[2017,30.65],[2023,30.65],[2024,31.65],[2025,34.65],[2026,37.65],[2027,40.65],[2028,43.65]],

  /* ---------- Règles par génération (année de naissance) ---------- */
  LEGAL_AGE: [[1900,60],[1951,60+4/12],[1952,60.75],[1953,61+2/12],[1954,61+7/12],[1955,62],[1961,62.25],[1962,62.5],[1963,62.75],[1965,63],[1966,63.25],[1967,63.5],[1968,63.75],[1969,64]],
  Q_REQUIRED: [[1900,150],[1934,151],[1935,152],[1936,153],[1937,154],[1938,155],[1939,156],[1940,157],[1941,158],[1942,159],[1943,160],
    [1949,161],[1950,162],[1951,163],[1952,164],[1953,165],[1955,166],[1958,167],[1961,168],[1962,169],[1963,170],[1965,171],[1966,172]],
  BEST_YEARS: [[1900,10],[1934,11],[1935,12],[1936,13],[1937,14],[1938,15],[1939,16],[1940,17],[1941,18],[1942,19],[1943,20],[1944,21],[1945,22],[1946,23],[1947,24],[1948,25]],
  ANNUL_AGE: [[1900,65],[1951,65+4/12],[1952,65.75],[1953,66+2/12],[1954,66+7/12],[1955,67]],
  DECOTE: [[1900,2.5],[1944,2.375],[1945,2.25],[1946,2.125],[1947,2.0],[1948,1.875],[1949,1.75],[1950,1.625],[1951,1.5],[1952,1.375],[1953,1.25]],
  FP_Q_BEFORE_1949: [[1900,150],[1944,152],[1945,154],[1946,156],[1947,158],[1948,160]],
  FP_DECOTE_BY_YEAR: [[2005,0],[2006,0.125],[2015,1.25]],        // fonction publique, par année d'ouverture des droits
  SNCF_LEGAL_AGE: [[1900,55],[1960,55],[1967,57],[1972,57],[1980,59]], // interpolé
  SNCF_DECOTE_BY_YEAR: [[2009,0],[2010,0],[2024,1.25]],

  /* ---------- Contexte économique (ordres de grandeur) ---------- */
  LIVRET_A: {1950:2.75,1951:2.75,1952:2.75,1953:2.75,1954:2.75,1955:2.75,1956:2.75,1957:2.75,1958:2.75,1959:2.75,1960:3.25,1961:3.25,1962:3.25,1963:3.25,1964:3.25,1965:3.25,1966:3.0,1967:3.0,1968:3.5,1969:3.8,
    1970:4.25,1971:4.25,1972:4.25,1973:4.25,1974:6.0,1975:7.5,1976:6.5,1977:6.5,1978:6.5,1979:6.5,1980:6.5,1981:6.9,1982:8.5,1983:8.1,1984:7.1,1985:6.25,1986:5.0,1987:4.5,1988:4.5,1989:4.5,
    1990:4.5,1991:4.5,1992:4.5,1993:4.5,1994:4.5,1995:4.5,1996:3.67,1997:3.5,1998:3.25,1999:2.7,2000:2.6,2001:3.0,2002:3.0,2003:2.7,2004:2.25,2005:2.15,2006:2.5,2007:2.85,2008:3.7,2009:1.75,
    2010:1.45,2011:2.05,2012:2.25,2013:1.6,2014:1.15,2015:0.9,2016:0.75,2017:0.75,2018:0.75,2019:0.75,2020:0.5,2021:0.5,2022:1.4,2023:3.0,2024:3.0,2025:2.1,2026:1.6},
  MORTGAGE: {1965:7.0,1966:7.2,1967:7.4,1968:7.6,1969:8.2,1970:8.5,1971:8.8,1972:8.8,1973:9.8,1974:11.3,1975:11.0,1976:10.8,1977:11.0,1978:11.0,1979:11.5,
    1980:13.3,1981:15.3,1982:15.9,1983:15.1,1984:14.2,1985:13.3,1986:11.5,1987:11.0,1988:10.8,1989:10.9,1990:11.0,1991:10.6,1992:10.5,1993:9.3,1994:8.4,1995:8.4,1996:7.3,1997:6.6,1998:5.9,1999:5.0,
    2000:5.9,2001:5.6,2002:5.3,2003:4.6,2004:4.2,2005:3.8,2006:4.0,2007:4.5,2008:5.0,2009:4.3,2010:3.6,2011:3.9,2012:3.6,2013:3.0,2014:2.7,2015:2.2,2016:1.6,2017:1.5,2018:1.4,2019:1.2,
    2020:1.2,2021:1.1,2022:1.6,2023:3.6,2024:3.6,2025:3.2,2026:3.3},
  // Prix des logements / revenu disponible par ménage (indice Friggit, 1965-2000 = 1)
  FRIGGIT: [[1965,1.0],[1970,0.97],[1975,1.03],[1980,1.08],[1985,0.95],[1991,1.10],[1995,0.92],[1998,0.88],[2000,0.93],[2002,1.07],[2004,1.33],[2006,1.62],[2007,1.70],[2008,1.68],[2009,1.57],[2011,1.72],[2013,1.65],[2015,1.56],[2017,1.61],[2019,1.70],[2021,1.83],[2022,1.84],[2023,1.72],[2024,1.62],[2025,1.55],[2026,1.55]],
  YEARS_OF_INCOME_AT_1: 2.5, // un indice Friggit de 1 ≈ 2,5 années de revenu d'un ménage
  RATIO_DEMO: [[1950,4.2],[1960,4.0],[1970,3.0],[1980,2.5],[1990,2.1],[2000,2.0],[2010,1.8],[2020,1.7],[2026,1.7]], // cotisants par retraité
  LIFE_EXP_60: [[1950,17.4],[1960,18.4],[1970,19.0],[1980,20.3],[1990,21.9],[2000,23.0],[2010,24.4],[2019,25.2],[2020,24.6],[2023,25.3],[2026,25.5],[2070,29.0]],
  RETIREE_LIVING_STD: [[1970,70],[1979,80],[1990,95],[1996,100],[2010,103],[2023,100.2],[2026,99.5]], // % du niveau de vie de l'ensemble

  /* ---------- Scénarios après 2026 ---------- */
  SCENARIOS: {
    pess: {name:'Pessimiste', pi:3.0, g:0.3, under:0.5, rShift:-1.5, demo2070:1.1, living2070:85},
    real: {name:'Réaliste', pi:1.8, g:0.7, under:0.0, rShift:0, demo2070:1.2, living2070:90.3},
    opt:  {name:'Optimiste', pi:1.5, g:1.2, under:0.0, rShift:1.0, demo2070:1.35, living2070:95},
  },
  PLACEMENTS: [
    {id:'livret', name:'Livret A', r:0.3, fees:0, vol:1.5, note:'moyenne réelle long terme'},
    {id:'euros', name:'Fonds euros', r:0.8, fees:0, vol:1, note:'net de frais de gestion'},
    {id:'oblig', name:"Obligations d'État", r:1.5, fees:0.2, vol:6, note:'réel, long terme'},
    {id:'equil', name:'Portefeuille 50/50', r:3.0, fees:0.6, vol:9, note:'actions et obligations'},
    {id:'actions', name:'Actions monde', r:5.0, fees:0.3, vol:16, note:'indice, long terme'},
  ],

  /* ---------- Régimes et profils ---------- */
  REGIMES: {
    prive:  {kind:'prive', name:'Salarié·e du privé', caisses:'CNAV + Agirc-Arrco', rev:55, taux:50},
    fpe:    {kind:'fp', name:"Fonction publique d'État", caisses:'SRE + RAFP', rev:50, taux:75},
    cnracl: {kind:'fp', name:'Fonction publique hospitalière', caisses:'CNRACL + RAFP', rev:50, taux:75},
    sncf:   {kind:'fp', name:'Régime spécial SNCF', caisses:'CPRPF', rev:50, taux:75},
    cnbf:   {kind:'cnbf', name:'Avocat·e libéral·e', caisses:'CNBF', rev:57, taux:100},
    msa:    {kind:'msa', name:'Exploitant·e agricole', caisses:'MSA', rev:54, taux:50},
  },
  PROFILES: [
    {id:'smic', name:'Smicard·e', regime:'prive', net:1478, smic:true, slope:0, start:20, gaps:0, death:83, desc:'Payé·e au SMIC à temps plein toute sa carrière (SMIG puis SMIC réels avant 2026).'},
    {id:'median', name:'Salaire médian', regime:'prive', net:2000, slope:0.12, start:21, gaps:0, death:85, desc:'Salarié·e du privé à 2 000 € net par mois, en niveau de salaire 2026.'},
    {id:'inge', name:'Ingénieur·e', regime:'prive', net:3000, slope:0.22, start:23, gaps:0, death:87, desc:'Cadre du privé à 3 000 € net en moyenne, carrière progressive.'},
    {id:'cadresup', name:'Cadre dirigeant·e', regime:'prive', net:7000, slope:0.28, start:24, gaps:0, death:88, desc:'Haut salaire : plus de la moitié dépasse le plafond de la Sécurité sociale.'},
    {id:'hachee', name:'Carrière hachée', regime:'prive', net:1650, slope:0.08, start:20, gaps:7, death:84, desc:'Salarié·e du privé avec 7 ans de chômage indemnisé en milieu de carrière.'},
    {id:'prof', name:'Professeur·e', regime:'fpe', net:2700, primes:12, slope:0.25, start:24, gaps:0, death:87, desc:"Enseignant·e certifié·e : pension sur le dernier traitement, primes exclues."},
    {id:'infirm', name:'Infirmier·e', regime:'cnracl', net:2400, primes:22, slope:0.2, start:22, gaps:0, death:86, desc:'Fonction publique hospitalière (CNRACL), catégorie sédentaire.'},
    {id:'cheminot', name:'Cheminot·e', regime:'sncf', net:2600, primes:15, slope:0.22, start:20, gaps:0, death:85, desc:'Agent·e SNCF au statut : régime spécial fermé aux embauches depuis 2020.'},
    {id:'avocat', name:'Avocat·e', regime:'cnbf', net:5000, slope:0.3, start:26, gaps:0, death:88, desc:'Libéral·e à la CNBF : base forfaitaire, complémentaire par points.'},
    {id:'agri', name:'Agriculteur·rice', regime:'msa', net:1150, slope:0.05, start:20, gaps:0, death:85, desc:"Chef·fe d'exploitation aux revenus modestes, couvert·e par le minimum de 85 % du SMIC."},
  ],
  SITUATIONS: [
    {id:'retired15', name:'Retraité·e depuis 15 ans'},
    {id:'pre15', name:'À 15 ans de la retraite'},
    {id:'career10', name:'10 ans de cotisation'},
    {id:'custom', name:'Année de naissance libre'},
  ],

  /* ---------- Budget type d'un·e retraité·e seul·e, €/mois 2026 ---------- */
  BUDGET: [
    {id:'logement', name:'Logement', owner:180, tenantExtra:60},
    {id:'alim', name:'Alimentation', v:420},
    {id:'energie', name:'Énergie et eau', v:170},
    {id:'sante', name:'Santé (mutuelle, reste à charge)', v:150},
    {id:'transport', name:'Transport', v:140},
    {id:'assur', name:'Assurances, téléphone, banque', v:110},
  ],
};

if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
else root.RETRAITE_DATA = DATA;
})(typeof self !== 'undefined' ? self : this);
