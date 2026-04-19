export const tickets = [
  { id: 'STADIA-101', userId: 'user101', seat: 'A1', status: 'valid', entryTime: null, zone: 'VIP North', gate: 'Gate A' },
  { id: 'STADIA-102', userId: 'user102', seat: 'A2', status: 'valid', entryTime: null, zone: 'VIP North', gate: 'Gate A' },
  { id: 'STADIA-103', userId: 'user103', seat: 'B1', status: 'valid', entryTime: null, zone: 'General East', gate: 'Gate C' },
];

export const seats = [
  // A row (Premium)
  { id: 'A1', row: 'A', number: 1, section: 'VIP', status: 'occupied' },
  { id: 'A2', row: 'A', number: 2, section: 'VIP', status: 'reserved' },
  { id: 'A3', row: 'A', number: 3, section: 'VIP', status: 'available' },
  { id: 'A4', row: 'A', number: 4, section: 'VIP', status: 'available' },
  { id: 'A5', row: 'A', number: 5, section: 'VIP', status: 'available' },
  // B row (Standard)
  { id: 'B1', row: 'B', number: 1, section: 'General', status: 'occupied' },
  { id: 'B2', row: 'B', number: 2, section: 'General', status: 'occupied' },
  { id: 'B3', row: 'B', number: 3, section: 'General', status: 'reserved' },
  { id: 'B4', row: 'B', number: 4, section: 'General', status: 'available' },
  { id: 'B5', row: 'B', number: 5, section: 'General', status: 'available' },
];

export const foodMenu = [
  { id: 'F1', name: 'Stadium Hot Dog', description: 'Classic beef hot dog with mustard and ketchup.', price: 5.99, image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=200&h=150' },
  { id: 'F2', name: 'Nachos Supreme', description: 'Loaded nachos with jalapenos, cheese, and salsa.', price: 7.99, image: 'https://images.unsplash.com/photo-1582169296194-e4d644c4fa04?auto=format&fit=crop&q=80&w=200&h=150' },
  { id: 'F3', name: 'Cold Beer', description: 'Refreshing 500ml draft beer.', price: 8.50, image: 'https://images.unsplash.com/photo-1657207551065-ef564757cfa3?auto=format&fit=crop&q=80&w=200&h=150' },
  { id: 'F4', name: 'Fountain Soda', description: 'Large cola or lemon-lime soda.', price: 4.00, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200&h=150' },
];

export let orders = [
  { id: 'ORD-5501', userId: 'user1', items: ['F1', 'F4'], status: 'ready', total: 9.99, time: '18:15:00' },
];

export const queueStatus = {
  gates: [
    { id: 'Gate A', waitTime: 15, status: 'crowded' },
    { id: 'Gate B', waitTime: 5, status: 'clear' },
    { id: 'Gate C', waitTime: 8, status: 'moderate' },
  ],
  foodCounters: [
    { id: 'Counter 1 (North)', waitTime: 20, status: 'crowded' },
    { id: 'Counter 2 (South)', waitTime: 2, status: 'clear' },
  ],
  washrooms: [
    { id: 'Washroom A (VIP)', waitTime: 1, status: 'clear' },
    { id: 'Washroom B (Gen)', waitTime: 12, status: 'moderate' },
  ]
};

export const heatmapData = [
  { zone: 'North Entrance', density: 85, status: 'high' },   // Red
  { zone: 'South Entrance', density: 20, status: 'low' },    // Green
  { zone: 'Food Court A', density: 65, status: 'medium' },   // Yellow
  { zone: 'Food Court B', density: 30, status: 'low' },      // Green
  { zone: 'Merch Stand', density: 90, status: 'high' },      // Red
];
