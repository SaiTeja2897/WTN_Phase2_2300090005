// =====================================================================
// APSRTC Intercity Dataset (32 AP Cities, 992 Routes, Local Stops)
// Source: User-provided APSRTC Intercity Routes & Fares workbook
// =====================================================================
(function () {
  const CITIES = [
    { name: 'Visakhapatnam', code: 'VSP', terminal: 'Dwaraka Bus Station (RTC Complex)' },
    { name: 'Vizianagaram', code: 'VZM', terminal: 'Vizianagaram APSRTC Bus Complex' },
    { name: 'Srikakulam', code: 'SKL', terminal: 'Srikakulam APSRTC Bus Complex' },
    { name: 'Parvathipuram', code: 'PVP', terminal: 'Parvathipuram APSRTC Bus Station' },
    { name: 'Paderu', code: 'PDR', terminal: 'Paderu APSRTC Bus Station' },
    { name: 'Anakapalli', code: 'AKP', terminal: 'Anakapalli APSRTC Bus Station' },
    { name: 'Kakinada', code: 'KKD', terminal: 'Kakinada APSRTC Bus Complex' },
    { name: 'Rajahmundry', code: 'RJY', terminal: 'Rajahmundry APSRTC Bus Complex' },
    { name: 'Amalapuram', code: 'AMP', terminal: 'Amalapuram APSRTC Bus Station' },
    { name: 'Eluru', code: 'ELR', terminal: 'Eluru Old/New APSRTC Bus Station' },
    { name: 'Bhimavaram', code: 'BVRM', terminal: 'Bhimavaram APSRTC Bus Station' },
    { name: 'Machilipatnam', code: 'MTM', terminal: 'Machilipatnam APSRTC Bus Station' },
    { name: 'Vijayawada', code: 'BZA', terminal: 'Pandit Nehru Bus Station (PNBS)' },
    { name: 'Guntur', code: 'GNT', terminal: 'NTR Bus Station, Guntur' },
    { name: 'Narasaraopet', code: 'NRT', terminal: 'Narasaraopet APSRTC Bus Station' },
    { name: 'Bapatla', code: 'BPT', terminal: 'Bapatla APSRTC Bus Station' },
    { name: 'Ongole', code: 'OGL', terminal: 'Ongole APSRTC Bus Station' },
    { name: 'Nellore', code: 'NLR', terminal: 'Atmakur Bus Stand / Nellore RTC' },
    { name: 'Tirupati', code: 'TPTY', terminal: 'Tirupati Central Bus Station (CBS)' },
    { name: 'Chittoor', code: 'CTR', terminal: 'Chittoor APSRTC Bus Station' },
    { name: 'Rayachoti', code: 'RCT', terminal: 'Rayachoti APSRTC Bus Station' },
    { name: 'Kadapa', code: 'KDP', terminal: 'Kadapa APSRTC Bus Station' },
    { name: 'Kurnool', code: 'KNL', terminal: 'Kurnool APSRTC Bus Station' },
    { name: 'Nandyal', code: 'NDL', terminal: 'Nandyal APSRTC Bus Station' },
    { name: 'Anantapur', code: 'ATP', terminal: 'Anantapur APSRTC Bus Station' },
    { name: 'Puttaparthi', code: 'PTP', terminal: 'Puttaparthi APSRTC Bus Station' },
    { name: 'Hindupur', code: 'HUP', terminal: 'Hindupur APSRTC Bus Station' },
    { name: 'Adoni', code: 'ADN', terminal: 'Adoni APSRTC Bus Station' },
    { name: 'Proddatur', code: 'PDT', terminal: 'Proddatur APSRTC Bus Station' },
    { name: 'Tenali', code: 'TNL', terminal: 'Tenali APSRTC Bus Station' },
    { name: 'Tuni', code: 'TNI', terminal: 'Tuni APSRTC Bus Station' },
    { name: 'Markapur', code: 'MKP', terminal: 'Markapur APSRTC Bus Station' }
  ];

  // Exact upper-triangular distances (km) from Sheet 1 (row i to col j, j > i)
  const DIST_UPPER = [
    // 0: Visakhapatnam -> 1..31
    [53,108,143,96,39,173,218,230,318,281,351,382,419,467,444,519,621,753,822,775,732,731,697,850,864,924,833,739,400,110,589],
    // 1: Vizianagaram -> 2..31
    [69,91,95,76,216,255,275,353,322,393,417,455,502,483,560,666,799,869,817,773,761,731,886,903,964,863,778,438,150,625],
    // 2: Srikakulam -> 3..31
    [89,162,141,280,322,338,421,388,459,485,523,570,550,626,729,861,931,882,839,830,799,954,970,1031,932,845,505,216,693],
    // 3: Parvathipuram -> 4..31
    [137,158,291,320,351,412,391,461,473,512,556,547,624,739,872,942,883,837,805,782,939,962,1024,904,837,498,224,679],
    // 4: Paderu -> 5..31
    [69,162,184,221,275,255,325,337,376,420,410,487,604,737,807,747,700,673,647,804,825,887,774,700,362,99,543],
    // 5: Anakapalli -> 6..31
    [140,181,199,281,247,318,345,382,430,409,485,590,723,793,742,698,693,660,813,829,890,795,704,364,74,553],
    // 6: Kakinada -> 7..31
    [57,60,152,109,179,216,250,300,271,347,451,583,653,602,560,568,529,680,692,752,671,567,229,67,421],
    // 7: Rajahmundry -> 8..31
    [63,100,72,142,164,201,250,229,305,420,554,623,564,519,515,479,632,648,709,618,523,183,108,372],
    // 8: Amalapuram -> 9..31
    [119,63,126,176,207,258,220,293,392,524,594,546,505,527,483,630,638,698,630,515,183,127,374],
    // 9: Eluru -> 10..31
    [60,72,64,102,150,137,213,340,472,541,473,425,416,379,533,551,612,519,426,87,208,272],
    // 10: Bhimavaram -> 11..31
    [71,114,145,195,162,238,349,482,552,495,451,464,422,571,583,643,567,458,121,173,313],
    // 11: Machilipatnam -> 12..31
    [77,92,140,94,168,279,413,482,424,381,406,358,504,513,573,509,389,64,243,250],
    // 12: Vijayawada -> 13..31
    [39,86,85,157,293,422,490,414,365,352,315,469,488,550,456,363,36,272,208],
    // 13: Guntur -> 14..31
    [51,55,120,260,387,454,376,327,319,279,431,450,512,422,325,29,309,171],
    // 14: Narasaraopet -> 15..31
    [70,99,243,363,428,341,289,269,229,384,406,468,372,282,77,358,123],
    // 15: Bapatla -> 16..31
    [77,208,338,406,337,290,317,265,410,420,481,418,296,51,334,158],
    // 16: Ongole -> 17..31
    [144,268,335,260,214,266,205,340,345,405,363,222,126,411,106],
    // 17: Nellore -> 18..31
    [133,203,170,153,317,242,315,288,338,390,193,258,517,199],
    // 18: Tirupati -> 19..31
    [70,105,138,349,279,279,224,255,391,190,389,650,286],
    // 19: Chittoor -> 20..31
    [123,173,381,317,280,213,227,406,220,457,720,342],
    // 20: Rayachoti -> 21..31
    [56,258,196,173,125,168,288,98,386,668,237],
    // 21: Kadapa -> 22..31
    [211,144,163,139,195,257,53,338,624,182],
    // 22: Kurnool -> 23..31
    [75,166,228,281,103,161,344,622,161],
    // 23: Nandyal -> 24..31
    [158,199,259,159,99,300,587,109],
    // 24: Anantapur -> 25..31
    [75,117,135,125,450,740,261],
    // 25: Puttaparthi -> 26..31
    [62,211,125,465,755,286],
    // 26: Hindupur -> 27..31
    [247,187,527,815,348],
    // 27: Adoni -> 28..31
    [205,447,725,261],
    // 28: Proddatur -> 29..31
    [340,630,164],
    // 29: Tenali -> 30..31
    [290,192],
    // 30: Tuni -> 31
    [479]
  ];

  // Exact Sheet 3 local stops & city bus fare range
  const LOCAL_STOPS = {
    Visakhapatnam: { stops: ['Dwaraka Bus Station (RTC Complex)', 'Maddilapalem Bus Station', 'Gajuwaka', 'NAD Junction', 'Steel Plant Gate', 'Simhachalam', 'Bheemili'], cityFare: '10 - 65' },
    Vijayawada: { stops: ['Pandit Nehru Bus Station (PNBS)', 'Benz Circle', 'Gannavaram Airport / Bus Stand', 'Ibrahimpatnam', 'Kankipadu', 'Mangalagiri', 'Autonagar'], cityFare: '10 - 55' },
    Guntur: { stops: ['NTR Bus Station', 'Lodge Center', 'Brodipet', 'Chuttugunta', 'Nallapadu', 'Gorantla', 'Pedakakani'], cityFare: '10 - 45' },
    Tirupati: { stops: ['Tirupati Central Bus Station (CBS)', 'Alipiri Bus Stand', 'Renigunta Junction', 'Tiruchanur', 'Chandragiri', 'SV University', 'Kapila Theertham'], cityFare: '10 - 50' },
    Rajahmundry: { stops: ['Rajahmundry APSRTC Bus Complex', 'Kotipalli Bus Stand', 'Morampudi Junction', 'Diwancheruvu', 'Dowleswaram', 'Kadiyam', 'Lalachervu'], cityFare: '10 - 45' },
    Kakinada: { stops: ['Kakinada APSRTC Bus Complex', 'Bhanugudi Junction', 'Jagannaickpur', 'Sarpavaram Junction', 'Samalkot', 'Peddapuram', 'Vakalapudi'], cityFare: '10 - 45' },
    Nellore: { stops: ['Atmakur Bus Stand', 'Nellore Main RTC Stand', 'VRC Centre', 'Muthukur Gate', 'Kovur', 'Stonehousepet', 'BV Nagar'], cityFare: '10 - 45' },
    Kurnool: { stops: ['Kurnool APSRTC Bus Station', 'Bellary Chowrasta', 'Rajvihar Center', 'C Camp Center', 'Nandyal Checkpost', 'Orvakal', 'Joharapuram'], cityFare: '10 - 45' },
    Anantapur: { stops: ['Anantapur APSRTC Bus Station', 'Clock Tower', 'Saptagiri Circle', 'Rudrampeta', 'Tapovanam', 'SK University', 'Garladinne'], cityFare: '10 - 45' },
    Kadapa: { stops: ['Kadapa APSRTC Bus Station', 'Seven Roads Circle', 'ITI Circle', 'RIMS Hospital', 'Chinnachowk', 'Chennur', 'Kamalapuram'], cityFare: '10 - 45' },
    Eluru: { stops: ['Eluru New Bus Station', 'Eluru Old Bus Stand', 'Fire Station Center', 'Powerpet', 'Vatluru', 'Denduluru', 'Gundugolanu'], cityFare: '10 - 40' },
    Ongole: { stops: ['Ongole APSRTC Bus Station', 'Church Center', 'Addanki Bus Stand', 'Maddipadu', 'Pernamitta', 'Kothapatnam', 'Tangutur'], cityFare: '10 - 40' },
    Vizianagaram: { stops: ['Vizianagaram APSRTC Bus Complex', 'Fort Junction', 'Cantonment', 'Phool Baugh', 'Dasannapeta', 'Nellimarla', 'Gajapathinagaram'], cityFare: '10 - 40' },
    Srikakulam: { stops: ['Srikakulam APSRTC Bus Complex', 'Seven Roads Junction', 'Day & Night Junction', 'Arasavalli', 'Amadalavalasa', 'Narasannapeta', 'Etcherla'], cityFare: '10 - 45' },
    Bhimavaram: { stops: ['Bhimavaram APSRTC Bus Station', 'Two Town Bus Stand', 'Undi Road', 'Juvvalapalem', 'Palakollu Road', 'Veeravasaram', 'Akividu'], cityFare: '10 - 40' },
    Machilipatnam: { stops: ['Machilipatnam APSRTC Bus Station', 'Koneru Center', 'Chilakalapudi', 'Manginapudi', 'Pedana', 'Gudivada Road', 'Challapalli'], cityFare: '10 - 40' }
  };

  // Build index lookup
  const INDEX_BY_NAME = {};
  CITIES.forEach((c, i) => { INDEX_BY_NAME[c.name.toLowerCase()] = i; });

  const round5 = (n) => Math.ceil(n / 5) * 5;
  const computeFares = (km) => ({
    express: round5(km * 1.24),
    ultraDeluxe: round5(km * 1.42),
    superLuxury: round5(km * 1.62),
    indraAc: km >= 80 ? round5(km * 2.08) : null,
    amaravathiAc: km >= 140 ? round5(km * 2.55) : null
  });

  function formatDuration(hrs) {
    const totalMins = Math.round(hrs * 60);
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    return `${h}h ${String(m).padStart(2, '0')}m`;
  }

  function addTime(baseHHMM, mins) {
    const [h, m] = baseHHMM.split(':').map(Number);
    const t = ((h * 60 + m + mins) % 1440 + 1440) % 1440;
    return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  }

  function getRouteInfo(fromCity, toCity) {
    const i = INDEX_BY_NAME[String(fromCity || '').trim().toLowerCase()];
    const j = INDEX_BY_NAME[String(toCity || '').trim().toLowerCase()];
    if (i === undefined || j === undefined || i === j) return null;
    const lo = Math.min(i, j);
    const hi = Math.max(i, j);
    const km = DIST_UPPER[lo][hi - lo - 1];
    // Match spreadsheet round-half-to-even (e.g. 2.25 -> 2.2, 0.75 -> 0.8)
    const raw = (km / 48) * 10;
    const fl = Math.floor(raw);
    const diff = raw - fl;
    const hrs = (Math.abs(diff - 0.5) < 1e-9 ? (fl % 2 === 0 ? fl : fl + 1) : Math.round(raw)) / 10;
    const from = CITIES[i];
    const to = CITIES[j];
    const fares = computeFares(km);
    return {
      from: from.name, fromCode: from.code, fromTerminal: from.terminal,
      to: to.name, toCode: to.code, toTerminal: to.terminal,
      distance: km, durationHrs: hrs, duration: formatDuration(hrs),
      fares
    };
  }

  function getRouteBuses(fromCity, toCity, existingBuses, mergePointsFn) {
    const info = getRouteInfo(fromCity, toCity);
    if (!info) return [];
    const existingIds = new Set((existingBuses || []).map(b => b.id));
    const mins = Math.round(info.durationHrs * 60);

    const services = [
      {
        suffix: 'EXP', name: 'APSRTC Express', dep: '06:00', acType: 'Non-AC', layoutType: 'Seater',
        busType: 'Express Non-AC Seater', price: info.fares.express, sleeperPrice: 0, totalSeats: 39, rating: 4.2,
        image: '/apsrtc-bus.jpg', regSuffix: '1104',
        amenities: ['Charging Point', 'Live Tracking', 'Water Bottle'],
        desc: `Direct APSRTC Express service between ${info.from} and ${info.to} (${info.distance} km).`
      },
      {
        suffix: 'UDX', name: 'APSRTC Ultra Deluxe', dep: '09:30', acType: 'Non-AC', layoutType: 'Seater',
        busType: 'Ultra Deluxe Pushback (2+2)', price: info.fares.ultraDeluxe, sleeperPrice: 0, totalSeats: 39, rating: 4.4,
        image: '/apsrtc-bus.jpg', regSuffix: '2208',
        amenities: ['Charging Point', 'Live Tracking', 'Water Bottle', 'Reading Light'],
        desc: `Comfortable APSRTC Ultra Deluxe pushback seater from ${info.fromTerminal} to ${info.toTerminal}.`
      },
      {
        suffix: 'SLX', name: 'APSRTC Super Luxury', dep: '14:15', acType: 'Non-AC', layoutType: 'Seater',
        busType: 'Super Luxury Non-AC (2+2)', price: info.fares.superLuxury, sleeperPrice: 0, totalSeats: 39, rating: 4.5,
        image: '/apsrtc-bus.jpg', regSuffix: '3312',
        amenities: ['Charging Point', 'Live Tracking', 'Water Bottle', 'Emergency Exit'],
        desc: `Popular APSRTC Super Luxury coach connecting ${info.from} and ${info.to} with reclining seats.`
      }
    ];

    if (info.fares.indraAc) {
      services.push({
        suffix: 'IND', name: 'APSRTC Indra AC', dep: '18:00', acType: 'AC', layoutType: 'Seater',
        busType: 'Indra AC Semi-Sleeper', price: info.fares.indraAc, sleeperPrice: 0, totalSeats: 39, rating: 4.6,
        image: '/apsrtc-bus.jpg', regSuffix: '4418',
        amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Live Tracking', 'Blanket'],
        desc: `Air-conditioned APSRTC Indra AC service from ${info.from} to ${info.to}.`
      });
    }

    if (info.fares.amaravathiAc) {
      services.push({
        suffix: 'AMR', name: 'APSRTC Amaravathi AC', dep: '21:30', acType: 'AC', layoutType: 'Seater',
        busType: 'Amaravathi Multi-Axle AC', price: info.fares.amaravathiAc, sleeperPrice: 0, totalSeats: 39, rating: 4.8,
        image: '/apsrtc-bus.jpg', regSuffix: '5524',
        amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Live Tracking', 'Blanket', 'Snacks'],
        desc: `Flagship APSRTC Amaravathi Multi-Axle AC coach from ${info.fromTerminal} to ${info.toTerminal}.`
      });
      services.push({
        suffix: 'VNL', name: 'APSRTC Vennela AC Sleeper', dep: '22:15', acType: 'AC', layoutType: 'Sleeper',
        busType: 'Vennela AC Sleeper (2+1)', price: info.fares.amaravathiAc, sleeperPrice: info.fares.amaravathiAc, totalSeats: 30, rating: 4.9,
        image: '/garuda-sleeper.jpg', regSuffix: '6630',
        amenities: ['WiFi', 'Charging Point', 'Blanket', 'Pillow', 'Reading Light', 'Live Tracking'],
        desc: `Overnight APSRTC Vennela AC Sleeper coach between ${info.from} and ${info.to}.`
      });
    }

    const bPtsBase = [info.fromTerminal];
    const dPtsBase = [info.toTerminal];

    return services.map(sv => {
      const id = `APSRTC-${info.fromCode}-${info.toCode}-${sv.suffix}`;
      if (existingIds.has(id)) return null;
      return {
        id,
        name: sv.name,
        operator: 'APSRTC',
        regNo: `AP-${String(16 + (INDEX_BY_NAME[info.from.toLowerCase()] % 20)).padStart(2, '0')}-Z-${sv.regSuffix}`,
        acType: sv.acType,
        layoutType: sv.layoutType,
        busType: sv.busType,
        from: info.from,
        to: info.to,
        intermediateStops: [],
        departureTime: sv.dep,
        arrivalTime: addTime(sv.dep, mins),
        duration: info.duration,
        distance: info.distance,
        boardingPoints: typeof mergePointsFn === 'function' ? mergePointsFn(bPtsBase, info.from) : bPtsBase,
        droppingPoints: typeof mergePointsFn === 'function' ? mergePointsFn(dPtsBase, info.to) : dPtsBase,
        price: sv.price,
        sleeperPrice: sv.sleeperPrice,
        totalSeats: sv.totalSeats,
        rating: sv.rating,
        amenities: sv.amenities,
        image: sv.image,
        bookedSeats: sv.layoutType === 'Sleeper' ? ['L1', 'U2', 'L8'] : ['2A', '2B', '5C'],
        ladiesSeats: sv.layoutType === 'Sleeper' ? ['L2', 'U1'] : ['1A', '3A', '3B'],
        description: sv.desc,
        __virtual: true
      };
    }).filter(Boolean);
  }

  function findBusById(busId, existingBuses, mergePointsFn) {
    const m = /^APSRTC-([A-Z]+)-([A-Z]+)-(EXP|UDX|SLX|IND|AMR|VNL)$/.exec(String(busId || ''));
    if (!m) return null;
    const fromCity = CITIES.find(c => c.code === m[1])?.name;
    const toCity = CITIES.find(c => c.code === m[2])?.name;
    if (!fromCity || !toCity) return null;
    return getRouteBuses(fromCity, toCity, existingBuses, mergePointsFn).find(b => b.id === busId) || null;
  }

  window.APSRTC_DATA = {
    cities: CITIES,
    localStops: LOCAL_STOPS,
    getRouteInfo,
    getRouteBuses,
    findBusById
  };
})();
