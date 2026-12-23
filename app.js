const DAYS = [
  { date: "2026-12-30", label: "Mer 30 Dic", short: "30 Dic" },
  { date: "2026-12-31", label: "Gio 31 Dic", short: "31 Dic" },
  { date: "2027-01-01", label: "Ven 1 Gen",  short: "1 Gen" },
  { date: "2027-01-02", label: "Sab 2 Gen",  short: "2 Gen" },
  { date: "2027-01-03", label: "Dom 3 Gen",  short: "3 Gen" },
  { date: "2027-01-04", label: "Lun 4 Gen",  short: "4 Gen" }
];

const CAT_ICONS = { posto: "🏰", pranzo: "🍽️", cena: "🕯️", pub: "🍺", evento: "✨" };
const DEFAULT_BANNER = "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1200&q=80";

// === EVENTI CONDIVISI (incolla qui l'output di "Copia per GitHub" per sincronizzare tutti i dispositivi) ===
const SHARED_EVENTS = [
  {
    "id": "ev-2",
    "title": "Frankenstein Pub",
    "category": "pub",
    "location": "Frankenstein / Bier Keller, situato in 26 George IV Bridge, Edinburgh, EH1 1EN.",
    "startDay": "2026-12-31",
    "startTime": "20:00",
    "endDay": "2027-01-01",
    "endTime": "04:00",
    "bookingUrl": "",
    "bannerUrl": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    "isGlutenFree": false,
    "hasNearbyGf": true,
    "glutenNotes": "Pub tematico: verifica direttamente con lo staff menu e opzioni senza glutine.",
    "nearbyThings": "Greyfriars Kirkyard, National Museum of Scotland e Candlemaker Row.",
    "nearbyShops": "Locali su George IV Bridge e Cowgate con opzioni GF da confermare al banco.",
    "photos": [
      "https://drive.google.com/thumbnail?id=1F5_WxOALINYAhIodgnyHxFVTd4aPPFu0&sz=w1200"
    ]
  },
  {
    "id": "ev-3",
    "title": "Pho Edinburgh",
    "category": "pranzo",
    "location": "Fourth Floor St James Quarter St James Crescent Edinburgh, Edinburgh EH1 3AE",
    "startDay": "2027-01-02",
    "startTime": "14:45",
    "endDay": "2027-01-02",
    "endTime": "16:30",
    "bookingUrl": "https://www.phocafe.co.uk",
    "bannerUrl": "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1200&q=80",
    "isGlutenFree": true,
    "hasNearbyGf": true,
    "glutenNotes": "100% Gluten-Free certificato da Coeliac UK — verifica sempre la contaminazione crociata al tavolo.",
    "nearbyThings": "St James Quarter, Princes Street Gardens e partenza della passeggiata per Calton Hill.",
    "nearbyShops": "Boutique del St James Quarter e caffè/pasticcerie con opzioni senza glutine al piano superiore.",
    "photos": [
      "https://drive.google.com/thumbnail?id=1dQQdOUXDmrttKPqxRs76sReSVjNrtdRy&sz=w1200"
    ]
  },
  {
    "id": "ev-1798054173080",
    "title": "Department Of Magic",
    "category": "cena",
    "location": "9-11 Blair Street, Edimburgo",
    "startDay": "2026-12-30",
    "startTime": "20:30",
    "endDay": "2026-12-30",
    "endTime": "21:30",
    "bookingUrl": "",
    "bannerUrl": "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1200&q=80",
    "isGlutenFree": false,
    "hasNearbyGf": true,
    "glutenNotes": "Verifica menu senza glutine e gestione contaminazione crociata con il locale.",
    "nearbyThings": "Esplora i dintorni di 9-11 Blair Street, Edimburgo, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 9-11 Blair Street, Edimburgo (verifica opzioni senza glutine).",
    "photos": [
      "https://drive.google.com/thumbnail?id=1jDaHNh1_5F_VEfc7RvcNkgky9lsXOIbP&sz=w1200"
    ]
  },
  {
    "id": "ev-1798055318354",
    "title": "Bread Meats Bread",
    "category": "cena",
    "location": "7-9 North Bridge, Edinburgh EH1 1SB, Regno Unito",
    "startDay": "2026-12-31",
    "startTime": "19:00",
    "endDay": "2026-12-31",
    "endTime": "20:00",
    "bookingUrl": "",
    "bannerUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    "isGlutenFree": true,
    "hasNearbyGf": true,
    "glutenNotes": "Opzioni burger senza glutine disponibili — chiedi conferma su pane, salse e friggitrice.",
    "nearbyThings": "North Bridge / Royal Mile oppure Lothian Road e West End.",
    "nearbyShops": "Caffè e bakery con alternative senza glutine lungo North Bridge, Cockburn Street e Lothian Road.",
    "photos": [
      "https://drive.google.com/thumbnail?id=1c8Vz47ddfh__bn4lu2xOhsX7-dXcehGQ&sz=w1200"
    ]
  },
  {
    "id": "ev-1798055465045",
    "title": "HARRY POTTER TOUR",
    "category": "evento",
    "location": "45 Chambers St, Edinburgh EH1 1JF, UK",
    "startDay": "2027-01-02",
    "startTime": "18:00",
    "endDay": "2027-01-02",
    "endTime": "20:00",
    "bookingUrl": "https://www.getyourguide.com/it-it/booking/N8BB5EJ4GRXN63MMBKLV77ZQ98TQ48W3?utm_content=activities_1&partner_id=3F441&visitor_id=7656YLUCL1FXLLS1AEUFK2G2E9QJDBXB&newsletter_subscriber=138656823&utm_source=getyourguide&utm_medium=email_action_based&mtid=ABEBZ_3N16J3",
    "bannerUrl": "https://cdn.getyourguide.com/image/format=auto%2Cfit=cover%2Cgravity=auto%2Cquality=60%2Cwidth=480/tour_img/5d1631fa5e034.jpeg",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 45 Chambers St, Edinburgh EH1 1JF, UK, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 45 Chambers St, Edinburgh EH1 1JF, UK (verifica opzioni senza glutine).",
    "photos": [
      "https://drive.google.com/thumbnail?id=16LhLOUce6lOo4tfWsdapGd6oxDjmjgNv&sz=w1200",
      "https://drive.google.com/thumbnail?id=18BQcqWazTm39L4HIyftUQTlE6Bbbx_ZS&sz=w1200"
    ]
  },
  {
    "id": "ev-1798055695146",
    "title": "HORROR BUS",
    "category": "evento",
    "location": "Central Library, 7-9 George IV Bridge, Edinburgh EH1 1EG, UK",
    "startDay": "2027-01-03",
    "startTime": "21:00",
    "endDay": "2027-01-03",
    "endTime": "22:15",
    "bookingUrl": "https://www.getyourguide.com/it-it/booking/BYSK192BKBPV79UYDKZOTPQO2IVK1WM9?utm_content=activities_1&partner_id=3F441&visitor_id=2ABOORACXCNDTRK5SF3TUXX7UAJWUFZE&newsletter_subscriber=138656823&utm_source=getyourguide&utm_medium=email_action_based&mtid=ABEBZ_3N16J3",
    "bannerUrl": "https://cdn.getyourguide.com/image/format=auto%2Cfit=cover%2Cgravity=auto%2Cquality=60%2Cwidth=480/tour_img/58ebaae4181cd.jpeg",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di Central Library, 7-9 George IV Bridge, Edinburgh EH1 1EG, UK, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di Central Library, 7-9 George IV Bridge, Edinburgh EH1 1EG, UK (verifica opzioni senza glutine).",
    "photos": [
      "https://drive.google.com/thumbnail?id=1xzkyKKsw2-RE1yA5X0wGh6eQ6JOiwPmU&sz=w1200",
      "https://drive.google.com/thumbnail?id=1o_oN2LgqKDnBPYWKqjtaBJdQC9WXmtd3&sz=w1200"
    ]
  },
  {
    "id": "ev-1798056133711",
    "title": "Black Moon Botanica",
    "category": "posto",
    "location": "50 Candlemaker Row, Edinburgh EH1 2QE, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wj6n24JKq1y1ZsjNI_2aUsIFYQhVPRhjP7_UYiqaGh5TERUygq3C9eN9wZlTUNz-Bvoqb9ZVqMl9o0aH4js_XK8r_-XmYkK7RtqiVfy53cuC5T2M3HGmQLvOG-AM_YXfMaLu_E7XExn3GRK=w408-h544-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 50 Candlemaker Row, Edinburgh EH1 2QE, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 50 Candlemaker Row, Edinburgh EH1 2QE, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798056205096",
    "title": "Museum Context: Retailer of Harry Potter Merchandise",
    "category": "posto",
    "location": "40 Victoria St, Edinburgh EH1 2JW, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WiQaWAvWiU6dDY7NrBi6af2bY_RdZU6OrqRmgZu9jcKJPGy66bqjXOxRhgI7O2S4KVWXG1LMhfeP0_k57t6y8tlAfIns8Om7i3jmXwZmAHc1MAhwdb1QBJkidCfxahGWNQPghBfBiSRp0lH=w408-h544-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 40 Victoria St, Edinburgh EH1 2JW, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 40 Victoria St, Edinburgh EH1 2JW, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798056423337",
    "title": "Órsona Jewellery",
    "category": "posto",
    "location": "46 Dundas St, Edinburgh EH3 6JN, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wi2ejmfMPq4OeMdnV048j_p3mZryRudU7Gss-hqQqElHPyFmO-wTgq-ON6zwXmOC0jD8XgJhclU1VMyoIJfiVORnYTz-JY4YyeVQoPzqN0bQHgr9hGSKxmsR4tohPJr5Rm6T5YfzZq1GOG-=w408-h318-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 46 Dundas St, Edinburgh EH3 6JN, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 46 Dundas St, Edinburgh EH3 6JN, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798056596164",
    "title": "Wheel of Fate",
    "category": "posto",
    "location": "24 Haddington Pl, Edinburgh EH7 4AF, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WjPeCxx7YuitjQH5e9IBdxgwfGcKCUHIVjwa9fNBjjgkiGGC4JPbi-RPNrHc2-6c4cfLlWNpziwX_d6LDd7q9cb6dBHDe4baeAJmmffFlsp8C4bB0YZSOsSEuJFrrNh0MUuJK7BUyTDtSip=w408-h408-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 24 Haddington Pl, Edinburgh EH7 4AF, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 24 Haddington Pl, Edinburgh EH7 4AF, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798056652294",
    "title": "Libraries & Archives Paper Company",
    "category": "posto",
    "location": "6 Roseneath St, Edinburgh EH9 1JH, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WiDj0l8F2STnLIOxbKHo-luklB6qa774MGXtKfOJPeyyqiHXTe0Gv1sEggiVPBW8haMEZANcBLyFge188CY2XwkJzzh4rMebw7sTnKNgwQXwSejbACwZUgzEpV76WIM6oi87Crqm6-FhtE=w408-h364-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 6 Roseneath St, Edinburgh EH9 1JH, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 6 Roseneath St, Edinburgh EH9 1JH, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798056952178",
    "title": "Brioche - WEST END",
    "category": "posto",
    "location": "10b Queensferry St, Edinburgh EH2 4PG, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://maps.app.goo.gl/MJspjo2RjRRNRgNy9",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 10b Queensferry St, Edinburgh EH2 4PG, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 10b Queensferry St, Edinburgh EH2 4PG, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057047260",
    "title": "Paku Paku",
    "category": "posto",
    "location": "34 Buccleuch St, Edinburgh EH8 9LP, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WjGtx2uQwaUkTJbxM2FBPKd1oMsVzWF3RuIVNT78O-46yThuf8DuN3-BrA6gtQjEQ27MDUW7lng3kRBq_PXdJyMNlD4LX9kpPY2PLxShYAgJGaNxw7CwjIDVARXEgG2CBjW2AO1AqL12KPr=w408-h544-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 34 Buccleuch St, Edinburgh EH8 9LP, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 34 Buccleuch St, Edinburgh EH8 9LP, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057162791",
    "title": "Ross Fountain",
    "category": "posto",
    "location": "Princes St., Edinburgh EH1 2EU, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WhJqtiiB4jzKci32ge6xC_eQCW82tKx1OGYuL_B5W9eJQ3GZhk3qeUJ55WqC8BeiNVh9dJlCFVST_j1amBgA_ZF6uWarcUhfeZDjiwT2MTXqMZ12eR-0Gvp778-_7z0an4nekc_aw=w408-h544-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di Princes St., Edinburgh EH1 2EU, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di Princes St., Edinburgh EH1 2EU, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057261142",
    "title": "The Elephant House",
    "category": "posto",
    "location": "21 George IV Bridge, Edinburgh EH1 1EN, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WjLqd8Dqq-ELw_a_SqQoNrOOEyPY-YJljBIy94jyKCoYkOlhBmpa_Igzw0rM7p7S_gN7XXkFvprm2uoyhURxjgLL1wqEVdjs529KioNd5kcz_WBxuVv_F5sUktOkhH9KGlFfw02=w426-h240-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 21 George IV Bridge, Edinburgh EH1 1EN, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 21 George IV Bridge, Edinburgh EH1 1EN, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057294185",
    "title": "Portico dei Frati Grigi",
    "category": "posto",
    "location": "Greyfriars Place, Edinburgh EH1 2QQ, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8Whcgc1et4DYP1crcXjvFqWkMpgAx1EtiY1d7EM73ls0mTofC073oPlMp82sQoHYeLP2BTYABb6UyR9zyuwSlBXL5QvHDHQVCUR_S4jAySU5lZijyBWoZlVHxmNdaTO7U6WUJca8=w408-h272-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di Greyfriars Place, Edinburgh EH1 2QQ, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di Greyfriars Place, Edinburgh EH1 2QQ, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057393802",
    "title": "House of MinaLima Edinburgh",
    "category": "evento",
    "location": "42-44 Cockburn St, Edinburgh EH1 1PB, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WjbesiBwxfjW2fJ3ZXqJW1ZYlaezBPLCUxqt7xUWx5giwWm2aecNu-z0SBiPKZbH4Ijx6UBhqrDUxVp2rOGoBu5wDy_45bUds_vK0iLqY0QZmly_yBc5sXCNqXCVHBrAwBCjwMHtmfviU4j=w519-h240-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 42-44 Cockburn St, Edinburgh EH1 1PB, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 42-44 Cockburn St, Edinburgh EH1 1PB, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057430200",
    "title": "The Old Spellhouse Store",
    "category": "posto",
    "location": "King's Stables Rd, Edinburgh EH1 2HY, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WgYhI0b2ETOR-ogo7QltIEjy2P_PMGb9MQ5Um0SIf5Zp7IGyWSzEdq0Ldi6DPQzstH38DsJ07p2Qogyt4B7CR8RZBYq3JM62W7nPkCqaSUq69LtGb_ajDbGJsx6tKtcko-N6coK-UpGwVo3=w408-h544-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di King's Stables Rd, Edinburgh EH1 2HY, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di King's Stables Rd, Edinburgh EH1 2HY, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057533407",
    "title": "Confelicity Bakery",
    "category": "posto",
    "location": "167 Bruntsfield Pl, Edinburgh EH10 4DG, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WhdBHDfZo6t_Z5Vpm3nYIhDPo91RKWny5dIhea6l01cNN7ShZRQsNluhiHxLC1EGGMbxSJc3nGMFvpUffS0H3ahE-C9HVxi75Jo6gwpCY2ITdhsM9dO9v-U1zUGUD0cnZbruSMEFO_yjTM=w408-h544-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 167 Bruntsfield Pl, Edinburgh EH10 4DG, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 167 Bruntsfield Pl, Edinburgh EH10 4DG, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057581113",
    "title": "Sugar Daddy’s Bakery",
    "category": "posto",
    "location": "8 Roseneath St, Marchmont Cres, Edinburgh EH9 1JH, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WjEq6ynnylQ10beEswClEwmTFvQdB-FizopYQNVcqCT7uYmVvm9xErfDQZDtElScd5q-3NSpYEgsCJbuakKLFalxiKPTC09GLVWIrT3272NK6z4BGGug-AscFt2GsUTnQwf7qOArWHjBfFj=w408-h541-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 8 Roseneath St, Marchmont Cres, Edinburgh EH9 1JH, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 8 Roseneath St, Marchmont Cres, Edinburgh EH9 1JH, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057665556",
    "title": "L'Etoile Salon de Tea",
    "category": "posto",
    "location": "44 West Port, Edinburgh EH1 2LD, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wglt-z2sVejabb5JPWfXqarvto9WC7QmvTAhKCK1kxAtreQahY1m2RNmV4vleIM0CDO67zvipPNOAUaAxOJ9HCObSbwVD_auqD4XJFqiFc3csd0s0HYUtW4FirULn4T8fdrQEQJ=w408-h544-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 44 West Port, Edinburgh EH1 2LD, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 44 West Port, Edinburgh EH1 2LD, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057722499",
    "title": "The Salvation Army Charity Shop",
    "category": "evento",
    "location": "36 Earl Grey St, Edinburgh EH3 9BN, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WimpEzJYShN2h8vxR5Gs3tEwCqE7UTngxRwYAUdbMgxerZUEI-uMPfP3LwPE4ngOB1ac54OYcpy0Pfy8wE7xE1i1FbirMIuQVnX99lbrRnG7VFj6_E9fecRrQAgOfE6m-n3QHxRuKhLnWE=w426-h240-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 36 Earl Grey St, Edinburgh EH3 9BN, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 36 Earl Grey St, Edinburgh EH3 9BN, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057749351",
    "title": "Vittoria on the Bridge",
    "category": "posto",
    "location": "19 George IV Bridge, Edinburgh EH1 1EN, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1200&q=80",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 19 George IV Bridge, Edinburgh EH1 1EN, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 19 George IV Bridge, Edinburgh EH1 1EN, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798057831271",
    "title": "Scarpetta Edinburgh",
    "category": "posto",
    "location": "38 George St, Edinburgh EH2 2LE, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WhIZfgjnWtxvGve5q8HC1sAo0dR8q0-a3j2-eR-yrOiJ3m6Ltt6QRlqCSIKWtNVmOs560QIQQ2TqxtYnIpf5Y455Ify45VoDwVR0pyRJToygNHUh3g7VW2WVKT02fbgkWaBp6mO1zsIkfU=w408-h272-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 38 George St, Edinburgh EH2 2LE, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 38 George St, Edinburgh EH2 2LE, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  },
  {
    "id": "ev-1798058055457",
    "title": "NQ64 Arcade Bar - Edinburgh",
    "category": "pub",
    "location": "25 Lothian Rd, Edinburgh EH1 2DJ, Regno Unito",
    "startDay": "2027-01-01",
    "startTime": "16:00",
    "endDay": "2027-01-02",
    "endTime": "00:00",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8WijR9q25nv69febJWUGbUJ5L_gUUouI2RTTwwYohFCxvN6KvJMq83yL-ubT5FnI4PSBAbkUQX1PKDlmxrB9kFBUj482YUsNtqxCqzGPmvw52EBPfW14B5RFk-sMerppf5WKolbufA=w408-h272-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": true,
    "glutenNotes": "Verifica menu senza glutine e gestione contaminazione crociata con il locale.",
    "nearbyThings": "Esplora i dintorni di 25 Lothian Rd, Edinburgh EH1 2DJ, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 25 Lothian Rd, Edinburgh EH1 2DJ, Regno Unito (verifica opzioni senza glutine).",
    "photos": [
      "https://drive.google.com/thumbnail?id=1RtJqp_OuVF_HI6yy7SOtoq7B9RuLJzqQ&sz=w1200"
    ]
  },
  {
    "id": "ev-1798058153625",
    "title": "Mamma's American Pizza",
    "category": "posto",
    "location": "28 Grassmarket, Edinburgh EH1 2JU, Regno Unito",
    "startDay": "2026-12-30",
    "startTime": "13:00",
    "endDay": "2026-12-30",
    "endTime": "14:30",
    "bookingUrl": "",
    "bannerUrl": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wg0r-hVvJjcsNExZDCdlhKqLTcKCl6kKuFU43xStWlX7uJeQp7vWo5AksFzoay-5jo3Zm_ZjphfgR5Z3KuIWTL1x3D2nGHbHNkxLrivsRTnwyiHTCAnV849kXlo5eI991QYT9z1ag=w408-h306-k-no",
    "isGlutenFree": false,
    "hasNearbyGf": false,
    "glutenNotes": "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto.",
    "nearbyThings": "Esplora i dintorni di 28 Grassmarket, Edinburgh EH1 2JU, Regno Unito, punti panoramici e vie storiche di Edimburgo.",
    "nearbyShops": "Caffè, bakery e negozi nei pressi di 28 Grassmarket, Edinburgh EH1 2JU, Regno Unito (verifica opzioni senza glutine).",
    "photos": []
  }
];

const EDINBURGH_KB = [
  {
    match: ["pho"],
    bannerUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: true,
    hasNearbyGf: true,
    glutenNotes: "100% Gluten-Free certificato da Coeliac UK — verifica sempre la contaminazione crociata al tavolo.",
    nearbyThings: "St James Quarter, Princes Street Gardens e partenza della passeggiata per Calton Hill.",
    nearbyShops: "Boutique del St James Quarter e caffè/pasticcerie con opzioni senza glutine al piano superiore."
  },
  {
    match: ["bread meats bread"],
    bannerUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: true,
    hasNearbyGf: true,
    glutenNotes: "Opzioni burger senza glutine disponibili — chiedi conferma su pane, salse e friggitrice.",
    nearbyThings: "North Bridge / Royal Mile oppure Lothian Road e West End.",
    nearbyShops: "Caffè e bakery con alternative senza glutine lungo North Bridge, Cockburn Street e Lothian Road."
  },
  {
    match: ["castello", "castle"],
    bannerUrl: "https://images.unsplash.com/photo-1569959220744-ff553533f492?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: false,
    hasNearbyGf: true,
    glutenNotes: "Attrazione storica: per mangiare in sicurezza valuta locali dedicati o certificati GF nei dintorni.",
    nearbyThings: "Royal Mile, Victoria Street, Grassmarket e Camera Obscura.",
    nearbyShops: "Botteghe storiche su Victoria Street e locali con opzioni senza glutine in Old Town."
  },
  {
    match: ["frankenstein"],
    bannerUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: false,
    hasNearbyGf: true,
    glutenNotes: "Pub tematico: verifica direttamente con lo staff menu e opzioni senza glutine.",
    nearbyThings: "Greyfriars Kirkyard, National Museum of Scotland e Candlemaker Row.",
    nearbyShops: "Locali su George IV Bridge e Cowgate con opzioni GF da confermare al banco."
  }
];

function autoEnrichByAddress(title, category, location, customBanner = "") {
  const hay = `${title} ${location}`.toLowerCase();
  const hit = EDINBURGH_KB.find((entry) => entry.match.some((k) => hay.includes(k)));
  const isFood = ["pranzo", "cena", "pub"].includes(category);

  let autoBanner = DEFAULT_BANNER;
  if (hit && hit.bannerUrl) autoBanner = hit.bannerUrl;
  else if (hay.includes("castle") || hay.includes("castello")) {
    autoBanner = "https://images.unsplash.com/photo-1569959220744-ff553533f492?auto=format&fit=crop&w=1200&q=80";
  }

  return {
    bannerUrl: customBanner || autoBanner,
    isGlutenFree: hit ? hit.isGlutenFree : false,
    hasNearbyGf: hit ? hit.hasNearbyGf : isFood,
    glutenNotes: hit
      ? hit.glutenNotes
      : (isFood
          ? "Verifica menu senza glutine e gestione contaminazione crociata con il locale."
          : "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto."),
    nearbyThings: hit
      ? hit.nearbyThings
      : `Esplora i dintorni di ${location || "Old Town"}, punti panoramici e vie storiche di Edimburgo.`,
    nearbyShops: hit
      ? hit.nearbyShops
      : `Caffè, bakery e negozi nei pressi di ${location || "centro"} (verifica opzioni senza glutine).`
  };
}

function formatDayShort(isoDate) {
  const found = DAYS.find((d) => d.date === isoDate);
  return found ? found.short : (isoDate || "");
}

const STORAGE_KEY = "edinburgh_events_v6";
const SHARED_SIG_KEY = "edinburgh_shared_sig_v6";
const currentSharedSig = JSON.stringify(SHARED_EVENTS);
const savedSharedSig = localStorage.getItem(SHARED_SIG_KEY);

let events;
if (SHARED_EVENTS.length > 0 && savedSharedSig !== currentSharedSig) {
  events = [...SHARED_EVENTS];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  localStorage.setItem(SHARED_SIG_KEY, currentSharedSig);
} else {
  events = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [...SHARED_EVENTS];
}

let currentEventId = null;
let selectedMobileDay = DAYS[0].date;
let pendingPhotos = [];

function saveEvents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    return true;
  } catch (err) {
    console.error("Errore salvataggio locale:", err);
    alert("Spazio del browser pieno: riduci il numero di foto locali o usa link da Google Drive.");
    return false;
  }
}

