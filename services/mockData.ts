import { Product } from '../types';

export const mockProduct: Product = {
  id: 'prod_nad_plus_001',
  name: 'NAD+ Vitality Protocol',
  subtitle: 'Bio-Identical NAD+ Injection Kit',
  price: 150.00,
  description: 'Our premium NAD+ protocol designed to restore youthful energy levels.',
  imageUrl: 'https://picsum.photos/400/400',
  features: [
    'Physician Consultation Included',
    'Custom Dosage Plan',
    'Overnight Cold-Chain Shipping',
    'All Supplies Included (Syringes, Pads)',
    '24/7 Medical Support Chat'
  ]
};

export const getNextTwoWeeks = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      date: d,
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: d.getDate(),
      fullDate: d.toISOString().split('T')[0] // YYYY-MM-DD
    });
  }
  return dates;
};

export const availableTimes = [
  "09:00 AM", "09:30 AM", "10:00 AM", "11:15 AM", "01:00 PM", "02:30 PM", "04:00 PM"
];