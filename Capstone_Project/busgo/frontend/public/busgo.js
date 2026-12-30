
/* =====================================================================
   BUSGO SINGLE-FILE APPLICATION
   Architecture mirrors Angular Services + RxJS BehaviorSubject + Router
   All state persisted in LocalStorage for seamless Admin <-> User Sync
   No external backend/database connected.
   ===================================================================== */

// =====================================================================
// 1. INLINE SVG ICONS (No CDN failure risk)
// =====================================================================
const ICONS = {
  bus: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>`,
  search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  swap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>`,
  bell: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  mapPin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  calendar: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>`,
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  ticket: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>`,
  route: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>`,
  tag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,
  hotel: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  food: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  dashboard: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
  logout: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  chart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>`,
  msg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  megaphone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
  menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  wheel: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M3.5 14.5l6.8-2M20.5 14.5l-6.8-2"/></svg>`,
  download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
  plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  nav: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
  rupee: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8"/></svg>`
};

// Graceful SVG fallback data-URI when an external image fails to load offline
function fallbackSvg(label, bg1 = '#0B1F3A', bg2 = '#1B3E70') {
  const safe = String(label || 'BusGo').replace(/[<>&'"]/g, '');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${bg1}'/><stop offset='100%' stop-color='${bg2}'/></linearGradient></defs><rect width='640' height='360' fill='url(#g)'/><circle cx='560' cy='70' r='90' fill='%23FACC15' fill-opacity='.15'/><circle cx='80' cy='310' r='110' fill='%23FFFFFF' fill-opacity='.06'/><text x='50%' y='52%' font-family='Arial,sans-serif' font-size='28' font-weight='bold' fill='%23FACC15' text-anchor='middle'>${safe}</text><text x='50%' y='62%' font-family='Arial,sans-serif' font-size='14' fill='%23FFFFFF' fill-opacity='.7' text-anchor='middle'>BusGo Premium Travel</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
window.imgErr = (el, label) => { el.onerror = null; el.src = fallbackSvg(label); };

// =====================================================================
// 2. SEED DATA (Initial Mock Data — Single Source of Truth)
// =====================================================================
const STORAGE_KEY = 'busgo_state_v1';

function todayStr(offsetDays = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function buildInitialState() {
  return {
    settings: {
      appName: 'BusGo',
      supportEmail: 'support@busgo.in',
      supportPhone: '+91 1800-120-2874',
      taxPercent: 5,
      cancellationFeePercent: 10
    },
    currentUser: null,
    adminLoggedIn: false,
    users: [
      {
        id: 'U-1001',
        fullName: 'Arjun Reddy',
        email: 'arjun@busgo.in',
        phone: '9876543210',
        gender: 'Male',
        location: 'Hyderabad',
        password: 'password123',
        joinedAt: todayStr(-14)
      },
      {
        id: 'U-1002',
        fullName: 'Priya Nair',
        email: 'priya@busgo.in',
        phone: '9123456780',
        gender: 'Female',
        location: 'Bengaluru',
        password: 'password123',
        joinedAt: todayStr(-8)
      },
      {
        id: 'U-1003',
        fullName: 'Karthik Sharma',
        email: 'karthik@busgo.in',
        phone: '9988776655',
        gender: 'Male',
        location: 'Vijayawada',
        password: 'password123',
        joinedAt: todayStr(-2)
      }
    ],
    buses: [
      {
        id: 'BUS-101',
        name: 'Amaravati Express',
        operator: 'APSRTC',
        regNo: 'AP-09-Z-4521',
        acType: 'AC',
        layoutType: 'Seater',
        busType: 'AC Multi-Axle Seater',
        from: 'Hyderabad',
        to: 'Vijayawada',
        intermediateStops: ['Suryapet', 'Kodad', 'Nandigama'],
        departureTime: '06:30',
        arrivalTime: '11:45',
        duration: '5h 15m',
        distance: 275,
        boardingPoints: ['MGBS Bus Stand', 'LB Nagar', 'Uppal Ring Road'],
        droppingPoints: ['Pandit Nehru Bus Station', 'Benz Circle', 'Gannavaram'],
        price: 540,
        sleeperPrice: 0,
        totalSeats: 36,
        rating: 4.8,
        amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Live Tracking', 'Blanket'],
        image: '/apsrtc-bus.jpg',
        bookedSeats: ['2A', '2B', '5C', '6D'],
        ladiesSeats: ['1A', '1B', '3A', '3B'],
        description: 'Flagship APSRTC super-luxury air-conditioned seater coach with spacious legroom and onboard entertainment.'
      },
      {
        id: 'BUS-102',
        name: 'Garuda Sleeper Luxe',
        operator: 'Kaveri Travels',
        regNo: 'TS-07-UB-8890',
        acType: 'AC',
        layoutType: 'Sleeper',
        busType: 'AC Volvo Sleeper (2+1)',
        from: 'Hyderabad',
        to: 'Bengaluru',
        intermediateStops: ['Mahbubnagar', 'Kurnool', 'Anantapur'],
        departureTime: '21:15',
        arrivalTime: '06:45',
        duration: '9h 30m',
        distance: 570,
        boardingPoints: ['Ameerpet', 'Lakdikapul', 'Shamshabad'],
        droppingPoints: ['Hebbal', 'Majestic', 'Electronic City'],
        price: 1350,
        sleeperPrice: 1350,
        totalSeats: 30,
        rating: 4.9,
        amenities: ['WiFi', 'Charging Point', 'Blanket', 'Pillow', 'Reading Light', 'Live Tracking'],
        image: '/garuda-sleeper.jpg',
        bookedSeats: ['L1', 'L4', 'U2', 'U5', 'L8'],
        ladiesSeats: ['L2', 'L3', 'U1', 'U3'],
        description: 'Premium overnight AC sleeper bus featuring plush cushioned berths, privacy curtains, and personal USB ports.'
      },
      {
        id: 'BUS-103',
        name: 'Volvo B11R Highway King',
        operator: 'Volvo Bus Services',
        regNo: 'KA-01-F-7721',
        acType: 'AC',
        layoutType: 'Seater + Sleeper',
        busType: 'AC Seater + Sleeper Combo',
        from: 'Bengaluru',
        to: 'Chennai',
        intermediateStops: ['Hosur', 'Krishnagiri', 'Vellore'],
        departureTime: '22:00',
        arrivalTime: '04:30',
        duration: '6h 30m',
        distance: 350,
        boardingPoints: ['Silk Board', 'Madiwala', 'Koramangala'],
        droppingPoints: ['Koyambedu', 'Guindy', 'T. Nagar'],
        price: 780,
        sleeperPrice: 1290,
        totalSeats: 34,
        rating: 4.7,
        amenities: ['WiFi', 'Charging Point', 'Snacks', 'Water Bottle', 'Live Tracking', 'Emergency Exit'],
        image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=800&q=80',
        bookedSeats: ['S2', 'S5', 'U2', 'U6'],
        ladiesSeats: ['S1', 'S3', 'U1'],
        description: 'Hybrid Volvo multi-axle coach offering economical lower-deck reclining seats and comfortable upper-deck sleepers.'
      },
      {
        id: 'BUS-104',
        name: 'Coastal Breeze Express',
        operator: 'Orange Tours',
        regNo: 'AP-16-TC-3314',
        acType: 'Non-AC',
        layoutType: 'Seater',
        busType: 'Non-AC Pushback Seater',
        from: 'Vijayawada',
        to: 'Visakhapatnam',
        intermediateStops: ['Eluru', 'Rajahmundry', 'Tuni'],
        departureTime: '08:00',
        arrivalTime: '14:40',
        duration: '6h 40m',
        distance: 350,
        boardingPoints: ['Benz Circle', 'PNBS', 'Auto Nagar'],
        droppingPoints: ['RTC Complex', 'Gajuwaka', 'NAD Junction'],
        price: 420,
        sleeperPrice: 0,
        totalSeats: 36,
        rating: 4.3,
        amenities: ['Charging Point', 'Water Bottle', 'Live Tracking'],
        image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=80',
        bookedSeats: ['3C', '3D', '7A'],
        ladiesSeats: ['1A', '1B', '2A', '2B'],
        description: 'Reliable budget daytime coastal express connecting Vijayawada and Visakhapatnam with smooth pushback seats.'
      },
      {
        id: 'BUS-105',
        name: 'Deccan Royal Sleeper',
        operator: 'VRL Travels',
        regNo: 'MH-12-PQ-5509',
        acType: 'AC',
        layoutType: 'Sleeper',
        busType: 'AC Sleeper Coach',
        from: 'Hyderabad',
        to: 'Chennai',
        intermediateStops: ['Nalgonda', 'Ongole', 'Nellore'],
        departureTime: '19:30',
        arrivalTime: '07:15',
        duration: '11h 45m',
        distance: 630,
        boardingPoints: ['Kukatpally', 'SR Nagar', 'Koti'],
        droppingPoints: ['Red Hills', 'Koyambedu', 'Adyar'],
        price: 1490,
        sleeperPrice: 1490,
        totalSeats: 30,
        rating: 4.6,
        amenities: ['WiFi', 'Blanket', 'Pillow', 'Charging Point', 'Live Tracking'],
        image: '/deccan-royal.jpg',
        bookedSeats: ['L5', 'U4', 'U8'],
        ladiesSeats: ['L1', 'L2', 'U1', 'U2'],
        description: 'Long-haul overnight luxury sleeper ideal for comfortable cross-state travel between Hyderabad and Chennai.'
      },
      {
        id: 'BUS-106',
        name: 'Tirumala Classic Combo',
        operator: 'APSRTC',
        regNo: 'AP-03-Z-9902',
        acType: 'Non-AC',
        layoutType: 'Seater + Sleeper',
        busType: 'Non-AC Seater + Sleeper',
        from: 'Hyderabad',
        to: 'Tirupati',
        intermediateStops: ['Kurnool', 'Nandyal', 'Kadapa'],
        departureTime: '20:00',
        arrivalTime: '06:30',
        duration: '10h 30m',
        distance: 560,
        boardingPoints: ['MGBS', 'Dilsukhnagar', 'Aramghar'],
        droppingPoints: ['Tirupati Bus Stand', 'Alipiri', 'Renigunta'],
        price: 620,
        sleeperPrice: 980,
        totalSeats: 34,
        rating: 4.5,
        amenities: ['Charging Point', 'Live Tracking', 'Water Bottle'],
        image: '/apsrtc-bus.jpg',
        bookedSeats: ['S4', 'S7', 'U3'],
        ladiesSeats: ['S1', 'S2', 'U1'],
        description: 'Trusted APSRTC pilgrimage special with affordable lower seating and peaceful upper sleeper berths.'
      }
    ],
    drivers: [
      { id: 'DRV-1', name: 'Ramesh Rao', phone: '9848011223', empId: 'EMP-101', license: 'AP09-2015-008941', serviceType: 'AC Multi-Axle Seater', experience: '11 yrs', depot: 'Hyderabad (MGBS)', busId: 'BUS-101', status: 'On Duty' },
      { id: 'DRV-2', name: 'Suresh Kumar', phone: '9848022334', empId: 'EMP-102', license: 'TS07-2017-004512', serviceType: 'AC Volvo Sleeper (2+1)', experience: '9 yrs', depot: 'Hyderabad (Ameerpet)', busId: 'BUS-102', status: 'On Duty' },
      { id: 'DRV-3', name: 'Venkat Reddy', phone: '9848033445', empId: 'EMP-103', license: 'KA01-2014-007723', serviceType: 'AC Seater + Sleeper Combo', experience: '12 yrs', depot: 'Bengaluru (Majestic)', busId: 'BUS-103', status: 'Resting' },
      { id: 'DRV-4', name: 'Mahesh Babu', phone: '9848044556', empId: 'EMP-104', license: 'AP16-2018-001128', serviceType: 'Non-AC Pushback Seater', experience: '8 yrs', depot: 'Vijayawada (PNBS)', busId: 'BUS-104', status: 'Available' },
      { id: 'DRV-5', name: 'Srinivasulu Naidu', phone: '9849055667', empId: 'EMP-105', license: 'MH12-2016-006421', serviceType: 'AC Sleeper Coach', experience: '10 yrs', depot: 'Hyderabad (Kukatpally)', busId: 'BUS-105', status: 'On Duty' },
      { id: 'DRV-6', name: 'Narasimha Murthy', phone: '9866066778', empId: 'EMP-106', license: 'AP03-2013-003190', serviceType: 'Non-AC Seater + Sleeper', experience: '13 yrs', depot: 'Tirupati (CBS)', busId: 'BUS-106', status: 'On Duty' },
      { id: 'DRV-7', name: 'Subba Rao K.', phone: '9440112201', empId: 'EMP-201', license: 'AP16-2016-011201', serviceType: 'APSRTC Express', experience: '10 yrs', depot: 'Vijayawada Depot', busId: '', status: 'On Duty' },
      { id: 'DRV-8', name: 'Lakshman Rao P.', phone: '9440223302', empId: 'EMP-202', license: 'AP31-2015-022302', serviceType: 'APSRTC Ultra Deluxe', experience: '11 yrs', depot: 'Visakhapatnam Depot', busId: '', status: 'On Duty' },
      { id: 'DRV-9', name: 'Prabhakar Reddy M.', phone: '9440334403', empId: 'EMP-203', license: 'AP05-2014-033403', serviceType: 'APSRTC Super Luxury', experience: '12 yrs', depot: 'Rajahmundry Depot', busId: '', status: 'On Duty' },
      { id: 'DRV-10', name: 'Koteswara Rao G.', phone: '9440445504', empId: 'EMP-204', license: 'AP07-2013-044504', serviceType: 'APSRTC Indra AC', experience: '14 yrs', depot: 'Guntur Depot', busId: '', status: 'On Duty' },
      { id: 'DRV-11', name: 'Satyam Babu V.', phone: '9440556605', empId: 'EMP-205', license: 'AP03-2012-055605', serviceType: 'APSRTC Amaravathi AC', experience: '15 yrs', depot: 'Tirupati Depot', busId: '', status: 'On Duty' },
      { id: 'DRV-12', name: 'Ramana Murthy T.', phone: '9440667706', empId: 'EMP-206', license: 'AP21-2011-066706', serviceType: 'APSRTC Vennela AC Sleeper', experience: '16 yrs', depot: 'Kurnool Depot', busId: '', status: 'On Duty' }
    ],
    conductors: [
      { id: 'CND-1', name: 'Prakash Naidu', phone: '9701011223', empId: 'CON-201', busId: 'BUS-101', status: 'On Duty' },
      { id: 'CND-2', name: 'Anil Varma', phone: '9701022334', empId: 'CON-202', busId: 'BUS-102', status: 'On Duty' },
      { id: 'CND-3', name: 'Ravi Teja', phone: '9701033445', empId: 'CON-203', busId: 'BUS-103', status: 'Available' }
    ],
    bookings: [
      {
        id: 'BG-90412',
        userId: 'U-1001',
        busId: 'BUS-101',
        busName: 'Amaravati Express',
        operator: 'APSRTC',
        from: 'Hyderabad',
        to: 'Vijayawada',
        journeyDate: todayStr(2),
        boarding: 'MGBS Bus Stand',
        dropping: 'Benz Circle',
        seats: ['2A', '2B'],
        seatTypes: ['Seater (Window)', 'Seater (Aisle)'],
        passengers: [
          { name: 'Arjun Reddy', age: 29, gender: 'Male', seat: '2A' },
          { name: 'Meera Reddy', age: 26, gender: 'Female', seat: '2B' }
        ],
        contactEmail: 'arjun@busgo.in',
        contactPhone: '9876543210',
        baseAmount: 1080,
        discount: 108,
        coupon: 'APSRTC10',
        tax: 49,
        totalAmount: 1021,
        paymentMethod: 'UPI',
        paymentStatus: 'Paid',
        status: 'Upcoming',
        createdAt: todayStr(-1),
        rating: null
      },
      {
        id: 'BG-88320',
        userId: 'U-1001',
        busId: 'BUS-102',
        busName: 'Garuda Sleeper Luxe',
        operator: 'Kaveri Travels',
        from: 'Hyderabad',
        to: 'Bengaluru',
        journeyDate: todayStr(-6),
        boarding: 'Ameerpet',
        dropping: 'Majestic',
        seats: ['L4'],
        seatTypes: ['Lower Single Sleeper'],
        passengers: [{ name: 'Arjun Reddy', age: 29, gender: 'Male', seat: 'L4' }],
        contactEmail: 'arjun@busgo.in',
        contactPhone: '9876543210',
        baseAmount: 1350,
        discount: 0,
        coupon: '',
        tax: 68,
        totalAmount: 1418,
        paymentMethod: 'Credit Card',
        paymentStatus: 'Paid',
        status: 'Completed',
        createdAt: todayStr(-9),
        rating: 5
      },
      {
        id: 'BG-87105',
        userId: 'U-1002',
        busId: 'BUS-103',
        busName: 'Volvo B11R Highway King',
        operator: 'Volvo Bus Services',
        from: 'Bengaluru',
        to: 'Chennai',
        journeyDate: todayStr(0),
        boarding: 'Silk Board',
        dropping: 'Koyambedu',
        seats: ['S2', 'U2'],
        seatTypes: ['Seater', 'Upper Sleeper'],
        passengers: [
          { name: 'Priya Nair', age: 27, gender: 'Female', seat: 'S2' },
          { name: 'Vikram Nair', age: 30, gender: 'Male', seat: 'U2' }
        ],
        contactEmail: 'priya@busgo.in',
        contactPhone: '9123456780',
        baseAmount: 2070,
        discount: 0,
        coupon: '',
        tax: 104,
        totalAmount: 2174,
        paymentMethod: 'Net Banking',
        paymentStatus: 'Paid',
        status: 'Upcoming',
        createdAt: todayStr(0),
        rating: null
      },
      {
        id: 'BG-86510',
        userId: 'U-1003',
        busId: 'BUS-104',
        busName: 'Coastal Breeze Express',
        operator: 'Orange Tours',
        from: 'Vijayawada',
        to: 'Visakhapatnam',
        journeyDate: todayStr(-3),
        boarding: 'Benz Circle',
        dropping: 'RTC Complex',
        seats: ['3C'],
        seatTypes: ['Seater'],
        passengers: [{ name: 'Karthik Sharma', age: 32, gender: 'Male', seat: '3C' }],
        contactEmail: 'karthik@busgo.in',
        contactPhone: '9988776655',
        baseAmount: 420,
        discount: 0,
        coupon: '',
        tax: 21,
        totalAmount: 441,
        paymentMethod: 'UPI',
        paymentStatus: 'Refunded',
        status: 'Cancelled',
        createdAt: todayStr(-5),
        rating: null
      }
    ],
    hotelBookings: [],
    hotels: [
      {
        id: 'HTL-1',
        name: 'Taj Falaknuma Palace',
        location: 'Hyderabad — Engine Bowli, Falaknuma',
        rating: 4.9,
        pricePerNight: 28500,
        description: 'Iconic 19th-century Nizam palace luxury hotel overlooking Hyderabad. Features grand marble staircases, heritage suites, fine Hyderabadi dining, and curated royal hospitality.',
        facilities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Fine Dining', 'Heritage Suites', 'Valet Parking', 'AC Rooms', '24/7 Concierge'],
        images: {
          exterior: '/hotels/taj-falaknuma.jpg',
          bedroom: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
          bathroom: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
          pool: '/hotels/taj-krishna-interior.jpg'
        }
      },
      {
        id: 'HTL-2',
        name: 'Novotel Visakhapatnam Varun Beach',
        location: 'Visakhapatnam — Beach Road, Near RTC Complex',
        rating: 4.6,
        pricePerNight: 6800,
        description: 'Famous sea-facing 5-star hotel on RK Beach Road in Visakhapatnam, minutes from Dwaraka Bus Station (RTC Complex). Offers ocean-view rooms, infinity pool, and multi-cuisine dining.',
        facilities: ['Free WiFi', 'Sea View Rooms', 'Infinity Pool', 'Breakfast Included', 'Fitness Center', 'Parking', 'AC Rooms', '24/7 Check-in'],
        images: {
          exterior: '/hotels/novotel-vizag-night.jpg',
          bedroom: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
          bathroom: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80',
          pool: '/hotels/novotel-vizag.jpg'
        }
      },
      {
        id: 'HTL-3',
        name: 'The Leela Palace Bengaluru',
        location: 'Bengaluru — Old Airport Road, Kodihalli',
        rating: 4.8,
        pricePerNight: 16500,
        description: 'Renowned palace-style 5-star landmark in Bengaluru inspired by the royal Mysore Palace. Lush gardens, lagoon pool, award-winning restaurants, and seamless connectivity across the city.',
        facilities: ['Free WiFi', 'Lagoon Pool', 'Spa', 'Breakfast Included', 'Valet Parking', 'EV Charging', 'Gym', 'AC Rooms'],
        images: {
          exterior: '/hotels/leela-bengaluru.jpg',
          bedroom: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
          bathroom: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80',
          pool: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80'
        }
      },
      {
        id: 'HTL-4',
        name: 'Taj Tirupati',
        location: 'Tirupati — Tanapalli Road, Near CBS',
        rating: 4.7,
        pricePerNight: 7200,
        description: 'Premium 5-star Taj hotel conveniently located near Tirupati Central Bus Station (CBS) and Alipiri. Popular with families and pilgrims seeking serene comfort and South Indian cuisine.',
        facilities: ['Free WiFi', 'Swimming Pool', 'Breakfast Included', 'Airport Shuttle', 'AC Rooms', 'Parking', '24/7 Check-in', 'Fitness Center'],
        images: {
          exterior: '/hotels/taj-tirupati.jpg',
          bedroom: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
          bathroom: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
          pool: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=900&q=80'
        }
      },
      {
        id: 'HTL-5',
        name: 'ITC Grand Chola',
        location: 'Chennai — Guindy, Mount Road',
        rating: 4.8,
        pricePerNight: 12900,
        description: 'Grand Chola-inspired luxury landmark hotel in Guindy, Chennai with easy access from Koyambedu and Chennai Airport. Known for palatial architecture, multiple pools, and acclaimed dining.',
        facilities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Fine Dining', 'Conference Hall', 'Valet Parking', 'Gym', 'AC Rooms'],
        images: {
          exterior: '/hotels/itc-grand-chola.jpg',
          bedroom: '/hotels/itc-grand-chola-2.jpg',
          bathroom: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80',
          pool: '/hotels/itc-grand-chola-ext.jpg'
        }
      },
      {
        id: 'HTL-6',
        name: 'Novotel Hyderabad Airport',
        location: 'Hyderabad — Shamshabad, Rajiv Gandhi Airport',
        rating: 4.6,
        pricePerNight: 7900,
        description: 'Modern 5-star transit hotel right at Shamshabad near Rajiv Gandhi International Airport and major southern highway bus stops. Features swimming pool, spa, fitness center, and 24-hour dining.',
        facilities: ['Free WiFi', 'Swimming Pool', 'Airport Shuttle', 'Spa', 'Fitness Center', 'AC Rooms', 'Parking', '24/7 Check-in'],
        images: {
          exterior: '/hotels/novotel-hyd-airport.jpg',
          bedroom: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
          bathroom: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80',
          pool: '/hotels/novotel-hyd-airport.jpg'
        }
      },
      {
        id: 'HTL-7',
        name: 'Dolphin Hotel Visakhapatnam',
        location: 'Visakhapatnam — Dabagardens, Near RTC Complex',
        rating: 4.4,
        pricePerNight: 4200,
        description: 'Iconic landmark hotel in central Visakhapatnam, minutes from Dwaraka Bus Station (RTC Complex). Beloved by business and family travelers for spacious rooms and classic coastal hospitality.',
        facilities: ['Free WiFi', 'Swimming Pool', 'Breakfast Included', 'Restaurant', 'AC Rooms', 'Parking', 'Conference Hall', '24/7 Check-in'],
        images: {
          exterior: '/hotels/dolphin-vizag.jpg',
          bedroom: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
          bathroom: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
          pool: '/hotels/novotel-vizag.jpg'
        }
      }
    ],
    restaurants: [
      {
        id: 'RST-1',
        name: 'Dakshin Spice Pavilion',
        location: 'Hyderabad — Lakdikapul',
        rating: 4.7,
        openTime: '07:00',
        closeTime: '23:00',
        acType: 'AC & Non-AC',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        description: 'Authentic South Indian and Hyderabadi delicacies served fast for travelers near major boarding hubs.',
        items: [
          { name: 'Hyderabadi Dum Biryani', price: 290 },
          { name: 'Ghee Roast Masala Dosa', price: 140 },
          { name: 'Andhra Meals Thali', price: 220 },
          { name: 'Filter Coffee', price: 55 }
        ]
      },
      {
        id: 'RST-2',
        name: 'Coastal Curry House',
        location: 'Vijayawada — Pandit Nehru Road',
        rating: 4.5,
        openTime: '08:00',
        closeTime: '22:30',
        acType: 'AC',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        description: 'Family-friendly air-conditioned diner famous for spicy coastal specials and quick takeaway travel boxes.',
        items: [
          { name: 'Pesarattu Upma', price: 120 },
          { name: 'Rayalaseema Chicken Fry', price: 320 },
          { name: 'Paneer Butter Masala & Naan', price: 260 },
          { name: 'Rose Milk', price: 70 }
        ]
      },
      {
        id: 'RST-3',
        name: 'Highway Brew & Bites',
        location: 'Bengaluru — Hebbal Flyover',
        rating: 4.6,
        openTime: '06:00',
        closeTime: '00:00',
        acType: 'Non-AC',
        image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
        description: 'Open-air café and diner ideal for night-bus passengers looking for warm snacks, fresh juices, and hot beverages.',
        items: [
          { name: 'Club Veg Sandwich', price: 160 },
          { name: 'Bun Maska & Irani Chai', price: 95 },
          { name: 'Classic Veg Fried Rice', price: 210 },
          { name: 'Cold Coffee', price: 110 }
        ]
      }
    ],
    offers: [
      {
        id: 'OFR-1',
        agency: 'APSRTC',
        from: 'Hyderabad',
        to: 'Vijayawada',
        discount: 10,
        code: 'APSRTC10',
        validUntil: todayStr(45),
        terms: 'Valid on AC and Non-AC bookings above ₹400. One use per booking.',
        active: true
      },
      {
        id: 'OFR-2',
        agency: 'Kaveri Travels',
        from: 'Hyderabad',
        to: 'Bengaluru',
        discount: 15,
        code: 'KAVERI15',
        validUntil: todayStr(30),
        terms: 'Applicable on overnight Volvo Sleeper coaches. Cannot be combined with other offers.',
        active: true
      },
      {
        id: 'OFR-3',
        agency: 'All Operators',
        from: 'Any City',
        to: 'Any City',
        discount: 20,
        code: 'BUSGO20',
        validUntil: todayStr(60),
        terms: 'Special festival discount across all BusGo routes. Max discount ₹500.',
        active: true
      }
    ],
    ads: [
      {
        id: 'AD-1',
        title: 'Monsoon Mega Sale — Flat 20% Off!',
        description: 'Book overnight Volvo & Sleeper buses with coupon BUSGO20 and get instant savings + free cancellation window.',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        active: true
      },
      {
        id: 'AD-2',
        title: 'Stay Near Your Boarding Point',
        description: 'Bundle your bus journey with top-rated partner hotels starting at just ₹2,250 per night.',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        active: false
      }
    ],
    carouselSlides: [
      {
        id: 'SLD-1',
        badge: 'LIVE TRACKING ENABLED (DEMO)',
        title: 'Book Your Bus Journey',
        highlight: 'with Live Tracking!',
        subtitle: 'Safe • Comfortable • Affordable',
        ctaText: 'Search Buses',
        ctaRoute: '/search',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80',
        active: true
      },
      {
        id: 'SLD-2',
        badge: 'MEGA DISCOUNT OFFER',
        title: 'Flat 20% Off Overnight',
        highlight: 'Volvo & Sleeper Coaches',
        subtitle: 'Use coupon BUSGO20 at checkout • Limited period offer',
        ctaText: 'Claim Discount',
        ctaRoute: '/offers',
        image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1600&q=80',
        active: true
      },
      {
        id: 'SLD-3',
        badge: 'LUXURY INTERIORS & STAYS',
        title: 'Travel Relaxed With',
        highlight: 'Premium Berths & Hotels',
        subtitle: 'Realistic seat selection • Nearby hotels & highway dining',
        ctaText: 'Explore Hotels',
        ctaRoute: '/hotels',
        image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=1600&q=80',
        active: true
      }
    ],
    feedback: [
      { id: 'FB-1', user: 'Arjun Reddy', category: 'Bus Rating', target: 'Garuda Sleeper Luxe', rating: 5, message: 'Spotless berths, on-time arrival, and smooth driving throughout the night!', date: todayStr(-5), status: 'Reviewed' },
      { id: 'FB-2', user: 'Priya Nair', category: 'Hotel Rating', target: 'Grand Horizon Residency', rating: 5, message: 'Clean rooms and super close to MGBS bus terminal.', date: todayStr(-3), status: 'Open' },
      { id: 'FB-3', user: 'Karthik Sharma', category: 'Restaurant Rating', target: 'Dakshin Spice Pavilion', rating: 4, message: 'Delicious biryani and fast service before my bus departure.', date: todayStr(-2), status: 'Open' },
      { id: 'FB-4', user: 'Sneha Patel', category: 'Complaint', target: 'Coastal Breeze Express', rating: 3, message: 'Charging port on seat 4B was loose. Please check during maintenance.', date: todayStr(-1), status: 'Open' }
    ],
    notifications: [
      { id: 'N-1', title: 'Welcome to BusGo!', text: 'Use coupon BUSGO20 for flat 20% off on your next bus journey.', time: 'Just now', read: false },
      { id: 'N-2', title: 'Simulated Live Tracking', text: 'Track your upcoming buses with animated route progress right from My Bookings.', time: '1h ago', read: false }
    ],
    activities: [
      { id: 'ACT-1', text: 'New booking BG-87105 by Priya Nair (₹2,174)', time: 'Today' },
      { id: 'ACT-2', text: 'Karthik Sharma registered a new account', time: '2 days ago' },
      { id: 'ACT-3', text: 'Offer BUSGO20 activated for all operators', time: '3 days ago' }
    ]
  };
}

// =====================================================================
// 2B. COMPREHENSIVE CITY BOARDING / DROPPING POINTS
// =====================================================================
const CITY_BOARDING_POINTS = {
  Hyderabad: [
    'MGBS Bus Stand', 'LB Nagar', 'Uppal Ring Road', 'Ameerpet', 'Lakdikapul',
    'Shamshabad', 'Kukatpally', 'SR Nagar', 'Koti', 'Dilsukhnagar',
    'Aramghar', 'JBS (Jubilee Bus Station)', 'Miyapur', 'KPHB Colony', 'Hitec City',
    'Madhapur', 'Gachibowli', 'Kondapur', 'Mehdipatnam', 'Panjagutta',
    'Secunderabad Railway Station', 'Paradise', 'Bowenpally', 'Kompally', 'Medchal',
    'Nagole', 'Vanasthalipuram', 'Patancheru'
  ],
  Vijayawada: [
    'Pandit Nehru Bus Station', 'Benz Circle', 'Gannavaram', 'PNBS', 'Auto Nagar',
    'Ramavarappadu Ring', 'Kanaka Durga Temple', 'Governorpet', 'Suryaraopet',
    'Vijayawada Railway Station', 'Eluru Road', 'Gollapudi', 'Ibrahimpatnam',
    'Kankipadu', 'Poranki', 'Mangalagiri'
  ],
  Bengaluru: [
    'Majestic', 'Hebbal', 'Electronic City', 'Silk Board', 'Madiwala',
    'Koramangala', 'Indiranagar', 'Marathahalli', 'Whitefield', 'KR Puram',
    'Yeshwanthpur', 'Jayanagar', 'BTM Layout', 'HSR Layout', 'Bommanahalli',
    'Kalasipalyam', 'Shanthinagar Bus Stand', 'Anand Rao Circle', 'Mekhri Circle',
    'Yelahanka', 'Tin Factory', 'Banashankari', 'Kengeri', 'Hosur Road Toll'
  ],
  Chennai: [
    'Koyambedu', 'Guindy', 'T. Nagar', 'Red Hills', 'Adyar',
    'CMBT Bus Terminus', 'Kilambakkam (KCBT)', 'Tambaram', 'Perungalathur', 'Sholinganallur',
    'Velachery', 'Saidapet', 'Ashok Nagar', 'Vadapalani', 'Anna Nagar',
    'Egmore', 'Chennai Central', 'Poonamallee', 'Madhavaram', 'Pallavaram'
  ],
  Visakhapatnam: [
    'RTC Complex', 'Gajuwaka', 'NAD Junction', 'Dwaraka Nagar', 'Maddilapalem',
    'Siripuram', 'Gurudwara Junction', 'Akkayyapalem', 'Gopalapatnam', 'Pendurthi',
    'Anakapalle', 'Scindia', 'Kurmannapalem', 'MVP Colony', 'Sheela Nagar'
  ],
  Tirupati: [
    'Tirupati Bus Stand', 'Alipiri', 'Renigunta', 'RTC Central Bus Stand',
    'Tirupati Railway Station', 'Balaji Colony', 'Leela Mahal Circle', 'Kapila Theertham',
    'MR Palli', 'Karakambadi', 'Tiruchanur', 'Chandragiri'
  ],
  Kurnool: [
    'Kurnool Bus Stand', 'Bellary Chowrasta', 'C Camp', 'Rajvihar Centre',
    'Nandikotkur Road', 'Kurnool Railway Station', 'Birla Compound', 'Kondareddy Fort',
    'Pedda Tekur', 'Kallur'
  ],
  Rajahmundry: [
    'Rajahmundry RTC Complex', 'Kotipalli Bus Stand', 'Gokavaram Bus Stand', 'Morampudi Junction',
    'Danavaipeta', 'Pushkar Ghat', 'Rajahmundry Railway Station', 'Diwancheruvu',
    'Dowleswaram', 'Lalacheruvu'
  ],
  Nellore: [
    'Nellore RTC Bus Stand', 'Atmakur Bus Stand', 'Muthukur Road', 'Nellore Railway Station',
    'VRC Centre', 'Mini Bypass', 'Pogathota', 'Narayana Medical College',
    'Vedayapalem', 'Kovur'
  ],
  Suryapet: [
    'Suryapet Bus Stand', 'Hi-Tech Bus Stand', 'Khammam Cross Road', 'Old Bus Stand',
    'Suryapet Bypass', 'Kudakuda'
  ],
  Kodad: [
    'Kodad Bus Stand', 'Kodad Bypass', 'Naya Nagar', 'Gandhi Chowk',
    'NH-65 Toll Gate', 'Cross Road'
  ],
  Nandigama: [
    'Nandigama Bus Stand', 'Nandigama Bypass', 'Gandhi Centre', 'NH-65 Junction',
    'Kanchikacherla Cross', 'Ambedkar Circle'
  ],
  Mahbubnagar: [
    'Mahbubnagar Bus Stand', 'Clock Tower', 'Mettugadda', 'Yenugonda',
    'Jadcherla Cross', 'Bypass Circle'
  ],
  Anantapur: [
    'Anantapur Bus Stand', 'Clock Tower', 'Sapthagiri Circle', 'Ramachandra Nagar',
    'Georgepet', 'Rudrampeta Bypass', 'RDT Stadium Road'
  ],
  Hosur: [
    'Hosur Bus Stand', 'Sipcot', 'Bagalur Road', 'Zuzuvadi Checkpost',
    'Mathigiri', 'Shoolagiri Cross', 'Attibele Border'
  ],
  Krishnagiri: [
    'Krishnagiri New Bus Stand', 'Old Bus Stand', 'Toll Plaza', 'Rayakottai Road',
    'Kaveripattinam Cross', 'Londonpet'
  ],
  Vellore: [
    'Vellore New Bus Stand', 'Old Bus Stand', 'Green Circle', 'CMC Hospital',
    'Katpadi Railway Station', 'Sathuvachari', 'Bagayam'
  ],
  Eluru: [
    'Eluru Old Bus Stand', 'New Bus Stand', 'Fire Station Centre', 'Powerpet',
    'Eluru Bypass', 'Ashram Hospital', 'Satrampadu'
  ],
  Tuni: [
    'Tuni Bus Stand', 'Tuni Railway Station', 'Payakaraopeta Cross', 'NH-16 Bypass',
    'Gollapalem', 'Main Road'
  ],
  Nalgonda: [
    'Nalgonda Bus Stand', 'Clock Tower', 'Devarakonda Road', 'Narketpally Cross',
    'Panagal Bypass', 'Ramagiri'
  ],
  Ongole: [
    'Ongole RTC Bus Stand', 'Addanki Bus Stand', 'Trunk Road', 'Kurnool Road Flyover',
    'Ongole Railway Station', 'Mangamuru Donka', 'NH-16 Bypass'
  ],
  Nandyal: [
    'Nandyal Bus Stand', 'Sanjeeva Nagar', 'Padmavathi Nagar', 'Nandyal Railway Station',
    'Atmakur Cross', 'Bypass Road'
  ],
  Kadapa: [
    'Kadapa RTC Bus Stand', 'Seven Roads Circle', 'Kotireddy Circle', 'Kadapa Railway Station',
    'Apsara Circle', 'Yerramukkapalli', 'Bypass Junction'
  ]
};

// Merge all 32 AP cities, Sheet 1 terminals, and Sheet 3 local stops from APSRTC_DATA
if (typeof window !== 'undefined' && window.APSRTC_DATA) {
  (window.APSRTC_DATA.cities || []).forEach(c => {
    const existing = CITY_BOARDING_POINTS[c.name] || [];
    const sheetStops = window.APSRTC_DATA.localStops?.[c.name]?.stops || [];
    const out = [];
    const seen = new Set();
    [c.terminal, ...sheetStops, ...existing].forEach(pt => {
      const clean = String(pt || '').trim();
      if (!clean) return;
      const norm = clean.toLowerCase();
      if (!seen.has(norm)) { seen.add(norm); out.push(clean); }
    });
    CITY_BOARDING_POINTS[c.name] = out;
  });
}

function getCityBusFareRange(city) {
  if (typeof window === 'undefined' || !window.APSRTC_DATA) return '';
  const map = window.APSRTC_DATA.localStops || {};
  const key = Object.keys(map).find(k => k.toLowerCase() === String(city || '').trim().toLowerCase());
  return key ? map[key].cityFare : '';
}

function getDriverForBus(bus) {
  if (!bus) return null;
  const drivers = (store.getState().drivers || []);
  const byId = drivers.find(d => d.busId === bus.id);
  if (byId) return byId;
  const nameLow = String(bus.name || '').toLowerCase();
  const typeLow = String(bus.busType || '').toLowerCase();
  const byService = drivers.find(d => {
    const st = String(d.serviceType || '').toLowerCase();
    return st && (nameLow === st || nameLow.includes(st) || typeLow.includes(st));
  });
  if (byService) return byService;
  return drivers.find(d => /express/i.test(d.serviceType || '') && /express/i.test(nameLow)) || null;
}

function findBusAnywhere(busId) {
  const st = store.getState();
  const direct = st.buses.find(b => b.id === busId);
  if (direct) return direct;
  if (typeof window !== 'undefined' && window.APSRTC_DATA) {
    return window.APSRTC_DATA.findBusById(busId, st.buses, mergeCityPoints);
  }
  return null;
}

function getCityPoints(city) {
  if (!city) return [];
  const key = Object.keys(CITY_BOARDING_POINTS).find(k => k.toLowerCase() === String(city).trim().toLowerCase());
  return key ? [...CITY_BOARDING_POINTS[key]] : [city + ' Bus Stand', city + ' Railway Station', city + ' Bypass'];
}

function mergeCityPoints(existing, city) {
  const out = [];
  const seen = new Set();
  [...(existing || []), ...getCityPoints(city)].forEach(pt => {
    const clean = String(pt || '').trim();
    if (!clean) return;
    const norm = clean.toLowerCase();
    if (!seen.has(norm)) { seen.add(norm); out.push(clean); }
  });
  return out;
}

function enrichBusPoints(bus) {
  if (!bus) return bus;
  return {
    ...bus,
    boardingPoints: mergeCityPoints(bus.boardingPoints, bus.from),
    droppingPoints: mergeCityPoints(bus.droppingPoints, bus.to)
  };
}

function formatPointsSummary(points, maxShow = 4) {
  const list = points || [];
  if (list.length <= maxShow) return list.join(' • ');
  return `${list.slice(0, maxShow).join(' • ')} (+${list.length - maxShow} more)`;
}

// =====================================================================
// 3. CENTRALIZED REACTIVE DATA SERVICE (BehaviorSubject + LocalStorage)
// =====================================================================
class BusGoStore {
  constructor() {
    this.listeners = [];
    this.state = this.load();
    // Cross-tab real-time synchronization
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          this.state = JSON.parse(e.newValue);
          this.emit();
        } catch (_) {}
      }
    });
  }

  load() {
    if (window.__DB) {
      const merged = { ...window.__DB, currentUser: null, adminLoggedIn: false, ...JSON.parse(localStorage.getItem('busgo_session') || '{}') };
      if (Array.isArray(merged.buses)) merged.buses = merged.buses.map(enrichBusPoints);
      return merged;
    }
    try {
      const raw = null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.buses) && Array.isArray(parsed.bookings)) {
          if (!Array.isArray(parsed.carouselSlides) || parsed.carouselSlides.length === 0) {
            parsed.carouselSlides = buildInitialState().carouselSlides;
          }
          parsed.buses = parsed.buses.map(enrichBusPoints);
          return parsed;
        }
      }
    } catch (_) {}
    const init = buildInitialState();
    init.buses = init.buses.map(enrichBusPoints);
    this.saveRaw(init);
    return init;
  }

  saveRaw(data) {
    try {
      window.__save(data);
      return true;
    } catch (err) {
      if (typeof toast === 'function') toast('Storage full! Try removing large images or compressing smaller photos.', 'error');
      return false;
    }
  }

  getState() { return this.state; }

  subscribe(fn) {
    this.listeners.push(fn);
    return () => { this.listeners = this.listeners.filter(l => l !== fn); };
  }

  emit() {
    this.listeners.forEach(fn => fn(this.state));
  }

  update(mutator, skipRender = false) {
    for (const m of ['logActivity', 'pushNotification']) Object.defineProperty(this.state, m, { value: this[m].bind(this), configurable: true });
    mutator(this.state);
    this.saveRaw(this.state);
    if (!skipRender) this.emit();
  }

  logActivity(text) {
    this.state.activities.unshift({ id: 'ACT-' + Date.now(), text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
    if (this.state.activities.length > 25) this.state.activities.pop();
  }

  pushNotification(title, text) {
    this.state.notifications.unshift({ id: 'N-' + Date.now(), title, text, time: 'Just now', read: false });
    if (this.state.notifications.length > 20) this.state.notifications.pop();
  }

  resetDemoData() {
    this.state = buildInitialState();
    this.saveRaw(this.state);
    this.emit();
  }
}

const store = new BusGoStore();

// Helper getters
const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const fmtINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
const uid = (p) => `${p}-${Math.floor(1000 + Math.random() * 9000)}${Date.now().toString().slice(-3)}`;

// UI transient state (not persisted)
const ui = {
  searchQuery: { from: 'Hyderabad', to: 'Vijayawada', date: todayStr(1) },
  filters: {
    exp: [],
    tags: [],
    minPrice: 200,
    maxPrice: 4000,
    depSlots: [],
    operators: [],
    partnerOpen: false,
    sort: 'rating'
  },
  seatState: { busId: null, deck: 'lower', selectedSeats: [], priceFilter: 'all', couponInput: '', appliedCoupon: null, passengers: {} },
  bookingTab: 'Upcoming',
  feedbackTab: 'All',
  hotelGalleryKey: 'exterior',
  tracking: { busId: null, progress: 42, playing: true, speed: 68, timer: null },
  navOpen: false,
  profileDropOpen: false,
  notifDropOpen: false,
  adminSidebarOpen: false,
  faqOpen: 0,
  adminSearch: '',
  selectedBusForPassengers: 'ALL',
  heroIdx: 0,
  heroTimer: null,
  tickerIdx: 0,
  tickerPlaying: true,
  tickerTimer: null,
  busDetailImgIdx: 0,
  // Draft upload buffers for Admin modals (file upload instead of URLs)
  busGalleryDraft: [],
  hotelImagesDraft: {},
  restaurantImageDraft: '',
  adImageDraft: '',
  slideImageDraft: ''
};

// Compress uploaded image files to compact JPEG Data-URLs for LocalStorage persistence
function compressImageFile(file, maxW = 1100, quality = 0.72) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) return reject(new Error('Please select a valid image file.'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode image.'));
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function getBusGallery(bus) {
  if (Array.isArray(bus.gallery) && bus.gallery.length > 0) return bus.gallery;
  return [{ label: 'Exterior / Cover', src: bus.image || fallbackSvg(bus.name) }];
}

// Smart location matching (handles abbreviations & small typos like "vijayada" or "hyd")
function normalizeCityToken(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return '';
  if (/^(hyd|hub|hyder|hyderabad|secunderabad)/.test(s)) return 'hyderabad';
  if (/^(vja|vij|vijayada|vijayawada|bezawada)/.test(s)) return 'vijayawada';
  if (/^(blr|bang|beng|bangalore|bengaluru)/.test(s)) return 'bengaluru';
  if (/^(chn|mad|chennai|madras)/.test(s)) return 'chennai';
  if (/^(viz|vskp|visakhapatnam|vishakhapatnam)/.test(s)) return 'visakhapatnam';
  if (/^(tpt|tirup|tirupati|tirumala)/.test(s)) return 'tirupati';
  return s;
}
function matchLocationText(targetText, queryCity) {
  const q = normalizeCityToken(queryCity);
  if (!q) return false;
  const t = String(targetText || '').toLowerCase();
  if (t.includes(q)) return true;
  if (q.length >= 4 && t.includes(q.slice(0, 4))) return true;
  return t.split(/[\s,—-]+/).some(w => {
    const wn = normalizeCityToken(w);
    return wn && (wn === q || (q.length >= 4 && wn.startsWith(q.slice(0, 4))));
  });
}
function filterByRouteLocations(items, cities, field = 'location') {
  const cleanCities = (cities || []).map(c => resolveCityForLocation(c)).filter(Boolean);
  if (!cleanCities.length) return { matches: items, filtered: false, cities: [] };
  const matches = items.filter(it => cleanCities.some(c => matchLocationText(it[field], c)));
  return { matches, filtered: true, cities: cleanCities };
}
function formatOffsetTime(baseTime, addMins) {
  if (!baseTime || !baseTime.includes(':')) return baseTime || '';
  const [h, m] = baseTime.split(':').map(Number);
  const total = ((h * 60 + m + addMins) % 1440 + 1440) % 1440;
  const hh = Math.floor(total / 60);
  const mm = String(total % 60).padStart(2, '0');
  const ampm = hh >= 12 ? 'PM' : 'AM';
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${String(h12).padStart(2, '0')}:${mm} ${ampm}`;
}
function fmt12Hr(t) { return formatOffsetTime(t, 0); }

function renderNearbyHotelCard(h) {
  return `
  <div class="card card-hover flex-col" style="cursor:pointer;" onclick="navigate('/hotel/${h.id}')">
    <div class="card-img-wrap">
      <img src="${esc(h.images.exterior)}" alt="${esc(h.name)}" onerror="imgErr(this,'${esc(h.name)}')" />
      <div class="img-overlay-top">
        <span class="badge badge-navy">${ICONS.hotel} Stay</span>
        <span class="rating-pill">${ICONS.star} ${h.rating}</span>
      </div>
    </div>
    <div class="card-body flex-col" style="flex:1;justify-content:space-between;">
      <div>
        <h3 class="font-bold text-lg text-navy">${esc(h.name)}</h3>
        <p class="text-sm text-muted flex items-center gap-1 mt-1">${ICONS.mapPin} ${esc(h.location)}</p>
        <div class="flex flex-wrap gap-1 mt-3">
          ${(h.facilities || []).slice(0,3).map(f => `<span class="badge badge-gray">${esc(f)}</span>`).join('')}
        </div>
      </div>
      <div class="flex justify-between items-center mt-4 pt-3" style="border-top:1px solid var(--border);padding-top:12px;">
        <div>
          <span class="font-extrabold text-xl text-navy">${fmtINR(h.pricePerNight)}</span>
          <span class="text-xs text-muted">/ night</span>
        </div>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();navigate('/hotel/${h.id}')">View Details</button>
      </div>
    </div>
  </div>`;
}

function renderNearbyRestaurantCard(r) {
  return `
  <div class="card card-hover flex-col" style="cursor:pointer;" onclick="navigate('/restaurant/${r.id}')">
    <div class="card-img-wrap">
      <img src="${esc(r.image)}" alt="${esc(r.name)}" onerror="imgErr(this,'${esc(r.name)}')" />
      <div class="img-overlay-top">
        <span class="badge ${r.acType.includes('AC')?'badge-blue':'badge-orange'}">${esc(r.acType)}</span>
        <span class="rating-pill">${ICONS.star} ${r.rating}</span>
      </div>
    </div>
    <div class="card-body flex-col" style="flex:1;justify-content:space-between;">
      <div>
        <h3 class="font-bold text-lg text-navy">${esc(r.name)}</h3>
        <p class="text-sm text-muted flex items-center gap-1 mt-1">${ICONS.mapPin} ${esc(r.location)}</p>
        <p class="text-xs text-muted flex items-center gap-1 mt-1">${ICONS.clock} ${esc(r.openTime)} – ${esc(r.closeTime)}</p>
        <div class="mt-3" style="background:var(--navy-50);padding:9px 11px;border-radius:8px;">
          <div class="text-xs font-bold text-navy mb-1">Special Items:</div>
          ${(r.items || []).slice(0,2).map(it => `<div class="flex justify-between text-xs"><span>${esc(it.name)}</span><strong class="text-navy">${fmtINR(it.price)}</strong></div>`).join('')}
        </div>
      </div>
      <button class="btn btn-outline btn-sm w-full mt-4" onclick="event.stopPropagation();navigate('/restaurant/${r.id}')">View Details &amp; Menu</button>
    </div>
  </div>`;
}

function getTickerItems() {
  const st = store.getState();
  const items = [];
  st.offers.filter(o => o.active).forEach(o => {
    items.push({
      tag: o.agency === 'All Operators' ? 'MEGA SALE' : 'SPECIAL OFFER',
      text: `Flat ${o.discount}% Off on ${o.agency} (${o.from} → ${o.to}) — Code ${o.code}`,
      cta: 'Claim Offer',
      action: () => useOfferNow(o.code, o.from, o.to)
    });
  });
  st.ads.filter(a => a.active).forEach(a => {
    items.push({
      tag: 'PROMO',
      text: `${a.title} — ${a.description}`,
      cta: 'View Offers',
      action: () => navigate('/offers')
    });
  });
  if (!items.length) {
    items.push({ tag: 'BUSGO', text: 'Book your bus journey with realistic seat selection & instant e-tickets!', cta: 'Search Buses', action: () => navigate('/search') });
  }
  return items;
}

function ensureHomeCarouselsRunning() {
  if (!ui.heroTimer) {
    ui.heroTimer = setInterval(() => {
      if (parseRoute().name !== 'home') return;
      const slides = store.getState().carouselSlides.filter(s => s.active);
      if (slides.length <= 1) return;
      ui.heroIdx = (ui.heroIdx + 1) % slides.length;
      updateHeroCarouselDom();
    }, 4200);
  }
  if (!ui.tickerTimer) {
    ui.tickerTimer = setInterval(() => {
      if (parseRoute().name !== 'home' || !ui.tickerPlaying) return;
      const items = getTickerItems();
      if (items.length <= 1) return;
      ui.tickerIdx = (ui.tickerIdx + 1) % items.length;
      updateTickerDom();
    }, 3600);
  }
}

function updateHeroCarouselDom() {
  const track = document.getElementById('heroTrack');
  if (track) track.style.transform = `translateX(-${ui.heroIdx * 100}%)`;
  document.querySelectorAll('#heroBars .carousel-bar').forEach((el, i) => el.classList.toggle('active', i === ui.heroIdx));
}
function heroGo(idx) {
  const slides = store.getState().carouselSlides.filter(s => s.active);
  if (!slides.length) return;
  ui.heroIdx = (idx + slides.length) % slides.length;
  updateHeroCarouselDom();
}
function updateTickerDom() {
  const items = getTickerItems();
  const safeIdx = ui.tickerIdx % items.length;
  const it = items[safeIdx];
  const tag = document.getElementById('tickerTag');
  const msg = document.getElementById('tickerMsg');
  const btn = document.getElementById('tickerBtn');
  if (tag) tag.textContent = '⚡ ' + it.tag;
  if (msg) msg.textContent = it.text;
  if (btn) btn.textContent = it.cta;
  document.querySelectorAll('#tickerDots .ticker-dot').forEach((el, i) => el.classList.toggle('active', i === safeIdx));
}
function tickerGo(idx) {
  const items = getTickerItems();
  if (!items.length) return;
  ui.tickerIdx = (idx + items.length) % items.length;
  updateTickerDom();
}
function tickerClaim() {
  const items = getTickerItems();
  const it = items[ui.tickerIdx % items.length];
  if (it && it.action) it.action();
}
function toggleTickerPlay() {
  ui.tickerPlaying = !ui.tickerPlaying;
  const btn = document.getElementById('tickerPauseBtn');
  if (btn) btn.textContent = ui.tickerPlaying ? '⏸' : '▶';
}

// =====================================================================
// 4. TOASTS, MODALS, LOADING BAR & ROUTER
// =====================================================================
function toast(message, type = 'success') {
  const wrap = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `<span>${type === 'error' ? '⚠️' : type === 'info' ? 'ℹ️' : '✅'}</span><span>${esc(message)}</span>`;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(30px)'; el.style.transition = '.25s'; setTimeout(() => el.remove(), 260); }, 3200);
}

function pulseLoader() {
  const bar = document.getElementById('loadingBar');
  if (!bar) return;
  bar.style.width = '65%';
  setTimeout(() => { bar.style.width = '100%'; setTimeout(() => { bar.style.width = '0%'; }, 180); }, 140);
}

function openModal(title, bodyHtml, footerHtml = '', sizeClass = '') {
  const root = document.getElementById('modalRoot');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="if(event.target===this) closeModal()">
      <div class="modal ${sizeClass}">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close" onclick="closeModal()" aria-label="Close">&times;</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    </div>`;
}

function closeModal() {
  document.getElementById('modalRoot').innerHTML = '';
}

function confirmDialog(title, message, onConfirm, confirmText = 'Confirm Delete', danger = true) {
  window.__pendingConfirm = onConfirm;
  openModal(
    title,
    `<p style="color:var(--text-muted);font-size:14.5px;">${message}</p>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancel</button>
     <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" onclick="const fn=window.__pendingConfirm; closeModal(); if(fn) fn();">${esc(confirmText)}</button>`,
    'modal-sm'
  );
}

// Hash Router (mirrors Angular Router)
function navigate(path) {
  ui.navOpen = false;
  ui.profileDropOpen = false;
  ui.notifDropOpen = false;
  ui.adminSidebarOpen = false;
  pulseLoader();
  if (location.hash === '#' + path) render();
  else location.hash = '#' + path;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function parseRoute() {
  const raw = (location.hash || '#/home').replace(/^#/, '');
  const [pathPart] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  if (parts.length === 0) return { name: 'home', params: {} };
  if (parts[0] === 'admin') return { name: 'admin', section: parts[1] || 'dashboard' };
  return { name: parts[0], id: parts[1] || null };
}

window.addEventListener('hashchange', () => { closeModal(); render(); });
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-actions')) {
    if (ui.profileDropOpen || ui.notifDropOpen) {
      ui.profileDropOpen = false;
      ui.notifDropOpen = false;
      render();
    }
  }
});

// =====================================================================
// 5. SEAT LAYOUT GENERATOR (Seater / Sleeper / Seater + Sleeper)
// =====================================================================
function getBusSeatConfig(bus) {
  const booked = new Set(bus.bookedSeats || []);
  const ladies = new Set(bus.ladiesSeats || []);
  const male = new Set(bus.maleSeats || []);
  const femaleBooked = new Set(bus.femaleBookedSeats || []);
  const bookedGenderMap = {};
  const allBookings = (typeof store !== 'undefined' && store.getState()?.bookings) || [];
  allBookings.forEach(b => {
    if (b.busId !== bus.id || b.status === 'Cancelled') return;
    (b.passengers || []).forEach(p => {
      if (p && p.seat && p.gender) bookedGenderMap[p.seat] = p.gender;
      if (p && p.seat && p.gender === 'Female') femaleBooked.add(p.seat);
    });
  });
  booked.forEach(id => {
    if (!bookedGenderMap[id] && ladies.has(id)) femaleBooked.add(id);
  });

  const makeSeatStatus = (id) => {
    if (booked.has(id)) return femaleBooked.has(id) ? 'femaleBooked' : 'booked';
    if (ladies.has(id)) return 'ladies';
    if (male.has(id)) return 'male';
    return 'available';
  };

  const cfg = { layoutType: bus.layoutType, lower: [], upper: [], seatMap: {} };

  if (bus.layoutType === 'Seater') {
    // Matches reference layout: row 1 (1 left | gap | 2 right), rows 2-9 (2 | aisle | 2), row 10 (5 across)
    for (let r = 1; r <= 9; r++) {
      const cols = r === 1 ? ['A', null, 'C', 'D'] : ['A', 'B', 'C', 'D'];
      const row = cols.map((c) => {
        if (!c) return null;
        const id = `${r}${c}`;
        const pos = (c === 'A' || c === 'D') ? 'Window' : 'Aisle';
        const seat = {
          id, deck: 'lower', kind: 'seater', pos,
          label: `Seater (${pos})`,
          price: bus.price,
          status: makeSeatStatus(id)
        };
        cfg.seatMap[id] = seat;
        return seat;
      });
      cfg.lower.push(row);
    }
    // Back row: 5 seats across spanning the aisle
    const backRow = ['A', 'B', 'M', 'C', 'D'].map(c => {
      const id = `10${c}`;
      const pos = (c === 'A' || c === 'D') ? 'Window' : (c === 'M' ? 'Middle' : 'Aisle');
      const seat = {
        id, deck: 'lower', kind: 'seater', pos,
        label: `Seater (${pos})`,
        price: bus.price,
        status: makeSeatStatus(id)
      };
      cfg.seatMap[id] = seat;
      return seat;
    });
    cfg.lower.push(backRow);
  } else if (bus.layoutType === 'Sleeper') {
    const price = bus.sleeperPrice || bus.price;
    ['lower', 'upper'].forEach(deck => {
      const prefix = deck === 'lower' ? 'L' : 'U';
      let num = 1;
      for (let r = 1; r <= 5; r++) {
        const s1 = {
          id: `${prefix}${num++}`, deck, kind: 'sleeper', pos: 'Single Sleeper',
          label: `${deck === 'lower' ? 'Lower' : 'Upper'} Single Sleeper`,
          price,
          status: 'available'
        };
        const d1 = {
          id: `${prefix}${num++}`, deck, kind: 'sleeper', pos: 'Double Sleeper (W)',
          label: `${deck === 'lower' ? 'Lower' : 'Upper'} Double Sleeper`,
          price,
          status: 'available'
        };
        const d2 = {
          id: `${prefix}${num++}`, deck, kind: 'sleeper', pos: 'Double Sleeper (A)',
          label: `${deck === 'lower' ? 'Lower' : 'Upper'} Double Sleeper`,
          price,
          status: 'available'
        };
        [s1, d1, d2].forEach(s => {
          s.status = makeSeatStatus(s.id);
          cfg.seatMap[s.id] = s;
        });
        cfg[deck].push({ single: s1, double: [d1, d2] });
      }
    });
  } else {
    // Seater + Sleeper (matches reference):
    // Lower deck: Left column = 5 vertical sleeper berths; Right side = 2 columns x 11 rows of seaters
    // Upper deck: 5 rows of 1 + 2 vertical sleeper berths
    const seaterPrice = bus.price;
    const sleeperPrice = bus.sleeperPrice || Math.round(bus.price * 1.18);
    const lowerBerths = [];
    for (let i = 1; i <= 5; i++) {
      const id = `LS${i}`;
      const berth = {
        id, deck: 'lower', kind: 'sleeper', pos: 'Lower Single Berth',
        label: 'Lower Single Sleeper',
        price: sleeperPrice,
        status: makeSeatStatus(id)
      };
      cfg.seatMap[id] = berth;
      lowerBerths.push(berth);
    }
    const lowerSeaterRows = [];
    let sNum = 1;
    for (let r = 1; r <= 11; r++) {
      const pair = [0, 1].map(idx => {
        const id = `S${sNum++}`;
        const pos = idx === 1 ? 'Window' : 'Aisle';
        const seat = {
          id, deck: 'lower', kind: 'seater', pos,
          label: `Lower Seater (${pos})`,
          price: seaterPrice,
          status: makeSeatStatus(id)
        };
        cfg.seatMap[id] = seat;
        return seat;
      });
      lowerSeaterRows.push(pair);
    }
    cfg.lower = { berths: lowerBerths, seaterRows: lowerSeaterRows };

    let uNum = 1;
    for (let r = 1; r <= 5; r++) {
      const s1 = { id: `U${uNum++}`, deck: 'upper', kind: 'sleeper', pos: 'Upper Single Berth', label: 'Upper Single Sleeper', price: sleeperPrice };
      const d1 = { id: `U${uNum++}`, deck: 'upper', kind: 'sleeper', pos: 'Upper Double Berth (A)', label: 'Upper Double Sleeper', price: sleeperPrice };
      const d2 = { id: `U${uNum++}`, deck: 'upper', kind: 'sleeper', pos: 'Upper Double Berth (W)', label: 'Upper Double Sleeper', price: sleeperPrice };
      [s1, d1, d2].forEach(s => {
        s.status = makeSeatStatus(s.id);
        cfg.seatMap[s.id] = s;
      });
      cfg.upper.push({ single: s1, double: [d1, d2] });
    }
  }
  return cfg;
}

function getAvailableSeatCount(bus) {
  const cfg = getBusSeatConfig(bus);
  return Object.values(cfg.seatMap).filter(s => s.status !== 'booked' && s.status !== 'femaleBooked').length;
}

function getAllCities() {
  const set = new Set(Object.keys(CITY_BOARDING_POINTS));
  store.getState().buses.forEach(b => { set.add(b.from); set.add(b.to); (b.intermediateStops || []).forEach(st => set.add(st)); });
  return Array.from(set).sort();
}

function getAllSearchLocations() {
  const cities = getAllCities();
  const cityItems = [];
  const placeItems = [];
  const seenPlaces = new Set();

  cities.forEach(city => {
    const pts = mergeCityPoints(
      store.getState().buses
        .filter(b => b.from.toLowerCase() === city.toLowerCase() || b.to.toLowerCase() === city.toLowerCase())
        .flatMap(b => [
          ...(b.from.toLowerCase() === city.toLowerCase() ? (b.boardingPoints || []) : []),
          ...(b.to.toLowerCase() === city.toLowerCase() ? (b.droppingPoints || []) : [])
        ]),
      city
    );
    cityItems.push({ value: city, label: city, sub: `${pts.length} places`, city, kind: 'city' });
    pts.forEach(pt => {
      const norm = `${pt.toLowerCase()}|${city.toLowerCase()}`;
      if (seenPlaces.has(norm)) return;
      seenPlaces.add(norm);
      placeItems.push({ value: `${pt}, ${city}`, label: pt, sub: city, city, kind: 'place' });
    });
  });
  return { cityItems, placeItems };
}

function extractCityAndPlace(raw) {
  const s = String(raw || '').trim();
  if (!s) return { full: '', place: '', city: '' };
  if (s.includes(',')) {
    const parts = s.split(',').map(p => p.trim()).filter(Boolean);
    return { full: s, place: parts[0] || '', city: parts.slice(1).join(', ') || '' };
  }
  return { full: s, place: s, city: s };
}

function resolveCityForLocation(raw) {
  const q = String(raw || '').trim();
  if (!q) return '';
  const { place, city } = extractCityAndPlace(q);
  const allCities = getAllCities();
  const direct = allCities.find(c => c.toLowerCase() === city.toLowerCase() || c.toLowerCase() === q.toLowerCase());
  if (direct) return direct;
  const matchCity = Object.keys(CITY_BOARDING_POINTS).find(c =>
    CITY_BOARDING_POINTS[c].some(p => p.toLowerCase().includes(place.toLowerCase()))
  );
  return matchCity || city || q;
}

function matchesBusLocation(rawQuery, cityField, pointsList, intermediateStops) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return true;
  const { place, city } = extractCityAndPlace(q);
  const pLow = place.toLowerCase();
  const cLow = city.toLowerCase();
  const busCity = String(cityField || '').toLowerCase();

  // Direct city match
  if (busCity.includes(q) || (cLow && busCity.includes(cLow))) return true;
  // Direct boarding/dropping point match
  if ((pointsList || []).some(pt => {
    const low = String(pt || '').toLowerCase();
    return low.includes(q) || (pLow && low.includes(pLow));
  })) return true;
  // Intermediate stop name or any place within an intermediate stop city
  return (intermediateStops || []).some(stop => {
    const sLow = String(stop || '').toLowerCase();
    if (sLow.includes(q) || (cLow && sLow.includes(cLow))) return true;
    const stopPts = getCityPoints(stop);
    return stopPts.some(pt => {
      const low = String(pt || '').toLowerCase();
      return low.includes(q) || (pLow && low.includes(pLow));
    });
  });
}

function renderLocDropdownHtml(inputId, query) {
  const { cityItems, placeItems } = getAllSearchLocations();
  const q = String(query || '').trim().toLowerCase();
  const filterFn = (it) => !q ||
    it.label.toLowerCase().includes(q) ||
    it.city.toLowerCase().includes(q) ||
    it.value.toLowerCase().includes(q);
  const mCities = cityItems.filter(filterFn);
  const mPlaces = placeItems.filter(filterFn);

  if (!mCities.length && !mPlaces.length) {
    return `<div class="loc-ac-empty">No matching city or place found</div>`;
  }
  let html = '';
  if (mCities.length) {
    html += `<div class="loc-ac-group">Cities (${mCities.length})</div>`;
    html += mCities.map(it => `
      <button type="button" class="loc-ac-item" onmousedown="event.preventDefault();pickLocOption('${inputId}','${esc(it.value).replace(/'/g,"\\'")}')">
        <span class="loc-ac-pin">📍</span>
        <span class="loc-ac-main">${esc(it.label)}</span>
        <span class="loc-ac-sub">${esc(it.sub)}</span>
      </button>`).join('');
  }
  if (mPlaces.length) {
    html += `<div class="loc-ac-group">Places &amp; Boarding Points (${mPlaces.length})</div>`;
    html += mPlaces.map(it => `
      <button type="button" class="loc-ac-item" onmousedown="event.preventDefault();pickLocOption('${inputId}','${esc(it.value).replace(/'/g,"\\'")}')">
        <span class="loc-ac-pin loc-ac-dot">◉</span>
        <span class="loc-ac-main">${esc(it.label)}</span>
        <span class="loc-ac-sub">${esc(it.sub)}</span>
      </button>`).join('');
  }
  return html;
}

function openLocDropdown(inputId) {
  document.querySelectorAll('.loc-ac-menu.open').forEach(m => {
    if (m.id !== inputId + '_menu') m.classList.remove('open');
  });
  const inp = document.getElementById(inputId);
  const menu = document.getElementById(inputId + '_menu');
  if (!inp || !menu) return;
  menu.innerHTML = renderLocDropdownHtml(inputId, inp.value);
  menu.classList.add('open');
}

function filterLocDropdown(inputId, val) {
  const menu = document.getElementById(inputId + '_menu');
  if (!menu) return;
  menu.innerHTML = renderLocDropdownHtml(inputId, val);
  menu.classList.add('open');
}

function pickLocOption(inputId, value) {
  const inp = document.getElementById(inputId);
  const menu = document.getElementById(inputId + '_menu');
  if (inp) inp.value = value;
  if (menu) menu.classList.remove('open');
  if (inputId === 'homeFrom' || inputId === 'searchFrom') ui.searchQuery.from = value;
  if (inputId === 'homeTo' || inputId === 'searchTo') ui.searchQuery.to = value;
}

document.addEventListener('mousedown', (e) => {
  if (!e.target.closest('.loc-ac-wrap')) {
    document.querySelectorAll('.loc-ac-menu.open').forEach(m => m.classList.remove('open'));
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.loc-ac-menu.open').forEach(m => m.classList.remove('open'));
  }
});

// =====================================================================
// 6. USER NAVBAR & FOOTER
// =====================================================================
function renderNavbar(activeRoute) {
  const st = store.getState();
  const user = st.currentUser;
  const unread = st.notifications.filter(n => !n.read).length;

  return `
  <header class="navbar no-print">
    <div class="container navbar-inner">
      <div class="brand" onclick="navigate('/home')">
        <div class="brand-badge">${ICONS.bus}</div>
        <span>Bus<span style="color:var(--yellow-400)">Go</span></span>
      </div>

      <nav class="nav-links ${ui.navOpen ? 'open' : ''}">
        <span class="nav-link ${activeRoute==='home'?'active':''}" onclick="navigate('/home')">Home</span>
        <span class="nav-link ${activeRoute==='my-bookings'?'active':''}" onclick="navigate('/my-bookings')">My Bookings</span>
        <span class="nav-link ${activeRoute==='live-tracking'?'active':''}" onclick="navigate('/live-tracking')">Live Tracking</span>
        <span class="nav-link ${activeRoute==='offers'?'active':''}" onclick="navigate('/offers')">Offers</span>
        <span class="nav-link ${activeRoute==='help-center'?'active':''}" onclick="navigate('/help-center')">Help Center</span>
        <span class="nav-link" style="color:var(--yellow-300);" onclick="navigate('/admin/login')">Admin Portal</span>
      </nav>

      <div class="nav-actions">
        <button class="nav-icon-btn" title="Notifications" onclick="toggleNotifDrop()">
          ${ICONS.bell}
          ${unread ? `<span class="notif-dot">${unread}</span>` : ''}
        </button>

        ${ui.notifDropOpen ? `
          <div class="dropdown-menu" style="min-width:300px;right:48px;">
            <div class="flex justify-between items-center" style="padding:6px 10px 8px;border-bottom:1px solid var(--border);">
              <strong class="text-sm text-navy">Notifications</strong>
              <button class="text-xs text-blue font-semibold" onclick="markAllRead()">Mark all read</button>
            </div>
            <div style="max-height:260px;overflow-y:auto;">
              ${st.notifications.slice(0,6).map(n => `
                <div style="padding:9px 10px;border-bottom:1px solid #f1f5f9;background:${n.read?'#fff':'var(--navy-50)'}">
                  <div class="text-xs font-bold text-navy">${esc(n.title)}</div>
                  <div class="text-xs text-muted mt-1">${esc(n.text)}</div>
                  <div style="font-size:10.5px;color:var(--text-light);margin-top:3px;">${esc(n.time)}</div>
                </div>`).join('')}
            </div>
          </div>` : ''}

        ${user ? `
          <button class="avatar-btn" onclick="toggleProfileDrop()">
            <span class="avatar-circle">${esc(user.fullName.charAt(0).toUpperCase())}</span>
            <span>${esc(user.fullName.split(' ')[0])}</span>
            <span style="font-size:10px;opacity:.7;">▾</span>
          </button>
          ${ui.profileDropOpen ? `
            <div class="dropdown-menu">
              <div style="padding:8px 12px 10px;border-bottom:1px solid var(--border);">
                <div class="font-bold text-sm text-navy">${esc(user.fullName)}</div>
                <div class="text-xs text-muted">${esc(user.email)}</div>
              </div>
              <button class="dropdown-item" onclick="navigate('/profile')">${ICONS.user} My Profile</button>
              <button class="dropdown-item" onclick="openEditProfileModal()">${ICONS.edit} Edit Personal Information</button>
              <button class="dropdown-item" onclick="openChangePasswordModal()">${ICONS.shield} Change Password</button>
              <button class="dropdown-item" onclick="openAboutModal()">${ICONS.bus} About Us</button>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item text-red" onclick="logoutUser()">${ICONS.logout} Logout</button>
            </div>` : ''}
        ` : `
          <button class="btn btn-outline btn-sm" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.35);" onclick="openLoginModal()">Login</button>
          <button class="btn btn-yellow btn-sm" onclick="openSignupModal()">Sign Up</button>
        `}

        <button class="mobile-menu-btn" onclick="ui.navOpen=!ui.navOpen;render();">${ICONS.menu}</button>
      </div>
    </div>
  </header>`;
}

function toggleNotifDrop() { ui.notifDropOpen = !ui.notifDropOpen; ui.profileDropOpen = false; render(); }
function toggleProfileDrop() { ui.profileDropOpen = !ui.profileDropOpen; ui.notifDropOpen = false; render(); }
function markAllRead() { store.update(s => s.notifications.forEach(n => n.read = true)); }

function renderFooter() {
  const s = store.getState().settings;
  return `
  <footer class="footer no-print">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand" style="margin-bottom:12px;">
            <div class="brand-badge">${ICONS.bus}</div>
            <span>Bus<span style="color:var(--yellow-400)">Go</span></span>
          </div>
          <p class="text-sm" style="max-width:290px;">India's modern bus reservation platform featuring realistic seat selection, simulated live bus tracking, nearby stays, dining, and seamless admin management.</p>
          <div class="flex gap-2 mt-4">
            <span class="badge badge-yellow">Facebook</span>
            <span class="badge badge-navy">Instagram</span>
            <span class="badge badge-navy">X / Twitter</span>
            <span class="badge badge-navy">YouTube</span>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <span class="footer-link" onclick="navigate('/home')">Home</span>
          <span class="footer-link" onclick="navigate('/search')">Search Buses</span>
          <span class="footer-link" onclick="navigate('/my-bookings')">My Bookings</span>
          <span class="footer-link" onclick="navigate('/live-tracking')">Live Tracking</span>
          <span class="footer-link" onclick="navigate('/offers')">Offers &amp; Coupons</span>
          <span class="footer-link" onclick="navigate('/admin/login')">Admin Dashboard</span>
        </div>
        <div>
          <h4>Support &amp; Info</h4>
          <span class="footer-link" onclick="openAboutModal()">About Us</span>
          <span class="footer-link" onclick="navigate('/help-center')">Help Center &amp; FAQs</span>
          <span class="footer-link" onclick="navigate('/hotels')">Nearby Hotels</span>
          <span class="footer-link" onclick="navigate('/restaurants')">Nearby Restaurants</span>
          <span class="footer-link" onclick="navigate('/help-center')">Submit Feedback</span>
        </div>
        <div>
          <h4>Contact Information</h4>
          <p class="text-sm mb-2">📍 BusGo HQ, HITEC City, Hyderabad, TS 500081</p>
          <p class="text-sm mb-2">📞 ${esc(s.supportPhone)}</p>
          <p class="text-sm mb-3">✉️ ${esc(s.supportEmail)}</p>
          <button class="btn btn-yellow btn-sm" onclick="navigate('/help-center')">Send Feedback</button>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 ${esc(s.appName)} Travel Technologies. All rights reserved.</span>
        <span style="opacity:.7;">LocalStorage Demo Phase &bull; Ready for Spring Boot &amp; MySQL Integration</span>
      </div>
    </div>
  </footer>`;
}

// =====================================================================
// 7. USER AUTHENTICATION POPUPS (Login, Sign Up, Forgot Password)
// =====================================================================
function openLoginModal(afterLogin = null) {
  window.__afterLogin = afterLogin;
  openModal(
    'Login to BusGo',
    `<form id="loginForm" onsubmit="handleLogin(event)" class="flex-col gap-3">
      <div class="form-group">
        <label class="form-label">Email or Phone Number</label>
        <input class="form-control" name="identifier" required placeholder="arjun@busgo.in or 9876543210" value="arjun@busgo.in" />
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input class="form-control" type="password" name="password" required placeholder="Enter password" value="password123" />
      </div>
      <div class="flex justify-between items-center text-sm">
        <label class="flex items-center gap-2" style="cursor:pointer;">
          <input type="checkbox" name="remember" checked /> Remember Me
        </label>
        <button type="button" class="text-blue font-semibold" onclick="openForgotModal()">Forgot Password?</button>
      </div>
      <div style="background:var(--navy-50);padding:9px 12px;border-radius:8px;font-size:12px;color:var(--navy-800);">
        <strong>Demo User:</strong> arjun@busgo.in / password123
      </div>
      <button type="submit" class="btn btn-yellow btn-lg w-full mt-2">Login</button>
      <p class="text-center text-sm text-muted">New to BusGo? <button type="button" class="text-navy font-bold" onclick="openSignupModal()">Create an account</button></p>
    </form>`,
    '', 'modal-sm'
  );
}

function handleLogin(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const id = String(fd.get('identifier') || '').trim().toLowerCase();
  const pwd = String(fd.get('password') || '');
  const user = store.getState().users.find(u => (u.email.toLowerCase() === id || u.phone === id) && u.password === pwd);
  if (!user) return toast('Invalid email/phone or password.', 'error');
  store.update(s => { s.currentUser = user; });
  closeModal();
  toast(`Welcome back, ${user.fullName}!`);
  if (typeof window.__afterLogin === 'function') {
    const fn = window.__afterLogin; window.__afterLogin = null; fn();
  }
}

function openSignupModal() {
  openModal(
    'Create Your BusGo Account',
    `<form onsubmit="handleSignup(event)" class="grid grid-2" style="gap:12px;">
      <div class="form-group" style="grid-column:span 2;">
        <label class="form-label">Full Name *</label>
        <input class="form-control" name="fullName" required placeholder="Enter full name" />
      </div>
      <div class="form-group">
        <label class="form-label">Email Address *</label>
        <input class="form-control" type="email" name="email" required placeholder="you@example.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Phone Number *</label>
        <input class="form-control" name="phone" required pattern="[0-9]{10}" placeholder="10-digit mobile" />
      </div>
      <div class="form-group">
        <label class="form-label">Gender *</label>
        <select class="form-control" name="gender" required>
          <option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Location *</label>
        <input class="form-control" name="location" required placeholder="City" />
      </div>
      <div class="form-group">
        <label class="form-label">New Password *</label>
        <input class="form-control" type="password" name="password" minlength="6" required placeholder="Min 6 characters" />
      </div>
      <div class="form-group">
        <label class="form-label">Confirm Password *</label>
        <input class="form-control" type="password" name="confirmPassword" minlength="6" required placeholder="Re-enter password" />
      </div>
      <div style="grid-column:span 2;">
        <button type="submit" class="btn btn-primary btn-lg w-full mt-1">Sign Up</button>
        <p class="text-center text-sm text-muted mt-3">Already have an account? <button type="button" class="text-navy font-bold" onclick="openLoginModal()">Login</button></p>
      </div>
    </form>`
  );
}

function handleSignup(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const pw = fd.get('password'), cpw = fd.get('confirmPassword');
  if (pw !== cpw) return toast('Passwords do not match!', 'error');
  const email = String(fd.get('email')).trim().toLowerCase();
  if (store.getState().users.some(u => u.email.toLowerCase() === email)) {
    return toast('An account with this email already exists.', 'error');
  }
  const newUser = {
    id: uid('U'),
    fullName: String(fd.get('fullName')).trim(),
    email,
    phone: String(fd.get('phone')).trim(),
    gender: fd.get('gender'),
    location: String(fd.get('location')).trim(),
    password: String(pw),
    joinedAt: todayStr(0)
  };
  store.update(s => {
    s.users.unshift(newUser);
    s.currentUser = newUser;
    s.logActivity(`${newUser.fullName} registered a new user account`);
    s.pushNotification('Account Created!', `Welcome to BusGo, ${newUser.fullName}!`);
  });
  closeModal();
  toast('Account created & logged in successfully!');
}

function openForgotModal() {
  openModal(
    'Reset Password',
    `<form onsubmit="event.preventDefault(); toast('Demo reset link sent to your email/phone!','info'); closeModal();" class="flex-col gap-3">
      <p class="text-sm text-muted">Enter your registered email address or phone number to receive a password reset link (simulated for demo phase).</p>
      <input class="form-control" required placeholder="Registered email or phone" />
      <button class="btn btn-primary w-full">Send Reset Link</button>
    </form>`,
    '', 'modal-sm'
  );
}

function logoutUser() {
  store.update(s => { s.currentUser = null; });
  ui.profileDropOpen = false;
  toast('Logged out successfully.', 'info');
  navigate('/home');
}

function openEditProfileModal() {
  const u = store.getState().currentUser;
  if (!u) return openLoginModal();
  ui.profileDropOpen = false;
  openModal(
    'Edit Personal Information',
    `<form onsubmit="saveProfileEdit(event)" class="grid grid-2" style="gap:12px;">
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Full Name</label><input class="form-control" name="fullName" value="${esc(u.fullName)}" required /></div>
      <div class="form-group"><label class="form-label">Phone Number</label><input class="form-control" name="phone" value="${esc(u.phone)}" required /></div>
      <div class="form-group"><label class="form-label">Gender</label>
        <select class="form-control" name="gender">
          <option ${u.gender==='Male'?'selected':''}>Male</option>
          <option ${u.gender==='Female'?'selected':''}>Female</option>
          <option ${u.gender==='Other'?'selected':''}>Other</option>
        </select>
      </div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Location</label><input class="form-control" name="location" value="${esc(u.location)}" required /></div>
      <div style="grid-column:span 2;" class="flex justify-between mt-2">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </div>
    </form>`
  );
}

function saveProfileEdit(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  store.update(s => {
    const idx = s.users.findIndex(x => x.id === s.currentUser.id);
    const updated = { ...s.currentUser, fullName: fd.get('fullName'), phone: fd.get('phone'), gender: fd.get('gender'), location: fd.get('location') };
    s.currentUser = updated;
    if (idx !== -1) s.users[idx] = updated;
  });
  closeModal();
  toast('Profile updated!');
}

function openChangePasswordModal() {
  const u = store.getState().currentUser;
  if (!u) return openLoginModal();
  ui.profileDropOpen = false;
  openModal(
    'Change Password',
    `<form onsubmit="handleChangePassword(event)" class="flex-col gap-3">
      <div class="form-group"><label class="form-label">Current Password</label><input class="form-control" type="password" name="oldPw" required /></div>
      <div class="form-group"><label class="form-label">New Password</label><input class="form-control" type="password" name="newPw" minlength="6" required /></div>
      <div class="form-group"><label class="form-label">Confirm New Password</label><input class="form-control" type="password" name="confirmPw" minlength="6" required /></div>
      <button class="btn btn-primary w-full mt-1">Update Password</button>
    </form>`,
    '', 'modal-sm'
  );
}

function handleChangePassword(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const u = store.getState().currentUser;
  if (fd.get('oldPw') !== u.password) return toast('Current password is incorrect.', 'error');
  if (fd.get('newPw') !== fd.get('confirmPw')) return toast('New passwords do not match.', 'error');
  store.update(s => {
    s.currentUser.password = String(fd.get('newPw'));
    const idx = s.users.findIndex(x => x.id === u.id);
    if (idx !== -1) s.users[idx].password = String(fd.get('newPw'));
  });
  closeModal();
  toast('Password changed successfully!');
}

function openAboutModal() {
  openModal(
    'About BusGo',
    `<div class="flex-col gap-3">
      <p class="text-sm" style="color:var(--text);"><strong>BusGo</strong> is a modern, full-featured bus reservation and travel management application designed with a unified User &amp; Admin architecture.</p>
      <div class="grid grid-2" style="gap:10px;">
        <div class="card card-body"><div class="font-bold text-navy">🚌 Smart Booking</div><div class="text-xs text-muted mt-1">Realistic Seater, Sleeper &amp; Combo seat layouts with instant pricing.</div></div>
        <div class="card card-body"><div class="font-bold text-navy">🛰️ Live Tracking</div><div class="text-xs text-muted mt-1">Interactive simulated route progress, speed &amp; ETA updates.</div></div>
        <div class="card card-body"><div class="font-bold text-navy">🏨 Stays &amp; Dining</div><div class="text-xs text-muted mt-1">Explore nearby hotels and restaurants along every route.</div></div>
        <div class="card card-body"><div class="font-bold text-navy">⚡ Real-time Sync</div><div class="text-xs text-muted mt-1">Admin updates sync immediately with the User portal via LocalStorage.</div></div>
      </div>
    </div>`,
    `<button class="btn btn-primary" onclick="closeModal()">Close</button>`
  );
}

// =====================================================================
// 8. HOME PAGE
// =====================================================================
function renderUnifiedSearchBar(prefix = 'home') {
  const isHome = prefix === 'home';
  const fromId = prefix + 'From';
  const toId = prefix + 'To';
  const dateId = prefix + 'Date';
  const todayIso = todayStr(0);
  const tomorrowIso = todayStr(1);
  const curDate = ui.searchQuery.date || tomorrowIso;
  const fromVal = ui.searchQuery.from || '';
  const toVal = ui.searchQuery.to || '';
  const roadIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.8 3.2L4.2 19.6c-.3.7.4 1.4 1.1 1.1l6.2-2.6c.3-.1.7-.1 1 0l6.2 2.6c.7.3 1.4-.4 1.1-1.1L13.2 3.2c-.5-1.1-1.9-1.1-2.4 0zm.4 3.4h1.6v3.2h-1.6V6.6zm0 5.4h1.6v3.4h-1.6V12z"/></svg>`;
  const pinIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>`;
  const calIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/></svg>`;

  return `
  <form class="usb-bar" onsubmit="handleBusSearchSubmit(event)">
    <div class="usb-field usb-from loc-ac-wrap">
      <span class="usb-icon">${roadIcon}</span>
      <input class="usb-input" name="from" id="${fromId}" autocomplete="off" placeholder="Leaving from..." value="${esc(fromVal)}" onfocus="openLocDropdown('${fromId}')" oninput="filterLocDropdown('${fromId}', this.value)" ${isHome ? 'required' : ''} />
      <div class="loc-ac-menu" id="${fromId}_menu"></div>
    </div>

    <button type="button" class="usb-swap" title="Swap Locations" onclick="swapLocations('${prefix}')" aria-label="Swap locations">${ICONS.swap}</button>

    <div class="usb-field usb-to loc-ac-wrap">
      <span class="usb-icon">${pinIcon}</span>
      <input class="usb-input" name="to" id="${toId}" autocomplete="off" placeholder="Going to..." value="${esc(toVal)}" onfocus="openLocDropdown('${toId}')" oninput="filterLocDropdown('${toId}', this.value)" ${isHome ? 'required' : ''} />
      <div class="loc-ac-menu" id="${toId}_menu"></div>
    </div>

    <div class="usb-date-cell">
      <label class="usb-date-label" for="${dateId}">Departure</label>
      <div class="usb-date-inner">
        <span class="usb-icon">${calIcon}</span>
        <input class="usb-date-input" type="date" name="date" id="${dateId}" value="${esc(curDate)}" min="${todayIso}" onchange="ui.searchQuery.date=this.value;syncQuickDateBtns('${prefix}')" required />
      </div>
    </div>

    <button type="button" class="usb-quick ${curDate===todayIso?'active':''}" id="${prefix}TodayBtn" onclick="setQuickDate('${prefix}', 0)">Today</button>
    <button type="button" class="usb-quick ${curDate===tomorrowIso?'active':''}" id="${prefix}TomorrowBtn" onclick="setQuickDate('${prefix}', 1)">Tomorrow</button>

    <button type="submit" class="usb-submit">Search <span aria-hidden="true">›</span></button>
  </form>`;
}

function setQuickDate(prefix, offsetDays) {
  const iso = todayStr(offsetDays);
  const fromEl = document.getElementById(prefix + 'From');
  const toEl = document.getElementById(prefix + 'To');
  if (fromEl) ui.searchQuery.from = fromEl.value;
  if (toEl) ui.searchQuery.to = toEl.value;
  ui.searchQuery.date = iso;
  const el = document.getElementById(prefix + 'Date');
  if (el) {
    el.value = iso;
    el.setAttribute('value', iso);
  }
  syncQuickDateBtns(prefix);
  if (prefix === 'search' && location.hash.startsWith('#/search')) {
    render();
  }
}

function syncQuickDateBtns(prefix) {
  const cur = ui.searchQuery.date;
  const tBtn = document.getElementById(prefix + 'TodayBtn');
  const mBtn = document.getElementById(prefix + 'TomorrowBtn');
  if (tBtn) tBtn.classList.toggle('active', cur === todayStr(0));
  if (mBtn) mBtn.classList.toggle('active', cur === todayStr(1));
}

function renderHomePage() {
  ensureHomeCarouselsRunning();
  const st = store.getState();
  const activeSlides = (st.carouselSlides || []).filter(s => s.active);
  if (ui.heroIdx >= activeSlides.length) ui.heroIdx = 0;
  const tickerItems = getTickerItems();
  if (ui.tickerIdx >= tickerItems.length) ui.tickerIdx = 0;
  const curTicker = tickerItems[ui.tickerIdx];
  const homeBuses = getFilteredBuses({ ignoreRoute: true });

  return `
  <!-- Full-Width Autoplay Hero Carousel (Admin-Managed) -->
  <section class="hero-carousel">
    <div class="hero-track" id="heroTrack" style="transform:translateX(-${ui.heroIdx * 100}%);">
      ${(activeSlides.length ? activeSlides : [{
        badge:'BUSGO', title:'Book Your Bus Journey', highlight:'with Live Tracking!',
        subtitle:'Safe • Comfortable • Affordable', ctaText:'Search Buses', ctaRoute:'/search',
        image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80'
      }]).map(sl => `
        <div class="hero-slide" style="background-image:url('${esc(sl.image)}');">
          <div class="container hero-slide-inner">
            <div class="hero-badge">${ICONS.nav} ${esc(sl.badge || 'LIVE TRACKING ENABLED')}</div>
            <h1>${esc(sl.title)}<span class="hero-hl">${esc(sl.highlight || '')}</span></h1>
            <p>${esc(sl.subtitle || 'Safe • Comfortable • Affordable')}</p>
            <div class="flex flex-wrap gap-3">
              <button class="btn btn-yellow btn-lg" onclick="navigate('${esc(sl.ctaRoute || '/search')}')">${ICONS.search} ${esc(sl.ctaText || 'Search Buses')}</button>
              <button class="btn btn-outline btn-lg" style="background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.5);" onclick="navigate('/offers')">${ICONS.tag} View Discounts</button>
            </div>
            <div class="hero-trust">
              <div class="hero-trust-item"><span style="color:var(--yellow-400);">${ICONS.shield}</span><div><strong>100% Safe</strong><span>Ladies Seat Protection</span></div></div>
              <div class="hero-trust-item"><span style="color:var(--yellow-400);">${ICONS.mapPin}</span><div><strong>Live Tracking</strong><span>Simulated trip progress</span></div></div>
              <div class="hero-trust-item"><span style="color:var(--yellow-400);">${ICONS.star}</span><div><strong>4.8 / 5 Rating</strong><span>Verified passengers</span></div></div>
            </div>
          </div>
        </div>`).join('')}
    </div>
    ${activeSlides.length > 1 ? `
      <button type="button" class="carousel-arrow prev" aria-label="Previous slide" onclick="heroGo(ui.heroIdx - 1)">‹</button>
      <button type="button" class="carousel-arrow next" aria-label="Next slide" onclick="heroGo(ui.heroIdx + 1)">›</button>
      <div class="carousel-bars" id="heroBars">
        ${activeSlides.map((_, i) => `<div class="carousel-bar ${i===ui.heroIdx?'active':''}" onclick="heroGo(${i})"></div>`).join('')}
      </div>` : ''}
  </section>

  <!-- Yellow Autoplay Promo Ticker Strip -->
  <div class="container">
    <div class="promo-ticker">
      <button type="button" class="ticker-arrow" onclick="tickerGo(ui.tickerIdx - 1)" aria-label="Prev offer">‹</button>
      <div class="ticker-content">
        <span class="ticker-tag" id="tickerTag">⚡ ${esc(curTicker.tag)}</span>
        <span class="ticker-msg truncate" id="tickerMsg">${esc(curTicker.text)}</span>
        <button type="button" class="ticker-claim" id="tickerBtn" onclick="tickerClaim()">${esc(curTicker.cta)}</button>
        <button type="button" class="ticker-pause" id="tickerPauseBtn" onclick="toggleTickerPlay()" title="Pause/Resume Autoplay">${ui.tickerPlaying?'⏸':'▶'}</button>
      </div>
      <button type="button" class="ticker-arrow" onclick="tickerGo(ui.tickerIdx + 1)" aria-label="Next offer">›</button>
      <div class="ticker-dots" id="tickerDots">
        ${tickerItems.map((_, i) => `<span class="ticker-dot ${i===ui.tickerIdx?'active':''}" onclick="tickerGo(${i})"></span>`).join('')}
      </div>
    </div>

    <div class="usb-container-wrap">
      ${renderUnifiedSearchBar('home')}
      <div class="flex flex-wrap gap-2 mt-3 items-center text-xs" style="padding:0 4px;">
        <span class="text-muted font-semibold">Popular Routes:</span>
        ${[['Hyderabad','Vijayawada'],['Hyderabad','Bengaluru'],['Bengaluru','Chennai'],['Vijayawada','Visakhapatnam']].map(([a,b]) =>
          `<button type="button" class="badge badge-navy" style="cursor:pointer;" onclick="quickRoute('${a}','${b}')">${a} → ${b}</button>`).join('')}
        <button type="button" class="badge badge-yellow" style="cursor:pointer;margin-left:auto;" onclick="showAllBuses()">Browse All ${st.buses.length} Buses →</button>
      </div>
    </div>
  </div>

  <!-- Top Rated Buses with Left-Side Filter Sidebar -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">Top Rated Buses <span class="badge badge-navy" style="vertical-align:middle;margin-left:8px;">${homeBuses.length} Found</span></h2>
          <p class="section-sub">APSRTC, Kaveri Travels, Volvo Bus Services &amp; other trusted operators</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="showAllBuses()">View All Buses →</button>
      </div>
      <div class="search-layout">
        ${renderFilterSidebarHtml()}
        <div>
          ${homeBuses.length === 0 ? `
            <div class="card card-body text-center" style="padding:42px 20px;">
              <div style="font-size:40px;margin-bottom:10px;">🚌</div>
              <h3 class="font-bold text-navy text-lg">No buses match your selected filters</h3>
              <p class="text-sm text-muted mt-1 mb-4">Try clearing some filters to see all available buses.</p>
              <button class="btn btn-yellow" onclick="resetFilters()">Clear All Filters</button>
            </div>` : `
            <div class="grid grid-2">
              ${homeBuses.map(b => renderBusHomeCard(b)).join('')}
            </div>`}
        </div>
      </div>
    </div>
  </section>

  <!-- Nearby Hotels (dynamically filtered by selected/searched cities) -->
  ${(() => {
    const activeCities = ui.homeLocationFilterOff ? [] : [ui.searchQuery.from, ui.searchQuery.to].filter(Boolean);
    const hRes = filterByRouteLocations(st.hotels, activeCities);
    const rRes = filterByRouteLocations(st.restaurants, activeCities);
    const hotelsToShow = hRes.matches.length ? hRes.matches : st.hotels;
    const restsToShow = rRes.matches.length ? rRes.matches : st.restaurants;
    const cityLabel = activeCities.join(' & ');
    return `
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Nearby Hotels ${hRes.filtered && hRes.matches.length ? `<span class="badge badge-yellow" style="vertical-align:middle;margin-left:8px;">Near ${esc(cityLabel)}</span>` : ''}</h2>
            <p class="section-sub">${hRes.filtered && hRes.matches.length ? `Showing ${hRes.matches.length} hotel${hRes.matches.length>1?'s':''} matching your route location` : 'Comfortable stays conveniently located near major bus terminals'}</p>
          </div>
          <div class="flex gap-2">
            ${hRes.filtered && hRes.matches.length ? `<button class="btn btn-ghost btn-sm" onclick="ui.homeLocationFilterOff=true;render();">Show All</button>` : ''}
            <button class="btn btn-outline btn-sm" onclick="navigate('/hotels')">Explore All Hotels →</button>
          </div>
        </div>
        <div class="grid grid-3">${hotelsToShow.map(renderNearbyHotelCard).join('')}</div>
      </div>
    </section>

    <!-- Nearby Restaurants -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Nearby Restaurants ${rRes.filtered && rRes.matches.length ? `<span class="badge badge-yellow" style="vertical-align:middle;margin-left:8px;">Near ${esc(cityLabel)}</span>` : ''}</h2>
            <p class="section-sub">${rRes.filtered && rRes.matches.length ? `Showing ${rRes.matches.length} restaurant${rRes.matches.length>1?'s':''} matching your route location` : 'Delicious meals and quick bites right by your boarding & dropping points'}</p>
          </div>
          <div class="flex gap-2">
            ${rRes.filtered && rRes.matches.length ? `<button class="btn btn-ghost btn-sm" onclick="ui.homeLocationFilterOff=true;render();">Show All</button>` : ''}
            <button class="btn btn-outline btn-sm" onclick="navigate('/restaurants')">View All Restaurants →</button>
          </div>
        </div>
        <div class="grid grid-3">${restsToShow.map(renderNearbyRestaurantCard).join('')}</div>
      </div>
    </section>`;
  })()}

  <!-- How to Book -->
  <section class="section section-alt">
    <div class="container">
      <div class="text-center mb-6">
        <h2 class="section-title">How to Book with BusGo</h2>
        <p class="section-sub">Reserve your comfortable journey in five simple steps</p>
      </div>
      <div class="grid grid-5">
        ${[
          ['1', 'Search Your Bus', 'Enter origin, destination & date to compare top operators.'],
          ['2', 'Select Your Bus and Seat', 'Pick your exact window, aisle, or sleeper berth on our realistic map.'],
          ['3', 'Enter Passenger Details', 'Add traveler info, boarding point, and apply coupon codes.'],
          ['4', 'Make Payment', 'Pay safely via UPI, Card, Net Banking, or Wallet (demo checkout).'],
          ['5', 'Download Your Ticket', 'Get instant e-ticket confirmation and track your bus journey.']
        ].map(([n,t,d]) => `
          <div class="step-card">
            <div class="step-num">${n}</div>
            <h4 class="font-bold text-navy text-sm mb-2">${t}</h4>
            <p class="text-xs text-muted">${d}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function renderBusHomeCard(b) {
  const avail = getAvailableSeatCount(b);
  return `
  <div class="card card-hover flex-col" style="cursor:pointer;" onclick="openBusDetailsPage('${b.id}')">
    <div class="card-img-wrap">
      <img src="${esc(b.image)}" alt="${esc(b.name)}" style="${/apsrtc/i.test(b.operator)?'object-position:78% center;':''}" onerror="imgErr(this,'${esc(b.operator)}')" />
      <div class="img-overlay-top">
        <span class="badge badge-yellow">${esc(b.acType)} &bull; ${esc(b.layoutType)}</span>
        <span class="rating-pill">${ICONS.star} ${Number(b.rating).toFixed(1)}</span>
      </div>
    </div>
    <div class="card-body flex-col" style="flex:1;justify-content:space-between;">
      <div>
        <div class="text-xs font-bold text-blue uppercase" style="letter-spacing:.4px;display:inline-flex;align-items:center;gap:5px;">${operatorLogoHtml(b.operator, 20)}${esc(b.operator)}</div>
        <h3 class="font-bold text-lg text-navy mt-1">${esc(b.name)}</h3>
        <div class="text-xs text-muted mt-1">${esc(b.busType)}</div>
        <div class="flex justify-between items-center text-sm mt-3" style="background:var(--navy-50);padding:8px 10px;border-radius:8px;">
          <strong class="text-navy">${esc(b.from)}</strong>
          <span class="text-xs text-muted">── ${esc(b.duration)} ──▸</span>
          <strong class="text-navy">${esc(b.to)}</strong>
        </div>
        <div class="flex justify-between text-xs text-muted mt-2">
          <span>${ICONS.clock} ${esc(b.departureTime)} → ${esc(b.arrivalTime)}</span>
          <span class="text-green font-semibold">${avail} seats left</span>
        </div>
      </div>
      <div class="flex justify-between items-center mt-4" style="border-top:1px solid var(--border);padding-top:12px;">
        <div>
          <div class="text-xs text-muted">Starting from</div>
          <div class="font-extrabold text-xl text-navy">${fmtINR(b.price)}</div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation();openBusDetailsPage('${b.id}')">View Details</button>
          <button class="btn btn-yellow btn-sm" onclick="event.stopPropagation();selectBusToBook('${b.id}')">Book Now</button>
        </div>
      </div>
    </div>
  </div>`;
}

function handleBusSearchSubmit(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  ui.homeLocationFilterOff = false;
  ui.searchQuery = { from: String(fd.get('from')).trim(), to: String(fd.get('to')).trim(), date: String(fd.get('date')) };
  navigate('/search');
}
function swapLocations(prefix = 'home') {
  const f = document.getElementById(prefix + 'From'), t = document.getElementById(prefix + 'To');
  if (!f || !t) return;
  const tmp = f.value; f.value = t.value; t.value = tmp;
  ui.searchQuery.from = f.value; ui.searchQuery.to = t.value;
}
function openBusDetailsPage(busId) {
  ui.busDetailImgIdx = 0;
  closeModal();
  navigate('/bus-details/' + busId);
}
function quickRoute(from, to) {
  ui.searchQuery = { from, to, date: todayStr(1) };
  navigate('/search');
}
function showAllBuses() {
  ui.searchQuery = { from: '', to: '', date: ui.searchQuery.date || todayStr(1) };
  navigate('/search');
}
function selectBusToBook(busId) {
  ui.seatState = { busId, deck: 'lower', selectedSeats: [], priceFilter: 'all', couponInput: '', appliedCoupon: null, passengers: {} };
  navigate('/bus/' + busId);
}

function openBusDetailModal(busId) {
  openBusDetailsPage(busId);
}

// FULL-PAGE BUS DETAILS VIEW (Matching Screenshot Layout)
function renderBusDetailsPage(busId) {
  const st = store.getState();
  const b = findBusAnywhere(busId);
  if (!b) return `<div class="container section text-center"><h2>Bus not found</h2><button class="btn btn-primary mt-3" onclick="navigate('/home')">Back to Home</button></div>`;

  const gallery = getBusGallery(b);
  const imgIdx = Math.max(0, Math.min(ui.busDetailImgIdx || 0, gallery.length - 1));
  const curImg = gallery[imgIdx];
  const avail = getAvailableSeatCount(b);
  const driver = getDriverForBus(b);
  const opContact = driver?.phone || st.settings.supportPhone;
  const activeOffer = st.offers.find(o => o.active && (o.agency === 'All Operators' || o.agency.toLowerCase() === b.operator.toLowerCase()));
  const origPrice = activeOffer ? Math.round(b.price / (1 - activeOffer.discount / 100)) : b.price;
  const discPct = activeOffer ? activeOffer.discount : 0;

  const reviews = st.feedback.filter(f => f.category === 'Bus Rating' && String(f.target || '').toLowerCase().includes(b.name.toLowerCase()));
  const fallbackReviews = reviews.length ? reviews : [
    { user: 'Pavan Sai', rating: 5, message: 'Smooth suspension, great legroom, arrived right on time.', date: todayStr(-4) },
    { user: 'Divya Sri', rating: 4, message: 'Clean interiors and courteous staff. Charging ports worked properly.', date: todayStr(-9) }
  ];

  const hRes = filterByRouteLocations(st.hotels, [b.from, b.to]);
  const rRes = filterByRouteLocations(st.restaurants, [b.from, b.to]);

  return `
  <div class="container" style="padding:20px 20px 44px;">
    <!-- Breadcrumbs -->
    <div class="text-xs text-muted mb-4 flex items-center gap-2 flex-wrap">
      <button class="text-blue font-semibold" onclick="navigate('/home')">Home</button> /
      <button class="text-blue font-semibold" onclick="navigate('/search')">Search Results</button> /
      <span class="font-semibold text-navy">${esc(b.name)}</span>
    </div>

    <!-- Main Top Details Card -->
    <div class="card card-body mb-6" style="padding:24px;">
      <div class="bus-detail-top-grid">
        <!-- Left: Photo + Thumbnails -->
        <div>
          <div style="position:relative;">
            <img class="bus-detail-main-img" src="${esc(curImg.src)}" alt="${esc(b.name)}" onerror="imgErr(this,'${esc(b.name)}')" />
            <span class="rating-pill" style="position:absolute;top:12px;right:12px;background:var(--yellow-400);color:var(--navy-950);font-size:13px;padding:5px 11px;">${ICONS.star} ${Number(b.rating).toFixed(1)} (${120 + reviews.length * 14})</span>
            <span class="badge badge-navy" style="position:absolute;bottom:12px;left:12px;background:rgba(6,18,36,.82);color:#fff;">${esc(curImg.label || 'Exterior / Cover')}</span>
          </div>
          <div class="flex gap-2 mt-3" style="overflow-x:auto;padding-bottom:4px;">
            ${gallery.map((g, i) => `
              <div style="flex-shrink:0;cursor:pointer;text-align:center;" onclick="ui.busDetailImgIdx=${i};render();">
                <img src="${esc(g.src)}" style="width:94px;height:62px;object-fit:cover;border-radius:8px;border:2.5px solid ${i===imgIdx?'var(--blue)':'var(--border)'};opacity:${i===imgIdx?'1':'.72'};transition:.15s;" onerror="imgErr(this,'Photo')" />
                <div style="font-size:10.5px;font-weight:600;color:var(--text-muted);max-width:94px;" class="truncate">${esc(g.label || 'Photo ' + (i+1))}</div>
              </div>`).join('')}
          </div>
        </div>

        <!-- Right: Info, Timings, Facilities, Actions -->
        <div>
          <div class="flex justify-between items-start gap-3">
            <div>
              <div class="text-xs font-bold text-muted uppercase" style="letter-spacing:.5px;display:inline-flex;align-items:center;gap:6px;">${operatorLogoHtml(b.operator, 22)}${esc(b.operator)}</div>
              <h1 class="text-2xl font-extrabold text-navy mt-1">${esc(b.name)}</h1>
              <div class="flex flex-wrap gap-2 mt-2">
                <span class="badge badge-blue">${esc(b.acType.toUpperCase())} ${esc(b.layoutType.toUpperCase())}</span>
                <span class="badge badge-gray">${b.totalSeats} Total Seats</span>
                <span class="badge badge-green">${avail} Available</span>
              </div>
            </div>
            <div class="text-right" style="border:1.5px solid var(--border);border-radius:12px;padding:10px 14px;background:#FAFCFF;flex-shrink:0;">
              <div class="text-2xl font-extrabold text-blue" style="line-height:1;">${fmtINR(b.price)}</div>
              ${discPct ? `<div class="text-xs text-muted" style="text-decoration:line-through;margin-top:2px;">${fmtINR(origPrice)}</div>` : ''}
              <span class="badge ${discPct?'badge-red':'badge-gray'}" style="margin-top:4px;font-size:10px;">${discPct ? discPct + '% OFF' : 'BEST FARE'}</span>
            </div>
          </div>

          <div class="bus-detail-timing-box">
            <div>
              <div class="text-xs text-muted">Departure</div>
              <div class="text-lg font-extrabold text-navy mt-1">${esc(fmt12Hr(b.departureTime))}</div>
              <div class="text-xs text-muted">${esc(b.from)}</div>
            </div>
            <div style="border-left:1px solid var(--border);border-right:1px solid var(--border);">
              <div class="text-xs text-muted">Duration</div>
              <div class="text-lg font-extrabold text-blue mt-1">${esc(b.duration)}</div>
              <div class="text-xs text-muted">${(b.intermediateStops||[]).length} Stop${(b.intermediateStops||[]).length===1?'':'s'}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Arrival</div>
              <div class="text-lg font-extrabold text-navy mt-1">${esc(fmt12Hr(b.arrivalTime))}</div>
              <div class="text-xs text-muted">${esc(b.to)}</div>
            </div>
          </div>

          <div class="text-xs font-bold text-navy mb-2">Facilities Included</div>
          <div class="flex flex-wrap gap-2 mb-4">
            ${(b.amenities||['Comfortable Seating']).map(a => `<span class="badge badge-green">✓ ${esc(a)}</span>`).join('')}
          </div>

          <div class="grid grid-3" style="gap:10px;margin-bottom:16px;">
            <div class="bus-detail-meta-box"><div class="text-xs text-muted">Bus Number</div><strong class="text-sm text-navy">${esc(b.regNo)}</strong></div>
            <div class="bus-detail-meta-box">
              <div class="text-xs text-muted">Driver Name</div>
              <strong class="text-sm text-navy">${esc(driver?.name || 'Assigned at Dispatch')}</strong>
              ${driver?.experience ? `<div class="text-xs text-muted">${esc(driver.experience)} exp${driver.depot ? ` • ${esc(driver.depot)}` : ''}</div>` : ''}
            </div>
            <div class="bus-detail-meta-box">
              <div class="text-xs text-muted">Driver / Operator Contact</div>
              <strong class="text-sm text-navy">${esc(opContact)}</strong>
              ${driver?.license ? `<div class="text-xs text-muted">Lic: ${esc(driver.license)}</div>` : ''}
            </div>
          </div>

          <div class="flex gap-3 flex-wrap">
            <button class="btn btn-primary btn-lg w-full" style="background:var(--blue);" onclick="selectBusToBook('${b.id}')">💺 Select Seats &amp; Book</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Boarding & Dropping Points Row -->
    <div class="grid grid-2" style="gap:20px;">
      <div class="card card-body">
        <h3 class="font-bold text-lg text-navy flex items-center gap-2 mb-2 flex-wrap">
          <span style="color:var(--blue);">${ICONS.mapPin}</span> Boarding Points
          <span class="flex gap-2 items-center" style="margin-left:auto;">
            ${getCityBusFareRange(b.from) ? `<span class="badge badge-yellow">City Bus: ₹${esc(getCityBusFareRange(b.from))}</span>` : ''}
            <span class="badge badge-navy">${(b.boardingPoints || []).length}</span>
          </span>
        </h3>
        <div style="max-height:320px;overflow-y:auto;padding-right:6px;">
          ${((b.boardingPoints && b.boardingPoints.length) ? b.boardingPoints : getCityPoints(b.from)).map((pt, i, arr) => `
            <div class="point-row">
              <span style="color:var(--blue);">◉</span>
              <span>${esc(pt)} <span class="text-muted">(${esc(formatOffsetTime(b.departureTime, i * (arr.length > 8 ? 5 : 15)))})</span></span>
            </div>`).join('')}
        </div>
      </div>
      <div class="card card-body">
        <h3 class="font-bold text-lg text-navy flex items-center gap-2 mb-2 flex-wrap">
          <span style="color:var(--red);">⚑</span> Dropping Points
          <span class="flex gap-2 items-center" style="margin-left:auto;">
            ${getCityBusFareRange(b.to) ? `<span class="badge badge-yellow">City Bus: ₹${esc(getCityBusFareRange(b.to))}</span>` : ''}
            <span class="badge badge-navy">${(b.droppingPoints || []).length}</span>
          </span>
        </h3>
        <div style="max-height:320px;overflow-y:auto;padding-right:6px;">
          ${((b.droppingPoints && b.droppingPoints.length) ? b.droppingPoints : getCityPoints(b.to)).map((pt, i, arr) => `
            <div class="point-row">
              <span style="color:var(--red);">⌖</span>
              <span>${esc(pt)} <span class="text-muted">(${esc(formatOffsetTime(b.arrivalTime, i * (arr.length > 8 ? 5 : 15)))})</span></span>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- Safety & Emergency Information -->
    <div class="bus-safety-strip">
      <div style="color:var(--blue);flex-shrink:0;">${ICONS.shield}</div>
      <div>
        <div class="font-bold text-sm text-navy">Safety &amp; Emergency Information</div>
        <div class="text-xs text-muted mt-1">24×7 control room support at <strong>${esc(opContact)}</strong>. First-aid kit and fire extinguisher located behind the driver cabin. Ladies seat protection enabled on all trips.</div>
      </div>
    </div>

    <!-- Verified Passenger Reviews -->
    <div class="card card-body mt-6">
      <div class="flex justify-between items-center flex-wrap gap-2 mb-4">
        <h3 class="font-bold text-lg text-navy flex items-center gap-2">💬 Verified Passenger Reviews</h3>
        <div class="flex items-center gap-2">
          <span class="rating-pill" style="background:var(--yellow-400);color:var(--navy-950);font-size:12.5px;">${ICONS.star} ${Number(b.rating).toFixed(1)} / 5 (${120 + reviews.length * 14} reviews)</span>
          <button class="btn btn-outline btn-sm" onclick="openBusQuickReviewModal('${b.id}')">+ Add Review</button>
        </div>
      </div>
      <div class="grid grid-2" style="gap:14px;">
        ${fallbackReviews.map(rv => `
          <div class="review-card">
            <div class="flex justify-between items-center mb-2">
              <strong class="text-navy">${esc(rv.user)}</strong>
              <span class="rating-pill" style="background:var(--yellow-400);color:var(--navy-950);">${ICONS.star} ${rv.rating}</span>
            </div>
            <p class="text-sm text-muted">${esc(rv.message)}</p>
            <div class="text-xs text-muted mt-2">${esc(rv.date)}</div>
          </div>`).join('')}
      </div>
    </div>

    <!-- Nearby Hotels & Restaurants on this route -->
    ${(hRes.matches.length || rRes.matches.length) ? `
      <div class="mt-6">
        <h3 class="font-extrabold text-xl text-navy mb-3">Nearby Hotels &amp; Restaurants in ${esc(b.from)} &amp; ${esc(b.to)}</h3>
        <div class="grid grid-3">
          ${hRes.matches.slice(0,2).map(renderNearbyHotelCard).join('')}
          ${rRes.matches.slice(0,2).map(renderNearbyRestaurantCard).join('')}
        </div>
      </div>` : ''}
  </div>`;
}

function openBusQuickReviewModal(busId) {
  const b = store.getState().buses.find(x => x.id === busId);
  if (!b) return;
  window.__rateVal = 5;
  openModal(
    `Write a Review — ${esc(b.name)}`,
    `<form onsubmit="submitQuickBusReview(event,'${b.id}')" class="flex-col gap-3">
      <div class="form-group"><label class="form-label">Your Name</label><input class="form-control" name="user" value="${esc(store.getState().currentUser?.fullName || '')}" required placeholder="Enter your name" /></div>
      <div class="text-center" id="starPicker">
        ${[1,2,3,4,5].map(n => `<button type="button" class="star-btn filled" onclick="setRateStar(${n})">★</button>`).join('')}
      </div>
      <div class="form-group"><label class="form-label">Your Experience</label><textarea class="form-control" name="msg" required placeholder="Share comfort, punctuality, staff experience..."></textarea></div>
      <button type="submit" class="btn btn-yellow w-full">Post Review</button>
    </form>`, '', 'modal-sm'
  );
}
function submitQuickBusReview(e, busId) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const b = store.getState().buses.find(x => x.id === busId);
  if (!b) return;
  store.update(s => {
    s.feedback.unshift({ id: uid('FB'), user: String(fd.get('user')).trim(), category: 'Bus Rating', target: b.name, rating: window.__rateVal || 5, message: String(fd.get('msg')).trim(), date: todayStr(0), status: 'Open' });
    s.logActivity(`New ${window.__rateVal || 5}★ review posted for ${b.name}`);
  });
  closeModal();
  toast('Review posted & synced to Admin Feedback!');
}

// =====================================================================
// 9. BUS SEARCH & FILTERS PAGE
// =====================================================================
function operatorLogoHtml(operator, size = 20) {
  if (!/apsrtc/i.test(String(operator || ''))) return '';
  return `<img class="apsrtc-logo" src="/apsrtc-logo.png" alt="" aria-hidden="true" width="${size}" height="${size}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:contain;background:#fff;vertical-align:middle;flex-shrink:0;display:inline-block;" />`;
}

const FILTER_ICONS = {
  woman: `<svg width="24" height="24" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#fde8ef"/><path d="M8.5 14c0-3.7 2.4-6.3 5.5-6.3s5.5 2.6 5.5 6.3v3.5c0 .7-.5 1.2-1.2 1.2H9.7c-.7 0-1.2-.5-1.2-1.2V14z" fill="#2d1e2f"/><circle cx="14" cy="13.8" r="4.1" fill="#f7c8a8"/><path d="M7.8 24c1-3.3 3.4-5 6.2-5s5.2 1.7 6.2 5" fill="#e11d48"/><path d="M12.7 15.1c.7.6 1.9.6 2.6 0" stroke="#9f1239" stroke-width="1" stroke-linecap="round"/><circle cx="12.5" cy="13.2" r=".6" fill="#2d1e2f"/><circle cx="15.5" cy="13.2" r=".6" fill="#2d1e2f"/></svg>`,
  crown: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-1.5-10-4.5 4L12 6l-3 6-4.5-4L3 18z"/><path d="M5 21h14"/></svg>`,
  ac: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5"/></svg>`,
  seater: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4a1.5 1.5 0 0 1 3 0v9h6a2 2 0 0 1 2 2v2H8a2 2 0 0 1-2-2V5.5A1.5 1.5 0 0 1 7 4z"/><path d="M6 19h13M10 17v2M16 17v2"/></svg>`,
  nonac: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2v20M2 12h20M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/><path d="M3 3l18 18"/></svg>`,
  sleeper: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 17h18M3 17v2M21 17v2"/><path d="M5 10V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  track: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a6 6 0 0 1 6 6c0 4.5-6 10-6 10S6 12.5 6 8a6 6 0 0 1 6-6z"/><circle cx="12" cy="8" r="2"/><path d="M4.5 17.5c-1.1.5-1.7 1.2-1.7 1.9 0 1.4 4.1 2.6 9.2 2.6s9.2-1.2 9.2-2.6c0-.7-.6-1.4-1.7-1.9"/></svg>`,
  safety: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.3l2.4 2.4 4.7-4.8"/></svg>`,
  volvo9600: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><path d="M17.3 6.7L20.5 3.5M17 3.5h3.5V7M5 11.5h14M5 14h14"/></svg>`,
  reschedule: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 9.5h17"/><text x="12" y="16.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="currentColor" stroke="none">FREE</text></svg>`,
  offers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 2.5s4.5 3.8 4.5 9.3a5 5 0 1 1-10 0c0-2.1 1-3.9 2-5.1.1 1.4.8 2.3 1.7 2.6-.1-2.5.4-5.1 1.8-6.8z"/><path d="M10.2 15.2l3.6-3.6"/><circle cx="10.2" cy="12" r=".7" fill="currentColor" stroke="none"/><circle cx="13.8" cy="15.2" r=".7" fill="currentColor" stroke="none"/></svg>`,
  newbus: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="14" rx="3"/><path d="M5 10.5h14M8.5 17.5v2.5M15.5 17.5v2.5"/><circle cx="8.5" cy="14" r=".8" fill="currentColor" stroke="none"/><circle cx="15.5" cy="14" r=".8" fill="currentColor" stroke="none"/></svg>`,
  sunrise: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 4v3M5.6 8.6l2 2M18.4 8.6l-2 2M7 15a5 5 0 0 1 10 0M3 16h18M7 19h10"/></svg>`,
  sun: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="3.6"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4"/></svg>`,
  sunset: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v2.5M6.3 9l1.8 1.8M17.7 9l-1.8 1.8M7 15a5 5 0 0 1 10 0"/><path d="M3 16h18M6.5 19h11" opacity=".8"/><path d="M14.5 14a3.5 3.5 0 0 1 5.3-1.2" opacity=".65"/></svg>`,
  moon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M15.8 14.4a6.2 6.2 0 0 1-6.5-8.5 6.8 6.8 0 1 0 9.6 8.3c-1 .2-2.1.3-3.1.2z"/><circle cx="16.5" cy="7.5" r="1.2"/><circle cx="19.5" cy="10.2" r=".8"/></svg>`,
  chevron: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`
};

function toggleFilterExp(key) {
  const arr = ui.filters.exp;
  const idx = arr.indexOf(key);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(key);
  render();
}

function toggleFilterTag(key) {
  const arr = ui.filters.tags;
  const idx = arr.indexOf(key);
  if (idx >= 0) arr.splice(idx, 1);
  else {
    if (key === 'ac') { const i = arr.indexOf('nonac'); if (i >= 0) arr.splice(i, 1); }
    if (key === 'nonac') { const i = arr.indexOf('ac'); if (i >= 0) arr.splice(i, 1); }
    arr.push(key);
  }
  render();
}

function toggleFilterDepSlot(key) {
  const arr = ui.filters.depSlots;
  const idx = arr.indexOf(key);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(key);
  render();
}

function toggleFilterOperator(op) {
  const arr = ui.filters.operators;
  const idx = arr.indexOf(op);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(op);
  render();
}

function handlePriceRangeInput(which, val) {
  const minBound = 200, maxBound = 4000, minGap = 50;
  let num = Number(val);
  if (which === 'min') {
    num = Math.min(num, ui.filters.maxPrice - minGap);
    ui.filters.minPrice = Math.max(minBound, num);
    const el = document.getElementById('priceMinSlider');
    if (el) el.value = ui.filters.minPrice;
  } else {
    num = Math.max(num, ui.filters.minPrice + minGap);
    ui.filters.maxPrice = Math.min(maxBound, num);
    const el = document.getElementById('priceMaxSlider');
    if (el) el.value = ui.filters.maxPrice;
  }
  const minPct = ((ui.filters.minPrice - minBound) / (maxBound - minBound)) * 100;
  const maxPct = ((ui.filters.maxPrice - minBound) / (maxBound - minBound)) * 100;
  const fill = document.getElementById('priceRangeFill');
  if (fill) { fill.style.left = minPct + '%'; fill.style.width = (maxPct - minPct) + '%'; }
  const minLbl = document.getElementById('priceMinLabel');
  const maxLbl = document.getElementById('priceMaxLabel');
  if (minLbl) minLbl.textContent = '₹' + ui.filters.minPrice;
  if (maxLbl) maxLbl.textContent = '₹' + ui.filters.maxPrice;
}

function getFilteredBuses(opts = {}) {
  const { from, to } = opts.ignoreRoute ? { from: '', to: '' } : ui.searchQuery;
  const f = ui.filters;
  const activeOffers = (store.getState().offers || []).filter(o => o.active);
  const exp = f.exp || [];
  const tags = f.tags || [];
  const depSlots = f.depSlots || [];
  const ops = f.operators || [];
  const minP = f.minPrice ?? 200;
  const maxP = f.maxPrice ?? 4000;

  const baseBuses = store.getState().buses;
  let candidateBuses = baseBuses;
  if (!opts.ignoreRoute && from && to && typeof window !== 'undefined' && window.APSRTC_DATA) {
    const fCity = resolveCityForLocation(from);
    const tCity = resolveCityForLocation(to);
    const apBuses = window.APSRTC_DATA.getRouteBuses(fCity, tCity, baseBuses, mergeCityPoints);
    if (apBuses.length) candidateBuses = [...baseBuses, ...apBuses];
  }

  let list = candidateBuses.filter(b => {
    if (from && !matchesBusLocation(from, b.from, b.boardingPoints, b.intermediateStops)) return false;
    if (to && !matchesBusLocation(to, b.to, b.droppingPoints, b.intermediateStops)) return false;

    if (b.price < minP || b.price > maxP) return false;
    if (ops.length && !ops.includes(b.operator)) return false;

    // Personalised experiences
    if (exp.includes('women') && !((b.ladiesSeats || []).length > 0)) return false;
    if (exp.includes('volvo') && !/volvo/i.test(`${b.name} ${b.operator} ${b.busType || ''}`)) return false;

    // Bus Type & feature tags
    const seatTags = tags.filter(t => t === 'seater' || t === 'sleeper');
    if (seatTags.length) {
      const hasSeater = b.layoutType === 'Seater' || b.layoutType === 'Seater + Sleeper';
      const hasSleeper = b.layoutType === 'Sleeper' || b.layoutType === 'Seater + Sleeper';
      const ok = (seatTags.includes('seater') && hasSeater) || (seatTags.includes('sleeper') && hasSleeper);
      if (!ok) return false;
    }
    if (tags.includes('ac') && b.acType !== 'AC') return false;
    if (tags.includes('nonac') && b.acType !== 'Non-AC') return false;
    if (tags.includes('track') && !(b.amenities || []).some(a => /track/i.test(a))) return false;
    if (tags.includes('safety') && !((b.amenities || []).some(a => /safety|emergency|cctv/i.test(a)) || b.rating >= 4.5)) return false;
    if (tags.includes('volvo9600') && !/volvo/i.test(`${b.name} ${b.operator} ${b.busType || ''}`)) return false;
    if (tags.includes('reschedule') && !(b.operator === 'APSRTC' || b.rating >= 4.4 || (b.amenities || []).some(a => /resched|cancel/i.test(a)))) return false;
    if (tags.includes('offers') && !activeOffers.some(o => o.agency === 'All Operators' || o.agency.toLowerCase() === b.operator.toLowerCase())) return false;
    if (tags.includes('new') && !(b.rating >= 4.6 || /express|luxe|royal|b11r|new/i.test(b.name))) return false;

    // Departure time slots (OR across selected slots)
    if (depSlots.length) {
      const hr = parseInt((b.departureTime || '00').split(':')[0], 10);
      const matches = depSlots.some(slot => {
        if (slot === 'before10') return hr < 10;
        if (slot === '10to5') return hr >= 10 && hr < 17;
        if (slot === '5to11') return hr >= 17 && hr < 23;
        if (slot === 'after11') return hr >= 23;
        return false;
      });
      if (!matches) return false;
    }
    return true;
  });

  if (f.sort === 'priceAsc') list.sort((a,b) => a.price - b.price);
  else if (f.sort === 'priceDesc') list.sort((a,b) => b.price - a.price);
  else if (f.sort === 'dep') list.sort((a,b) => a.departureTime.localeCompare(b.departureTime));
  else list.sort((a,b) => b.rating - a.rating);
  return list;
}

function renderFilterSidebarHtml() {
  const allBuses = store.getState().buses;
  const allOps = Array.from(new Set(allBuses.map(b => b.operator))).sort();
  const f = ui.filters;
  const minP = f.minPrice ?? 200;
  const maxP = f.maxPrice ?? 4000;
  const minPct = ((minP - 200) / (4000 - 200)) * 100;
  const maxPct = ((maxP - 200) / (4000 - 200)) * 100;

  const busTypeItems = [
    ['ac', 'AC', FILTER_ICONS.ac],
    ['seater', 'Seater', FILTER_ICONS.seater],
    ['nonac', 'Non AC', FILTER_ICONS.nonac],
    ['sleeper', 'Sleeper', FILTER_ICONS.sleeper],
    ['track', 'Bus Track', FILTER_ICONS.track],
    ['safety', 'Bus Safety', FILTER_ICONS.safety],
    ['volvo9600', 'Volvo 9600', FILTER_ICONS.volvo9600],
    ['reschedule', 'Reschedule', FILTER_ICONS.reschedule],
    ['offers', 'Offers', FILTER_ICONS.offers],
    ['new', 'New Buses', FILTER_ICONS.newbus]
  ];
  const depTimeItems = [
    ['before10', 'Before 10 AM', FILTER_ICONS.sunrise],
    ['10to5', '10 AM - 5 PM', FILTER_ICONS.sun],
    ['5to11', '5 PM - 11 PM', FILTER_ICONS.sunset],
    ['after11', 'After 11 PM', FILTER_ICONS.moon]
  ];

  return `
      <aside class="flt-sidebar filter-card">
        <div class="flt-header">
          <h3 class="flt-title">Filters</h3>
          <button type="button" class="flt-clear" onclick="resetFilters()">Clear All</button>
        </div>

        <div class="flt-section">
          <div class="flt-exp-heading">Personalised experiences:</div>
          <div class="flt-exp-row">
            <button type="button" class="flt-exp-pill ${(f.exp||[]).includes('women')?'active':''}" onclick="toggleFilterExp('women')">
              ${FILTER_ICONS.woman}
              <span>Women Travellers</span>
            </button>
            <button type="button" class="flt-exp-pill ${(f.exp||[]).includes('volvo')?'active':''}" onclick="toggleFilterExp('volvo')">
              ${FILTER_ICONS.crown}
              <span>Volvo Buses</span>
            </button>
          </div>
        </div>

        <div class="flt-section">
          <div class="flt-label">Bus Type</div>
          <div class="flt-type-grid">
            ${busTypeItems.map(([key, label, icon]) => `
              <button type="button" class="flt-type-tile ${(f.tags||[]).includes(key)?'active':''}" onclick="toggleFilterTag('${key}')">
                <span class="flt-tile-icon">${icon}</span>
                <span class="flt-tile-label">${label}</span>
              </button>`).join('')}
          </div>
        </div>

        <div class="flt-section">
          <div class="flt-label">Price Range</div>
          <div class="flt-range-wrap">
            <div class="flt-range-track"></div>
            <div class="flt-range-fill" id="priceRangeFill" style="left:${minPct}%;width:${maxPct - minPct}%;"></div>
            <input id="priceMinSlider" class="flt-range-input" type="range" min="200" max="4000" step="50" value="${minP}" oninput="handlePriceRangeInput('min', this.value)" onchange="render()" aria-label="Minimum price" />
            <input id="priceMaxSlider" class="flt-range-input" type="range" min="200" max="4000" step="50" value="${maxP}" oninput="handlePriceRangeInput('max', this.value)" onchange="render()" aria-label="Maximum price" />
          </div>
          <div class="flt-range-labels">
            <span id="priceMinLabel">₹${minP}</span>
            <span id="priceMaxLabel">₹${maxP}</span>
          </div>
        </div>

        <div class="flt-section">
          <div class="flt-label">Departure Time</div>
          <div class="flt-time-grid">
            ${depTimeItems.map(([key, label, icon]) => `
              <button type="button" class="flt-time-tile ${(f.depSlots||[]).includes(key)?'active':''}" onclick="toggleFilterDepSlot('${key}')">
                <span class="flt-time-icon">${icon}</span>
                <span class="flt-time-label">${label}</span>
              </button>`).join('')}
          </div>
        </div>

        <div class="flt-accordion ${f.partnerOpen?'open':''}">
          <button type="button" class="flt-accordion-btn" onclick="ui.filters.partnerOpen=!ui.filters.partnerOpen;render();">
            <span>Bus Partner${(f.operators||[]).length ? ` (${f.operators.length})` : ''}</span>
            <span class="flt-chevron">${FILTER_ICONS.chevron}</span>
          </button>
          ${f.partnerOpen ? `
            <div class="flt-accordion-body">
              ${allOps.map(op => {
                const count = allBuses.filter(b => b.operator === op).length;
                const checked = (f.operators || []).includes(op);
                return `
                  <label class="flt-op-row">
                    <input type="checkbox" ${checked?'checked':''} onchange="toggleFilterOperator('${esc(op)}')" />
                    <span class="flt-op-name" style="display:inline-flex;align-items:center;gap:6px;">${operatorLogoHtml(op, 20)}${esc(op)}</span>
                    <span class="flt-op-count">${count}</span>
                  </label>`;
              }).join('')}
            </div>` : ''}
        </div>
      </aside>`;
}

function renderSearchPage() {
  const list = getFilteredBuses();
  const f = ui.filters;

  return `
  <div style="background:var(--navy-900);color:#fff;padding:18px 0;">
    <div class="container">
      ${renderUnifiedSearchBar('search')}
      <div class="flex justify-end mt-2">
        <button type="button" class="text-xs font-semibold" style="color:var(--yellow-300);" onclick="showAllBuses()">Show All Buses</button>
      </div>
    </div>
  </div>

  <div class="container section" style="padding-top:28px;">
    <div class="search-layout">
      ${renderFilterSidebarHtml()}

      <div>
        <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
          <div>
            <h2 class="text-xl font-extrabold text-navy">${list.length} Bus${list.length===1?'':'es'} Found</h2>
            <p class="text-xs text-muted">${ui.searchQuery.from || 'All Origins'} → ${ui.searchQuery.to || 'All Destinations'} &bull; ${esc(ui.searchQuery.date)}</p>
          </div>
          <select class="form-control" style="width:190px;" onchange="ui.filters.sort=this.value;render();">
            <option value="rating" ${f.sort==='rating'?'selected':''}>Sort: Top Rated</option>
            <option value="priceAsc" ${f.sort==='priceAsc'?'selected':''}>Sort: Price Low → High</option>
            <option value="priceDesc" ${f.sort==='priceDesc'?'selected':''}>Sort: Price High → Low</option>
            <option value="dep" ${f.sort==='dep'?'selected':''}>Sort: Earliest Departure</option>
          </select>
        </div>

        ${list.length === 0 ? `
          <div class="card card-body text-center" style="padding:42px 20px;">
            <div style="font-size:40px;margin-bottom:10px;">🚌</div>
            <h3 class="font-bold text-navy text-lg">No direct buses found for ${esc(ui.searchQuery.from || 'this origin')} → ${esc(ui.searchQuery.to || 'this destination')}</h3>
            <p class="text-sm text-muted mt-1 mb-4">Below are nearby hotels &amp; restaurants based on your searched location, or browse all buses.</p>
            <button class="btn btn-yellow" onclick="resetFilters();showAllBuses();">Show All Available Buses</button>
          </div>` : `
          <div class="flex-col gap-4">
            ${list.map(b => renderBusResultRow(b)).join('')}
          </div>`}

        <!-- Dynamic Location-Based Nearby Hotels & Restaurants -->
        ${(() => {
          const st = store.getState();
          const searchCities = [ui.searchQuery.from, ui.searchQuery.to].filter(Boolean);
          const hRes = filterByRouteLocations(st.hotels, searchCities);
          const rRes = filterByRouteLocations(st.restaurants, searchCities);
          const hList = hRes.matches.length ? hRes.matches : (list.length === 0 ? st.hotels : []);
          const rList = rRes.matches.length ? rRes.matches : (list.length === 0 ? st.restaurants : []);
          const headingCity = searchCities.join(' & ') || 'Popular Hubs';
          if (!hList.length && !rList.length) return '';
          return `
          <div class="mt-6" style="border-top:2px solid var(--border);padding-top:26px;">
            <div class="flex justify-between items-center mb-3 flex-wrap gap-2">
              <div>
                <h3 class="text-xl font-extrabold text-navy">Nearby Hotels &amp; Restaurants ${searchCities.length ? `— ${esc(headingCity)}` : ''}</h3>
                <p class="text-xs text-muted">${(hRes.matches.length || rRes.matches.length) ? 'Updated automatically based on your searched route locations.' : 'No exact city match found — showing all partner hotels & restaurants.'}</p>
              </div>
              <div class="flex gap-2">
                <button class="btn btn-outline btn-sm" onclick="navigate('/hotels')">All Hotels</button>
                <button class="btn btn-outline btn-sm" onclick="navigate('/restaurants')">All Restaurants</button>
              </div>
            </div>
            ${hList.length ? `<div class="text-sm font-bold text-navy mb-2">🏨 Hotels (${hList.length})</div><div class="grid grid-2 mb-4">${hList.map(renderNearbyHotelCard).join('')}</div>` : ''}
            ${rList.length ? `<div class="text-sm font-bold text-navy mb-2">🍽️ Restaurants (${rList.length})</div><div class="grid grid-2">${rList.map(renderNearbyRestaurantCard).join('')}</div>` : ''}
          </div>`;
        })()}
      </div>
    </div>
  </div>`;
}

function resetFilters() {
  ui.filters = {
    exp: [],
    tags: [],
    minPrice: 200,
    maxPrice: 4000,
    depSlots: [],
    operators: [],
    partnerOpen: false,
    sort: 'rating'
  };
  render();
}

function renderBusResultRow(b) {
  const avail = getAvailableSeatCount(b);
  return `
  <div class="card card-hover" style="overflow:hidden;cursor:pointer;" onclick="openBusDetailsPage('${b.id}')">
    <div class="grid result-row-grid" style="grid-template-columns:220px 1fr 185px;gap:0;">
      <div style="position:relative;min-height:175px;background:var(--navy-900);">
        <img src="${esc(b.image)}" alt="${esc(b.name)}" style="width:100%;height:100%;object-fit:cover;${/apsrtc/i.test(b.operator)?'object-position:78% center;':''}" onerror="imgErr(this,'${esc(b.operator)}')" />
        <span class="rating-pill" style="position:absolute;top:10px;left:10px;">${ICONS.star} ${b.rating}</span>
      </div>
      <div class="card-body">
        <div class="flex flex-wrap gap-2 items-center mb-1">
          <span class="badge badge-navy" style="display:inline-flex;align-items:center;gap:5px;">${operatorLogoHtml(b.operator, 18)}${esc(b.operator)}</span>
          <span class="badge badge-gray">${esc(b.regNo)}</span>
          <span class="badge badge-yellow">${esc(b.acType)}</span>
          <span class="badge badge-blue">${esc(b.layoutType)}</span>
        </div>
        <h3 class="font-bold text-lg text-navy">${esc(b.name)}</h3>
        <div class="flex items-center gap-4 mt-3 flex-wrap">
          <div><div class="text-xl font-extrabold text-navy">${esc(b.departureTime)}</div><div class="text-xs font-semibold text-muted">${esc(b.from)}</div></div>
          <div class="text-center text-xs text-muted" style="flex:1;min-width:90px;">
            <div class="font-semibold">${esc(b.duration)}</div>
            <div style="border-top:2px dashed var(--border-strong);margin:4px 0;"></div>
            <div>${b.distance || 300} km</div>
          </div>
          <div><div class="text-xl font-extrabold text-navy">${esc(b.arrivalTime)}</div><div class="text-xs font-semibold text-muted">${esc(b.to)}</div></div>
        </div>
        <div class="text-xs text-muted mt-3">
          <strong>Boarding:</strong> ${esc(formatPointsSummary(b.boardingPoints, 4))}<br/>
          <strong>Dropping:</strong> ${esc(formatPointsSummary(b.droppingPoints, 4))}
        </div>
      </div>
      <div class="card-body flex-col justify-between items-center text-center" style="border-left:1px solid var(--border);background:var(--navy-50);">
        <div>
          <div class="text-xs text-muted">Ticket Price</div>
          <div class="font-extrabold text-2xl text-navy">${fmtINR(b.price)}</div>
          ${b.sleeperPrice && b.layoutType === 'Seater + Sleeper' ? `<div class="text-xs text-muted">Sleeper ${fmtINR(b.sleeperPrice)}</div>` : ''}
          <div class="badge badge-green mt-2">${avail} Seats Available</div>
        </div>
        <div class="flex-col gap-2 w-full mt-3">
          <button class="btn btn-yellow w-full" onclick="event.stopPropagation();selectBusToBook('${b.id}')">Select Seats</button>
          <button class="btn btn-outline btn-sm w-full" onclick="event.stopPropagation();openBusDetailsPage('${b.id}')">Bus Details</button>
        </div>
      </div>
    </div>
  </div>`;
}

// =====================================================================
// 10. REALISTIC SEAT SELECTION & CHECKOUT PAGE
// =====================================================================
function renderBusSeatPage(busId) {
  const st = store.getState();
  const bus = findBusAnywhere(busId);
  if (!bus) {
    return `<div class="container section text-center"><h2>Bus not found</h2><button class="btn btn-primary mt-4" onclick="navigate('/home')">Back to Home</button></div>`;
  }
  if (ui.seatState.busId !== busId) {
    ui.seatState = { busId, deck: 'lower', selectedSeats: [], priceFilter: 'all', couponInput: '', appliedCoupon: null, passengers: {} };
  }

  const cfg = getBusSeatConfig(bus);
  const sel = ui.seatState.selectedSeats;
  const priceFilter = ui.seatState.priceFilter || 'all';
  const uniquePrices = Array.from(new Set(Object.values(cfg.seatMap).map(s => s.price))).sort((a, b) => a - b);

  const legendIcon = (variant) => {
    const stroke = variant === 'female' ? '#ec6a95'
      : variant === 'male' ? '#60a5fa'
      : variant === 'female-booked' ? '#ec6a95'
      : variant === 'booked' ? '#c2c8d0'
      : variant === 'selected' ? '#15803d'
      : '#a8b0ba';
    const fill = variant === 'female-booked' ? '#f8d2df'
      : variant === 'booked' ? '#d9dde2'
      : variant === 'selected' ? '#16a34a'
      : '#ffffff';
    return `<svg class="rb-legend-svg" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="4" y="3" width="20" height="20" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
      <rect x="2.5" y="10" width="3" height="10" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
      <rect x="22.5" y="10" width="3" height="10" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
      <rect x="7" y="21" width="14" height="3.2" rx="1.6" fill="${variant==='selected'?'#bbf7d0':stroke}" opacity="${variant==='available'?0.45:0.95}"/>
    </svg>`;
  };

  const steeringWheelSvg = `<svg class="rb-wheel-svg" viewBox="0 0 40 40" fill="none" aria-label="Driver">
    <circle cx="20" cy="20" r="15.5" stroke="#6b7280" stroke-width="3.2"/>
    <circle cx="20" cy="20" r="3.4" stroke="#6b7280" stroke-width="2.6"/>
    <path d="M5.5 18.5C10.5 16.2 29.5 16.2 34.5 18.5" stroke="#6b7280" stroke-width="3" stroke-linecap="round"/>
    <path d="M17.2 22.4L14.5 34.5M22.8 22.4L25.5 34.5" stroke="#6b7280" stroke-width="3" stroke-linecap="round"/>
  </svg>`;

  const baseTotal = sel.reduce((sum, sid) => sum + (cfg.seatMap[sid]?.price || bus.price), 0);
  const coupon = ui.seatState.appliedCoupon;
  let discount = 0;
  if (coupon) discount = Math.min(500, Math.round(baseTotal * coupon.discount / 100));
  const tax = Math.round((baseTotal - discount) * st.settings.taxPercent / 100);
  const grandTotal = Math.max(0, baseTotal - discount + tax);

  return `
  <div style="background:var(--navy-900);color:#fff;padding:18px 0;">
    <div class="container flex justify-between items-center flex-wrap gap-3">
      <div>
        <button class="text-xs" style="color:var(--yellow-300);margin-bottom:4px;" onclick="navigate('/search')">← Back to Search Results</button>
        <h2 class="text-xl font-extrabold">${esc(bus.name)} <span class="badge badge-yellow" style="vertical-align:middle;margin-left:6px;">${esc(bus.acType)} • ${esc(bus.layoutType)}</span></h2>
        <div class="text-sm" style="color:rgba(255,255,255,.8);display:flex;align-items:center;flex-wrap:wrap;gap:6px;"><span style="display:inline-flex;align-items:center;gap:5px;">${operatorLogoHtml(bus.operator, 22)}${esc(bus.operator)}</span> (${esc(bus.regNo)}) &bull; ${esc(bus.from)} → ${esc(bus.to)} &bull; ${esc(bus.departureTime)} – ${esc(bus.arrivalTime)} &bull; ${esc(ui.searchQuery.date)}</div>
      </div>
      <span class="rating-pill" style="font-size:14px;">${ICONS.star} ${bus.rating}</span>
    </div>
  </div>

  <div class="container section" style="padding-top:26px;">
    <div class="grid seat-page-grid ${cfg.layoutType==='Seater'?'seat-page-single':'seat-page-dual'}" style="gap:24px;align-items:start;">
      <!-- LEFT: BUS DECK LAYOUT -->
      <div class="rb-panel">
        <div class="rb-legend-row">
          <div class="rb-legend-item">${legendIcon('available')}<span>Available</span></div>
          <div class="rb-legend-item">${legendIcon('female')}<span>For Female</span></div>
          <div class="rb-legend-item">${legendIcon('male')}<span>For Male</span></div>
          <div class="rb-legend-item">${legendIcon('female-booked')}<span>Female booked</span></div>
          <div class="rb-legend-item">${legendIcon('booked')}<span>Booked</span></div>
          ${sel.length > 0 ? `<div class="rb-legend-item">${legendIcon('selected')}<span>Selected (${sel.length})</span></div>` : ''}
        </div>

        ${uniquePrices.length > 1 ? `
          <div class="rb-price-filters">
            <button type="button" class="rb-filter-pill ${priceFilter==='all'?'active':''}" onclick="ui.seatState.priceFilter='all';render();">All</button>
            ${uniquePrices.map(pr => `
              <button type="button" class="rb-filter-pill ${String(priceFilter)===String(pr)?'active':''}" onclick="ui.seatState.priceFilter=${pr};render();">${fmtINR(pr)}</button>`).join('')}
          </div>` : ''}

        <div class="rb-decks-wrap ${cfg.layoutType==='Seater'?'single-deck':'dual-deck'}">
          <div class="rb-deck-card ${cfg.layoutType==='Seater'?'rb-deck-seater':(cfg.layoutType==='Sleeper'?'rb-deck-sleeper':'rb-deck-combo-lower')}">
            <div class="rb-deck-header">
              <span class="rb-deck-title">Lower</span>
              ${steeringWheelSvg}
            </div>
            ${renderBusDeckHtml(cfg, 'lower', sel, priceFilter)}
          </div>

          ${cfg.layoutType !== 'Seater' ? `
          <div class="rb-deck-card rb-deck-sleeper">
            <div class="rb-deck-header">
              <span class="rb-deck-title">Upper</span>
            </div>
            ${renderBusDeckHtml(cfg, 'upper', sel, priceFilter)}
          </div>` : ''}
        </div>
      </div>

      <!-- RIGHT: SUMMARY, COUPON & PASSENGER FORM -->
      <div class="flex-col gap-4">
        <div class="card card-body">
          <h3 class="font-bold text-lg text-navy mb-3">Booking Summary</h3>
          ${sel.length === 0 ? `
            <div class="text-center" style="padding:26px 10px;background:var(--navy-50);border-radius:10px;border:1.5px dashed var(--border-strong);">
              <div style="font-size:30px;">💺</div>
              <div class="font-bold text-navy mt-2">No seats selected yet</div>
              <div class="text-xs text-muted mt-1">Click on any available seat in the bus layout to begin.</div>
            </div>` : `
            <div class="flex flex-wrap gap-2 mb-3">
              ${sel.map(id => {
                const sObj = cfg.seatMap[id];
                return `<span class="badge badge-green" style="padding:5px 10px;">${esc(id)} — ${esc(sObj.kind==='sleeper'?'Berth':'Seat')} (${fmtINR(sObj.price)}) <button onclick="toggleSeat('${id}')" style="margin-left:4px;color:#fff;font-weight:bold;">×</button></span>`;
              }).join('')}
            </div>
            <div class="text-sm flex-col gap-2" style="background:var(--navy-50);padding:12px;border-radius:10px;">
              ${sel.map(id => {
                const sObj = cfg.seatMap[id];
                return `<div class="flex justify-between"><span>Seat <strong>${id}</strong> (${esc(sObj.label)})</span><span>${fmtINR(sObj.price)}</span></div>`;
              }).join('')}
              <div class="dropdown-divider"></div>
              <div class="flex justify-between"><span>Base Fare (${sel.length} seat${sel.length>1?'s':''})</span><strong>${fmtINR(baseTotal)}</strong></div>
              ${discount ? `<div class="flex justify-between text-green"><span>Coupon (${esc(coupon.code)} — ${coupon.discount}% off)</span><strong>-${fmtINR(discount)}</strong></div>` : ''}
              <div class="flex justify-between text-muted"><span>GST / Service Tax (${st.settings.taxPercent}%)</span><span>${fmtINR(tax)}</span></div>
              <div class="dropdown-divider"></div>
              <div class="flex justify-between text-lg font-extrabold text-navy"><span>Total Amount</span><span>${fmtINR(grandTotal)}</span></div>
            </div>

            <!-- Coupon Apply -->
            <div class="flex gap-2 mt-3">
              <input class="form-control" id="couponField" placeholder="Enter coupon (e.g. BUSGO20)" value="${esc(ui.seatState.couponInput)}" oninput="ui.seatState.couponInput=this.value" />
              <button type="button" class="btn btn-primary" onclick="applyCoupon('${bus.operator}')">Apply</button>
              ${coupon ? `<button type="button" class="btn btn-outline btn-sm" onclick="ui.seatState.appliedCoupon=null;ui.seatState.couponInput='';render();">Remove</button>` : ''}
            </div>
            <div class="text-xs text-muted mt-1">Available offers: ${st.offers.filter(o=>o.active).map(o=>`<button type="button" class="text-blue font-bold" style="margin-right:6px;" onclick="ui.seatState.couponInput='${esc(o.code)}';applyCoupon('${esc(bus.operator)}');">${esc(o.code)} (${o.discount}%)</button>`).join('')}</div>
          `}
        </div>

        ${sel.length > 0 ? `
        <form class="card card-body" onsubmit="proceedToPayment(event, '${bus.id}')">
          <h3 class="font-bold text-lg text-navy mb-3">Passenger Details</h3>
          <div class="grid grid-2" style="gap:10px;margin-bottom:14px;">
            <div class="form-group">
              <label class="form-label">Boarding Point (${(bus.boardingPoints||getCityPoints(bus.from)).length})</label>
              <select class="form-control" name="boarding" required>${((bus.boardingPoints&&bus.boardingPoints.length)?bus.boardingPoints:getCityPoints(bus.from)).map(p => {
                const { place } = extractCityAndPlace(ui.searchQuery.from);
                const selected = place && p.toLowerCase() === place.toLowerCase() ? 'selected' : '';
                return `<option ${selected}>${esc(p)}</option>`;
              }).join('')}</select>
            </div>
            <div class="form-group">
              <label class="form-label">Dropping Point (${(bus.droppingPoints||getCityPoints(bus.to)).length})</label>
              <select class="form-control" name="dropping" required>${((bus.droppingPoints&&bus.droppingPoints.length)?bus.droppingPoints:getCityPoints(bus.to)).map(p => {
                const { place } = extractCityAndPlace(ui.searchQuery.to);
                const selected = place && p.toLowerCase() === place.toLowerCase() ? 'selected' : '';
                return `<option ${selected}>${esc(p)}</option>`;
              }).join('')}</select>
            </div>
          </div>

          ${sel.map(sid => {
            const p = ui.seatState.passengers[sid] || { name: '', age: '', gender: cfg.seatMap[sid].status==='ladies'?'Female':'Male' };
            return `
            <div style="border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:10px;background:#fafcff;">
              <div class="text-xs font-bold text-navy mb-2">Passenger for Seat ${esc(sid)} (${esc(cfg.seatMap[sid].label)})</div>
              <div class="grid" style="grid-template-columns:1.5fr 78px 110px;gap:8px;">
                <input class="form-control" name="pName_${sid}" required placeholder="Full Name" value="${esc(p.name)}" oninput="savePassDraft('${sid}','name',this.value)" />
                <input class="form-control" type="number" min="1" max="110" name="pAge_${sid}" required placeholder="Age" value="${esc(p.age)}" oninput="savePassDraft('${sid}','age',this.value)" />
                <select class="form-control" name="pGender_${sid}" onchange="savePassDraft('${sid}','gender',this.value)">
                  <option ${p.gender==='Male'?'selected':''}>Male</option>
                  <option ${p.gender==='Female'?'selected':''}>Female</option>
                  <option ${p.gender==='Other'?'selected':''}>Other</option>
                </select>
              </div>
            </div>`;
          }).join('')}

          <div class="grid grid-2" style="gap:10px;margin-top:8px;">
            <div class="form-group">
              <label class="form-label">Contact Email</label>
              <input class="form-control" type="email" name="contactEmail" required value="${esc(st.currentUser?.email || '')}" placeholder="Ticket sent here" />
            </div>
            <div class="form-group">
              <label class="form-label">Contact Phone</label>
              <input class="form-control" name="contactPhone" required pattern="[0-9]{10}" value="${esc(st.currentUser?.phone || '')}" placeholder="10-digit mobile" />
            </div>
          </div>

          <button type="submit" class="btn btn-yellow btn-lg w-full mt-4">Proceed to Payment — ${fmtINR(grandTotal)}</button>
          <p class="text-xs text-muted text-center mt-2">${st.currentUser ? 'Logged in as ' + esc(st.currentUser.fullName) : 'You will be prompted to login before payment confirmation.'}</p>
        </form>` : ''}
      </div>
    </div>
  </div>`;
}

function renderBusDeckHtml(cfg, deck, selectedSeats, priceFilter = 'all') {
  const isBooked = (s) => s.status === 'booked' || s.status === 'femaleBooked';
  const isDimmed = (s) => priceFilter !== 'all' && String(s.price) !== String(priceFilter);
  const seatCls = (s) => {
    const dim = isDimmed(s) ? ' rb-dimmed' : '';
    if (s.status === 'femaleBooked') return 'rb-female-booked' + dim;
    if (s.status === 'booked') return 'rb-booked' + dim;
    if (selectedSeats.includes(s.id)) return 'rb-selected' + dim;
    if (s.status === 'ladies') return 'rb-ladies' + dim;
    if (s.status === 'male') return 'rb-male' + dim;
    return 'rb-available' + dim;
  };
  const statusText = (s) => {
    if (s.status === 'femaleBooked') return 'Booked (Female)';
    if (s.status === 'booked') return 'Booked';
    if (s.status === 'ladies') return 'For Female';
    if (s.status === 'male') return 'For Male';
    return 'Available';
  };
  const seaterBtn = (s, compact = false) => `
    <button type="button" class="rb-seat ${compact?'rb-seat-compact':''} ${seatCls(s)}" title="${esc(s.id)} • ${esc(s.label)} • ${fmtINR(s.price)} • ${statusText(s)}" ${isBooked(s)?'disabled':`onclick="toggleSeat('${s.id}')"`}>
      ${isBooked(s) ? '' : `<span class="rb-price">${fmtINR(s.price)}</span>`}
    </button>`;
  const berthBtn = (s) => `
    <button type="button" class="rb-berth ${seatCls(s)}" title="${esc(s.id)} • ${esc(s.label)} • ${fmtINR(s.price)} • ${statusText(s)}" ${isBooked(s)?'disabled':`onclick="toggleSeat('${s.id}')"`}>
      ${isBooked(s) ? '' : `<span class="rb-price">${fmtINR(s.price)}</span>`}
    </button>`;

  if (cfg.layoutType === 'Seater') {
    return `<div class="rb-seater-grid">` +
      cfg.lower.map((row, rIdx) => {
        if (rIdx === cfg.lower.length - 1) {
          // Back row: 5 seats across
          return row.map(s => seaterBtn(s)).join('');
        }
        return [
          row[0] ? seaterBtn(row[0]) : `<div class="rb-spacer"></div>`,
          row[1] ? seaterBtn(row[1]) : `<div class="rb-spacer"></div>`,
          `<div class="rb-aisle"></div>`,
          row[2] ? seaterBtn(row[2]) : `<div class="rb-spacer"></div>`,
          row[3] ? seaterBtn(row[3]) : `<div class="rb-spacer"></div>`
        ].join('');
      }).join('') +
      `</div>`;
  }

  if (cfg.layoutType === 'Sleeper') {
    return `<div class="rb-sleeper-grid">` +
      cfg[deck].map(row => `
        ${berthBtn(row.single)}
        <div class="rb-aisle"></div>
        ${berthBtn(row.double[0])}
        ${berthBtn(row.double[1])}
      `).join('') +
      `</div>`;
  }

  // Seater + Sleeper
  if (deck === 'lower') {
    return `<div class="rb-combo-lower">
      <div class="rb-combo-berths">
        ${cfg.lower.berths.map(b => berthBtn(b)).join('')}
      </div>
      <div class="rb-aisle"></div>
      <div class="rb-combo-seaters">
        ${cfg.lower.seaterRows.map(pair => `${seaterBtn(pair[0], true)}${seaterBtn(pair[1], true)}`).join('')}
      </div>
    </div>`;
  }
  return `<div class="rb-sleeper-grid">` +
    cfg.upper.map(row => `
      ${berthBtn(row.single)}
      <div class="rb-aisle"></div>
      ${berthBtn(row.double[0])}
      ${berthBtn(row.double[1])}
    `).join('') +
    `</div>`;
}

function toggleSeat(seatId) {
  const arr = ui.seatState.selectedSeats;
  const idx = arr.indexOf(seatId);
  if (idx >= 0) arr.splice(idx, 1);
  else {
    if (arr.length >= 6) return toast('You can select up to 6 seats per booking.', 'info');
    arr.push(seatId);
  }
  render();
}
function savePassDraft(sid, field, val) {
  if (!ui.seatState.passengers[sid]) ui.seatState.passengers[sid] = { name: '', age: '', gender: 'Male' };
  ui.seatState.passengers[sid][field] = val;
}
function applyCoupon(busOperator) {
  const code = String(ui.seatState.couponInput || '').trim().toUpperCase();
  if (!code) return toast('Please enter a coupon code.', 'error');
  const offer = store.getState().offers.find(o => o.active && o.code.toUpperCase() === code);
  if (!offer) return toast('Invalid or expired coupon code.', 'error');
  if (offer.validUntil < todayStr(0)) return toast('This coupon has expired.', 'error');
  if (offer.agency !== 'All Operators' && offer.agency.toLowerCase() !== busOperator.toLowerCase()) {
    return toast(`Coupon ${code} is valid only for ${offer.agency}.`, 'error');
  }
  ui.seatState.appliedCoupon = offer;
  toast(`Coupon ${offer.code} applied! ${offer.discount}% discount.`);
  render();
}

function proceedToPayment(e, busId) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const st = store.getState();
  const bus = findBusAnywhere(busId);
  if (!bus) return;

  const sel = [...ui.seatState.selectedSeats];
  const passengers = sel.map(sid => ({
    seat: sid,
    name: String(fd.get('pName_' + sid)).trim(),
    age: Number(fd.get('pAge_' + sid)),
    gender: String(fd.get('pGender_' + sid))
  }));
  const payload = {
    busId,
    boarding: String(fd.get('boarding')),
    dropping: String(fd.get('dropping')),
    contactEmail: String(fd.get('contactEmail')),
    contactPhone: String(fd.get('contactPhone')),
    passengers,
    seats: sel
  };

  if (!st.currentUser) {
    toast('Please login to confirm your booking.', 'info');
    return openLoginModal(() => openPaymentModal(payload));
  }
  openPaymentModal(payload);
}

const UPI_APPS = [
  {
    id: 'PhonePe', handle: '@ybl',
    logo: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#5f259f"/><text x="16" y="21.5" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="Arial,sans-serif">पे</text></svg>`
  },
  {
    id: 'Google Pay', handle: '@okaxis',
    logo: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.5" fill="#fff" stroke="#e2e8f0"/><path d="M23.2 16.3c0-.5 0-1-.1-1.5H16v2.9h4.1c-.2.9-.7 1.7-1.5 2.2v1.8h2.4c1.4-1.3 2.2-3.2 2.2-5.4z" fill="#4285F4"/><path d="M16 23.5c2 0 3.7-.7 4.9-1.8l-2.4-1.8c-.7.5-1.5.7-2.5.7-2 0-3.6-1.3-4.2-3.1H9.3v1.9c1.2 2.4 3.7 4.1 6.7 4.1z" fill="#34A853"/><path d="M11.8 17.5c-.1-.5-.2-1-.2-1.5s.1-1 .2-1.5v-1.9H9.3C8.8 13.6 8.5 14.8 8.5 16s.3 2.4.8 3.4l2.5-1.9z" fill="#FBBC05"/><path d="M16 11.4c1.1 0 2.1.4 2.9 1.1l2.1-2.1C19.7 9.2 18 8.5 16 8.5c-3 0-5.5 1.7-6.7 4.1l2.5 1.9c.6-1.8 2.2-3.1 4.2-3.1z" fill="#EA4335"/></svg>`
  },
  {
    id: 'Paytm', handle: '@paytm',
    logo: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#00baf2"/><text x="16" y="19.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#002e6e" font-family="Arial,sans-serif">Pay<tspan fill="#ffffff">tm</tspan></text></svg>`
  },
  {
    id: 'BHIM', handle: '@upi',
    logo: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#f8fafc" stroke="#e2e8f0"/><path d="M13 7l6.5 9L13 25h-3l6.5-9L10 7h3z" fill="#f58220"/><path d="M19 7l6.5 9L19 25h-3l6.5-9L16 7h3z" fill="#097939"/></svg>`
  },
  {
    id: 'Amazon Pay', handle: '@apl',
    logo: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#232f3e"/><text x="16" y="17.5" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff" font-family="Arial,sans-serif">pay</text><path d="M7.5 22c4.5 3.2 12.5 3.2 17 0" fill="none" stroke="#ff9900" stroke-width="2" stroke-linecap="round"/><path d="M22.5 21.5l2.2.5-.6 2.1" fill="none" stroke="#ff9900" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  }
];

const WALLET_APPS = [
  { id: 'Paytm Wallet', logo: UPI_APPS[2].logo },
  { id: 'PhonePe Wallet', logo: UPI_APPS[0].logo },
  { id: 'Amazon Pay', logo: UPI_APPS[4].logo },
  {
    id: 'MobiKwik',
    logo: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#0075ff"/><text x="16" y="21" text-anchor="middle" font-size="13.5" font-weight="800" fill="#ffffff" font-family="Arial,sans-serif">M</text></svg>`
  }
];

function selectUpiApp(appId, handle) {
  window.__selectedUpiApp = appId;
  document.querySelectorAll('.pay-app-tile[data-upi]').forEach(el => {
    el.classList.toggle('active', el.dataset.upi === appId);
  });
  const appInp = document.getElementById('payUpiAppInput');
  if (appInp) appInp.value = appId;
  const idInp = document.getElementById('payUpiIdInput');
  if (idInp) {
    const base = (idInp.value.split('@')[0] || 'busgo').trim();
    idInp.value = base + handle;
  }
}

function selectWalletApp(appId) {
  window.__selectedWalletApp = appId;
  document.querySelectorAll('.pay-app-tile[data-wallet]').forEach(el => {
    el.classList.toggle('active', el.dataset.wallet === appId);
  });
  const inp = document.getElementById('payWalletProviderInput');
  if (inp) inp.value = appId;
}

function formatCardNumberInput(el) {
  const digits = el.value.replace(/\D/g, '').slice(0, 16);
  el.value = digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatCardExpiryInput(el) {
  const digits = el.value.replace(/\D/g, '').slice(0, 4);
  el.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
}

function renderPaymentDetailsHtml(method, defaultPhone = '') {
  if (method === 'UPI (PhonePe / GPay)') {
    const selApp = window.__selectedUpiApp || 'PhonePe';
    const selObj = UPI_APPS.find(a => a.id === selApp) || UPI_APPS[0];
    return `
      <div class="pay-detail-box">
        <div class="form-label mb-2">Choose UPI App</div>
        <div class="pay-apps-grid">
          ${UPI_APPS.map(a => `
            <button type="button" class="pay-app-tile ${a.id===selApp?'active':''}" data-upi="${esc(a.id)}" onclick="selectUpiApp('${esc(a.id)}','${esc(a.handle)}')">
              ${a.logo}
              <span>${esc(a.id)}</span>
            </button>`).join('')}
        </div>
        <input type="hidden" id="payUpiAppInput" name="upiApp" value="${esc(selApp)}" />
        <div class="form-group mt-3">
          <label class="form-label" for="payUpiIdInput">UPI ID</label>
          <input class="form-control" id="payUpiIdInput" name="upiId" placeholder="yourname${esc(selObj.handle)}" value="busgo${esc(selObj.handle)}" pattern="[^\\s@]+@[^\\s@]+" title="Enter a valid UPI ID like name@ybl" required />
        </div>
      </div>`;
  }
  if (method === 'Credit / Debit Card') {
    return `
      <div class="pay-detail-box">
        <div class="flex justify-between items-center mb-2">
          <span class="form-label" style="margin:0;">Card Details</span>
          <span class="flex gap-1 items-center">
            <span class="pay-card-chip">VISA</span>
            <span class="pay-card-chip pay-card-mc">MC</span>
            <span class="pay-card-chip pay-card-rupay">RuPay</span>
          </span>
        </div>
        <div class="form-group mb-2">
          <label class="form-label" for="payCardNo">Card Number</label>
          <input class="form-control" id="payCardNo" name="cardNumber" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" oninput="formatCardNumberInput(this)" pattern="[0-9 ]{19}" title="Enter a 16-digit card number" required />
        </div>
        <div class="form-group mb-2">
          <label class="form-label" for="payCardName">Cardholder Name</label>
          <input class="form-control" id="payCardName" name="cardName" placeholder="Name on card" required />
        </div>
        <div class="grid grid-2" style="gap:10px;">
          <div class="form-group">
            <label class="form-label" for="payCardExp">Expiry (MM/YY)</label>
            <input class="form-control" id="payCardExp" name="cardExpiry" inputmode="numeric" maxlength="5" placeholder="08/28" oninput="formatCardExpiryInput(this)" pattern="(0[1-9]|1[0-2])/[0-9]{2}" title="Use MM/YY format" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="payCardCvv">CVV</label>
            <input class="form-control" id="payCardCvv" name="cardCvv" type="password" inputmode="numeric" maxlength="4" placeholder="•••" pattern="[0-9]{3,4}" title="Enter 3 or 4 digit CVV" required />
          </div>
        </div>
      </div>`;
  }
  if (method === 'Wallet') {
    const selWallet = window.__selectedWalletApp || 'Paytm Wallet';
    return `
      <div class="pay-detail-box">
        <div class="form-label mb-2">Select Wallet</div>
        <div class="pay-apps-grid pay-wallets-grid">
          ${WALLET_APPS.map(w => `
            <button type="button" class="pay-app-tile ${w.id===selWallet?'active':''}" data-wallet="${esc(w.id)}" onclick="selectWalletApp('${esc(w.id)}')">
              ${w.logo}
              <span>${esc(w.id)}</span>
            </button>`).join('')}
        </div>
        <input type="hidden" id="payWalletProviderInput" name="walletProvider" value="${esc(selWallet)}" />
        <div class="form-group mt-3">
          <label class="form-label" for="payWalletPhone">Registered Mobile Number</label>
          <input class="form-control" id="payWalletPhone" name="walletPhone" inputmode="numeric" maxlength="10" pattern="[0-9]{10}" placeholder="10-digit mobile number" value="${esc(defaultPhone)}" title="Enter a 10-digit mobile number" required />
        </div>
      </div>`;
  }
  // Net Banking
  return `
    <div class="pay-detail-box">
      <div class="form-group mb-2">
        <label class="form-label" for="payBankName">Select Bank</label>
        <select class="form-control" id="payBankName" name="bankName" required>
          <option value="State Bank of India">State Bank of India (SBI)</option>
          <option value="HDFC Bank">HDFC Bank</option>
          <option value="ICICI Bank">ICICI Bank</option>
          <option value="Axis Bank">Axis Bank</option>
          <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
          <option value="Canara Bank">Canara Bank</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label" for="payBankUser">Customer / User ID (Demo)</label>
        <input class="form-control" id="payBankUser" name="bankUserId" placeholder="e.g. demo1234" required />
      </div>
    </div>`;
}

function handlePaymentMethodChange(method) {
  const wrap = document.getElementById('paymentDetailsWrap');
  const phone = window.__pendingPayment?.contactPhone || '';
  if (wrap) wrap.innerHTML = renderPaymentDetailsHtml(method, phone);
  document.querySelectorAll('.pay-method-opt').forEach(el => {
    el.classList.toggle('active', el.dataset.method === method);
  });
}

function openPaymentModal(payload) {
  const st = store.getState();
  const bus = findBusAnywhere(payload.busId);
  const cfg = getBusSeatConfig(bus);
  const baseTotal = payload.seats.reduce((sum, sid) => sum + (cfg.seatMap[sid]?.price || bus.price), 0);
  const coupon = ui.seatState.appliedCoupon;
  const discount = coupon ? Math.min(500, Math.round(baseTotal * coupon.discount / 100)) : 0;
  const tax = Math.round((baseTotal - discount) * st.settings.taxPercent / 100);
  const totalAmount = Math.max(0, baseTotal - discount + tax);
  window.__pendingPayment = { ...payload, baseTotal, discount, tax, totalAmount, couponCode: coupon?.code || '' };
  window.__selectedUpiApp = 'PhonePe';
  window.__selectedWalletApp = 'Paytm Wallet';
  const defaultMethod = 'UPI (PhonePe / GPay)';

  openModal(
    'Complete Secure Payment (Demo)',
    `<div class="flex-col gap-3">
      <div style="background:var(--navy-50);padding:12px 14px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div class="font-bold text-navy">${esc(bus.name)}</div>
          <div class="text-xs text-muted">${esc(bus.from)} → ${esc(bus.to)} &bull; Seats: <strong>${payload.seats.join(', ')}</strong></div>
        </div>
        <div class="text-xl font-extrabold text-navy">${fmtINR(totalAmount)}</div>
      </div>

      <form onsubmit="confirmBookingPayment(event)" class="flex-col gap-3">
        <div class="form-group">
          <label class="form-label">Choose Payment Method</label>
          <div class="grid grid-2" style="gap:8px;">
            ${['UPI (PhonePe / GPay)', 'Credit / Debit Card', 'Net Banking', 'Wallet'].map((m,i) => `
              <label class="pay-method-opt ${i===0?'active':''}" data-method="${esc(m)}">
                <input type="radio" name="method" value="${esc(m)}" ${i===0?'checked':''} onchange="handlePaymentMethodChange('${esc(m)}')" />
                <span>${esc(m)}</span>
              </label>`).join('')}
          </div>
        </div>
        <div id="paymentDetailsWrap">
          ${renderPaymentDetailsHtml(defaultMethod, payload.contactPhone || '')}
        </div>
        <p class="text-xs text-muted">No real money is charged. Card number and CVV are never stored — simulated checkout only.</p>
        <button type="submit" class="btn btn-success btn-lg w-full">Pay ${fmtINR(totalAmount)} &amp; Confirm Ticket</button>
      </form>
    </div>`
  );
}

function confirmBookingPayment(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const p = window.__pendingPayment;
  if (!p) return;
  const rawMethod = String(fd.get('method'));
  let methodSummary = rawMethod;
  if (rawMethod === 'UPI (PhonePe / GPay)') {
    methodSummary = `UPI • ${fd.get('upiApp') || 'PhonePe'} (${fd.get('upiId') || ''})`;
  } else if (rawMethod === 'Credit / Debit Card') {
    const digits = String(fd.get('cardNumber') || '').replace(/\D/g, '');
    methodSummary = `Card •••• ${digits.slice(-4)}`;
  } else if (rawMethod === 'Wallet') {
    methodSummary = `Wallet • ${fd.get('walletProvider') || 'Paytm Wallet'}`;
  } else if (rawMethod === 'Net Banking') {
    methodSummary = `Net Banking • ${fd.get('bankName') || 'Bank'}`;
  }
  const method = methodSummary;

  let createdBooking = null;
  store.update(s => {
    let bus = s.buses.find(b => b.id === p.busId);
    if (!bus && typeof window !== 'undefined' && window.APSRTC_DATA) {
      const virtualBus = window.APSRTC_DATA.findBusById(p.busId, s.buses, mergeCityPoints);
      if (virtualBus) {
        const { __virtual, ...persistBus } = virtualBus;
        bus = persistBus;
        s.buses.push(bus);
      }
    }
    if (!bus) return;
    const cfg = getBusSeatConfig(bus);
    // Mark seats as booked in centralized bus record (syncs immediately!)
    bus.bookedSeats = Array.from(new Set([...(bus.bookedSeats || []), ...p.seats]));
    const fSeats = p.passengers.filter(px => px.gender === 'Female').map(px => px.seat);
    if (fSeats.length) bus.femaleBookedSeats = Array.from(new Set([...(bus.femaleBookedSeats || []), ...fSeats]));

    createdBooking = {
      id: 'BG-' + Math.floor(10000 + Math.random() * 89999),
      userId: s.currentUser.id,
      busId: bus.id,
      busName: bus.name,
      operator: bus.operator,
      from: bus.from,
      to: bus.to,
      journeyDate: ui.searchQuery.date || todayStr(1),
      boarding: p.boarding,
      dropping: p.dropping,
      seats: p.seats,
      seatTypes: p.seats.map(sid => cfg.seatMap[sid]?.label || 'Seat'),
      passengers: p.passengers,
      contactEmail: p.contactEmail,
      contactPhone: p.contactPhone,
      baseAmount: p.baseTotal,
      discount: p.discount,
      coupon: p.couponCode,
      tax: p.tax,
      totalAmount: p.totalAmount,
      paymentMethod: method,
      paymentStatus: 'Paid',
      status: 'Upcoming',
      createdAt: todayStr(0),
      rating: null
    };
    s.bookings.unshift(createdBooking);
    s.logActivity(`New booking ${createdBooking.id} by ${s.currentUser.fullName} (${fmtINR(p.totalAmount)})`);
    s.pushNotification('Booking Confirmed!', `Your ticket ${createdBooking.id} for ${bus.name} (${p.seats.join(', ')}) is confirmed.`);
  });

  ui.seatState = { busId: null, deck: 'lower', selectedSeats: [], priceFilter: 'all', couponInput: '', appliedCoupon: null, passengers: {} };
  window.__pendingPayment = null;
  closeModal();
  toast(`Booking ${createdBooking.id} confirmed!`);
  openTicketModal(createdBooking.id);
  navigate('/my-bookings');
}

// =====================================================================
// 11. MY BOOKINGS, TICKET VIEW/DOWNLOAD, CANCEL & RATE
// =====================================================================
function formatTicketDateTime(booking) {
  const bus = findBusAnywhere(booking.busId);
  const time = booking.departureTime || bus?.departureTime || '10:00';
  const raw = String(booking.journeyDate || '');
  const parts = raw.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return `${time} • ${raw}`;
  const d = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${time} • ${days[d.getDay()]}, ${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function bookReturnTrip(fromCity, toCity) {
  ui.homeLocationFilterOff = false;
  ui.searchQuery = { from: toCity, to: fromCity, date: todayStr(1) };
  navigate('/search');
}

function bookAgainTrip(fromCity, toCity) {
  ui.homeLocationFilterOff = false;
  ui.searchQuery = { from: fromCity, to: toCity, date: todayStr(1) };
  navigate('/search');
}

function renderMyBookingsPage() {
  const st = store.getState();
  const user = st.currentUser;
  if (!user) {
    return `
    <div class="container section text-center" style="padding:70px 20px;">
      <div style="font-size:48px;">🎫</div>
      <h2 class="text-2xl font-extrabold text-navy mt-2">View Your Bus Bookings</h2>
      <p class="text-muted mt-2 mb-5">Please login to see upcoming trips, download e-tickets, or track your bus.</p>
      <button class="btn btn-yellow btn-lg" onclick="openLoginModal()">Login Now</button>
    </div>`;
  }
  const myBookings = st.bookings.filter(b => b.userId === user.id);
  const tabDefs = [
    { key: 'Upcoming', label: 'Upcoming', match: b => b.status === 'Upcoming' },
    { key: 'Past', label: 'Past', match: b => b.status === 'Completed' || b.status === 'Past' },
    { key: 'Cancelled', label: 'Cancelled', match: b => b.status === 'Cancelled' },
    { key: 'Unsuccessful', label: 'Unsuccessful', match: b => b.status === 'Unsuccessful' || b.paymentStatus === 'Failed' }
  ];
  const curTab = tabDefs.find(t => t.key === ui.bookingTab) || tabDefs[0];
  const filtered = myBookings.filter(curTab.match);

  const busIconSvg = `<svg class="bk-bus-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="6" y="4" width="20" height="20" rx="3.5"/>
    <path d="M6 15h20M9 4.5h14M6 10h20"/>
    <path d="M3.5 10v5M28.5 10v5"/>
    <circle cx="10.5" cy="19.5" r="1.4" fill="currentColor" stroke="none"/>
    <circle cx="21.5" cy="19.5" r="1.4" fill="currentColor" stroke="none"/>
    <path d="M10 24v3a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-3M25 24v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-3"/>
  </svg>`;

  const chevronSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`;

  return `
  <div class="container section">
    <div class="bk-shell">
      <div class="bk-header">
        <h2 class="bk-title">Bus Bookings</h2>
        <div class="bk-pills" role="tablist">
          ${tabDefs.map(t => `
            <button type="button" role="tab" aria-selected="${curTab.key===t.key}" class="bk-pill ${curTab.key===t.key?'active':''}" onclick="ui.bookingTab='${t.key}';render();">${t.label}</button>`).join('')}
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="bk-empty">
          <div style="font-size:38px;">📭</div>
          <h3 class="font-bold text-navy mt-2">No ${curTab.label.toLowerCase()} bookings</h3>
          <p class="text-sm text-muted mt-1 mb-4">Search for a bus route to plan your next trip.</p>
          <button class="btn btn-yellow btn-sm" onclick="showAllBuses()">+ Book New Ticket</button>
        </div>` : `
        <div class="bk-list">
          ${filtered.map(b => {
            const busObj = findBusAnywhere(b.busId);
            const busSubtitle = `${b.busName}${busObj ? ` (${busObj.acType} • ${busObj.layoutType})` : ` (${b.operator})`}`;
            return `
            <div class="bk-card">
              <div class="bk-card-top">
                <div class="bk-route">${esc(String(b.from || '').toUpperCase())} <span class="bk-arrow">→</span> ${esc(String(b.to || '').toUpperCase())}</div>
                <div class="bk-sub">${operatorLogoHtml(b.operator, 16)}<span>${esc(busSubtitle)}</span></div>
              </div>

              <button type="button" class="bk-card-mid" onclick="openTicketModal('${esc(b.id)}')" title="View E-Ticket">
                ${busIconSvg}
                <div class="bk-meta">
                  <div class="bk-meta-line">Ticket Number : <strong>${esc(b.id)}</strong></div>
                  <div class="bk-meta-line">Time : <strong>${esc(formatTicketDateTime(b))}</strong></div>
                </div>
                <span class="bk-chevron">${chevronSvg}</span>
              </button>

              <div class="bk-card-foot">
                <div class="bk-foot-left">
                  <button type="button" class="bk-link-btn" onclick="downloadTicket('${esc(b.id)}')">${ICONS.download} Download</button>
                  ${curTab.key === 'Past' ? `<button type="button" class="bk-link-btn" onclick="openRateJourneyModal('${esc(b.id)}')">${ICONS.star} ${b.rating ? `Rated ${b.rating}★` : 'Rate Journey'}</button>` : ''}
                  ${curTab.key === 'Upcoming' ? `<button type="button" class="bk-link-btn" onclick="trackSpecificBus('${esc(b.busId)}')">${ICONS.nav} Track Bus</button>` : ''}
                  ${curTab.key === 'Upcoming' ? `<button type="button" class="bk-link-btn bk-link-danger" onclick="cancelBooking('${esc(b.id)}')">Cancel</button>` : ''}
                </div>
                <div class="bk-foot-right">
                  ${curTab.key === 'Past' ? `<button type="button" class="bk-cta-btn" onclick="bookReturnTrip('${esc(b.from)}','${esc(b.to)}')">Book Return</button>` : ''}
                  ${curTab.key === 'Upcoming' ? `<button type="button" class="bk-cta-btn bk-cta-navy" onclick="openTicketModal('${esc(b.id)}')">View Ticket</button>` : ''}
                  ${(curTab.key === 'Cancelled' || curTab.key === 'Unsuccessful') ? `<button type="button" class="bk-cta-btn" onclick="bookAgainTrip('${esc(b.from)}','${esc(b.to)}')">Book Again</button>` : ''}
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>`}
    </div>
  </div>`;
}

function openTicketModal(bookingId) {
  const b = store.getState().bookings.find(x => x.id === bookingId);
  if (!b) return;
  openModal(
    `E-Ticket — ${esc(b.id)}`,
    `<div class="ticket-card">
      <div class="ticket-head">
        <div>
          <div class="font-extrabold text-lg">Bus<span style="color:var(--yellow-400)">Go</span> E-Ticket</div>
          <div class="text-xs" style="opacity:.8;">${esc(b.operator)} &bull; ${esc(b.busName)}</div>
        </div>
        <span class="badge badge-yellow">${esc(b.status)}</span>
      </div>
      <div class="card-body">
        <div class="grid grid-2" style="gap:12px;margin-bottom:14px;">
          <div><div class="text-xs text-muted">Booking ID</div><strong class="text-navy">${esc(b.id)}</strong></div>
          <div><div class="text-xs text-muted">Journey Date</div><strong class="text-navy">${esc(b.journeyDate)}</strong></div>
          <div><div class="text-xs text-muted">Boarding</div><strong class="text-navy">${esc(b.from)} — ${esc(b.boarding)}</strong></div>
          <div><div class="text-xs text-muted">Dropping</div><strong class="text-navy">${esc(b.to)} — ${esc(b.dropping)}</strong></div>
        </div>
        <div class="table-wrap mb-3">
          <table>
            <thead><tr><th>Seat</th><th>Passenger</th><th>Age / Gender</th></tr></thead>
            <tbody>${(b.passengers||[]).map(p => `<tr><td><strong>${esc(p.seat)}</strong></td><td>${esc(p.name)}</td><td>${p.age} / ${esc(p.gender)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="flex justify-between items-center" style="background:var(--navy-50);padding:12px;border-radius:10px;">
          <div class="text-xs text-muted">Paid via <strong>${esc(b.paymentMethod)}</strong>${b.coupon?` &bull; Coupon: ${esc(b.coupon)}`:''}</div>
          <div class="text-xl font-extrabold text-navy">Total: ${fmtINR(b.totalAmount)}</div>
        </div>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Close</button>
     <button class="btn btn-primary" onclick="window.print()">Print</button>
     <button class="btn btn-yellow" onclick="downloadTicket('${b.id}')">${ICONS.download} Download</button>`
  );
}

function downloadTicket(bookingId) {
  const b = store.getState().bookings.find(x => x.id === bookingId);
  if (!b) return;
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>BusGo Ticket ${b.id}</title></head><body style="font-family:Arial,sans-serif;padding:30px;background:#f4f7fb;"><div style="max-width:650px;margin:auto;background:#fff;border:2px solid #0B1F3A;border-radius:14px;overflow:hidden;"><div style="background:#0B1F3A;color:#fff;padding:20px;display:flex;justify-content:space-between;"><div><h2 style="margin:0;">Bus<span style="color:#FACC15;">Go</span> E-Ticket</h2><p style="margin:4px 0 0;opacity:.8;">${b.operator} - ${b.busName}</p></div><strong>${b.id}</strong></div><div style="padding:22px;"><p><strong>Route:</strong> ${b.from} (${b.boarding}) → ${b.to} (${b.dropping})</p><p><strong>Date:</strong> ${b.journeyDate} | <strong>Status:</strong> ${b.status}</p><p><strong>Seats:</strong> ${b.seats.join(', ')}</p><h3>Passengers</h3><ul>${b.passengers.map(p=>`<li>Seat ${p.seat}: ${p.name} (${p.age}/${p.gender})</li>`).join('')}</ul><hr/><h3>Total Paid: ₹${b.totalAmount} (${b.paymentMethod})</h3></div></div></body></html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `BusGo-Ticket-${b.id}.html`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(`Ticket ${b.id} downloaded!`);
}

function cancelBooking(bookingId) {
  confirmDialog(
    'Cancel Booking?',
    `Are you sure you want to cancel booking <strong>${esc(bookingId)}</strong>? Seats will be released immediately and status will sync to the Admin Dashboard.`,
    () => {
      store.update(s => {
        const b = s.bookings.find(x => x.id === bookingId);
        if (!b) return;
        b.status = 'Cancelled';
        b.paymentStatus = 'Refunded';
        const bus = s.buses.find(x => x.id === b.busId);
        if (bus) {
          bus.bookedSeats = (bus.bookedSeats || []).filter(sid => !b.seats.includes(sid));
          bus.femaleBookedSeats = (bus.femaleBookedSeats || []).filter(sid => !b.seats.includes(sid));
        }
        s.logActivity(`Booking ${b.id} cancelled by user (${b.seats.join(', ')} released)`);
        s.pushNotification('Booking Cancelled', `Ticket ${b.id} has been cancelled and refund initiated.`);
      });
      toast('Booking cancelled & seats released.', 'info');
    },
    'Yes, Cancel Booking'
  );
}

function openRateJourneyModal(bookingId) {
  const b = store.getState().bookings.find(x => x.id === bookingId);
  if (!b) return;
  window.__rateVal = b.rating || 5;
  openModal(
    `Rate Your Journey — ${esc(b.busName)}`,
    `<form onsubmit="submitJourneyRating(event,'${bookingId}')" class="flex-col gap-3">
      <div class="text-center">
        <div class="text-sm text-muted mb-2">How was your experience with <strong>${esc(b.operator)}</strong>?</div>
        <div id="starPicker">
          ${[1,2,3,4,5].map(n => `<button type="button" class="star-btn ${n<=window.__rateVal?'filled':''}" onclick="setRateStar(${n})">★</button>`).join('')}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Share Your Feedback</label>
        <textarea class="form-control" name="msg" required placeholder="Tell us about cleanliness, punctuality, comfort..."></textarea>
      </div>
      <button type="submit" class="btn btn-yellow w-full">Submit Rating &amp; Feedback</button>
    </form>`,
    '', 'modal-sm'
  );
}
function setRateStar(n) {
  window.__rateVal = n;
  document.querySelectorAll('#starPicker .star-btn').forEach((el, i) => el.classList.toggle('filled', i < n));
}
function submitJourneyRating(e, bookingId) {
  e.preventDefault();
  const msg = String(new FormData(e.target).get('msg')).trim();
  const rating = window.__rateVal || 5;
  store.update(s => {
    const b = s.bookings.find(x => x.id === bookingId);
    if (!b) return;
    b.rating = rating;
    s.feedback.unshift({
      id: uid('FB'),
      user: s.currentUser?.fullName || 'Guest',
      category: 'Bus Rating',
      target: b.busName,
      rating,
      message: msg,
      date: todayStr(0),
      status: 'Open'
    });
    s.logActivity(`New ${rating}★ review submitted for ${b.busName}`);
  });
  closeModal();
  toast('Thank you for rating your journey!');
}

// =====================================================================
// 12. LIVE BUS TRACKING (Leaflet Interactive Map + Simulated Telemetry)
// =====================================================================
const CITY_COORDS = {
  // Primary hubs & neighboring metros
  'Hyderabad': [17.3850, 78.4867],
  'Bengaluru': [12.9716, 77.5946],
  'Chennai': [13.0827, 80.2707],
  // Intermediate hubs
  'Suryapet': [17.1415, 79.6239],
  'Kodad': [16.9964, 79.9693],
  'Nandigama': [16.7745, 80.2856],
  'Mahbubnagar': [16.7488, 78.0035],
  'Hosur': [12.7409, 77.8253],
  'Krishnagiri': [12.5186, 78.2137],
  'Vellore': [12.9165, 79.1325],
  'Nalgonda': [17.0575, 79.2684],
  // All 32 Andhra Pradesh cities
  'Visakhapatnam': [17.6868, 83.2185],
  'Vizianagaram': [18.1067, 83.3956],
  'Srikakulam': [18.2949, 83.8938],
  'Parvathipuram': [18.7804, 83.4281],
  'Paderu': [18.0816, 82.6606],
  'Anakapalli': [17.6913, 83.0039],
  'Kakinada': [16.9891, 82.2475],
  'Rajahmundry': [17.0005, 81.8040],
  'Amalapuram': [16.5787, 82.0061],
  'Eluru': [16.7107, 81.0952],
  'Bhimavaram': [16.5449, 81.5212],
  'Machilipatnam': [16.1809, 81.1303],
  'Vijayawada': [16.5062, 80.6480],
  'Guntur': [16.3067, 80.4365],
  'Narasaraopet': [16.2350, 80.0496],
  'Bapatla': [15.9044, 80.4675],
  'Ongole': [15.5057, 80.0499],
  'Nellore': [14.4426, 79.9865],
  'Tirupati': [13.6288, 79.4192],
  'Chittoor': [13.2172, 79.1003],
  'Rayachoti': [14.0558, 78.7519],
  'Kadapa': [14.4673, 78.8242],
  'Kurnool': [15.8281, 78.0373],
  'Nandyal': [15.4777, 78.4836],
  'Anantapur': [14.6819, 77.6006],
  'Puttaparthi': [14.1670, 77.8090],
  'Hindupur': [13.8281, 77.4914],
  'Adoni': [15.6279, 77.2750],
  'Proddatur': [14.7502, 78.5481],
  'Tenali': [16.2428, 80.6400],
  'Tuni': [17.3586, 82.5480],
  'Markapur': [15.7364, 79.2699]
};

function getCityCoords(name) {
  if (!name) return null;
  const key = Object.keys(CITY_COORDS).find(k => k.toLowerCase() === String(name).trim().toLowerCase());
  return key ? CITY_COORDS[key] : null;
}

function getTrackingStopsAndCoords(bus) {
  const names = [bus.from, ...(bus.intermediateStops || []), bus.to].filter(Boolean);
  const resolved = names.map(n => ({ name: n, coord: getCityCoords(n) }));
  // Fallback interpolation for any unknown custom stop name
  const firstKnown = resolved.find(s => s.coord)?.coord || [16.5062, 80.6480];
  const lastKnown = [...resolved].reverse().find(s => s.coord)?.coord || [17.3850, 78.4867];
  const pts = resolved.map((s, i) => {
    if (s.coord) return s;
    const t = resolved.length === 1 ? 0 : i / (resolved.length - 1);
    return {
      name: s.name,
      coord: [
        firstKnown[0] + (lastKnown[0] - firstKnown[0]) * t,
        firstKnown[1] + (lastKnown[1] - firstKnown[1]) * t
      ]
    };
  });
  return pts;
}

function interpolateAlongStops(pts, pct) {
  if (!pts.length) return { latlng: [16.5062, 80.6480], doneLine: [], remLine: [] };
  if (pts.length === 1) return { latlng: pts[0].coord, doneLine: [pts[0].coord], remLine: [pts[0].coord] };
  const segCount = pts.length - 1;
  const scaled = Math.max(0, Math.min(1, pct / 100)) * segCount;
  const segIdx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - segIdx;
  const a = pts[segIdx].coord;
  const b = pts[segIdx + 1].coord;
  const cur = [a[0] + (b[0] - a[0]) * localT, a[1] + (b[1] - a[1]) * localT];
  const doneLine = [...pts.slice(0, segIdx + 1).map(p => p.coord), cur];
  const remLine = [cur, ...pts.slice(segIdx + 1).map(p => p.coord)];
  return { latlng: cur, doneLine, remLine };
}

function trackSpecificBus(busId) {
  ui.tracking.busId = busId;
  ui.tracking.progress = 38;
  ui.tracking.playing = true;
  navigate('/live-tracking');
}

function recenterTrackingBus() {
  if (window.__trkMap && window.__trkBusMarker) {
    window.__trkMap.flyTo(window.__trkBusMarker.getLatLng(), Math.max(window.__trkMap.getZoom(), 8), { duration: 0.6 });
  }
}

function destroyTrackingMap() {
  if (window.__trkMap) {
    try { window.__trkMap.remove(); } catch (_) {}
  }
  window.__trkMap = null;
  window.__trkBusMarker = null;
  window.__trkDoneLine = null;
  window.__trkRemLine = null;
  window.__trkStopMarkers = [];
  window.__trkPts = [];
  window.__trkBusId = null;
}

function mountTrackingMap() {
  const el = document.getElementById('leafletTrackingMap');
  if (!el || typeof window.L === 'undefined') {
    if (el) el.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#64748b;font-size:14px;">Leaflet map library failed to load. Please refresh the page.</div>`;
    return;
  }
  const st = store.getState();
  const bus = st.buses.find(b => b.id === ui.tracking.busId) || st.buses[0];
  if (!bus) return;

  destroyTrackingMap();
  const pts = getTrackingStopsAndCoords(bus);
  const { latlng, doneLine, remLine } = interpolateAlongStops(pts, ui.tracking.progress);

  const map = L.map(el, { scrollWheelZoom: true, zoomControl: true });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  const remPoly = L.polyline(remLine, {
    color: '#1e3a8a', weight: 4, opacity: 0.7, dashArray: '9 8', lineCap: 'round'
  }).addTo(map);
  const donePoly = L.polyline(doneLine, {
    color: '#16a34a', weight: 5, opacity: 0.95, lineCap: 'round'
  }).addTo(map);

  const stopMarkers = pts.map((pt, i) => {
    const isOrigin = i === 0;
    const isDest = i === pts.length - 1;
    const frac = pts.length === 1 ? 0 : (i / (pts.length - 1)) * 100;
    const passed = frac <= ui.tracking.progress;
    const fill = isOrigin ? '#16a34a' : (isDest ? '#dc2626' : (passed ? '#22c55e' : '#ffffff'));
    const marker = L.circleMarker(pt.coord, {
      radius: isOrigin || isDest ? 9 : 6.5,
      color: '#0b1f3a',
      weight: 2.5,
      fillColor: fill,
      fillOpacity: 1
    }).addTo(map);
    const role = isOrigin ? 'Origin' : (isDest ? 'Destination' : 'Intermediate Stop');
    marker.bindPopup(`<strong>${esc(pt.name)}</strong><br/><span style="color:#64748b;font-size:12px;">${role}</span>`);
    marker.bindTooltip(pt.name, { permanent: isOrigin || isDest, direction: 'top', offset: [0, -8], className: 'trk-leaflet-tip' });
    return marker;
  });

  const busIcon = L.divIcon({
    className: 'trk-bus-divicon',
    html: `<div class="trk-bus-pulse"></div><div class="trk-bus-badge" title="${esc(bus.name)}">🚌</div>`,
    iconSize: [38, 38],
    iconAnchor: [19, 19]
  });
  const busMarker = L.marker(latlng, { icon: busIcon, zIndexOffset: 1000 }).addTo(map);
  busMarker.bindPopup(`<strong>${esc(bus.name)}</strong><br/>${esc(bus.operator)} (${esc(bus.regNo)})<br/>Speed: ${ui.tracking.speed} km/h`);

  const allCoords = pts.map(p => p.coord);
  if (allCoords.length > 1) {
    map.fitBounds(L.latLngBounds(allCoords), { padding: [46, 46] });
  } else {
    map.setView(allCoords[0], 10);
  }
  setTimeout(() => { try { map.invalidateSize(); } catch (_) {} }, 120);

  window.__trkMap = map;
  window.__trkBusMarker = busMarker;
  window.__trkDoneLine = donePoly;
  window.__trkRemLine = remPoly;
  window.__trkStopMarkers = stopMarkers;
  window.__trkPts = pts;
  window.__trkBusId = bus.id;
}

function ensureTrackingTimer() {
  if (ui.tracking.timer) return;
  ui.tracking.timer = setInterval(() => {
    const r = parseRoute();
    const isTracking = r.name === 'live-tracking' || (r.name === 'admin' && r.section === 'manage-tracking');
    if (!isTracking) return;
    if (!ui.tracking.playing) return;
    ui.tracking.progress = ui.tracking.progress >= 98 ? 8 : +(ui.tracking.progress + 1.4).toFixed(1);
    ui.tracking.speed = Math.round(58 + Math.sin(Date.now() / 1500) * 14);
    updateTrackingDynamicDom();
  }, 1500);
}

function updateTrackingDynamicDom() {
  const st = store.getState();
  const bus = st.buses.find(b => b.id === ui.tracking.busId) || st.buses[0];
  if (!bus) return;
  const stops = [bus.from, ...(bus.intermediateStops || []), bus.to];
  const p = ui.tracking.progress;
  const idx = Math.min(stops.length - 1, Math.floor((p / 100) * (stops.length - 1) + 0.35));
  const loc = stops[idx];
  const remKm = Math.max(0, Math.round((bus.distance || 300) * (1 - p / 100)));
  const etaMins = Math.max(5, Math.round((remKm / Math.max(30, ui.tracking.speed)) * 60));
  const etaTxt = `${Math.floor(etaMins/60)}h ${etaMins%60}m`;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('trkLoc', loc);
  set('trkSpeed', `${ui.tracking.speed} km/h`);
  set('trkEta', etaTxt);
  set('trkPct', `${Math.round(p)}%`);
  set('trkRem', `${remKm} km remaining`);
  const bar = document.getElementById('trkBar');
  if (bar) bar.style.width = `${p}%`;

  // Update Leaflet marker & polylines smoothly in place
  if (window.__trkMap && window.__trkPts?.length) {
    const { latlng, doneLine, remLine } = interpolateAlongStops(window.__trkPts, p);
    if (window.__trkBusMarker) {
      window.__trkBusMarker.setLatLng(latlng);
      window.__trkBusMarker.setPopupContent(`<strong>${esc(bus.name)}</strong><br/>${esc(bus.operator)} (${esc(bus.regNo)})<br/>Near: ${esc(loc)}<br/>Speed: ${ui.tracking.speed} km/h &bull; ETA: ${etaTxt}`);
    }
    if (window.__trkDoneLine) window.__trkDoneLine.setLatLngs(doneLine);
    if (window.__trkRemLine) window.__trkRemLine.setLatLngs(remLine);
    if (window.__trkStopMarkers?.length) {
      window.__trkStopMarkers.forEach((m, i) => {
        if (i === 0 || i === window.__trkStopMarkers.length - 1) return;
        const frac = (i / Math.max(1, window.__trkStopMarkers.length - 1)) * 100;
        m.setStyle({ fillColor: frac <= p ? '#22c55e' : '#ffffff' });
      });
    }
  }
}

function renderLiveTrackingPage() {
  ensureTrackingTimer();
  const buses = store.getState().buses;
  if (!buses.length) return `<div class="container section">No buses available to track.</div>`;
  const bus = buses.find(b => b.id === ui.tracking.busId) || buses[0];
  ui.tracking.busId = bus.id;

  const stops = [bus.from, ...(bus.intermediateStops || []), bus.to];
  const p = ui.tracking.progress;
  const idx = Math.min(stops.length - 1, Math.floor((p / 100) * (stops.length - 1) + 0.35));
  const remKm = Math.max(0, Math.round((bus.distance || 300) * (1 - p / 100)));
  const etaMins = Math.max(5, Math.round((remKm / Math.max(30, ui.tracking.speed)) * 60));

  return `
  <div class="container section">
    <div class="section-header">
      <div>
        <div class="badge badge-yellow mb-2"><span class="pulse-dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--orange);"></span> Simulated Tracking Data (Leaflet + OpenStreetMap)</div>
        <h2 class="section-title">Live Bus Tracking</h2>
        <p class="section-sub">Interactive Leaflet route map with simulated telemetry, speed &amp; ETA estimation</p>
      </div>
      <div class="flex gap-2 items-center flex-wrap">
        <select class="form-control" style="min-width:250px;" onchange="ui.tracking.busId=this.value;ui.tracking.progress=32;render();">
          ${buses.map(b => `<option value="${b.id}" ${b.id===bus.id?'selected':''}>${esc(b.operator)} — ${esc(b.name)} (${esc(b.regNo)})</option>`).join('')}
        </select>
        <button class="btn btn-outline" onclick="recenterTrackingBus()" title="Center map on bus">${ICONS.mapPin} Center</button>
        <button class="btn ${ui.tracking.playing?'btn-outline':'btn-yellow'}" onclick="ui.tracking.playing=!ui.tracking.playing;render();">${ui.tracking.playing?'⏸ Pause':'▶ Resume'}</button>
      </div>
    </div>

    <div class="grid grid-4 mb-6">
      <div class="kpi-card"><div class="kpi-icon" style="background:var(--navy-100);color:var(--navy-900);">${ICONS.bus}</div><div><div class="kpi-value" style="font-size:18px;">${esc(bus.regNo)}</div><div class="kpi-label">${esc(bus.operator)}</div></div></div>
      <div class="kpi-card"><div class="kpi-icon" style="background:var(--yellow-100);color:#854D0E;">${ICONS.mapPin}</div><div><div class="kpi-value" style="font-size:18px;" id="trkLoc">${esc(stops[idx])}</div><div class="kpi-label">Current Location</div></div></div>
      <div class="kpi-card"><div class="kpi-icon" style="background:var(--blue-bg);color:var(--blue);">${ICONS.nav}</div><div><div class="kpi-value" id="trkSpeed">${ui.tracking.speed} km/h</div><div class="kpi-label">Simulated Speed</div></div></div>
      <div class="kpi-card"><div class="kpi-icon" style="background:var(--green-bg);color:var(--green);">${ICONS.clock}</div><div><div class="kpi-value" id="trkEta">${Math.floor(etaMins/60)}h ${etaMins%60}m</div><div class="kpi-label">Est. Arrival Time (ETA)</div></div></div>
    </div>

    <div class="grid tracking-grid" style="grid-template-columns:1.6fr 1fr;gap:22px;align-items:start;">
      <div class="card card-body">
        <div class="flex justify-between items-center mb-3 flex-wrap gap-2">
          <h3 class="font-bold text-navy">Live Route Map (Leaflet)</h3>
          <span class="text-xs font-semibold text-muted" id="trkRem">${remKm} km remaining</span>
        </div>
        <div id="leafletTrackingMap" class="trk-leaflet-map"></div>
        <div class="trk-map-legend">
          <span><i style="background:#16a34a;"></i> Origin / Completed</span>
          <span><i style="background:#1e3a8a;"></i> Remaining Route</span>
          <span><i style="background:#dc2626;"></i> Destination</span>
          <span><i style="background:#facc15;border:1.5px solid #0b1f3a;"></i> Live Bus</span>
        </div>

        <div class="mt-4">
          <div class="flex justify-between text-sm mb-1">
            <strong>${esc(bus.from)} → ${esc(bus.to)}</strong>
            <strong class="text-navy" id="trkPct">${Math.round(p)}%</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" id="trkBar" style="width:${p}%;"></div></div>
          <div class="flex justify-between text-xs text-muted mt-2">
            <span>Departure: ${esc(bus.departureTime)}</span>
            <span>Arrival: ${esc(bus.arrivalTime)}</span>
          </div>
        </div>
      </div>

      <div class="card card-body">
        <h3 class="font-bold text-navy mb-3">Route Progress &amp; Stops</h3>
        <div class="timeline">
          ${stops.map((s, i) => {
            const frac = (i / Math.max(1, stops.length - 1)) * 100;
            const cls = i === idx ? 'current' : (frac < p ? 'passed' : '');
            return `<div class="timeline-item">
              <span class="timeline-dot ${cls}"></span>
              <div class="font-bold text-sm text-navy">${esc(s)} ${i===0?'(Origin)':i===stops.length-1?'(Destination)':''}</div>
              <div class="text-xs text-muted">${i===idx?'Bus currently near this stop':frac<p?'Departed':'Upcoming stop'}</div>
            </div>`;
          }).join('')}
        </div>
        <div class="dropdown-divider" style="margin:14px 0;"></div>
        <div class="text-xs">
          <div class="font-bold text-navy mb-1">Boarding Points (${(bus.boardingPoints||[]).length}):</div>
          <div class="text-muted mb-2">${esc(formatPointsSummary(bus.boardingPoints, 6))}</div>
          <div class="font-bold text-navy mb-1">Dropping Points (${(bus.droppingPoints||[]).length}):</div>
          <div class="text-muted">${esc(formatPointsSummary(bus.droppingPoints, 6))}</div>
        </div>
      </div>
    </div>
  </div>`;
}

// =====================================================================
// 13. HOTELS & RESTAURANTS PAGES
// =====================================================================
function getHotelLocationOptions(hotels) {
  const cities = getAllCities();
  const counts = {};
  hotels.forEach(h => {
    const cityPart = String(h.location || '').split('—')[0].split(',')[0].trim();
    const matched = cities.find(c => c.toLowerCase() === cityPart.toLowerCase() || String(h.location || '').toLowerCase().includes(c.toLowerCase())) || cityPart;
    if (matched) counts[matched] = (counts[matched] || 0) + 1;
  });
  return cities.map(c => ({ city: c, count: counts[c] || 0 }));
}

function onUserHotelSearch(val) {
  ui.hotelSearchQuery = val;
  render();
  const el = document.getElementById('userHotelSearch');
  if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
}

function onAdminHotelSearch(val) {
  ui.adminHotelSearch = val;
  render();
  const el = document.getElementById('adminHotelSearch');
  if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
}

function renderHotelsPage() {
  const allHotels = store.getState().hotels;
  const locFilter = ui.hotelCityFilter || 'ALL';
  const q = String(ui.hotelSearchQuery || '').trim().toLowerCase();
  const locOptions = getHotelLocationOptions(allHotels);
  const hotels = allHotels.filter(h => {
    if (locFilter !== 'ALL' && !String(h.location || '').toLowerCase().includes(locFilter.toLowerCase())) return false;
    if (q && !(String(h.name || '').toLowerCase().includes(q) || String(h.location || '').toLowerCase().includes(q))) return false;
    return true;
  });

  return `
  <div class="container section">
    <div class="section-header" style="flex-wrap:wrap;gap:14px;">
      <div>
        <h2 class="section-title">Hotels &amp; Stays <span class="badge badge-navy" style="vertical-align:middle;margin-left:8px;">${hotels.length}</span></h2>
        <p class="section-sub">Real partner hotels across all BusGo cities &amp; bus hubs</p>
      </div>
      <div class="flex gap-2 items-center flex-wrap">
        <input id="userHotelSearch" class="form-control" style="width:210px;" placeholder="Search hotel or area..." value="${esc(ui.hotelSearchQuery || '')}" oninput="onUserHotelSearch(this.value)" />
        <select class="form-control" style="width:200px;" onchange="ui.hotelCityFilter=this.value;render();">
          <option value="ALL" ${locFilter==='ALL'?'selected':''}>All Locations (${allHotels.length})</option>
          ${locOptions.map(o => `<option value="${esc(o.city)}" ${locFilter===o.city?'selected':''}>${esc(o.city)}${o.count ? ` (${o.count})` : ''}</option>`).join('')}
        </select>
        ${(locFilter !== 'ALL' || q) ? `<button class="btn btn-outline btn-sm" onclick="ui.hotelCityFilter='ALL';ui.hotelSearchQuery='';render();">Clear</button>` : ''}
      </div>
    </div>
    ${hotels.length === 0 ? `
      <div class="card card-body text-center" style="padding:48px 20px;">
        <div style="font-size:38px;">🏨</div>
        <h3 class="font-bold text-navy mt-2">No hotels listed in ${esc(locFilter === 'ALL' ? q : locFilter)} yet</h3>
        <p class="text-sm text-muted mt-1 mb-4">You can add hotels for any city from the Admin page or browse all locations.</p>
        <button class="btn btn-yellow btn-sm" onclick="ui.hotelCityFilter='ALL';ui.hotelSearchQuery='';render();">Show All ${allHotels.length} Hotels</button>
      </div>` : `
      <div class="grid grid-3">
        ${hotels.map(h => `
          <div class="card card-hover flex-col">
            <div class="card-img-wrap">
              <img src="${esc(h.images.exterior)}" alt="${esc(h.name)}" onerror="imgErr(this,'${esc(h.name)}')" />
              <div class="img-overlay-top"><span class="badge badge-navy">${esc(h.location.split('—')[0].trim())}</span><span class="rating-pill">${ICONS.star} ${h.rating}</span></div>
            </div>
            <div class="card-body flex-col" style="flex:1;justify-content:space-between;">
              <div>
                <h3 class="font-bold text-lg text-navy">${esc(h.name)}</h3>
                <p class="text-sm text-muted mt-1">${ICONS.mapPin} ${esc(h.location)}</p>
                <p class="text-xs text-muted mt-2">${esc(h.description.slice(0,110))}...</p>
              </div>
              <div class="flex justify-between items-center mt-4 pt-3" style="border-top:1px solid var(--border);padding-top:12px;">
                <div><strong class="text-xl text-navy">${fmtINR(h.pricePerNight)}</strong> <span class="text-xs text-muted">/night</span></div>
                <button class="btn btn-primary btn-sm" onclick="navigate('/hotel/${h.id}')">View Details</button>
              </div>
            </div>
          </div>`).join('')}
      </div>`}
  </div>`;
}

function renderHotelDetailPage(hotelId) {
  const h = store.getState().hotels.find(x => x.id === hotelId);
  if (!h) return `<div class="container section"><h2>Hotel not found</h2><button class="btn btn-primary mt-3" onclick="navigate('/hotels')">Back</button></div>`;
  const imgs = [
    ['exterior', 'Exterior', h.images.exterior],
    ['bedroom', 'Bedroom', h.images.bedroom],
    ['bathroom', 'Bathroom', h.images.bathroom],
    ['pool', 'Swimming Pool', h.images.pool]
  ];
  const active = imgs.find(x => x[0] === ui.hotelGalleryKey) || imgs[0];

  return `
  <div class="container section">
    <button class="text-sm text-blue font-semibold mb-3" onclick="navigate('/hotels')">← Back to Hotels</button>
    <div class="grid split-grid" style="grid-template-columns:1.4fr 1fr;gap:26px;align-items:start;">
      <div>
        <img class="gallery-main" src="${esc(active[2])}" alt="${esc(active[1])}" onerror="imgErr(this,'${esc(active[1])}')" />
        <div class="grid grid-4 mt-3" style="gap:10px;">
          ${imgs.map(([k, label, src]) => `
            <div onclick="ui.hotelGalleryKey='${k}';render();">
              <img class="gallery-thumb ${active[0]===k?'active':''}" src="${esc(src)}" alt="${label}" onerror="imgErr(this,'${label}')" />
              <div class="text-xs text-center font-semibold mt-1 text-navy">${label}</div>
            </div>`).join('')}
        </div>
      </div>

      <div class="card card-body">
        <div class="flex justify-between items-start gap-2">
          <div>
            <span class="badge badge-yellow mb-2">${ICONS.hotel} Partner Hotel</span>
            <h1 class="text-2xl font-extrabold text-navy">${esc(h.name)}</h1>
            <p class="text-sm text-muted mt-1 flex items-center gap-1">${ICONS.mapPin} ${esc(h.location)}</p>
          </div>
          <span class="rating-pill" style="font-size:14px;">${ICONS.star} ${h.rating}</span>
        </div>

        <div class="mt-4" style="background:var(--navy-50);padding:14px;border-radius:10px;">
          <div class="text-xs text-muted">Price Per Night</div>
          <div class="text-2xl font-extrabold text-navy">${fmtINR(h.pricePerNight)} <span class="text-xs font-medium text-muted">+ taxes</span></div>
        </div>

        <h4 class="font-bold text-navy mt-4 mb-1">Description</h4>
        <p class="text-sm text-muted">${esc(h.description)}</p>

        <h4 class="font-bold text-navy mt-4 mb-2">Hotel Facilities</h4>
        <div class="flex flex-wrap gap-2">${(h.facilities||[]).map(f => `<span class="badge badge-navy">✓ ${esc(f)}</span>`).join('')}</div>

        <button class="btn btn-yellow btn-lg w-full mt-5" onclick="openBookHotelModal('${h.id}')">Book Hotel</button>
      </div>
    </div>
  </div>`;
}

function openBookHotelModal(hotelId) {
  const h = store.getState().hotels.find(x => x.id === hotelId);
  if (!h) return;
  openModal(
    `Book ${esc(h.name)}`,
    `<form onsubmit="confirmHotelBooking(event,'${h.id}')" class="flex-col gap-3">
      <div class="grid grid-2" style="gap:10px;">
        <div class="form-group"><label class="form-label">Check-in Date</label><input class="form-control" type="date" name="checkIn" value="${todayStr(1)}" min="${todayStr(0)}" required /></div>
        <div class="form-group"><label class="form-label">Nights</label><input class="form-control" type="number" name="nights" min="1" max="14" value="1" required /></div>
      </div>
      <div class="form-group"><label class="form-label">Guest Full Name</label><input class="form-control" name="guest" value="${esc(store.getState().currentUser?.fullName || '')}" required /></div>
      <div class="form-group"><label class="form-label">Contact Phone</label><input class="form-control" name="phone" value="${esc(store.getState().currentUser?.phone || '')}" required /></div>
      <div class="text-xs text-muted">Rate: <strong>${fmtINR(h.pricePerNight)} / night</strong> (Simulated hotel booking confirmation).</div>
      <button class="btn btn-primary btn-lg w-full mt-1">Confirm Hotel Booking</button>
    </form>`,
    '', 'modal-sm'
  );
}
function confirmHotelBooking(e, hotelId) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const h = store.getState().hotels.find(x => x.id === hotelId);
  const nights = Number(fd.get('nights')) || 1;
  store.update(s => {
    s.hotelBookings.unshift({ id: uid('HB'), hotelName: h.name, guest: fd.get('guest'), checkIn: fd.get('checkIn'), nights, total: h.pricePerNight * nights });
    s.logActivity(`Hotel booking for ${h.name} (${nights} night) by ${fd.get('guest')}`);
    s.pushNotification('Hotel Booked!', `${h.name} reserved for ${nights} night(s) starting ${fd.get('checkIn')}.`);
  });
  closeModal();
  toast(`Hotel reservation confirmed for ${h.name}!`);
}

function renderRestaurantsPage() {
  const list = store.getState().restaurants;
  return `
  <div class="container section">
    <div class="section-header"><div><h2 class="section-title">Nearby Restaurants</h2><p class="section-sub">Quality dining options near major boarding &amp; dropping points</p></div></div>
    <div class="grid grid-3">
      ${list.map(r => `
        <div class="card card-hover flex-col">
          <div class="card-img-wrap">
            <img src="${esc(r.image)}" alt="${esc(r.name)}" onerror="imgErr(this,'${esc(r.name)}')" />
            <div class="img-overlay-top"><span class="badge ${r.acType.includes('AC')?'badge-blue':'badge-orange'}">${esc(r.acType)}</span><span class="rating-pill">${ICONS.star} ${r.rating}</span></div>
          </div>
          <div class="card-body flex-col" style="flex:1;justify-content:space-between;">
            <div>
              <h3 class="font-bold text-lg text-navy">${esc(r.name)}</h3>
              <p class="text-sm text-muted mt-1">${ICONS.mapPin} ${esc(r.location)}</p>
              <p class="text-xs text-muted mt-1">${ICONS.clock} ${esc(r.openTime)} – ${esc(r.closeTime)}</p>
            </div>
            <button class="btn btn-primary btn-sm w-full mt-4" onclick="navigate('/restaurant/${r.id}')">View Details &amp; Food Prices</button>
          </div>
        </div>`).join('')}
    </div>
  </div>`;
}

function renderRestaurantDetailPage(id) {
  const r = store.getState().restaurants.find(x => x.id === id);
  if (!r) return `<div class="container section"><h2>Restaurant not found</h2></div>`;
  return `
  <div class="container section">
    <button class="text-sm text-blue font-semibold mb-3" onclick="navigate('/restaurants')">← Back to Restaurants</button>
    <div class="grid split-grid" style="grid-template-columns:1.2fr 1fr;gap:24px;align-items:start;">
      <div>
        <img class="gallery-main" src="${esc(r.image)}" alt="${esc(r.name)}" onerror="imgErr(this,'${esc(r.name)}')" />
      </div>
      <div class="card card-body">
        <div class="flex justify-between items-start">
          <div>
            <span class="badge badge-blue mb-2">${esc(r.acType)}</span>
            <h1 class="text-2xl font-extrabold text-navy">${esc(r.name)}</h1>
            <p class="text-sm text-muted mt-1">${ICONS.mapPin} ${esc(r.location)}</p>
            <p class="text-sm text-muted mt-1">${ICONS.clock} Open: <strong>${esc(r.openTime)}</strong> – Close: <strong>${esc(r.closeTime)}</strong></p>
          </div>
          <span class="rating-pill" style="font-size:14px;">${ICONS.star} ${r.rating}</span>
        </div>
        <p class="text-sm text-muted mt-3">${esc(r.description || '')}</p>
        <h4 class="font-bold text-navy mt-4 mb-2">Special Food Items &amp; Prices</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Dish Name</th><th class="text-right">Price</th></tr></thead>
            <tbody>${(r.items||[]).map(it => `<tr><td>${esc(it.name)}</td><td class="text-right font-bold text-navy">${fmtINR(it.price)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <button class="btn btn-yellow w-full mt-4" onclick="toast('Table request noted for ${esc(r.name)}! (Demo mode)','success')">Reserve a Quick Stop Table</button>
      </div>
    </div>
  </div>`;
}

// =====================================================================
// 14. OFFERS, HELP CENTER & PROFILE PAGES
// =====================================================================
function renderOffersPage() {
  const offers = store.getState().offers.filter(o => o.active);
  return `
  <div class="container section">
    <div class="section-header">
      <div><h2 class="section-title">Offers &amp; Discounts</h2><p class="section-sub">Exclusive coupon codes synced live from Admin Offer Management</p></div>
    </div>
    ${offers.length === 0 ? `<div class="card card-body text-center">No active offers right now.</div>` : `
    <div class="grid grid-3">
      ${offers.map(o => `
        <div class="coupon-card flex-col justify-between">
          <div>
            <div class="flex justify-between items-center mb-3">
              <span class="coupon-ribbon">${o.discount}% OFF</span>
              <span class="badge badge-navy">${esc(o.agency)}</span>
            </div>
            <h3 class="font-bold text-navy text-lg">${esc(o.from)} → ${esc(o.to)}</h3>
            <p class="text-xs text-muted mt-2">${esc(o.terms)}</p>
            <p class="text-xs text-red font-semibold mt-2">Valid until: ${esc(o.validUntil)}</p>
          </div>
          <div class="mt-4 pt-3" style="border-top:1px dashed var(--border-strong);padding-top:12px;">
            <div class="flex justify-between items-center gap-2 flex-wrap">
              <div class="coupon-code-box">${esc(o.code)}</div>
              <button class="btn btn-outline btn-sm" onclick="copyCoupon('${esc(o.code)}')">${ICONS.copy} Copy</button>
            </div>
            <button class="btn btn-yellow btn-sm w-full mt-3" onclick="useOfferNow('${esc(o.code)}','${esc(o.from)}','${esc(o.to)}')">Use Coupon Now</button>
          </div>
        </div>`).join('')}
    </div>`}
  </div>`;
}
function copyCoupon(code) {
  if (navigator.clipboard) navigator.clipboard.writeText(code).catch(()=>{});
  toast(`Coupon code "${code}" copied!`);
}
function useOfferNow(code, from, to) {
  ui.seatState.couponInput = code;
  if (from !== 'Any City' && to !== 'Any City') ui.searchQuery = { from, to, date: todayStr(1) };
  else ui.searchQuery = { from: '', to: '', date: todayStr(1) };
  toast(`Coupon ${code} ready to apply at checkout!`, 'info');
  navigate('/search');
}

function renderHelpCenterPage() {
  const s = store.getState().settings;
  const faqs = [
    ['How do I select a window or sleeper berth?', 'After clicking Select Seats on any bus, our realistic seat map labels Window (W), Aisle (A), Single Sleeper, and Double Sleeper berths clearly.'],
    ['Can I cancel my ticket and get a refund?', 'Yes! Go to My Bookings → Upcoming Bookings and click Cancel Booking. Seats are released immediately and status updates to Cancelled/Refunded.'],
    ['How do I apply a discount coupon code?', 'Visit the Offers page to copy active coupon codes, then paste the code into the Coupon box on the right side of the Seat Selection screen.'],
    ['Is Live Bus Tracking using real GPS?', 'For the current frontend demo phase, Live Tracking uses simulated telemetry and animated route progress. Real GPS integration comes in the backend phase.']
  ];

  return `
  <div class="container section">
    <div class="section-header"><div><h2 class="section-title">Help Center &amp; Feedback</h2><p class="section-sub">FAQs, support channels, and direct feedback to our team</p></div></div>
    <div class="grid grid-3 mb-6">
      <div class="card card-body"><h4 class="font-bold text-navy mb-1">🎫 Booking Support</h4><p class="text-sm text-muted">Need help choosing a bus or applying coupons? Reach us 24/7 at <strong>${esc(s.supportPhone)}</strong>.</p></div>
      <div class="card card-body"><h4 class="font-bold text-navy mb-1">↩️ Cancellation Support</h4><p class="text-sm text-muted">Cancel any upcoming ticket right from My Bookings. Standard cancellation fee: ${s.cancellationFeePercent}%.</p></div>
      <div class="card card-body"><h4 class="font-bold text-navy mb-1">💳 Payment Support</h4><p class="text-sm text-muted">Questions about UPI, cards, or refunds? Email <strong>${esc(s.supportEmail)}</strong>.</p></div>
    </div>

    <div class="grid split-grid" style="grid-template-columns:1.2fr 1fr;gap:24px;align-items:start;">
      <div>
        <h3 class="font-bold text-xl text-navy mb-3">Frequently Asked Questions</h3>
        <div class="flex-col gap-3">
          ${faqs.map(([q,a], i) => `
            <div class="faq-item">
              <button class="faq-q" onclick="ui.faqOpen=${ui.faqOpen===i?-1:i};render();"><span>${q}</span><span>${ui.faqOpen===i?'−':'+'}</span></button>
              ${ui.faqOpen===i ? `<div class="faq-a">${a}</div>` : ''}
            </div>`).join('')}
        </div>
      </div>

      <form class="card card-body" onsubmit="submitGeneralFeedback(event)">
        <h3 class="font-bold text-xl text-navy mb-3">Customer Feedback Form</h3>
        <div class="form-group mb-3">
          <label class="form-label">Your Name</label>
          <input class="form-control" name="name" value="${esc(store.getState().currentUser?.fullName || '')}" required placeholder="Enter your name" />
        </div>
        <div class="form-group mb-3">
          <label class="form-label">Feedback Category</label>
          <select class="form-control" name="category">
            <option>Website Feedback</option><option>Bus Rating</option><option>Hotel Rating</option><option>Restaurant Rating</option><option>Complaint</option>
          </select>
        </div>
        <div class="form-group mb-3">
          <label class="form-label">Website Rating</label>
          <select class="form-control" name="rating">
            <option value="5">★★★★★ (5 - Excellent)</option>
            <option value="4">★★★★ (4 - Good)</option>
            <option value="3">★★★ (3 - Average)</option>
            <option value="2">★★ (2 - Poor)</option>
            <option value="1">★ (1 - Very Poor)</option>
          </select>
        </div>
        <div class="form-group mb-3">
          <label class="form-label">Message</label>
          <textarea class="form-control" name="message" required placeholder="Tell us how we can improve BusGo..."></textarea>
        </div>
        <button class="btn btn-yellow w-full">Submit Feedback</button>
      </form>
    </div>
  </div>`;
}

function submitGeneralFeedback(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  store.update(s => {
    s.feedback.unshift({
      id: uid('FB'),
      user: String(fd.get('name')).trim(),
      category: String(fd.get('category')),
      target: 'BusGo Platform',
      rating: Number(fd.get('rating')),
      message: String(fd.get('message')).trim(),
      date: todayStr(0),
      status: 'Open'
    });
    s.logActivity(`New feedback submitted by ${fd.get('name')}`);
  });
  e.target.reset();
  toast('Feedback submitted! Visible in Admin Feedback Management.');
}

function renderProfilePage() {
  const u = store.getState().currentUser;
  if (!u) return `<div class="container section text-center"><h2>Please login to view your profile</h2><button class="btn btn-yellow mt-3" onclick="openLoginModal()">Login</button></div>`;
  const count = store.getState().bookings.filter(b => b.userId === u.id).length;
  return `
  <div class="container section" style="max-width:760px;">
    <div class="card card-body">
      <div class="flex items-center gap-4 flex-wrap mb-5">
        <div class="avatar-circle" style="width:72px;height:72px;font-size:30px;">${esc(u.fullName.charAt(0).toUpperCase())}</div>
        <div>
          <h2 class="text-2xl font-extrabold text-navy">${esc(u.fullName)}</h2>
          <p class="text-sm text-muted">${esc(u.email)} &bull; Member since ${esc(u.joinedAt)}</p>
          <span class="badge badge-yellow mt-1">${count} Total Booking${count===1?'':'s'}</span>
        </div>
      </div>
      <div class="grid grid-2" style="gap:14px;background:var(--navy-50);padding:16px;border-radius:12px;">
        <div><div class="text-xs text-muted">Full Name</div><strong>${esc(u.fullName)}</strong></div>
        <div><div class="text-xs text-muted">Email</div><strong>${esc(u.email)}</strong></div>
        <div><div class="text-xs text-muted">Phone Number</div><strong>${esc(u.phone)}</strong></div>
        <div><div class="text-xs text-muted">Gender</div><strong>${esc(u.gender)}</strong></div>
        <div><div class="text-xs text-muted">Location</div><strong>${esc(u.location)}</strong></div>
        <div><div class="text-xs text-muted">User ID</div><strong>${esc(u.id)}</strong></div>
      </div>
      <div class="flex gap-3 mt-5 flex-wrap">
        <button class="btn btn-primary" onclick="openEditProfileModal()">${ICONS.edit} Edit Personal Information</button>
        <button class="btn btn-outline" onclick="openChangePasswordModal()">${ICONS.shield} Change Password</button>
        <button class="btn btn-danger" style="margin-left:auto;" onclick="logoutUser()">${ICONS.logout} Logout</button>
      </div>
    </div>
  </div>`;
}

// =====================================================================
// 15. ADMIN LOGIN & SHELL
// =====================================================================
function renderAdminLogin() {
  return `
  <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(135deg,#061224 0%,#0B1F3A 60%,#1B3E70 100%);">
    <div class="card card-body" style="max-width:420px;width:100%;padding:32px;">
      <div class="text-center mb-5">
        <div class="brand-badge" style="margin:0 auto 12px;width:52px;height:52px;">${ICONS.bus}</div>
        <h2 class="text-2xl font-extrabold text-navy">BusGo Admin Portal</h2>
        <p class="text-sm text-muted mt-1">Sign in to manage fleet, bookings, hotels &amp; offers</p>
      </div>
      <form onsubmit="handleAdminLogin(event)" class="flex-col gap-3">
        <div class="form-group">
          <label class="form-label">Admin Email</label>
          <input class="form-control" name="email" value="admin@busgo.com" required />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input class="form-control" type="password" name="password" value="admin123" required />
        </div>
        <div style="background:var(--yellow-100);padding:9px 12px;border-radius:8px;font-size:12px;color:#854D0E;">
          <strong>Demo Admin:</strong> admin@busgo.com / admin123
        </div>
        <button type="submit" class="btn btn-primary btn-lg w-full mt-2">Sign In to Dashboard</button>
        <button type="button" class="btn btn-ghost btn-sm w-full" onclick="navigate('/home')">← Back to User Website</button>
      </form>
    </div>
  </div>`;
}

function handleAdminLogin(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  if (fd.get('email') === 'admin@busgo.com' && fd.get('password') === 'admin123') {
    store.update(s => { s.adminLoggedIn = true; });
    toast('Welcome to BusGo Admin Dashboard!');
    navigate('/admin/dashboard');
  } else {
    toast('Invalid admin credentials.', 'error');
  }
}

function adminLogout() {
  store.update(s => { s.adminLoggedIn = false; });
  toast('Admin logged out.', 'info');
  navigate('/home');
}

function renderAdminShell(section) {
  const navItems = [
    ['dashboard', 'Dashboard', ICONS.dashboard, 'Overview'],
    ['manage-buses', 'Manage Buses', ICONS.bus, 'Fleet & Routes'],
    ['manage-routes', 'Manage Routes', ICONS.route],
    ['manage-tracking', 'Live Tracking Map', ICONS.nav],
    ['manage-drivers', 'Manage Drivers', ICONS.user],
    ['manage-conductors', 'Manage Conductors', ICONS.users],
    ['manage-bookings', 'Manage Bookings', ICONS.ticket, 'Operations'],
    ['manage-passengers', 'Manage Passengers', ICONS.users],
    ['manage-hotels', 'Manage Hotels', ICONS.hotel, 'Services'],
    ['manage-restaurants', 'Manage Restaurants', ICONS.food],
    ['manage-offers', 'Manage Offers', ICONS.tag, 'Marketing'],
    ['manage-carousel', 'Manage Carousel', ICONS.nav],
    ['manage-ads', 'Manage Advertisements', ICONS.megaphone],
    ['feedback', 'View Feedback', ICONS.msg, 'Insights'],
    ['reports', 'Reports and Analytics', ICONS.chart],
    ['settings', 'Settings', ICONS.settings]
  ];

  const pageTitle = navItems.find(x => x[0] === section)?.[1] || 'Dashboard';

  let content = '';
  switch (section) {
    case 'manage-buses': content = renderAdminBuses(); break;
    case 'manage-routes': content = renderAdminRoutes(); break;
    case 'manage-tracking': content = renderLiveTrackingPage(); break;
    case 'manage-drivers': content = renderAdminDrivers(); break;
    case 'manage-conductors': content = renderAdminConductors(); break;
    case 'manage-bookings': content = renderAdminBookings(); break;
    case 'manage-passengers': content = renderAdminPassengers(); break;
    case 'manage-hotels': content = renderAdminHotels(); break;
    case 'manage-restaurants': content = renderAdminRestaurants(); break;
    case 'manage-offers': content = renderAdminOffers(); break;
    case 'manage-carousel': content = renderAdminCarousel(); break;
    case 'manage-ads': content = renderAdminAds(); break;
    case 'feedback': content = renderAdminFeedback(); break;
    case 'reports': content = renderAdminReports(); break;
    case 'settings': content = renderAdminSettings(); break;
    default: content = renderAdminDashboard();
  }

  return `
  <div class="admin-layout">
    <aside class="admin-sidebar ${ui.adminSidebarOpen?'open':''}">
      <div class="admin-sidebar-header">
        <div class="brand" style="font-size:19px;" onclick="navigate('/admin/dashboard')">
          <div class="brand-badge" style="width:34px;height:34px;">${ICONS.bus}</div>
          <span>Bus<span style="color:var(--yellow-400)">Go</span> <span class="text-xs" style="opacity:.65;font-weight:600;">ADMIN</span></span>
        </div>
        <button class="mobile-menu-btn" onclick="ui.adminSidebarOpen=false;render();">&times;</button>
      </div>
      <nav class="admin-nav">
        ${navItems.map(([key, label, icon, group]) => `
          ${group ? `<div class="admin-nav-section">${group}</div>` : ''}
          <div class="admin-nav-item ${section===key?'active':''}" onclick="navigate('/admin/${key}')">${icon}<span>${label}</span></div>
        `).join('')}
        <div class="dropdown-divider" style="background:rgba(255,255,255,.1);margin:10px 6px;"></div>
        <div class="admin-nav-item" style="color:var(--yellow-300);" onclick="navigate('/home')">${ICONS.eye}<span>Open User Website</span></div>
        <div class="admin-nav-item" style="color:#FCA5A5;" onclick="adminLogout()">${ICONS.logout}<span>Logout</span></div>
      </nav>
    </aside>

    <div class="admin-main">
      <header class="admin-topbar">
        <div class="flex items-center gap-3">
          <button class="admin-menu-toggle hidden btn btn-outline btn-sm" onclick="ui.adminSidebarOpen=!ui.adminSidebarOpen;render();">${ICONS.menu}</button>
          <div>
            <h1 class="text-lg font-extrabold text-navy">${esc(pageTitle)}</h1>
            <div class="text-xs text-muted">Changes sync immediately with User Application</div>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button class="btn btn-outline btn-sm" onclick="navigate('/home')">View User Site ↗</button>
          <div class="avatar-circle" title="Admin">A</div>
        </div>
      </header>
      <main class="admin-content">${content}</main>
    </div>
  </div>`;
}

// =====================================================================
// 16. ADMIN DASHBOARD OVERVIEW + CHARTS
// =====================================================================
function renderAdminDashboard() {
  const s = store.getState();
  const totalRevenue = s.bookings.filter(b => b.paymentStatus === 'Paid').reduce((a, b) => a + Number(b.totalAmount || 0), 0);
  const todaysBookings = s.bookings.filter(b => b.createdAt === todayStr(0) || b.journeyDate === todayStr(0)).length;
  const avgRating = s.buses.length ? (s.buses.reduce((a, b) => a + Number(b.rating || 0), 0) / s.buses.length).toFixed(1) : '0.0';

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const bookingSeries = [14, 19, 16, 24, 31, 38, Math.max(12, s.bookings.length * 4)];
  const revSeries = [18000, 26000, 22000, 34000, 41000, 52000, Math.max(24000, totalRevenue * 6)];
  const maxB = Math.max(...bookingSeries, 1);
  const maxR = Math.max(...revSeries, 1);

  return `
  <div class="grid grid-3 mb-6" style="gap:16px;">
    <div class="kpi-card"><div class="kpi-icon" style="background:var(--navy-100);color:var(--navy-900);">${ICONS.bus}</div><div><div class="kpi-value">${s.buses.length}</div><div class="kpi-label">Total Buses</div></div></div>
    <div class="kpi-card"><div class="kpi-icon" style="background:var(--blue-bg);color:var(--blue);">${ICONS.users}</div><div><div class="kpi-value">${s.users.length}</div><div class="kpi-label">Total Users</div></div></div>
    <div class="kpi-card"><div class="kpi-icon" style="background:var(--yellow-100);color:#854D0E;">${ICONS.ticket}</div><div><div class="kpi-value">${s.bookings.length}</div><div class="kpi-label">Total Bookings</div></div></div>
    <div class="kpi-card"><div class="kpi-icon" style="background:var(--orange-bg);color:var(--orange);">${ICONS.calendar}</div><div><div class="kpi-value">${todaysBookings}</div><div class="kpi-label">Today's Bookings</div></div></div>
    <div class="kpi-card"><div class="kpi-icon" style="background:var(--green-bg);color:var(--green);">${ICONS.rupee}</div><div><div class="kpi-value">${fmtINR(totalRevenue)}</div><div class="kpi-label">Total Revenue (Paid)</div></div></div>
    <div class="kpi-card"><div class="kpi-icon" style="background:var(--yellow-100);color:var(--yellow-500);">${ICONS.star}</div><div><div class="kpi-value">${avgRating} ★</div><div class="kpi-label">Average Bus Rating</div></div></div>
  </div>

  <!-- Charts -->
  <div class="grid grid-2 mb-6">
    <div class="card card-body">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold text-navy">Booking Analytics (Weekly)</h3>
        <span class="badge badge-blue">Live + Trend</span>
      </div>
      <svg viewBox="0 0 420 190" width="100%">
        ${bookingSeries.map((val, i) => {
          const h = Math.round((val / maxB) * 125);
          const x = 22 + i * 56;
          return `<g>
            <rect x="${x}" y="${150 - h}" width="34" height="${h}" rx="6" fill="${i===6?'#FACC15':'#0B1F3A'}" />
            <text x="${x+17}" y="${144 - h}" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0B1F3A">${val}</text>
            <text x="${x+17}" y="172" text-anchor="middle" font-size="11" fill="#64748B">${days[i]}</text>
          </g>`;
        }).join('')}
        <line x1="12" y1="150" x2="408" y2="150" stroke="#CBD5E1" stroke-width="1.5"/>
      </svg>
    </div>

    <div class="card card-body">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold text-navy">Revenue Growth (₹)</h3>
        <span class="badge badge-green">+18.4% MoM</span>
      </div>
      <svg viewBox="0 0 420 190" width="100%">
        <defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FACC15" stop-opacity=".55"/><stop offset="100%" stop-color="#FACC15" stop-opacity=".02"/></linearGradient></defs>
        ${(() => {
          const pts = revSeries.map((v, i) => `${28 + i*60},${148 - (v/maxR)*118}`).join(' ');
          const area = `28,150 ${pts} ${28 + 6*60},150`;
          return `<polygon points="${area}" fill="url(#revGrad)" />
                  <polyline points="${pts}" fill="none" stroke="#0B1F3A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
            revSeries.map((v, i) => `<g>
              <circle cx="${28+i*60}" cy="${148-(v/maxR)*118}" r="4.5" fill="#FACC15" stroke="#0B1F3A" stroke-width="2"/>
              <text x="${28+i*60}" y="172" text-anchor="middle" font-size="11" fill="#64748B">${days[i]}</text>
            </g>`).join('');
        })()}
        <line x1="12" y1="150" x2="408" y2="150" stroke="#CBD5E1" stroke-width="1.5"/>
      </svg>
    </div>
  </div>

  <!-- Recent Tables -->
  <div class="grid split-grid" style="grid-template-columns:1.5fr 1fr;gap:20px;">
    <div class="card card-body">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold text-navy">Recent Bookings</h3>
        <button class="text-xs text-blue font-semibold" onclick="navigate('/admin/manage-bookings')">Manage All →</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Bus</th><th>Seats</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            ${s.bookings.slice(0,5).map(b => `
              <tr>
                <td><strong>${esc(b.id)}</strong></td>
                <td>${esc(b.busName)}</td>
                <td>${esc((b.seats||[]).join(', '))}</td>
                <td>${fmtINR(b.totalAmount)}</td>
                <td><span class="badge ${b.status==='Upcoming'?'badge-blue':b.status==='Completed'?'badge-green':'badge-red'}">${esc(b.status)}</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex-col gap-4">
      <div class="card card-body">
        <h3 class="font-bold text-navy mb-2">Recent User Registrations</h3>
        ${s.users.slice(0,4).map(u => `
          <div class="flex items-center gap-3" style="padding:7px 0;border-bottom:1px solid var(--border);">
            <div class="avatar-circle">${esc(u.fullName.charAt(0))}</div>
            <div style="flex:1;min-width:0;">
              <div class="font-bold text-sm truncate">${esc(u.fullName)}</div>
              <div class="text-xs text-muted truncate">${esc(u.email)}</div>
            </div>
            <span class="text-xs text-muted">${esc(u.joinedAt)}</span>
          </div>`).join('')}
      </div>
      <div class="card card-body">
        <h3 class="font-bold text-navy mb-2">Recent Activities</h3>
        ${s.activities.slice(0,5).map(a => `<div class="text-xs" style="padding:6px 0;border-bottom:1px solid #f1f5f9;"><strong>•</strong> ${esc(a.text)} <span class="text-muted">(${esc(a.time)})</span></div>`).join('')}
      </div>
    </div>
  </div>`;
}

// =====================================================================
// 17. ADMIN: MANAGE BUSES & ROUTES
// =====================================================================
function openAdminSeatPreviewModal(busId) {
  const bus = findBusAnywhere(busId);
  if (!bus) return;
  const cfg = getBusSeatConfig(bus);
  const avail = getAvailableSeatCount(bus);
  const steeringWheelSvg = `<svg class="rb-wheel-svg" viewBox="0 0 40 40" fill="none" aria-label="Driver"><circle cx="20" cy="20" r="15.5" stroke="#6b7280" stroke-width="3.2"/><circle cx="20" cy="20" r="3.4" stroke="#6b7280" stroke-width="2.6"/><path d="M5.5 18.5C10.5 16.2 29.5 16.2 34.5 18.5" stroke="#6b7280" stroke-width="3" stroke-linecap="round"/><path d="M17.2 22.4L14.5 34.5M22.8 22.4L25.5 34.5" stroke="#6b7280" stroke-width="3" stroke-linecap="round"/></svg>`;
  const legendIcon = (variant) => {
    const stroke = variant === 'female' || variant === 'female-booked' ? '#ec6a95' : variant === 'male' ? '#60a5fa' : variant === 'booked' ? '#c2c8d0' : '#a8b0ba';
    const fill = variant === 'female-booked' ? '#f8d2df' : variant === 'booked' ? '#d9dde2' : '#ffffff';
    return `<svg class="rb-legend-svg" viewBox="0 0 28 28" aria-hidden="true"><rect x="4" y="3" width="20" height="20" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/><rect x="2.5" y="10" width="3" height="10" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><rect x="22.5" y="10" width="3" height="10" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><rect x="7" y="21" width="14" height="3.2" rx="1.6" fill="${stroke}" opacity="${variant==='available'?0.45:0.95}"/></svg>`;
  };
  openModal(
    `Seat Layout — ${esc(bus.name)} (${avail} Available)`,
    `<div class="flex-col gap-3">
      <div class="text-xs text-muted" style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;">
        ${operatorLogoHtml(bus.operator, 18)}<strong>${esc(bus.operator)}</strong> &bull; ${esc(bus.from)} → ${esc(bus.to)} &bull; ${esc(bus.acType)} • ${esc(bus.layoutType)}
      </div>
      <div class="rb-legend-row" style="margin-bottom:6px;">
        <div class="rb-legend-item">${legendIcon('available')}<span>Available</span></div>
        <div class="rb-legend-item">${legendIcon('female')}<span>For Female</span></div>
        <div class="rb-legend-item">${legendIcon('male')}<span>For Male</span></div>
        <div class="rb-legend-item">${legendIcon('female-booked')}<span>Female booked</span></div>
        <div class="rb-legend-item">${legendIcon('booked')}<span>Booked</span></div>
      </div>
      <div class="rb-decks-wrap ${cfg.layoutType==='Seater'?'single-deck':'dual-deck'}" style="overflow-x:auto;padding-bottom:6px;">
        <div class="rb-deck-card">
          <div class="rb-deck-header"><span class="rb-deck-title">Lower</span>${steeringWheelSvg}</div>
          ${renderBusDeckHtml(cfg, 'lower', [], 'all')}
        </div>
        ${cfg.layoutType !== 'Seater' ? `
        <div class="rb-deck-card">
          <div class="rb-deck-header"><span class="rb-deck-title">Upper</span></div>
          ${renderBusDeckHtml(cfg, 'upper', [], 'all')}
        </div>` : ''}
      </div>
    </div>`,
    `<button class="btn btn-primary" onclick="closeModal()">Close</button>`,
    'modal-lg'
  );
}

function renderAdminBuses() {
  const allBuses = store.getState().buses;
  const apData = typeof window !== 'undefined' ? window.APSRTC_DATA : null;
  const tab = ui.adminBusTab || 'fleet';
  const q = String(ui.adminSearch || '').toLowerCase();
  const opF = ui.adminBusOp || 'ALL';
  const acF = ui.adminBusAc || 'ALL';
  const layF = ui.adminBusLayout || 'ALL';
  const allOps = Array.from(new Set(allBuses.map(b => b.operator))).sort();

  const headerTabs = `
  <div class="flex justify-between items-center mb-4 flex-wrap gap-3">
    <div class="bk-pills">
      <button type="button" class="bk-pill ${tab==='fleet'?'active':''}" onclick="ui.adminBusTab='fleet';render();">Fleet Buses (${allBuses.length})</button>
      ${apData ? `<button type="button" class="bk-pill ${tab==='all-routes'?'active':''}" onclick="ui.adminBusTab='all-routes';ui.adminRoutePage=1;render();">All City &amp; Area Routes (${apData.cities.length * (apData.cities.length - 1)} Routes)</button>` : ''}
    </div>
    <button class="btn btn-yellow" onclick="openBusFormModal()">${ICONS.plus} Add New Bus</button>
  </div>`;

  if (tab === 'all-routes' && apData) {
    const apCities = apData.cities.map(c => c.name);
    const fromF = ui.adminRouteFrom || 'ALL';
    const toF = ui.adminRouteTo || 'ALL';
    const svcF = ui.adminRouteSvc || 'ALL';
    const pageSize = 25;
    const svcMeta = [
      { code: 'EXP', name: 'APSRTC Express', ac: 'Non-AC', layout: 'Seater', key: 'express', dep: '06:00' },
      { code: 'UDX', name: 'APSRTC Ultra Deluxe', ac: 'Non-AC', layout: 'Seater', key: 'ultraDeluxe', dep: '09:30' },
      { code: 'SLX', name: 'APSRTC Super Luxury', ac: 'Non-AC', layout: 'Seater', key: 'superLuxury', dep: '14:15' },
      { code: 'IND', name: 'APSRTC Indra AC', ac: 'AC', layout: 'Seater', key: 'indraAc', dep: '18:00' },
      { code: 'AMR', name: 'APSRTC Amaravathi AC', ac: 'AC', layout: 'Seater', key: 'amaravathiAc', dep: '21:30' },
      { code: 'VNL', name: 'APSRTC Vennela AC Sleeper', ac: 'AC', layout: 'Sleeper', key: 'amaravathiAc', dep: '22:15' }
    ];

    const matched = [];
    const fromList = fromF === 'ALL' ? apData.cities : apData.cities.filter(c => c.name === fromF);
    const toList = toF === 'ALL' ? apData.cities : apData.cities.filter(c => c.name === toF);
    const existingIds = new Set(allBuses.map(b => b.id));

    for (const fc of fromList) {
      for (const tc of toList) {
        if (fc.name === tc.name) continue;
        const info = apData.getRouteInfo(fc.name, tc.name);
        if (!info) continue;
        for (const sv of svcMeta) {
          const price = info.fares[sv.key];
          if (!price) continue;
          if (svcF !== 'ALL' && sv.code !== svcF) continue;
          if (acF !== 'ALL' && sv.ac !== acF) continue;
          if (layF !== 'ALL' && sv.layout !== layF) continue;
          if (q) {
            const hay = `${sv.name} ${fc.name} ${tc.name} ${fc.terminal} ${tc.terminal} APSRTC-${fc.code}-${tc.code}-${sv.code}`.toLowerCase();
            if (!hay.includes(q)) continue;
          }
          matched.push({
            id: `APSRTC-${fc.code}-${tc.code}-${sv.code}`,
            name: sv.name,
            ac: sv.ac,
            layout: sv.layout,
            dep: sv.dep,
            price,
            from: fc.name,
            fromTerminal: fc.terminal,
            to: tc.name,
            toTerminal: tc.terminal,
            distance: info.distance,
            duration: info.duration,
            durationHrs: info.durationHrs,
            image: sv.code === 'VNL' ? '/garuda-sleeper.jpg' : '/apsrtc-bus.jpg'
          });
        }
      }
    }

    const totalPages = Math.max(1, Math.ceil(matched.length / pageSize));
    const page = Math.max(1, Math.min(ui.adminRoutePage || 1, totalPages));
    ui.adminRoutePage = page;
    const startIdx = (page - 1) * pageSize;
    const slice = matched.slice(startIdx, startIdx + pageSize);

    return `
    ${headerTabs}
    <div class="flex gap-2 flex-wrap items-center mb-3">
      <input id="adminBusSearch" class="form-control" style="max-width:230px;" placeholder="Search city, stand, service..." value="${esc(ui.adminSearch)}" oninput="ui.adminRoutePage=1;onAdminBusSearch(this.value)" />
      <select class="form-control" style="width:155px;" onchange="ui.adminRouteFrom=this.value;ui.adminRoutePage=1;render();">
        <option value="ALL">All Origins (32)</option>
        ${apCities.map(c => `<option value="${esc(c)}" ${fromF===c?'selected':''}>${esc(c)}</option>`).join('')}
      </select>
      <span class="text-muted font-bold">→</span>
      <select class="form-control" style="width:165px;" onchange="ui.adminRouteTo=this.value;ui.adminRoutePage=1;render();">
        <option value="ALL">All Destinations (32)</option>
        ${apCities.map(c => `<option value="${esc(c)}" ${toF===c?'selected':''}>${esc(c)}</option>`).join('')}
      </select>
      <select class="form-control" style="width:155px;" onchange="ui.adminRouteSvc=this.value;ui.adminRoutePage=1;render();">
        <option value="ALL">All Services</option>
        ${svcMeta.map(sv => `<option value="${sv.code}" ${svcF===sv.code?'selected':''}>${esc(sv.name)}</option>`).join('')}
      </select>
      <select class="form-control" style="width:110px;" onchange="ui.adminBusAc=this.value;ui.adminRoutePage=1;render();">
        <option value="ALL" ${acF==='ALL'?'selected':''}>AC / Non-AC</option>
        <option value="AC" ${acF==='AC'?'selected':''}>AC</option>
        <option value="Non-AC" ${acF==='Non-AC'?'selected':''}>Non-AC</option>
      </select>
      <select class="form-control" style="width:110px;" onchange="ui.adminBusLayout=this.value;ui.adminRoutePage=1;render();">
        <option value="ALL" ${layF==='ALL'?'selected':''}>All Layouts</option>
        <option value="Seater" ${layF==='Seater'?'selected':''}>Seater</option>
        <option value="Sleeper" ${layF==='Sleeper'?'selected':''}>Sleeper</option>
      </select>
      ${(fromF!=='ALL'||toF!=='ALL'||svcF!=='ALL'||acF!=='ALL'||layF!=='ALL'||q) ? `<button class="btn btn-outline btn-sm" onclick="ui.adminRouteFrom='ALL';ui.adminRouteTo='ALL';ui.adminRouteSvc='ALL';ui.adminBusAc='ALL';ui.adminBusLayout='ALL';ui.adminSearch='';ui.adminRoutePage=1;render();">Clear</button>` : ''}
    </div>

    <div class="flex justify-between items-center text-xs text-muted mb-2 flex-wrap gap-2">
      <span>Showing <strong>${matched.length ? startIdx + 1 : 0}–${Math.min(startIdx + pageSize, matched.length)}</strong> of <strong>${matched.length.toLocaleString('en-IN')}</strong> APSRTC city/area bus services</span>
      <div class="flex items-center gap-2">
        <button class="btn btn-outline btn-sm" ${page<=1?'disabled':''} onclick="ui.adminRoutePage=${page-1};render();">‹ Prev</button>
        <span>Page <strong>${page}</strong> / ${totalPages}</span>
        <button class="btn btn-outline btn-sm" ${page>=totalPages?'disabled':''} onclick="ui.adminRoutePage=${page+1};render();">Next ›</button>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead><tr><th>Bus &amp; Terminals</th><th>Operator</th><th>Route</th><th>Type</th><th>Fare</th><th>Stops (B / D)</th><th>Actions</th></tr></thead>
        <tbody>
          ${slice.length === 0 ? `<tr><td colspan="7" class="text-center text-muted" style="padding:28px;">No matching city/area routes found.</td></tr>` :
            slice.map(r => {
              const inFleet = existingIds.has(r.id);
              const bCount = mergeCityPoints([r.fromTerminal], r.from).length;
              const dCount = mergeCityPoints([r.toTerminal], r.to).length;
              return `
              <tr>
                <td>
                  <div class="flex items-center gap-2">
                    <img src="${r.image}" style="width:46px;height:34px;border-radius:6px;object-fit:cover;${r.image==='/apsrtc-bus.jpg'?'object-position:78% center;':''}" onerror="imgErr(this,'APSRTC')" />
                    <div>
                      <strong>${esc(r.name)}</strong>
                      <div class="text-xs text-muted">${esc(r.fromTerminal)} → ${esc(r.toTerminal)}</div>
                    </div>
                  </div>
                </td>
                <td><div style="display:inline-flex;align-items:center;gap:5px;">${operatorLogoHtml('APSRTC', 18)}APSRTC</div><div class="text-xs text-muted">${esc(r.id)}</div></td>
                <td><strong>${esc(r.from)}</strong> → <strong>${esc(r.to)}</strong><div class="text-xs text-muted">${r.distance} km &bull; ${esc(r.duration)} &bull; Dep ${r.dep}</div></td>
                <td><span class="badge badge-navy">${esc(r.ac)}</span> <span class="badge badge-gray">${esc(r.layout)}</span></td>
                <td class="font-bold text-navy">${fmtINR(r.price)}</td>
                <td class="text-xs">${bCount} / ${dCount}</td>
                <td>
                  <div class="flex gap-1 items-center">
                    <button class="btn btn-outline btn-sm" title="Seat Map" onclick="openAdminSeatPreviewModal('${r.id}')">💺</button>
                    <button class="btn btn-outline btn-sm" title="View Details" onclick="openBusDetailModal('${r.id}')">${ICONS.eye}</button>
                    ${inFleet ? `<span class="badge badge-green">In Fleet</span>` : `<button class="btn btn-yellow btn-sm" onclick="addApsrtcServiceToFleet('${r.id}')">+ Fleet</button>`}
                  </div>
                </td>
              </tr>`;
            }).join('')}
        </tbody>
      </table>
    </div>`;
  }

  const list = allBuses.filter(b => {
    if (q && !(b.name.toLowerCase().includes(q) || b.operator.toLowerCase().includes(q) || b.from.toLowerCase().includes(q) || b.to.toLowerCase().includes(q))) return false;
    if (opF !== 'ALL' && b.operator !== opF) return false;
    if (acF !== 'ALL' && b.acType !== acF) return false;
    if (layF !== 'ALL' && b.layoutType !== layF) return false;
    return true;
  });

  return `
  ${headerTabs}
  <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
    <div class="flex gap-2 flex-wrap items-center" style="flex:1;">
      <input id="adminBusSearch" class="form-control" style="max-width:250px;" placeholder="Search buses, operator, route..." value="${esc(ui.adminSearch)}" oninput="onAdminBusSearch(this.value)" />
      <select class="form-control" style="width:155px;" onchange="ui.adminBusOp=this.value;render();">
        <option value="ALL">All Operators</option>
        ${allOps.map(op => `<option value="${esc(op)}" ${opF===op?'selected':''}>${esc(op)}</option>`).join('')}
      </select>
      <select class="form-control" style="width:115px;" onchange="ui.adminBusAc=this.value;render();">
        <option value="ALL" ${acF==='ALL'?'selected':''}>AC / Non-AC</option>
        <option value="AC" ${acF==='AC'?'selected':''}>AC</option>
        <option value="Non-AC" ${acF==='Non-AC'?'selected':''}>Non-AC</option>
      </select>
      <select class="form-control" style="width:140px;" onchange="ui.adminBusLayout=this.value;render();">
        <option value="ALL" ${layF==='ALL'?'selected':''}>All Layouts</option>
        <option value="Seater" ${layF==='Seater'?'selected':''}>Seater</option>
        <option value="Sleeper" ${layF==='Sleeper'?'selected':''}>Sleeper</option>
        <option value="Seater + Sleeper" ${layF==='Seater + Sleeper'?'selected':''}>Seater + Sleeper</option>
      </select>
    </div>
  </div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Bus</th><th>Agency &amp; Reg No.</th><th>Route</th><th>Type</th><th>Price</th><th>Rating</th><th>Avail.</th><th>Actions</th></tr></thead>
      <tbody>
        ${list.map(b => `
          <tr>
            <td><div class="flex items-center gap-2"><img src="${esc(b.image)}" style="width:46px;height:34px;border-radius:6px;object-fit:cover;${/apsrtc/i.test(b.operator)?'object-position:78% center;':''}" onerror="imgErr(this,'Bus')" /><strong>${esc(b.name)}</strong></div></td>
            <td><div style="display:inline-flex;align-items:center;gap:5px;">${operatorLogoHtml(b.operator, 18)}${esc(b.operator)}</div><div class="text-xs text-muted">${esc(b.regNo)}</div></td>
            <td>${esc(b.from)} → ${esc(b.to)}<div class="text-xs text-muted">${esc(b.departureTime)}–${esc(b.arrivalTime)}</div></td>
            <td><span class="badge badge-navy">${esc(b.acType)}</span> <span class="badge badge-gray">${esc(b.layoutType)}</span></td>
            <td class="font-bold text-navy">${fmtINR(b.price)}</td>
            <td>${ICONS.star} ${b.rating}</td>
            <td>${getAvailableSeatCount(b)} / ${b.totalSeats}</td>
            <td>
              <div class="flex gap-1">
                <button class="btn btn-outline btn-sm" title="Seat Map" onclick="openAdminSeatPreviewModal('${b.id}')">💺</button>
                <button class="btn btn-outline btn-sm" title="View" onclick="openBusDetailModal('${b.id}')">${ICONS.eye}</button>
                <button class="btn btn-primary btn-sm" title="Edit" onclick="openBusFormModal('${b.id}')">${ICONS.edit}</button>
                <button class="btn btn-danger btn-sm" title="Delete" onclick="deleteBus('${b.id}')">${ICONS.trash}</button>
              </div>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

function onAdminBusSearch(val) {
  ui.adminSearch = val;
  render();
  const el = document.getElementById('adminBusSearch');
  if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
}

function openBusFormModal(busId = null) {
  const b = busId ? store.getState().buses.find(x => x.id === busId) : {
    name:'', operator:'APSRTC', regNo:'', acType:'AC', layoutType:'Seater', busType:'AC Seater Coach',
    from:'Hyderabad', to:'Bengaluru', intermediateStops:['Kurnool'], departureTime:'21:00', arrivalTime:'06:00',
    duration:'9h 00m', distance:570, boardingPoints:['MGBS'], droppingPoints:['Majestic'],
    price:950, sleeperPrice:1350, totalSeats:36, rating:4.6,
    amenities:['WiFi','Charging Point','Live Tracking'],
    image:'/apsrtc-bus.jpg',
    gallery: null,
    description:''
  };
  ui.busGalleryDraft = getBusGallery(b).map(g => ({ ...g }));
  const allAm = ['WiFi','Charging Point','Water Bottle','Blanket','Pillow','Snacks','Reading Light','Live Tracking'];
  const allCities = getAllCities();

  openModal(
    busId ? `Edit Bus — ${esc(b.name)}` : 'Add New Bus',
    `<form onsubmit="saveBusForm(event,'${busId || ''}')" class="grid grid-2" style="gap:12px;">
      <datalist id="adminCityList">${allCities.map(c => `<option value="${esc(c)}"></option>`).join('')}</datalist>
      <div class="form-group"><label class="form-label">Bus Name *</label><input class="form-control" name="name" value="${esc(b.name)}" required /></div>
      <div class="form-group"><label class="form-label">Travel Agency *</label><input class="form-control" name="operator" value="${esc(b.operator)}" required /></div>
      <div class="form-group"><label class="form-label">Registration Number *</label><input class="form-control" name="regNo" value="${esc(b.regNo)}" placeholder="AP-09-Z-1234" required /></div>
      <div class="form-group"><label class="form-label">Bus Type Label</label><input class="form-control" name="busType" value="${esc(b.busType)}" /></div>
      <div class="form-group"><label class="form-label">AC / Non-AC</label><select class="form-control" name="acType"><option ${b.acType==='AC'?'selected':''}>AC</option><option ${b.acType==='Non-AC'?'selected':''}>Non-AC</option></select></div>
      <div class="form-group"><label class="form-label">Seat Configuration</label><select class="form-control" name="layoutType"><option ${b.layoutType==='Seater'?'selected':''}>Seater</option><option ${b.layoutType==='Sleeper'?'selected':''}>Sleeper</option><option ${b.layoutType==='Seater + Sleeper'?'selected':''}>Seater + Sleeper</option></select></div>
      <div class="form-group"><label class="form-label">From City *</label><input class="form-control" name="from" list="adminCityList" value="${esc(b.from)}" required /></div>
      <div class="form-group"><label class="form-label">To City *</label><input class="form-control" name="to" list="adminCityList" value="${esc(b.to)}" required /></div>
      <div class="form-group"><label class="form-label">Ticket Price (₹) *</label><input class="form-control" type="number" name="price" value="${b.price}" required /></div>
      <div class="form-group"><label class="form-label">Sleeper Price (if Combo)</label><input class="form-control" type="number" name="sleeperPrice" value="${b.sleeperPrice || 0}" /></div>
      <div class="form-group"><label class="form-label">Total Seats</label><input class="form-control" type="number" name="totalSeats" value="${b.totalSeats}" /></div>
      <div class="form-group"><label class="form-label">Rating (1–5)</label><input class="form-control" type="number" step="0.1" min="1" max="5" name="rating" value="${b.rating}" /></div>
      <div class="form-group"><label class="form-label">Departure Time</label><input class="form-control" type="time" name="departureTime" value="${esc(b.departureTime)}" /></div>
      <div class="form-group"><label class="form-label">Arrival Time</label><input class="form-control" type="time" name="arrivalTime" value="${esc(b.arrivalTime)}" /></div>
      <div class="form-group" style="grid-column:span 2;">
        <label class="form-label">Bus Images (Upload Files — Cover + Inside Bus / Extra Photos)</label>
        <div id="busGalleryList" class="flex-col gap-2"></div>
        <label class="add-more-img-btn mt-2" style="cursor:pointer;">
          <input type="file" accept="image/*" multiple hidden onchange="onAddBusImages(this)" />
          ${ICONS.plus} Add Another Image (Inside Bus, Seats, Sleeper Berth...)
        </label>
        <div class="text-xs text-muted mt-1">First image is used as the cover card photo. Images are auto-compressed for smooth database saving.</div>
      </div>
      <div class="form-group" style="grid-column:span 2;">
        <label class="form-label">Amenities</label>
        <div class="flex flex-wrap gap-3 text-xs">
          ${allAm.map(a => `<label class="flex items-center gap-1"><input type="checkbox" name="amenities" value="${a}" ${(b.amenities||[]).includes(a)?'checked':''}/> ${a}</label>`).join('')}
        </div>
      </div>
      <div style="grid-column:span 2;" class="flex justify-end gap-2 mt-2">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-yellow">${busId?'Save Bus Changes':'Add Bus (Syncs Live)'}</button>
      </div>
    </form>`, '', 'modal-lg'
  );
  renderBusGalleryDraftUI();
}

function renderBusGalleryDraftUI() {
  const wrap = document.getElementById('busGalleryList');
  if (!wrap) return;
  if (!ui.busGalleryDraft.length) {
    wrap.innerHTML = `<div class="text-xs text-muted" style="padding:10px;border:1px dashed var(--border-strong);border-radius:8px;text-align:center;">No images yet — click "Add Another Image" below to upload a bus photo.</div>`;
    return;
  }
  wrap.innerHTML = ui.busGalleryDraft.map((g, i) => `
    <div class="img-uploader-card">
      <img class="img-uploader-thumb" src="${esc(g.src)}" onerror="imgErr(this,'Bus')" />
      <div style="flex:1;min-width:0;">
        <div class="flex items-center gap-2 mb-1">
          <input class="form-control" style="padding:5px 9px;font-size:12.5px;" value="${esc(g.label)}" placeholder="Label (e.g. Inside Bus)" oninput="ui.busGalleryDraft[${i}].label=this.value" />
          ${i === 0 ? `<span class="badge badge-yellow" style="flex-shrink:0;">Cover</span>` : `<button type="button" class="btn btn-outline btn-sm" onclick="setBusCoverImg(${i})">Set Cover</button>`}
        </div>
        <div class="flex items-center gap-2">
          <label class="upload-btn-label">
            <input type="file" accept="image/*" hidden onchange="onReplaceBusImage(${i}, this)" />
            Replace File
          </label>
          ${ui.busGalleryDraft.length > 1 ? `<button type="button" class="btn btn-danger btn-sm" onclick="removeBusDraftImg(${i})">${ICONS.trash} Remove</button>` : ''}
        </div>
      </div>
    </div>`).join('');
}

async function onAddBusImages(input) {
  const files = Array.from(input.files || []);
  input.value = '';
  for (const f of files) {
    try {
      const dataUrl = await compressImageFile(f, 900, 0.72);
      const defaultLabels = ['Exterior / Cover', 'Inside Bus', 'Seats View', 'Sleeper Berth', 'Amenities'];
      const label = defaultLabels[ui.busGalleryDraft.length] || `Bus Photo ${ui.busGalleryDraft.length + 1}`;
      ui.busGalleryDraft.push({ label, src: dataUrl });
    } catch (err) { toast(err.message || 'Image upload failed', 'error'); }
  }
  renderBusGalleryDraftUI();
  toast(`${files.length} image(s) uploaded! Click Save Bus Changes to publish.`);
}
async function onReplaceBusImage(idx, input) {
  const f = input.files?.[0]; input.value = '';
  if (!f) return;
  try {
    ui.busGalleryDraft[idx].src = await compressImageFile(f, 900, 0.72);
    renderBusGalleryDraftUI();
    toast('Image replaced!');
  } catch (err) { toast(err.message || 'Image upload failed', 'error'); }
}
function setBusCoverImg(idx) {
  const [item] = ui.busGalleryDraft.splice(idx, 1);
  ui.busGalleryDraft.unshift(item);
  renderBusGalleryDraftUI();
}
function removeBusDraftImg(idx) {
  ui.busGalleryDraft.splice(idx, 1);
  renderBusGalleryDraftUI();
}

function saveBusForm(e, busId) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const gallery = ui.busGalleryDraft.length ? ui.busGalleryDraft.map(g => ({ label: g.label || 'Bus Photo', src: g.src })) : [{ label: 'Exterior / Cover', src: fallbackSvg(fd.get('name')) }];
  const data = {
    name: String(fd.get('name')).trim(),
    operator: String(fd.get('operator')).trim(),
    regNo: String(fd.get('regNo')).trim(),
    busType: String(fd.get('busType')).trim() || `${fd.get('acType')} ${fd.get('layoutType')}`,
    acType: String(fd.get('acType')),
    layoutType: String(fd.get('layoutType')),
    from: String(fd.get('from')).trim(),
    to: String(fd.get('to')).trim(),
    price: Number(fd.get('price')),
    sleeperPrice: Number(fd.get('sleeperPrice')) || Number(fd.get('price')),
    totalSeats: Number(fd.get('totalSeats')) || 36,
    rating: Number(fd.get('rating')) || 4.5,
    departureTime: String(fd.get('departureTime')),
    arrivalTime: String(fd.get('arrivalTime')),
    image: gallery[0].src,
    gallery,
    amenities: fd.getAll('amenities')
  };
  store.update(s => {
    if (busId) {
      const idx = s.buses.findIndex(x => x.id === busId);
      if (idx !== -1) s.buses[idx] = { ...s.buses[idx], ...data };
      s.logActivity(`Updated bus ${data.name} (${gallery.length} image(s), ₹${data.price})`);
    } else {
      s.buses.unshift({
        id: uid('BUS'), ...data,
        intermediateStops: [], duration: '7h 00m', distance: 350,
        boardingPoints: getCityPoints(data.from), droppingPoints: getCityPoints(data.to),
        bookedSeats: [], ladiesSeats: ['1A', '1B'], description: 'Added by BusGo Admin.'
      });
      s.logActivity(`Added new bus ${data.name} (${data.operator})`);
    }
  });
  closeModal();
  toast(busId ? 'Bus & uploaded images saved to User App!' : 'New bus added & visible on User Home!');
}

function deleteBus(busId) {
  confirmDialog('Delete Bus?', 'This bus will immediately disappear from the User Home Page and Search Results.', () => {
    store.update(s => {
      const b = s.buses.find(x => x.id === busId);
      s.buses = s.buses.filter(x => x.id !== busId);
      if (b) s.logActivity(`Deleted bus ${b.name}`);
    });
    toast('Bus deleted.', 'info');
  });
}

function addApsrtcServiceToFleet(busId) {
  if (typeof window === 'undefined' || !window.APSRTC_DATA) return;
  let added = null;
  store.update(s => {
    if (s.buses.some(b => b.id === busId)) return;
    const vb = window.APSRTC_DATA.findBusById(busId, s.buses, mergeCityPoints);
    if (!vb) return;
    const { __virtual, ...persistBus } = vb;
    s.buses.push(persistBus);
    added = persistBus;
    s.logActivity(`Admin added APSRTC route ${persistBus.name}: ${persistBus.from} → ${persistBus.to} (₹${persistBus.price})`);
  });
  if (added) toast(`Added ${added.name} (${added.from} → ${added.to}) to fleet!`);
  else toast('This APSRTC service is already in your fleet.', 'info');
}

function renderAdminRoutes() {
  const buses = store.getState().buses;
  const apData = typeof window !== 'undefined' ? window.APSRTC_DATA : null;
  const apCities = apData ? apData.cities.map(c => c.name) : [];
  if (!ui.adminApFrom) ui.adminApFrom = 'Vijayawada';
  if (!ui.adminApTo) ui.adminApTo = 'Rajahmundry';
  const apInfo = apData ? apData.getRouteInfo(ui.adminApFrom, ui.adminApTo) : null;
  const apServices = apInfo ? apData.getRouteBuses(ui.adminApFrom, ui.adminApTo, [], mergeCityPoints) : [];
  const existingIds = new Set(buses.map(b => b.id));
  const fromCityFare = getCityBusFareRange(ui.adminApFrom);
  const toCityFare = getCityBusFareRange(ui.adminApTo);

  return `
  <p class="text-sm text-muted mb-4">Configure starting location, destination, intermediate stops, timings, distance, and boarding/dropping points for each bus.</p>
  <div class="table-wrap mb-6">
    <table>
      <thead><tr><th>Bus</th><th>Route</th><th>Intermediate Stops</th><th>Timings / Duration</th><th>Distance</th><th>Boarding / Dropping</th><th>Action</th></tr></thead>
      <tbody>
        ${buses.map(b => `
          <tr>
            <td><strong>${esc(b.name)}</strong><div class="text-xs text-muted" style="display:inline-flex;align-items:center;gap:4px;">${operatorLogoHtml(b.operator, 16)}${esc(b.operator)}</div></td>
            <td><strong>${esc(b.from)}</strong> → <strong>${esc(b.to)}</strong></td>
            <td class="text-xs">${esc((b.intermediateStops||[]).join(', ') || 'Direct')}</td>
            <td class="text-xs">${esc(b.departureTime)}–${esc(b.arrivalTime)}<br/>${esc(b.duration)}</td>
            <td>${b.distance || 0} km</td>
            <td class="text-xs">B (${(b.boardingPoints||[]).length}): ${esc(formatPointsSummary(b.boardingPoints, 3))}<br/>D (${(b.droppingPoints||[]).length}): ${esc(formatPointsSummary(b.droppingPoints, 3))}</td>
            <td><button class="btn btn-primary btn-sm" onclick="openRouteModal('${b.id}')">${ICONS.edit} Configure</button></td>
          </tr>`).join('')}
      </tbody>
    </table>
  </div>

  ${apData ? `
  <div class="card card-body">
    <div class="flex justify-between items-center flex-wrap gap-3 mb-4">
      <div>
        <h3 class="font-bold text-lg text-navy flex items-center gap-2">${operatorLogoHtml('APSRTC', 22)} APSRTC Intercity Fares &amp; Stops (32 Cities • 992 Routes)</h3>
        <p class="text-xs text-muted mt-1">Inspect any AP city pair from the workbook and add services directly into your fleet.</p>
      </div>
      <div class="flex gap-2 items-center flex-wrap">
        <select class="form-control" style="width:170px;" onchange="ui.adminApFrom=this.value;render();">
          ${apCities.map(c => `<option value="${esc(c)}" ${c===ui.adminApFrom?'selected':''}>${esc(c)}</option>`).join('')}
        </select>
        <span class="font-bold text-muted">→</span>
        <select class="form-control" style="width:170px;" onchange="ui.adminApTo=this.value;render();">
          ${apCities.map(c => `<option value="${esc(c)}" ${c===ui.adminApTo?'selected':''}>${esc(c)}</option>`).join('')}
        </select>
      </div>
    </div>

    ${apInfo ? `
      <div class="flex flex-wrap gap-3 mb-4 text-xs">
        <span class="badge badge-navy">Distance: ${apInfo.distance} km</span>
        <span class="badge badge-blue">Est. Duration: ${apInfo.duration} (${apInfo.durationHrs} hrs)</span>
        <span class="badge badge-gray">From: ${esc(apInfo.fromTerminal)}</span>
        <span class="badge badge-gray">To: ${esc(apInfo.toTerminal)}</span>
        ${fromCityFare ? `<span class="badge badge-yellow">${esc(apInfo.from)} City Bus: ₹${esc(fromCityFare)}</span>` : ''}
        ${toCityFare ? `<span class="badge badge-yellow">${esc(apInfo.to)} City Bus: ₹${esc(toCityFare)}</span>` : ''}
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Service</th><th>Type</th><th>Timing</th><th>Fare (INR)</th><th>Stops (B / D)</th><th>Fleet Status</th></tr></thead>
          <tbody>
            ${apServices.map(sv => {
              const inFleet = existingIds.has(sv.id);
              return `
              <tr>
                <td><strong>${esc(sv.name)}</strong><div class="text-xs text-muted">${esc(sv.id)}</div></td>
                <td><span class="badge badge-navy">${esc(sv.acType)}</span> <span class="badge badge-gray">${esc(sv.layoutType)}</span></td>
                <td class="text-xs">${esc(sv.departureTime)} – ${esc(sv.arrivalTime)}</td>
                <td class="font-bold text-navy">${fmtINR(sv.price)}</td>
                <td class="text-xs">${sv.boardingPoints.length} / ${sv.droppingPoints.length}</td>
                <td>${inFleet ? `<span class="badge badge-green">In Fleet</span>` : `<button class="btn btn-yellow btn-sm" onclick="addApsrtcServiceToFleet('${esc(sv.id)}')">+ Add to Fleet</button>`}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    ` : `<p class="text-sm text-muted">Choose two different Andhra Pradesh cities to inspect routes and fares.</p>`}
  </div>` : ''}`;
}

function openRouteModal(busId) {
  const b = store.getState().buses.find(x => x.id === busId);
  if (!b) return;
  const allCities = getAllCities();
  openModal(
    `Configure Route — ${esc(b.name)}`,
    `<form onsubmit="saveRouteModal(event,'${busId}')" class="grid grid-2" style="gap:12px;">
      <datalist id="routeCityList">${allCities.map(c => `<option value="${esc(c)}"></option>`).join('')}</datalist>
      <div class="form-group"><label class="form-label">Starting Location</label><input class="form-control" name="from" list="routeCityList" value="${esc(b.from)}" required /></div>
      <div class="form-group"><label class="form-label">Destination</label><input class="form-control" name="to" list="routeCityList" value="${esc(b.to)}" required /></div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Intermediate Stops (comma-separated)</label><input class="form-control" name="stops" value="${esc((b.intermediateStops||[]).join(', '))}" /></div>
      <div class="form-group"><label class="form-label">Departure Time</label><input class="form-control" type="time" name="dep" value="${esc(b.departureTime)}" /></div>
      <div class="form-group"><label class="form-label">Arrival Time</label><input class="form-control" type="time" name="arr" value="${esc(b.arrivalTime)}" /></div>
      <div class="form-group"><label class="form-label">Duration</label><input class="form-control" name="duration" value="${esc(b.duration)}" /></div>
      <div class="form-group"><label class="form-label">Distance (km)</label><input class="form-control" type="number" name="distance" value="${b.distance || 300}" /></div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Boarding Points (comma-separated)</label><input class="form-control" name="boarding" value="${esc((b.boardingPoints||[]).join(', '))}" /></div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Dropping Points (comma-separated)</label><input class="form-control" name="dropping" value="${esc((b.droppingPoints||[]).join(', '))}" /></div>
      <div style="grid-column:span 2;" class="flex justify-end gap-2 mt-2"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-yellow">Save Route</button></div>
    </form>`, '', 'modal-lg'
  );
}
function saveRouteModal(e, busId) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const split = v => String(v||'').split(',').map(s=>s.trim()).filter(Boolean);
  store.update(s => {
    const b = s.buses.find(x => x.id === busId);
    if (!b) return;
    b.from = fd.get('from'); b.to = fd.get('to');
    b.intermediateStops = split(fd.get('stops'));
    b.departureTime = fd.get('dep'); b.arrivalTime = fd.get('arr');
    b.duration = fd.get('duration'); b.distance = Number(fd.get('distance'));
    b.boardingPoints = split(fd.get('boarding'));
    b.droppingPoints = split(fd.get('dropping'));
    s.logActivity(`Updated route for ${b.name}: ${b.from} → ${b.to}`);
  });
  closeModal();
  toast('Route updated & synced!');
}

// =====================================================================
// 18. ADMIN: DRIVERS & CONDUCTORS
// =====================================================================
function renderAdminDrivers() {
  const s = store.getState();
  const svcTypes = Array.from(new Set(s.drivers.map(d => d.serviceType).filter(Boolean))).sort();
  const svcF = ui.adminDriverSvc || 'ALL';
  const list = s.drivers.filter(d => svcF === 'ALL' || d.serviceType === svcF);
  return `
  <div class="flex justify-between items-center mb-4 flex-wrap gap-3">
    <div class="flex items-center gap-2 flex-wrap">
      <h3 class="font-bold text-navy">Drivers Directory (${list.length})</h3>
      <select class="form-control" style="width:220px;" onchange="ui.adminDriverSvc=this.value;render();">
        <option value="ALL">All Service Types (${s.drivers.length})</option>
        ${svcTypes.map(st => `<option value="${esc(st)}" ${svcF===st?'selected':''}>${esc(st)}</option>`).join('')}
      </select>
    </div>
    <button class="btn btn-yellow" onclick="openStaffModal('drivers')">${ICONS.plus} Add Driver</button>
  </div>
  <div class="table-wrap"><table>
    <thead><tr><th>Full Name</th><th>Service Type</th><th>Emp ID</th><th>Phone</th><th>License Number</th><th>Experience / Depot</th><th>Assigned Bus</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${list.map(d => {
      const bus = s.buses.find(b => b.id === d.busId);
      return `<tr>
        <td><strong>${esc(d.name)}</strong></td>
        <td><span class="badge ${/apsrtc/i.test(d.serviceType||'')?'badge-yellow':'badge-navy'}" style="white-space:nowrap;">${operatorLogoHtml(d.serviceType||'', 14)}${esc(d.serviceType || 'General')}</span></td>
        <td>${esc(d.empId)}</td>
        <td>${esc(d.phone)}</td>
        <td class="text-xs">${esc(d.license)}</td>
        <td class="text-xs">${esc(d.experience || '—')}<div class="text-muted">${esc(d.depot || '—')}</div></td>
        <td class="text-xs">${bus ? esc(bus.name) : (/apsrtc/i.test(d.serviceType||'') ? 'All matching routes' : 'Unassigned')}</td>
        <td><span class="badge ${d.status==='On Duty'?'badge-green':d.status==='Resting'?'badge-orange':'badge-blue'}">${esc(d.status)}</span></td>
        <td><div class="flex gap-1"><button class="btn btn-primary btn-sm" onclick="openStaffModal('drivers','${d.id}')">${ICONS.edit}</button><button class="btn btn-danger btn-sm" onclick="deleteStaff('drivers','${d.id}')">${ICONS.trash}</button></div></td>
      </tr>`;
    }).join('')}</tbody>
  </table></div>`;
}

function renderAdminConductors() {
  const s = store.getState();
  return `
  <div class="flex justify-between items-center mb-4"><h3 class="font-bold text-navy">Conductors Directory</h3><button class="btn btn-yellow" onclick="openStaffModal('conductors')">${ICONS.plus} Add Conductor</button></div>
  <div class="table-wrap"><table>
    <thead><tr><th>Full Name</th><th>Emp ID</th><th>Phone</th><th>Assigned Bus</th><th>Duty Status</th><th>Actions</th></tr></thead>
    <tbody>${s.conductors.map(d => {
      const bus = s.buses.find(b => b.id === d.busId);
      return `<tr>
        <td><strong>${esc(d.name)}</strong></td><td>${esc(d.empId)}</td><td>${esc(d.phone)}</td>
        <td>${bus ? esc(bus.name) : 'Unassigned'}</td>
        <td><span class="badge ${d.status==='On Duty'?'badge-green':'badge-blue'}">${esc(d.status)}</span></td>
        <td><div class="flex gap-1"><button class="btn btn-primary btn-sm" onclick="openStaffModal('conductors','${d.id}')">${ICONS.edit}</button><button class="btn btn-danger btn-sm" onclick="deleteStaff('conductors','${d.id}')">${ICONS.trash}</button></div></td>
      </tr>`;
    }).join('')}</tbody>
  </table></div>`;
}

function openStaffModal(kind, id = null) {
  const s = store.getState();
  const item = id ? s[kind].find(x => x.id === id) : { name:'', phone:'', empId:'', license:'', serviceType:'APSRTC Express', experience:'', depot:'', busId:'', status:'On Duty' };
  const isDriver = kind === 'drivers';
  const svcList = ['APSRTC Express','APSRTC Ultra Deluxe','APSRTC Super Luxury','APSRTC Indra AC','APSRTC Amaravathi AC','APSRTC Vennela AC Sleeper','AC Multi-Axle Seater','AC Volvo Sleeper (2+1)','AC Seater + Sleeper Combo','Non-AC Pushback Seater','AC Sleeper Coach','Non-AC Seater + Sleeper'];
  openModal(
    `${id?'Edit':'Add'} ${isDriver?'Driver':'Conductor'}`,
    `<form onsubmit="saveStaffModal(event,'${kind}','${id||''}')" class="flex-col gap-3">
      <div class="form-group"><label class="form-label">Full Name</label><input class="form-control" name="name" value="${esc(item.name)}" required /></div>
      <div class="grid grid-2" style="gap:10px;">
        <div class="form-group"><label class="form-label">Employee ID</label><input class="form-control" name="empId" value="${esc(item.empId)}" required /></div>
        <div class="form-group"><label class="form-label">Phone Number</label><input class="form-control" name="phone" value="${esc(item.phone)}" required /></div>
      </div>
      ${isDriver ? `
        <div class="form-group"><label class="form-label">Service Type</label><input class="form-control" name="serviceType" list="driverSvcList" value="${esc(item.serviceType || '')}" placeholder="e.g. APSRTC Express" required /><datalist id="driverSvcList">${svcList.map(sv=>`<option value="${esc(sv)}"></option>`).join('')}</datalist></div>
        <div class="form-group"><label class="form-label">License Number</label><input class="form-control" name="license" value="${esc(item.license)}" required /></div>
        <div class="grid grid-2" style="gap:10px;">
          <div class="form-group"><label class="form-label">Experience</label><input class="form-control" name="experience" value="${esc(item.experience || '')}" placeholder="e.g. 10 yrs" /></div>
          <div class="form-group"><label class="form-label">Depot / Base City</label><input class="form-control" name="depot" value="${esc(item.depot || '')}" placeholder="e.g. Vijayawada Depot" /></div>
        </div>` : ''}
      <div class="grid grid-2" style="gap:10px;">
        <div class="form-group"><label class="form-label">Assigned Bus</label><select class="form-control" name="busId"><option value="">All matching service routes</option>${s.buses.map(b=>`<option value="${b.id}" ${item.busId===b.id?'selected':''}>${esc(b.name)}</option>`).join('')}</select></div>
        <div class="form-group"><label class="form-label">Duty Status</label><select class="form-control" name="status"><option ${item.status==='On Duty'?'selected':''}>On Duty</option><option ${item.status==='Available'?'selected':''}>Available</option><option ${item.status==='Resting'?'selected':''}>Resting</option></select></div>
      </div>
      <button class="btn btn-yellow w-full mt-2">Save ${isDriver?'Driver':'Conductor'}</button>
    </form>`, '', 'modal-sm'
  );
}
function saveStaffModal(e, kind, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = { name: fd.get('name'), empId: fd.get('empId'), phone: fd.get('phone'), busId: fd.get('busId'), status: fd.get('status') };
  if (kind === 'drivers') {
    obj.license = fd.get('license');
    obj.serviceType = fd.get('serviceType');
    obj.experience = fd.get('experience');
    obj.depot = fd.get('depot');
  }
  store.update(s => {
    if (id) { const idx = s[kind].findIndex(x=>x.id===id); if (idx!==-1) s[kind][idx] = { ...s[kind][idx], ...obj }; }
    else s[kind].unshift({ id: uid(kind==='drivers'?'DRV':'CND'), ...obj });
  });
  closeModal();
  toast('Staff record saved!');
}
function deleteStaff(kind, id) {
  confirmDialog('Remove Staff Member?', 'Remove this record from the system?', () => {
    store.update(s => { s[kind] = s[kind].filter(x => x.id !== id); });
    toast('Removed.', 'info');
  });
}

// =====================================================================
// 19. ADMIN: MANAGE BOOKINGS & PASSENGERS (+ CSV EXPORT)
// =====================================================================
function renderAdminBookings() {
  const s = store.getState();
  const tab = ui.adminBookingTab || 'All';
  const tabDefs = [
    { key: 'All', label: 'All', match: () => true },
    { key: 'Upcoming', label: 'Upcoming', match: b => b.status === 'Upcoming' },
    { key: 'Past', label: 'Past', match: b => b.status === 'Completed' || b.status === 'Past' },
    { key: 'Cancelled', label: 'Cancelled', match: b => b.status === 'Cancelled' },
    { key: 'Unsuccessful', label: 'Unsuccessful', match: b => b.status === 'Unsuccessful' || b.paymentStatus === 'Failed' }
  ];
  const curTab = tabDefs.find(t => t.key === tab) || tabDefs[0];
  const filtered = s.bookings.filter(curTab.match);

  return `
  <div class="flex justify-between items-center mb-4 flex-wrap gap-3">
    <div class="flex items-center gap-3 flex-wrap">
      <h3 class="font-bold text-navy">All Customer Bookings (${filtered.length})</h3>
      <div class="bk-pills">
        ${tabDefs.map(t => `<button type="button" class="bk-pill ${curTab.key===t.key?'active':''}" onclick="ui.adminBookingTab='${t.key}';render();">${t.label}</button>`).join('')}
      </div>
    </div>
    <button class="btn btn-primary btn-sm" onclick="exportBookingsCsv()">${ICONS.download} Export Bookings CSV</button>
  </div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Booking ID</th><th>Passenger(s)</th><th>Bus Name</th><th>Journey Date</th><th>Seats</th><th>Amount</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${filtered.map(b => `
          <tr>
            <td><strong>${esc(b.id)}</strong></td>
            <td>${esc((b.passengers||[]).map(p=>p.name).join(', '))}</td>
            <td>${esc(b.busName)}<div class="text-xs text-muted" style="display:inline-flex;align-items:center;gap:4px;">${operatorLogoHtml(b.operator, 16)}${esc(b.operator)}</div></td>
            <td>${esc(b.journeyDate)}</td>
            <td><strong>${esc((b.seats||[]).join(', '))}</strong></td>
            <td class="font-bold">${fmtINR(b.totalAmount)}</td>
            <td>
              <span class="badge ${b.paymentStatus==='Paid'?'badge-green':b.paymentStatus==='Failed'?'badge-red':'badge-orange'}">${esc(b.paymentStatus)}</span>
              ${b.paymentMethod ? `<div class="text-xs text-muted mt-1">${esc(b.paymentMethod)}</div>` : ''}
            </td>
            <td>
              <select class="form-control" style="padding:4px 8px;font-size:12px;width:130px;" onchange="updateBookingStatus('${b.id}',this.value)">
                <option value="Upcoming" ${b.status==='Upcoming'?'selected':''}>Upcoming</option>
                <option value="Completed" ${b.status==='Completed'?'selected':''}>Past / Completed</option>
                <option value="Cancelled" ${b.status==='Cancelled'?'selected':''}>Cancelled</option>
                <option value="Unsuccessful" ${b.status==='Unsuccessful'?'selected':''}>Unsuccessful</option>
              </select>
            </td>
            <td><button class="btn btn-outline btn-sm" onclick="openTicketModal('${b.id}')">${ICONS.eye}</button></td>
          </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

function updateBookingStatus(id, status) {
  store.update(s => {
    const b = s.bookings.find(x => x.id === id);
    if (!b) return;
    b.status = status;
    if (status === 'Cancelled' || status === 'Unsuccessful') {
      b.paymentStatus = status === 'Unsuccessful' ? 'Failed' : 'Refunded';
      const bus = s.buses.find(x => x.id === b.busId);
      if (bus) {
        bus.bookedSeats = (bus.bookedSeats || []).filter(sid => !b.seats.includes(sid));
        bus.femaleBookedSeats = (bus.femaleBookedSeats || []).filter(sid => !b.seats.includes(sid));
      }
    } else if (b.paymentStatus === 'Refunded' || b.paymentStatus === 'Failed') b.paymentStatus = 'Paid';
    s.logActivity(`Admin changed booking ${b.id} status to ${status}`);
  });
  toast(`Booking ${id} updated to ${status}`);
}

function exportBookingsCsv() {
  const rows = [['Booking ID','Passenger','Bus','Operator','From','To','Date','Seats','Amount','Payment','Status']];
  store.getState().bookings.forEach(b => rows.push([b.id, (b.passengers||[]).map(p=>p.name).join(' / '), b.busName, b.operator, b.from, b.to, b.journeyDate, b.seats.join(' '), b.totalAmount, b.paymentStatus, b.status]));
  downloadCsv('busgo-bookings.csv', rows);
}

function exportPassengersCsv() {
  const s = store.getState();
  const busFilter = ui.selectedBusForPassengers;
  const rows = [['Name','Age','Gender','Seat','Booking ID','Bus','Date','Phone']];
  s.bookings.filter(b => b.status !== 'Cancelled' && (busFilter === 'ALL' || b.busId === busFilter)).forEach(b => {
    (b.passengers || []).forEach(p => rows.push([p.name, p.age, p.gender, p.seat, b.id, b.busName, b.journeyDate, b.contactPhone]));
  });
  downloadCsv('busgo-passengers.csv', rows);
}

function downloadCsv(filename, rows) {
  const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(`Exported ${filename}`);
}

function renderAdminPassengers() {
  const s = store.getState();
  const busFilter = ui.selectedBusForPassengers;
  const passengerRows = [];
  s.bookings.filter(b => b.status !== 'Cancelled' && (busFilter === 'ALL' || b.busId === busFilter)).forEach(b => {
    (b.passengers || []).forEach(p => passengerRows.push({ ...p, bookingId: b.id, busName: b.busName, date: b.journeyDate, phone: b.contactPhone }));
  });
  return `
  <div class="flex justify-between items-center mb-4 flex-wrap gap-3">
    <div class="flex items-center gap-2">
      <label class="text-sm font-bold text-navy">Filter by Bus:</label>
      <select class="form-control" style="width:240px;" onchange="ui.selectedBusForPassengers=this.value;render();">
        <option value="ALL">All Buses</option>
        ${s.buses.map(b => `<option value="${b.id}" ${busFilter===b.id?'selected':''}>${esc(b.name)} (${esc(b.operator)})</option>`).join('')}
      </select>
    </div>
    <button class="btn btn-primary btn-sm" onclick="exportPassengersCsv()">${ICONS.download} Export Passenger List</button>
  </div>
  <div class="table-wrap mb-6">
    <table>
      <thead><tr><th>Passenger Name</th><th>Age / Gender</th><th>Seat</th><th>Bus</th><th>Journey Date</th><th>Booking ID</th><th>Contact</th></tr></thead>
      <tbody>${passengerRows.map(p => `<tr><td><strong>${esc(p.name)}</strong></td><td>${p.age} / ${esc(p.gender)}</td><td><span class="badge badge-navy">${esc(p.seat)}</span></td><td>${esc(p.busName)}</td><td>${esc(p.date)}</td><td>${esc(p.bookingId)}</td><td>${esc(p.phone)}</td></tr>`).join('') || '<tr><td colspan="7" class="text-center text-muted">No passengers found for this filter.</td></tr>'}</tbody>
    </table>
  </div>
  <h3 class="font-bold text-navy mb-3">Registered Users (${s.users.length})</h3>
  <div class="table-wrap">
    <table>
      <thead><tr><th>User ID</th><th>Full Name</th><th>Email</th><th>Phone</th><th>Gender</th><th>Location</th><th>Joined</th></tr></thead>
      <tbody>${s.users.map(u => `<tr><td>${esc(u.id)}</td><td><strong>${esc(u.fullName)}</strong></td><td>${esc(u.email)}</td><td>${esc(u.phone)}</td><td>${esc(u.gender)}</td><td>${esc(u.location)}</td><td>${esc(u.joinedAt)}</td></tr>`).join('')}</tbody>
    </table>
  </div>`;
}

// =====================================================================
// 20. ADMIN: HOTELS & RESTAURANTS
// =====================================================================
function renderAdminHotels() {
  const allHotels = store.getState().hotels;
  const locFilter = ui.adminHotelCityFilter || 'ALL';
  const q = String(ui.adminHotelSearch || '').trim().toLowerCase();
  const locOptions = getHotelLocationOptions(allHotels);
  const list = allHotels.filter(h => {
    if (locFilter !== 'ALL' && !String(h.location || '').toLowerCase().includes(locFilter.toLowerCase())) return false;
    if (q && !(String(h.name || '').toLowerCase().includes(q) || String(h.location || '').toLowerCase().includes(q))) return false;
    return true;
  });

  return `
  <div class="flex justify-between items-center mb-4 flex-wrap gap-3">
    <div class="flex items-center gap-2 flex-wrap">
      <h3 class="font-bold text-navy">Hotels (${list.length} / ${allHotels.length})</h3>
      <input id="adminHotelSearch" class="form-control" style="width:200px;" placeholder="Search hotel or area..." value="${esc(ui.adminHotelSearch || '')}" oninput="onAdminHotelSearch(this.value)" />
      <select class="form-control" style="width:200px;" onchange="ui.adminHotelCityFilter=this.value;render();">
        <option value="ALL" ${locFilter==='ALL'?'selected':''}>All Locations (${allHotels.length})</option>
        ${locOptions.map(o => `<option value="${esc(o.city)}" ${locFilter===o.city?'selected':''}>${esc(o.city)}${o.count ? ` (${o.count})` : ''}</option>`).join('')}
      </select>
      ${(locFilter !== 'ALL' || q) ? `<button class="btn btn-outline btn-sm" onclick="ui.adminHotelCityFilter='ALL';ui.adminHotelSearch='';render();">Clear</button>` : ''}
    </div>
    <button class="btn btn-yellow" onclick="openHotelModal()">${ICONS.plus} Add Hotel</button>
  </div>
  ${list.length === 0 ? `
    <div class="card card-body text-center" style="padding:40px 20px;">
      <h3 class="font-bold text-navy">No hotels in ${esc(locFilter === 'ALL' ? q : locFilter)} yet</h3>
      <p class="text-sm text-muted mt-1 mb-3">Click "+ Add Hotel" to add a hotel for this location.</p>
      <button class="btn btn-yellow btn-sm" onclick="openHotelModal()">${ICONS.plus} Add Hotel</button>
    </div>` : `
    <div class="grid grid-3">
      ${list.map(h => `
        <div class="card overflow-hidden" style="overflow:hidden;">
          <img src="${esc(h.images.exterior)}" style="width:100%;height:150px;object-fit:cover;" onerror="imgErr(this,'Hotel')" />
          <div class="card-body">
            <div class="flex justify-between gap-2"><strong>${esc(h.name)}</strong><span class="badge badge-yellow">${h.rating} ★</span></div>
            <div class="text-xs text-muted mt-1">${ICONS.mapPin} ${esc(h.location)}</div>
            <div class="font-bold text-navy text-lg mt-2">${fmtINR(h.pricePerNight)} / night</div>
            <div class="flex gap-2 mt-3">
              <button class="btn btn-primary btn-sm" style="flex:1;" onclick="openHotelModal('${h.id}')">${ICONS.edit} Edit</button>
              <button class="btn btn-danger btn-sm" onclick="deleteHotel('${h.id}')">${ICONS.trash}</button>
            </div>
          </div>
        </div>`).join('')}
    </div>`}`;
}

function openHotelModal(id = null) {
  const h = id ? store.getState().hotels.find(x => x.id === id) : { name:'', location:(ui.adminHotelCityFilter && ui.adminHotelCityFilter !== 'ALL' ? `${ui.adminHotelCityFilter} — Near Bus Stand` : ''), rating:4.5, pricePerNight:2500, description:'', facilities:['Free WiFi','AC Rooms'], images:{ exterior:'/hotels/taj-falaknuma.jpg', bedroom:'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80', bathroom:'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80', pool:'/hotels/itc-grand-chola.jpg' } };
  ui.hotelImagesDraft = { ...h.images };
  const imgSlots = [['exterior','Exterior Image'],['bedroom','Bedroom Image'],['bathroom','Bathroom Image'],['pool','Swimming Pool Image']];
  const allCities = getAllCities();
  openModal(
    id ? 'Edit Hotel' : 'Add Hotel',
    `<form onsubmit="saveHotelModal(event,'${id||''}')" class="grid grid-2" style="gap:10px;">
      <datalist id="hotelCityList">${allCities.map(c => `<option value="${esc(c)} — Near Bus Stand"></option>`).join('')}</datalist>
      <div class="form-group"><label class="form-label">Hotel Name</label><input class="form-control" name="name" value="${esc(h.name)}" required /></div>
      <div class="form-group"><label class="form-label">Location (All Cities)</label><input class="form-control" name="location" list="hotelCityList" value="${esc(h.location)}" placeholder="City — Area / Landmark" required /></div>
      <div class="form-group"><label class="form-label">Price Per Night (₹)</label><input class="form-control" type="number" name="price" value="${h.pricePerNight}" required /></div>
      <div class="form-group"><label class="form-label">Rating</label><input class="form-control" type="number" step="0.1" min="1" max="5" name="rating" value="${h.rating}" /></div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Facilities (comma-separated)</label><input class="form-control" name="facilities" value="${esc((h.facilities||[]).join(', '))}" /></div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Description</label><textarea class="form-control" name="description">${esc(h.description)}</textarea></div>
      ${imgSlots.map(([key, label]) => `
        <div class="form-group">
          <label class="form-label">${label}</label>
          <div class="img-uploader-card">
            <img id="htlPrev_${key}" class="img-uploader-thumb" src="${esc(h.images[key])}" onerror="imgErr(this,'${label}')" />
            <label class="upload-btn-label">
              <input type="file" accept="image/*" hidden onchange="onHotelImgUpload('${key}', this)" />
              Upload File
            </label>
          </div>
        </div>`).join('')}
      <div style="grid-column:span 2;" class="flex justify-end gap-2 mt-2"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-yellow">Save Hotel</button></div>
    </form>`, '', 'modal-lg'
  );
}
async function onHotelImgUpload(key, input) {
  const f = input.files?.[0]; input.value = '';
  if (!f) return;
  try {
    const url = await compressImageFile(f, 900, 0.72);
    ui.hotelImagesDraft[key] = url;
    const prev = document.getElementById('htlPrev_' + key);
    if (prev) prev.src = url;
    toast(`${key} image uploaded!`);
  } catch (err) { toast(err.message || 'Upload failed', 'error'); }
}
function saveHotelModal(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = {
    name: fd.get('name'), location: fd.get('location'), pricePerNight: Number(fd.get('price')), rating: Number(fd.get('rating')) || 4.5,
    facilities: String(fd.get('facilities')).split(',').map(s=>s.trim()).filter(Boolean), description: fd.get('description'),
    images: { ...ui.hotelImagesDraft }
  };
  store.update(s => {
    if (id) { const idx = s.hotels.findIndex(x=>x.id===id); if (idx!==-1) s.hotels[idx] = { ...s.hotels[idx], ...obj }; s.logActivity(`Updated hotel ${obj.name}`); }
    else { s.hotels.unshift({ id: uid('HTL'), ...obj }); s.logActivity(`Added hotel ${obj.name}`); }
  });
  closeModal();
  toast('Hotel saved & synced with User App!');
}
function deleteHotel(id) {
  confirmDialog('Delete Hotel?', 'Remove this hotel from the User Website?', () => {
    store.update(s => { s.hotels = s.hotels.filter(x => x.id !== id); });
    toast('Hotel deleted.', 'info');
  });
}

function renderAdminRestaurants() {
  const list = store.getState().restaurants;
  return `
  <div class="flex justify-between items-center mb-4"><h3 class="font-bold text-navy">Restaurants (${list.length})</h3><button class="btn btn-yellow" onclick="openRestaurantModal()">${ICONS.plus} Add Restaurant</button></div>
  <div class="grid grid-3">
    ${list.map(r => `
      <div class="card" style="overflow:hidden;">
        <img src="${esc(r.image)}" style="width:100%;height:145px;object-fit:cover;" onerror="imgErr(this,'Restaurant')" />
        <div class="card-body">
          <div class="flex justify-between"><strong>${esc(r.name)}</strong><span class="badge badge-blue">${esc(r.acType)}</span></div>
          <div class="text-xs text-muted mt-1">${esc(r.location)} &bull; ${esc(r.openTime)}–${esc(r.closeTime)}</div>
          <div class="text-xs mt-2">${(r.items||[]).length} food items listed</div>
          <div class="flex gap-2 mt-3">
            <button class="btn btn-primary btn-sm" style="flex:1;" onclick="openRestaurantModal('${r.id}')">${ICONS.edit} Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteRestaurant('${r.id}')">${ICONS.trash}</button>
          </div>
        </div>
      </div>`).join('')}
  </div>`;
}

function openRestaurantModal(id = null) {
  const r = id ? store.getState().restaurants.find(x => x.id === id) : { name:'', location:'', rating:4.5, openTime:'08:00', closeTime:'22:30', acType:'AC', image:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', description:'', items:[{name:'Masala Dosa',price:120}] };
  ui.restaurantImageDraft = r.image;
  const itemsText = (r.items||[]).map(it => `${it.name}:${it.price}`).join('\n');
  openModal(
    id ? 'Edit Restaurant' : 'Add Restaurant',
    `<form onsubmit="saveRestaurantModal(event,'${id||''}')" class="grid grid-2" style="gap:10px;">
      <div class="form-group"><label class="form-label">Restaurant Name</label><input class="form-control" name="name" value="${esc(r.name)}" required /></div>
      <div class="form-group"><label class="form-label">Location</label><input class="form-control" name="location" value="${esc(r.location)}" required /></div>
      <div class="form-group"><label class="form-label">Opening Time</label><input class="form-control" type="time" name="openTime" value="${esc(r.openTime)}" /></div>
      <div class="form-group"><label class="form-label">Closing Time</label><input class="form-control" type="time" name="closeTime" value="${esc(r.closeTime)}" /></div>
      <div class="form-group"><label class="form-label">AC Availability</label><select class="form-control" name="acType"><option ${r.acType==='AC'?'selected':''}>AC</option><option ${r.acType==='Non-AC'?'selected':''}>Non-AC</option><option ${r.acType==='AC & Non-AC'?'selected':''}>AC & Non-AC</option></select></div>
      <div class="form-group"><label class="form-label">Rating</label><input class="form-control" type="number" step="0.1" min="1" max="5" name="rating" value="${r.rating}" /></div>
      <div class="form-group" style="grid-column:span 2;">
        <label class="form-label">Restaurant Image</label>
        <div class="img-uploader-card">
          <img id="rstPrevImg" class="img-uploader-thumb" src="${esc(r.image)}" onerror="imgErr(this,'Restaurant')" />
          <label class="upload-btn-label">
            <input type="file" accept="image/*" hidden onchange="onSingleImgUpload('restaurantImageDraft','rstPrevImg',this)" />
            Upload File
          </label>
        </div>
      </div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Food Items &amp; Prices (one per line, format: Dish Name:Price)</label><textarea class="form-control" name="items" rows="4">${esc(itemsText)}</textarea></div>
      <div style="grid-column:span 2;" class="flex justify-end gap-2 mt-2"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-yellow">Save Restaurant</button></div>
    </form>`, '', 'modal-lg'
  );
}
async function onSingleImgUpload(draftKey, previewId, input) {
  const f = input.files?.[0]; input.value = '';
  if (!f) return;
  try {
    const url = await compressImageFile(f, 1200, 0.74);
    ui[draftKey] = url;
    const prev = document.getElementById(previewId);
    if (prev) prev.src = url;
    toast('Image uploaded!');
  } catch (err) { toast(err.message || 'Upload failed', 'error'); }
}
function saveRestaurantModal(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const items = String(fd.get('items')||'').split('\n').map(l => {
    const [name, price] = l.split(':');
    return name && price ? { name: name.trim(), price: Number(price.trim()) || 100 } : null;
  }).filter(Boolean);
  const obj = { name: fd.get('name'), location: fd.get('location'), openTime: fd.get('openTime'), closeTime: fd.get('closeTime'), acType: fd.get('acType'), rating: Number(fd.get('rating')) || 4.5, image: ui.restaurantImageDraft, items };
  store.update(s => {
    if (id) { const idx = s.restaurants.findIndex(x=>x.id===id); if (idx!==-1) s.restaurants[idx] = { ...s.restaurants[idx], ...obj }; }
    else s.restaurants.unshift({ id: uid('RST'), ...obj, description: 'Added via Admin Dashboard.' });
  });
  closeModal();
  toast('Restaurant saved & synced!');
}
function deleteRestaurant(id) {
  confirmDialog('Delete Restaurant?', 'Remove this restaurant from the User Website?', () => {
    store.update(s => { s.restaurants = s.restaurants.filter(x => x.id !== id); });
    toast('Deleted.', 'info');
  });
}

// =====================================================================
// 21. ADMIN: OFFERS & ADVERTISEMENTS
// =====================================================================
function renderAdminOffers() {
  const offers = store.getState().offers;
  return `
  <div class="flex justify-between items-center mb-4"><h3 class="font-bold text-navy">Discount Offers (${offers.length})</h3><button class="btn btn-yellow" onclick="openOfferModal()">${ICONS.plus} Create Offer</button></div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Coupon</th><th>Travel Agency</th><th>Route</th><th>Discount</th><th>Valid Until</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${offers.map(o => `
          <tr>
            <td><span class="coupon-code-box" style="font-size:12.5px;padding:3px 9px;">${esc(o.code)}</span></td>
            <td>${esc(o.agency)}</td>
            <td>${esc(o.from)} → ${esc(o.to)}</td>
            <td><strong class="text-green">${o.discount}% OFF</strong></td>
            <td>${esc(o.validUntil)}</td>
            <td><button class="badge ${o.active?'badge-green':'badge-red'}" style="cursor:pointer;" onclick="toggleOffer('${o.id}')">${o.active?'Active':'Inactive'}</button></td>
            <td><div class="flex gap-1"><button class="btn btn-primary btn-sm" onclick="openOfferModal('${o.id}')">${ICONS.edit}</button><button class="btn btn-danger btn-sm" onclick="deleteOffer('${o.id}')">${ICONS.trash}</button></div></td>
          </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

function openOfferModal(id = null) {
  const o = id ? store.getState().offers.find(x => x.id === id) : { agency:'All Operators', from:'Any City', to:'Any City', discount:15, code:'SAVE15', validUntil:todayStr(30), terms:'Valid on selected routes.', active:true };
  openModal(
    id ? 'Edit Offer' : 'Create New Offer',
    `<form onsubmit="saveOfferModal(event,'${id||''}')" class="grid grid-2" style="gap:10px;">
      <div class="form-group"><label class="form-label">Travel Agency</label><input class="form-control" name="agency" value="${esc(o.agency)}" required /></div>
      <div class="form-group"><label class="form-label">Discount (%)</label><input class="form-control" type="number" min="1" max="75" name="discount" value="${o.discount}" required /></div>
      <div class="form-group"><label class="form-label">Starting Location</label><input class="form-control" name="from" value="${esc(o.from)}" required /></div>
      <div class="form-group"><label class="form-label">Destination</label><input class="form-control" name="to" value="${esc(o.to)}" required /></div>
      <div class="form-group">
        <label class="form-label">Coupon Code</label>
        <div class="flex gap-1">
          <input class="form-control" id="offerCodeInp" name="code" value="${esc(o.code)}" style="text-transform:uppercase;font-weight:bold;" required />
          <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('offerCodeInp').value='BG'+Math.floor(100+Math.random()*899)">Gen</button>
        </div>
      </div>
      <div class="form-group"><label class="form-label">Expiry Date</label><input class="form-control" type="date" name="validUntil" value="${esc(o.validUntil)}" required /></div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Terms &amp; Conditions</label><textarea class="form-control" name="terms">${esc(o.terms)}</textarea></div>
      <div style="grid-column:span 2;" class="flex justify-end gap-2 mt-2"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-yellow">Save Offer (Syncs Live)</button></div>
    </form>`
  );
}
function saveOfferModal(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = { agency: fd.get('agency'), from: fd.get('from'), to: fd.get('to'), discount: Number(fd.get('discount')), code: String(fd.get('code')).toUpperCase().trim(), validUntil: fd.get('validUntil'), terms: fd.get('terms'), active: true };
  store.update(s => {
    if (id) { const idx = s.offers.findIndex(x=>x.id===id); if (idx!==-1) s.offers[idx] = { ...s.offers[idx], ...obj }; }
    else { s.offers.unshift({ id: uid('OFR'), ...obj }); s.pushNotification('New Offer Available!', `Use ${obj.code} to get ${obj.discount}% off on ${obj.agency}.`); }
    s.logActivity(`Offer ${obj.code} (${obj.discount}%) saved`);
  });
  closeModal();
  toast('Offer saved & immediately available on User Offers page!');
}
function toggleOffer(id) { store.update(s => { const o = s.offers.find(x=>x.id===id); if (o) o.active = !o.active; }); }
function deleteOffer(id) { confirmDialog('Delete Offer?', 'This coupon will stop working in User checkout.', () => { store.update(s => { s.offers = s.offers.filter(x=>x.id!==id); }); toast('Offer deleted.','info'); }); }

function renderAdminCarousel() {
  const slides = store.getState().carouselSlides || [];
  return `
  <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
    <div>
      <h3 class="font-bold text-navy">Home Hero Carousel Slides (${slides.length})</h3>
      <p class="text-xs text-muted">Upload background photos &amp; text — slides continuously autoplay on the User Home Page.</p>
    </div>
    <button class="btn btn-yellow" onclick="openCarouselModal()">${ICONS.plus} Add Carousel Slide</button>
  </div>
  <div class="grid grid-2">
    ${slides.map((sl, i) => `
      <div class="card" style="overflow:hidden;">
        <div style="position:relative;height:170px;background:var(--navy-950);">
          <img src="${esc(sl.image)}" style="width:100%;height:100%;object-fit:cover;opacity:.72;" onerror="imgErr(this,'Slide')" />
          <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,18,36,.88),rgba(6,18,36,.25));padding:16px;color:#fff;display:flex;flex-direction:column;justify-content:center;">
            <span class="badge badge-yellow" style="align-self:flex-start;margin-bottom:6px;font-size:10px;">${esc(sl.badge || 'SLIDE ' + (i+1))}</span>
            <div class="font-extrabold text-lg" style="line-height:1.15;">${esc(sl.title)}<br/><span style="color:var(--yellow-400);">${esc(sl.highlight || '')}</span></div>
            <div class="text-xs mt-1" style="opacity:.85;">${esc(sl.subtitle || '')}</div>
          </div>
          <span class="badge ${sl.active?'badge-green':'badge-gray'}" style="position:absolute;top:10px;right:10px;">${sl.active?'Active':'Hidden'}</span>
        </div>
        <div class="card-body flex flex-wrap gap-2 items-center">
          <button class="btn btn-outline btn-sm" ${i===0?'disabled':''} onclick="moveSlide(${i},-1)">↑</button>
          <button class="btn btn-outline btn-sm" ${i===slides.length-1?'disabled':''} onclick="moveSlide(${i},1)">↓</button>
          <button class="btn btn-outline btn-sm" onclick="toggleSlide('${sl.id}')">${sl.active?'Hide':'Activate'}</button>
          <button class="btn btn-primary btn-sm" onclick="openCarouselModal('${sl.id}')">${ICONS.edit} Edit</button>
          <button class="btn btn-danger btn-sm" style="margin-left:auto;" onclick="deleteSlide('${sl.id}')">${ICONS.trash}</button>
        </div>
      </div>`).join('')}
  </div>`;
}
function openCarouselModal(id = null) {
  const sl = id ? (store.getState().carouselSlides || []).find(x => x.id === id) : {
    badge:'SPECIAL PROMOTION', title:'New Route Launched', highlight:'Book Now & Save!',
    subtitle:'Safe • Comfortable • Affordable', ctaText:'Search Buses', ctaRoute:'/search',
    image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80', active:true
  };
  ui.slideImageDraft = sl.image;
  openModal(
    id ? 'Edit Carousel Slide' : 'Add Carousel Slide',
    `<form onsubmit="saveCarouselModal(event,'${id||''}')" class="grid grid-2" style="gap:10px;">
      <div class="form-group" style="grid-column:span 2;">
        <label class="form-label">Slide Background Image (Upload File)</label>
        <div class="img-uploader-card">
          <img id="slidePrevImg" class="img-uploader-thumb" style="width:120px;height:70px;" src="${esc(sl.image)}" onerror="imgErr(this,'Slide')" />
          <div>
            <label class="upload-btn-label">
              <input type="file" accept="image/*" hidden onchange="onSingleImgUpload('slideImageDraft','slidePrevImg',this)" />
              Upload Slide Image
            </label>
            <div class="text-xs text-muted mt-1">Recommended: landscape photo (1600×700).</div>
          </div>
        </div>
      </div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Top Badge Text</label><input class="form-control" name="badge" value="${esc(sl.badge)}" placeholder="e.g. LIVE TRACKING ENABLED" /></div>
      <div class="form-group"><label class="form-label">Heading Line 1 (White) *</label><input class="form-control" name="title" value="${esc(sl.title)}" required /></div>
      <div class="form-group"><label class="form-label">Heading Line 2 (Yellow)</label><input class="form-control" name="highlight" value="${esc(sl.highlight)}" /></div>
      <div class="form-group" style="grid-column:span 2;"><label class="form-label">Subtitle</label><input class="form-control" name="subtitle" value="${esc(sl.subtitle)}" /></div>
      <div class="form-group"><label class="form-label">Button Label</label><input class="form-control" name="ctaText" value="${esc(sl.ctaText || 'Search Buses')}" /></div>
      <div class="form-group"><label class="form-label">Button Target Page</label>
        <select class="form-control" name="ctaRoute">
          <option value="/search" ${sl.ctaRoute==='/search'?'selected':''}>Search Buses</option>
          <option value="/offers" ${sl.ctaRoute==='/offers'?'selected':''}>Offers & Discounts</option>
          <option value="/live-tracking" ${sl.ctaRoute==='/live-tracking'?'selected':''}>Live Tracking</option>
          <option value="/hotels" ${sl.ctaRoute==='/hotels'?'selected':''}>Nearby Hotels</option>
          <option value="/restaurants" ${sl.ctaRoute==='/restaurants'?'selected':''}>Nearby Restaurants</option>
        </select>
      </div>
      <label class="flex items-center gap-2 text-sm" style="grid-column:span 2;"><input type="checkbox" name="active" ${sl.active?'checked':''}/> Show in Home Carousel</label>
      <div style="grid-column:span 2;" class="flex justify-end gap-2 mt-2"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-yellow">Save Slide (Syncs Live)</button></div>
    </form>`, '', 'modal-lg'
  );
}
function saveCarouselModal(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = {
    badge: String(fd.get('badge')).trim(), title: String(fd.get('title')).trim(),
    highlight: String(fd.get('highlight')).trim(), subtitle: String(fd.get('subtitle')).trim(),
    ctaText: String(fd.get('ctaText')).trim(), ctaRoute: String(fd.get('ctaRoute')),
    image: ui.slideImageDraft, active: fd.get('active') === 'on'
  };
  store.update(s => {
    if (!Array.isArray(s.carouselSlides)) s.carouselSlides = [];
    if (id) { const idx = s.carouselSlides.findIndex(x=>x.id===id); if (idx!==-1) s.carouselSlides[idx] = { ...s.carouselSlides[idx], ...obj }; s.logActivity(`Updated carousel slide "${obj.title}"`); }
    else { s.carouselSlides.push({ id: uid('SLD'), ...obj }); s.logActivity(`Added carousel slide "${obj.title}"`); }
  });
  closeModal();
  toast('Carousel slide saved & synced to Home!');
}
function toggleSlide(id) { store.update(s => { const sl = (s.carouselSlides||[]).find(x=>x.id===id); if (sl) sl.active = !sl.active; }); }
function moveSlide(idx, dir) {
  store.update(s => {
    const arr = s.carouselSlides || [];
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
  });
}
function deleteSlide(id) {
  confirmDialog('Delete Carousel Slide?', 'Remove this slide from the Home autoplay carousel?', () => {
    store.update(s => { s.carouselSlides = (s.carouselSlides||[]).filter(x=>x.id!==id); });
    toast('Slide deleted.', 'info');
  });
}

function renderAdminAds() {
  const ads = store.getState().ads;
  return `
  <div class="flex justify-between items-center mb-4"><h3 class="font-bold text-navy">Advertisements (${ads.length})</h3><button class="btn btn-yellow" onclick="openAdModal()">${ICONS.plus} Add Advertisement</button></div>
  <div class="grid grid-2">
    ${ads.map(a => `
      <div class="card" style="overflow:hidden;">
        <img src="${esc(a.image)}" style="width:100%;height:150px;object-fit:cover;" onerror="imgErr(this,'Advertisement')" />
        <div class="card-body">
          <div class="flex justify-between items-center mb-2"><strong>${esc(a.title)}</strong><span class="badge ${a.active?'badge-green':'badge-gray'}">${a.active?'Active in Ticker':'Inactive'}</span></div>
          <p class="text-xs text-muted mb-3">${esc(a.description)}</p>
          <div class="flex gap-2">
            <button class="btn btn-outline btn-sm" onclick="toggleAd('${a.id}')">${a.active?'Deactivate':'Activate'}</button>
            <button class="btn btn-primary btn-sm" onclick="openAdModal('${a.id}')">${ICONS.edit} Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteAd('${a.id}')">${ICONS.trash}</button>
          </div>
        </div>
      </div>`).join('')}
  </div>`;
}
function openAdModal(id = null) {
  const a = id ? store.getState().ads.find(x => x.id === id) : { title:'', description:'', image:'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80', active:true };
  ui.adImageDraft = a.image;
  openModal(id?'Edit Advertisement':'Add Advertisement',
    `<form onsubmit="saveAdModal(event,'${id||''}')" class="flex-col gap-3">
      <div class="form-group"><label class="form-label">Title</label><input class="form-control" name="title" value="${esc(a.title)}" required /></div>
      <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" name="description" required>${esc(a.description)}</textarea></div>
      <div class="form-group">
        <label class="form-label">Advertisement Image</label>
        <div class="img-uploader-card">
          <img id="adPrevImg" class="img-uploader-thumb" src="${esc(a.image)}" onerror="imgErr(this,'Ad')" />
          <label class="upload-btn-label">
            <input type="file" accept="image/*" hidden onchange="onSingleImgUpload('adImageDraft','adPrevImg',this)" />
            Upload File
          </label>
        </div>
      </div>
      <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="active" ${a.active?'checked':''}/> Active on Home Promo Ticker</label>
      <button class="btn btn-yellow w-full">Save Advertisement</button>
    </form>`, '', 'modal-sm');
}
function saveAdModal(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = { title: fd.get('title'), description: fd.get('description'), image: ui.adImageDraft, active: fd.get('active') === 'on' };
  store.update(s => {
    if (id) { const idx = s.ads.findIndex(x=>x.id===id); if (idx!==-1) s.ads[idx] = { ...s.ads[idx], ...obj }; }
    else s.ads.unshift({ id: uid('AD'), ...obj });
  });
  closeModal();
  toast('Advertisement saved!');
}
function toggleAd(id) { store.update(s => { const a = s.ads.find(x=>x.id===id); if (a) a.active = !a.active; }); }
function deleteAd(id) { confirmDialog('Delete Advertisement?', 'Remove this banner?', () => { store.update(s => { s.ads = s.ads.filter(x=>x.id!==id); }); }); }

// =====================================================================
// 22. ADMIN: FEEDBACK, REPORTS & SETTINGS
// =====================================================================
function renderAdminFeedback() {
  const s = store.getState();
  const tabs = ['All', 'Bus Rating', 'Hotel Rating', 'Restaurant Rating', 'Website Feedback', 'Complaint'];
  const list = s.feedback.filter(f => ui.feedbackTab === 'All' || f.category === ui.feedbackTab);
  return `
  <div class="tabs">${tabs.map(t => `<button class="tab-btn ${ui.feedbackTab===t?'active':''}" onclick="ui.feedbackTab='${t}';render();">${t}</button>`).join('')}</div>
  <div class="flex-col gap-3">
    ${list.map(f => `
      <div class="card card-body flex justify-between items-start gap-3 flex-wrap">
        <div style="flex:1;">
          <div class="flex gap-2 items-center mb-1 flex-wrap">
            <span class="badge ${f.category==='Complaint'?'badge-red':'badge-navy'}">${esc(f.category)}</span>
            <strong>${esc(f.target)}</strong>
            <span class="text-yellow font-bold">${'★'.repeat(f.rating||0)}</span>
            <span class="text-xs text-muted">&bull; ${esc(f.date)}</span>
          </div>
          <p class="text-sm">${esc(f.message)}</p>
          <div class="text-xs text-muted mt-1">— ${esc(f.user)}</div>
        </div>
        <div class="flex gap-2 items-center">
          <button class="badge ${f.status==='Reviewed'?'badge-green':'badge-yellow'}" style="cursor:pointer;" onclick="toggleFbStatus('${f.id}')">${esc(f.status)}</button>
          <button class="btn btn-danger btn-sm" onclick="deleteFb('${f.id}')">${ICONS.trash}</button>
        </div>
      </div>`).join('') || '<div class="card card-body text-center text-muted">No feedback in this category.</div>'}
  </div>`;
}
function toggleFbStatus(id) { store.update(s => { const f = s.feedback.find(x=>x.id===id); if (f) f.status = f.status==='Reviewed'?'Open':'Reviewed'; }); }
function deleteFb(id) { confirmDialog('Delete Feedback?', 'Permanently remove this entry?', () => { store.update(s => { s.feedback = s.feedback.filter(x=>x.id!==id); }); }); }

function renderAdminReports() {
  const s = store.getState();
  const byOp = {};
  s.bookings.filter(b => b.paymentStatus === 'Paid').forEach(b => { byOp[b.operator] = (byOp[b.operator] || 0) + Number(b.totalAmount || 0); });
  const entries = Object.entries(byOp);
  const maxV = Math.max(...entries.map(e => e[1]), 1);
  const upcoming = s.bookings.filter(b=>b.status==='Upcoming').length;
  const completed = s.bookings.filter(b=>b.status==='Completed').length;
  const cancelled = s.bookings.filter(b=>b.status==='Cancelled').length;

  return `
  <div class="flex justify-between items-center mb-4">
    <h3 class="font-bold text-navy">Reports &amp; Analytics</h3>
    <button class="btn btn-yellow btn-sm" onclick="exportBookingsCsv()">${ICONS.download} Download Full CSV Report</button>
  </div>
  <div class="grid grid-2 mb-6">
    <div class="card card-body">
      <h4 class="font-bold text-navy mb-3">Revenue by Operator</h4>
      ${entries.map(([op, amt]) => `
        <div class="mb-3">
          <div class="flex justify-between text-sm mb-1"><strong>${esc(op)}</strong><span>${fmtINR(amt)}</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((amt/maxV)*100)}%;"></div></div>
        </div>`).join('') || '<p class="text-sm text-muted">No paid bookings yet.</p>'}
    </div>
    <div class="card card-body">
      <h4 class="font-bold text-navy mb-3">Booking Status Breakdown</h4>
      <div class="grid grid-3 text-center mt-4" style="gap:12px;">
        <div style="background:var(--blue-bg);padding:18px;border-radius:12px;"><div class="text-2xl font-extrabold text-blue">${upcoming}</div><div class="text-xs font-bold mt-1">Upcoming</div></div>
        <div style="background:var(--green-bg);padding:18px;border-radius:12px;"><div class="text-2xl font-extrabold text-green">${completed}</div><div class="text-xs font-bold mt-1">Completed</div></div>
        <div style="background:var(--red-bg);padding:18px;border-radius:12px;"><div class="text-2xl font-extrabold text-red">${cancelled}</div><div class="text-xs font-bold mt-1">Cancelled</div></div>
      </div>
    </div>
  </div>`;
}

function renderAdminSettings() {
  const s = store.getState().settings;
  return `
  <div class="card card-body" style="max-width:640px;">
    <h3 class="font-bold text-navy mb-4">Application Settings</h3>
    <form onsubmit="saveAdminSettings(event)" class="flex-col gap-3">
      <div class="form-group"><label class="form-label">Application Name</label><input class="form-control" name="appName" value="${esc(s.appName)}" required /></div>
      <div class="grid grid-2" style="gap:12px;">
        <div class="form-group"><label class="form-label">Support Email</label><input class="form-control" type="email" name="supportEmail" value="${esc(s.supportEmail)}" required /></div>
        <div class="form-group"><label class="form-label">Support Phone</label><input class="form-control" name="supportPhone" value="${esc(s.supportPhone)}" required /></div>
        <div class="form-group"><label class="form-label">Tax / GST (%)</label><input class="form-control" type="number" name="taxPercent" value="${s.taxPercent}" min="0" max="28" /></div>
        <div class="form-group"><label class="form-label">Cancellation Fee (%)</label><input class="form-control" type="number" name="cancellationFeePercent" value="${s.cancellationFeePercent}" min="0" max="50" /></div>
      </div>
      <button class="btn btn-primary mt-2" style="align-self:flex-start;">Save Settings</button>
    </form>
    <div class="dropdown-divider" style="margin:22px 0;"></div>
    <h4 class="font-bold text-red mb-1">Reset Demo LocalStorage Data</h4>
    <p class="text-xs text-muted mb-3">Restores all buses, bookings, hotels, restaurants, offers, and feedback to default sample records.</p>
    <button class="btn btn-danger btn-sm" onclick="confirmDialog('Reset All Demo Data?','This clears your LocalStorage changes and restores initial mock data.',()=>{store.resetDemoData();toast('Demo data restored!','info');},'Reset Data')">Reset Demo Data</button>
  </div>`;
}
function saveAdminSettings(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  store.update(s => {
    s.settings = {
      appName: String(fd.get('appName')).trim(),
      supportEmail: String(fd.get('supportEmail')).trim(),
      supportPhone: String(fd.get('supportPhone')).trim(),
      taxPercent: Number(fd.get('taxPercent')) || 0,
      cancellationFeePercent: Number(fd.get('cancellationFeePercent')) || 10
    };
  });
  toast('Settings saved & synced!');
}

// =====================================================================
// 23. MAIN RENDER & BOOTSTRAP
// =====================================================================
function render() {
  const route = parseRoute();
  const root = document.getElementById('app');

  if (route.name === 'admin') {
    if (route.section === 'login') {
      root.innerHTML = renderAdminLogin();
      return;
    }
    if (!store.getState().adminLoggedIn) {
      root.innerHTML = renderAdminLogin();
      return;
    }
    root.innerHTML = renderAdminShell(route.section);
    if (route.section === 'manage-tracking') {
      mountTrackingMap();
    } else if (window.__trkMap) {
      destroyTrackingMap();
    }
    return;
  }

  let body = '';
  switch (route.name) {
    case 'search': body = renderSearchPage(); break;
    case 'bus': body = renderBusSeatPage(route.id); break;
    case 'bus-details': body = renderBusDetailsPage(route.id); break;
    case 'my-bookings': body = renderMyBookingsPage(); break;
    case 'live-tracking': body = renderLiveTrackingPage(); break;
    case 'offers': body = renderOffersPage(); break;
    case 'hotels': body = renderHotelsPage(); break;
    case 'hotel': body = renderHotelDetailPage(route.id); break;
    case 'restaurants': body = renderRestaurantsPage(); break;
    case 'restaurant': body = renderRestaurantDetailPage(route.id); break;
    case 'help-center': body = renderHelpCenterPage(); break;
    case 'profile': body = renderProfilePage(); break;
    default: body = renderHomePage();
  }

  root.innerHTML = renderNavbar(route.name) + `<main>${body}</main>` + renderFooter();
  if (route.name === 'live-tracking') {
    mountTrackingMap();
  } else if (window.__trkMap) {
    destroyTrackingMap();
  }
}

store.subscribe(() => render());
if (!location.hash) location.hash = '#/home';
render();