document.getElementById("copyGithubBtn").addEventListener("click", () => {
  const snippet = `const SHARED_EVENTS = ${JSON.stringify(events, null, 2)};`;
  navigator.clipboard.writeText(snippet).then(() => {
    alert("Copiato! Incollalo al posto di 'const SHARED_EVENTS = [...];' in app.js e fai git push per aggiornarlo su tutti i dispositivi.");
  }).catch(() => {
    console.log(snippet);
    alert("Impossibile accedere agli appunti: il codice è stato stampato nella Console (F12).");
  });
});

function updateWidgets() {
  const tripStart = new Date("2026-12-30T00:00:00Z");
  const now = new Date();
  const diffDays = Math.ceil((tripStart - now) / (1000 * 60 * 60 * 24));
  const cdEl = document.getElementById("countdownWidget");
  if (diffDays > 0) cdEl.textContent = `-${diffDays} GIORNI`;
  else if (diffDays >= -5) cdEl.textContent = "IN VIAGGIO";
  else cdEl.textContent = "EDIMBURGO 26/27";

  const ukTime = new Intl.DateTimeFormat("it-IT", {
    timeZone: "Europe/London", hour: "2-digit", minute: "2-digit"
  }).format(now);
  document.getElementById("ukTimeWidget").textContent = `UK ${ukTime}`;
}

function renderHeroStats() {
  const posti = events.filter((e) => e.category === "posto").length;
  const food = events.filter((e) => ["pranzo", "cena", "pub"].includes(e.category)).length;
  const gf = events.filter((e) => e.isGlutenFree).length;
  document.getElementById("heroStats").innerHTML = `
    <span class="stat-pill">🏰 ${posti} POSTI</span>
    <span class="stat-pill">🕯️ ${food} LOCALI</span>
    <span class="stat-pill">🌾 ${gf} GF VERIFICATI</span>
  `;
}

function renderMobileDayPicker() {
  const picker = document.getElementById("mobileDayPicker");
  picker.innerHTML = "";
  DAYS.forEach((d) => {
    const btn = document.createElement("button");
    btn.className = `mobile-day-btn ${d.date === selectedMobileDay ? "active" : ""}`;
    btn.textContent = d.short;
    btn.addEventListener("click", () => {
      selectedMobileDay = d.date;
      renderMobileDayPicker();
      renderCalendar();
    });
    picker.appendChild(btn);
  });
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  const btn = document.querySelector(`.tab-btn[data-view="${viewName}"]`);
  if (btn) btn.classList.add("active");
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  if (btn.dataset.view) btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll("[data-jump]").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.jump));
});

function timeToMinutes(t) {
  const [h, m] = (t || "12:00").split(":").map(Number);
  return h * 60 + m;
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  grid.innerHTML = `<div class="cal-header">ORA</div>`;
  DAYS.forEach((d) => {
    const activeCls = d.date === selectedMobileDay ? "is-mobile-active" : "";
    grid.innerHTML += `<div class="cal-header day-header-desktop ${activeCls}">${d.label}</div>`;
  });

  const timeCol = document.createElement("div");
  timeCol.className = "time-col";
  for (let h = 0; h < 24; h++) {
    const cell = document.createElement("div");
    cell.className = "hour-cell";
    cell.textContent = `${String(h).padStart(2, "0")}:00`;
    timeCol.appendChild(cell);
  }
  grid.appendChild(timeCol);

  DAYS.forEach((day) => {
    const col = document.createElement("div");
    const activeCls = day.date === selectedMobileDay ? "is-mobile-active" : "";
    col.className = `day-col day-col-desktop ${activeCls}`;
    for (let h = 0; h < 24; h++) {
      const slot = document.createElement("div");
      slot.className = "day-slot";
      col.appendChild(slot);
    }

    events
      .filter((ev) => ev.category !== "posto" && ev.startDay === day.date)
      .forEach((ev) => {
        const startMin = timeToMinutes(ev.startTime);
        let endMin = timeToMinutes(ev.endTime);
        if (ev.endDay && ev.endDay !== ev.startDay) endMin = 24 * 60;
        const duration = Math.max(30, endMin - startMin);

        const block = document.createElement("div");
        block.className = `event-block cat-${ev.category}`;
        block.style.top = `${(startMin / 60) * 44}px`;
        block.style.height = `${(duration / 60) * 44}px`;
        block.textContent = `${CAT_ICONS[ev.category] || ""} ${ev.title}`;
        block.addEventListener("click", () => openDetailModal(ev.id));
        col.appendChild(block);
      });

    grid.appendChild(col);
  });
}

function renderLists() {
  const placesList = document.getElementById("placesList");
  const foodList = document.getElementById("foodList");
  placesList.innerHTML = "";
  foodList.innerHTML = "";

  const places = events.filter((e) => e.category === "posto");
  const foods = events.filter((e) => ["pranzo", "cena", "pub"].includes(e.category));

  if (places.length === 0) placesList.innerHTML = `<p class="empty-msg">Nessun luogo nell&rsquo;archivio. Premi &ldquo;+ Aggiungi&rdquo; per inserire la prima tappa.</p>`;
  if (foods.length === 0) foodList.innerHTML = `<p class="empty-msg">Nessun ristorante o pub nell&rsquo;archivio. Premi &ldquo;+ Aggiungi&rdquo; per inserirne uno.</p>`;

  places.forEach((ev) => {
    const bg = ev.bannerUrl || DEFAULT_BANNER;
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <div class="card-thumb" style="background-image:url('${bg}')"></div>
      <div class="card-body">
        <span class="badge">${CAT_ICONS.posto} Posto da vedere</span>
        <div class="card-rule"></div>
        <h3>${ev.title}</h3>
        <p>${ev.location}</p>
        <span class="card-arrow">&rarr;</span>
      </div>
    `;
    card.addEventListener("click", () => openDetailModal(ev.id));
    placesList.appendChild(card);
  });

  foods.forEach((ev) => {
    const bg = ev.bannerUrl || DEFAULT_BANNER;
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <div class="card-thumb" style="background-image:url('${bg}')"></div>
      <div class="card-body">
        <span class="badge">${CAT_ICONS[ev.category] || ""} ${ev.category}</span>
        ${ev.isGlutenFree ? '<span class="badge badge-gf">GF</span>' : ""}
        <div class="card-rule"></div>
        <h3>${ev.title}</h3>
        <p>${formatDayShort(ev.startDay)} ${ev.startTime || ""} &mdash; ${ev.location}</p>
        <span class="card-arrow">&rarr;</span>
      </div>
    `;
    card.addEventListener("click", () => {
      if (ev.startDay) selectedMobileDay = ev.startDay;
      renderMobileDayPicker();
      renderCalendar();
      switchView("week");
      openDetailModal(ev.id);
    });
    foodList.appendChild(card);
  });
}

function createPhotoThumbElement(src, removableIndex = null, onRemove = null) {
  const wrap = document.createElement("div");
  wrap.className = "thumb-wrap";

  const img = document.createElement("img");
  img.src = src;
  img.alt = "Conferma prenotazione";
  img.addEventListener("click", () => {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightbox").classList.remove("hidden");
  });

  img.onerror = () => {
    const link = document.createElement("a");
    link.href = src;
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "drive-fallback-card";
    link.innerHTML = `<span>📄</span><span>Apri su Drive</span>`;
    img.replaceWith(link);
  };

  wrap.appendChild(img);

  if (removableIndex !== null && typeof onRemove === "function") {
    const del = document.createElement("button");
    del.type = "button";
    del.className = "thumb-remove";
    del.innerHTML = "&times;";
    del.addEventListener("click", () => onRemove(removableIndex));
    wrap.appendChild(del);
  }

  return wrap;
}

function openDetailModal(id) {
  const ev = events.find((e) => e.id === id);
  if (!ev) return;
  currentEventId = id;

  const enriched = autoEnrichByAddress(ev.title, ev.category, ev.location, ev.bannerUrl);
  document.getElementById("detailBanner").style.backgroundImage = `url('${enriched.bannerUrl}')`;
  document.getElementById("detailCategory").textContent = ev.category === "posto" ? "POSTO DA VEDERE" : ev.category.toUpperCase();
  document.getElementById("detailTitle").textContent = ev.title;

  const whenRow = document.getElementById("detailWhenRow");
  if (ev.category === "posto") {
    whenRow.classList.add("hidden");
  } else {
    whenRow.classList.remove("hidden");
    const sameDay = !ev.endDay || ev.endDay === ev.startDay;
    document.getElementById("detailWhenText").textContent = sameDay
      ? `${formatDayShort(ev.startDay)} • ${ev.startTime || ""} – ${ev.endTime || ""}`
      : `${formatDayShort(ev.startDay)} ${ev.startTime || ""} → ${formatDayShort(ev.endDay)} ${ev.endTime || ""}`;
  }
  document.getElementById("detailWhereText").textContent = ev.location;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.location || ev.title)}`;
  const linksDiv = document.getElementById("detailLinks");
  linksDiv.innerHTML = `<a href="${mapsUrl}" target="_blank" rel="noopener" class="btn-map">&#128506; Apri su Google Maps</a>`;
  if (ev.bookingUrl) {
    const href = /^https?:\/\//i.test(ev.bookingUrl) ? ev.bookingUrl : `https://${ev.bookingUrl}`;
    linksDiv.innerHTML += `<a href="${href}" target="_blank" rel="noopener" class="btn-booking">&#8599; Sito / Prenotazione</a>`;
  }

  const gfBox = document.getElementById("glutenSection");
  const isFood = ["pranzo", "cena", "pub"].includes(ev.category);
  if (isFood || ev.isGlutenFree) {
    gfBox.classList.remove("hidden");
    document.getElementById("detailGlutenText").textContent = ev.glutenNotes || enriched.glutenNotes;
  } else {
    gfBox.classList.add("hidden");
  }

  document.getElementById("detailNearbyThings").textContent = ev.nearbyThings || enriched.nearbyThings;
  document.getElementById("detailNearbyShops").textContent = ev.nearbyShops || enriched.nearbyShops;
  document.getElementById("detailGfPill").classList.toggle("hidden", !(ev.hasNearbyGf ?? enriched.hasNearbyGf));

  const photosDiv = document.getElementById("detailPhotos");
  photosDiv.innerHTML = "";
  if (ev.photos && ev.photos.length > 0) {
    document.getElementById("photosSection").classList.remove("hidden");
    ev.photos.forEach((src) => photosDiv.appendChild(createPhotoThumbElement(src)));
  } else {
    document.getElementById("photosSection").classList.add("hidden");
  }

  document.getElementById("detailModal").classList.remove("hidden");
}

document.getElementById("closeDetail").addEventListener("click", () => document.getElementById("detailModal").classList.add("hidden"));
document.getElementById("closeLightbox").addEventListener("click", () => document.getElementById("lightbox").classList.add("hidden"));

const photoUploadInput = document.getElementById("photoUpload");
const pendingPreview = document.getElementById("pendingPhotosPreview");

function compressImageFile(file, maxWidth = 1000, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderPendingPhotos() {
  pendingPreview.innerHTML = "";
  pendingPhotos.forEach((src, idx) => {
    pendingPreview.appendChild(
      createPhotoThumbElement(src, idx, (i) => {
        pendingPhotos.splice(i, 1);
        renderPendingPhotos();
      })
    );
  });
}

photoUploadInput.addEventListener("change", async () => {
  for (const file of photoUploadInput.files) {
    try {
      pendingPhotos.push(await compressImageFile(file));
    } catch (err) {
      console.error("Errore lettura foto:", err);
    }
  }
  photoUploadInput.value = "";
  renderPendingPhotos();
});

function extractDriveImageUrl(input) {
  const trimmed = input.trim();
  const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`;
  if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) return `https://drive.google.com/thumbnail?id=${trimmed}&sz=w1200`;
  return trimmed;
}

document.getElementById("pickDrivePhotoBtn").addEventListener("click", () => {
  if (!driveAccessToken) {
    requestDriveLogin(() => {
      document.getElementById("drivePhotoInput").value = "";
      document.getElementById("drivePhotoModal").classList.remove("hidden");
    });
    return;
  }
  document.getElementById("drivePhotoInput").value = "";
  document.getElementById("drivePhotoModal").classList.remove("hidden");
});

document.getElementById("closeDrivePhotoModal").addEventListener("click", () => {
  document.getElementById("drivePhotoModal").classList.add("hidden");
});

document.getElementById("confirmDrivePhotoBtn").addEventListener("click", () => {
  const url = extractDriveImageUrl(document.getElementById("drivePhotoInput").value);
  if (url) {
    pendingPhotos.push(url);
    renderPendingPhotos();
  }
  document.getElementById("drivePhotoModal").classList.add("hidden");
});

const categorySelect = document.getElementById("category");
const dateTimeFields = document.getElementById("dateTimeFields");
const startDayInput = document.getElementById("startDay");
const endDayInput = document.getElementById("endDay");

function syncDateTimeRequired(isPlace) {
  dateTimeFields.style.display = isPlace ? "none" : "block";
  ["startDay", "startTime", "endDay", "endTime"].forEach((id) => {
    document.getElementById(id).required = !isPlace;
  });
}

categorySelect.addEventListener("change", () => syncDateTimeRequired(categorySelect.value === "posto"));
startDayInput.addEventListener("change", () => { endDayInput.value = startDayInput.value; });

function openNewEventModal() {
  document.getElementById("eventForm").reset();
  document.getElementById("eventId").value = "";
  document.getElementById("formHeading").textContent = "Nuovo Evento";
  document.getElementById("category").value = "evento";
  syncDateTimeRequired(false);
  pendingPhotos = [];
  renderPendingPhotos();
  document.getElementById("formModal").classList.remove("hidden");
}

document.getElementById("openAddModal").addEventListener("click", openNewEventModal);

// === MENU A TENDINA MOBILE ===
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNavTabs = document.getElementById("mainNavTabs");

if (mobileMenuBtn && mainNavTabs) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNavTabs.classList.toggle("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenuBtn.innerHTML = isOpen ? "&times; Chiudi" : "&#9776; Menu";
  });

  mainNavTabs.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      mainNavTabs.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.innerHTML = "&#9776; Menu";
    });
  });
}

const openAddModalMobile = document.getElementById("openAddModalMobile");
if (openAddModalMobile) {
  openAddModalMobile.addEventListener("click", openNewEventModal);
}

document.getElementById("heroAddBtn").addEventListener("click", openNewEventModal);
document.getElementById("closeForm").addEventListener("click", () => document.getElementById("formModal").classList.add("hidden"));

document.getElementById("editEventBtn").addEventListener("click", () => {
  const ev = events.find((e) => e.id === currentEventId);
  if (!ev) return;
  document.getElementById("detailModal").classList.add("hidden");
  document.getElementById("formHeading").textContent = "Modifica Evento";
  document.getElementById("eventId").value = ev.id;
  document.getElementById("title").value = ev.title;
  document.getElementById("category").value = ev.category;
  document.getElementById("location").value = ev.location;
  document.getElementById("startDay").value = ev.startDay || "2026-12-30";
  document.getElementById("startTime").value = ev.startTime || "13:00";
  document.getElementById("endDay").value = ev.endDay || ev.startDay || "2026-12-30";
  document.getElementById("endTime").value = ev.endTime || "14:30";
  document.getElementById("bookingUrl").value = ev.bookingUrl || "";
  document.getElementById("bannerUrl").value = ev.bannerUrl || "";
  syncDateTimeRequired(ev.category === "posto");
  pendingPhotos = [...(ev.photos || [])];
  renderPendingPhotos();
  document.getElementById("formModal").classList.remove("hidden");
});

document.getElementById("deleteEventBtn").addEventListener("click", () => {
  events = events.filter((e) => e.id !== currentEventId);
  saveEvents();
  document.getElementById("detailModal").classList.add("hidden");
  renderAll();
});

document.getElementById("eventForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("eventId").value || `ev-${Date.now()}`;
  const existing = events.find((ev) => ev.id === id);

  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const location = document.getElementById("location").value.trim();
  const customBanner = document.getElementById("bannerUrl").value.trim();
  const enriched = autoEnrichByAddress(title, category, location, customBanner);

  const eventData = {
    id,
    title,
    category,
    location,
    startDay: startDayInput.value,
    startTime: document.getElementById("startTime").value,
    endDay: endDayInput.value,
    endTime: document.getElementById("endTime").value,
    bookingUrl: document.getElementById("bookingUrl").value.trim(),
    bannerUrl: enriched.bannerUrl,
    isGlutenFree: enriched.isGlutenFree,
    hasNearbyGf: enriched.hasNearbyGf,
    glutenNotes: enriched.glutenNotes,
    nearbyThings: enriched.nearbyThings,
    nearbyShops: enriched.nearbyShops,
    photos: [...pendingPhotos]
  };

  if (existing) events = events.map((ev) => (ev.id === id ? eventData : ev));
  else events.push(eventData);

  if (!saveEvents()) return;
  if (eventData.startDay && eventData.category !== "posto") selectedMobileDay = eventData.startDay;
  document.getElementById("formModal").classList.add("hidden");
  renderAll();
});

const GOOGLE_CLIENT_ID = "427051481666-73cemtu0akca7l9ujb8f0gusmlcok6mc.apps.googleusercontent.com";
const DRIVE_FILE_NAME = "edimburgo-2026.json";
const DRIVE_SCOPES = "https://www.googleapis.com/auth/drive.file";

let tokenClient;
let driveAccessToken = null;
let driveFileId = null;
let pendingDriveCallback = null;

function initGoogleDrive() {
  if (!window.google || !google.accounts) return false;
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: GOOGLE_CLIENT_ID,
    scope: DRIVE_SCOPES,
    callback: async (resp) => {
      if (resp.error) {
        console.error("Errore login Google:", resp);
        alert("Errore login Google: " + resp.error);
        return;
      }
      driveAccessToken = resp.access_token;
      document.getElementById("driveConnectBtn").textContent = "Drive connesso";
      document.getElementById("driveSyncBtn").classList.remove("hidden");
      await loadFromDrive();
      if (typeof pendingDriveCallback === "function") {
        const cb = pendingDriveCallback;
        pendingDriveCallback = null;
        cb();
      }
    }
  });
  return true;
}

function requestDriveLogin(onSuccess) {
  pendingDriveCallback = onSuccess || null;
  if (!tokenClient && !initGoogleDrive()) {
    if (typeof onSuccess === "function") onSuccess();
    return;
  }
  tokenClient.requestAccessToken({ prompt: "consent" });
}

document.getElementById("driveConnectBtn").addEventListener("click", () => requestDriveLogin());
document.getElementById("driveSyncBtn").addEventListener("click", saveToDrive);

async function findDriveFile() {
  const query = encodeURIComponent(`name='${DRIVE_FILE_NAME}' and trashed=false`);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${driveAccessToken}` }
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.files && data.files.length > 0 ? data.files[0].id : null;
}

async function loadFromDrive() {
  driveFileId = await findDriveFile();
  if (!driveFileId) { await saveToDrive(); return; }
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${driveFileId}?alt=media`, {
    headers: { Authorization: `Bearer ${driveAccessToken}` }
  });
  if (res.ok) {
    const remoteEvents = await res.json();
    if (Array.isArray(remoteEvents)) {
      events = remoteEvents;
      saveEvents();
      renderAll();
    }
  }
}

async function saveToDrive() {
  if (!driveAccessToken) return;
  const metadata = { name: DRIVE_FILE_NAME, mimeType: "application/json" };
  const fileContent = new Blob([JSON.stringify(events, null, 2)], { type: "application/json" });

  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("file", fileContent);

  const url = driveFileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${driveFileId}?uploadType=multipart`
    : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
  const method = driveFileId ? "PATCH" : "POST";

  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${driveAccessToken}` },
    body: form
  });

  if (res.ok) {
    const data = await res.json();
    driveFileId = data.id;
    alert("Itinerario salvato su Google Drive!");
  } else {
    const errText = await res.text();
    console.error("Drive upload failed:", res.status, errText);
    alert(`Errore durante il salvataggio su Drive (HTTP ${res.status}). Verifica che Google Drive API sia abilitata nel progetto.`);
  }
}

function renderAll() {
  updateWidgets();
  renderHeroStats();
  renderMobileDayPicker();
  renderCalendar();
  renderLists();
}

renderAll();
setInterval(updateWidgets, 30000);