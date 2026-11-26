// Everything a client would change lives here. The product, price and offer are fictional.
export const BRAND = 'Duskline';

export const HERO = {
  title: ['Light', 'that', 'follows', 'your', 'day.'],
  lead: 'One desk lamp that is crisp in the morning, calm in the evening and barely there at night.',
  cta: 'Reserve mine',
};

// Each moment changes the lamp while the visitor scrolls.
export const MOMENTS = [
  { time: '09:00', name: 'Focus', title: 'Start sharp.', text: 'Cool, bright light spreads over the desk so details stay clear.', kelvin: 5600, power: 1, tilt: 0 },
  { time: '18:30', name: 'Unwind', title: 'Slow down.', text: 'The tone turns warm and the beam moves toward your book.', kelvin: 3200, power: 0.75, tilt: -16 },
  { time: '23:15', name: 'Night', title: 'Just enough.', text: 'A low amber glow to find your glass of water without waking up.', kelvin: 2200, power: 0.32, tilt: 20 },
];

export const FACTS = [
  { value: 900, unit: 'lm', label: 'at full power' },
  { value: 95, unit: 'CRI', label: 'colours look true' },
  { value: 2200, unit: 'K', label: 'warmest tone' },
  { value: 5, unit: 'yr', label: 'warranty' },
];

export const FINISHES = [
  { name: 'Graphite', body: '#6f7480' },
  { name: 'Sand', body: '#d8c3a0' },
  { name: 'Forest', body: '#5f8a70' },
];

export const OFFER = {
  price: 'US$ 129',
  note: 'sample price · no payment on this page',
  items: ['Lamp and USB-C power adapter', 'Touch dimmer with memory', '30-day return (sample policy)'],
};

export const FAQ = [
  ['Can I change the light by hand?', 'Yes. The automatic day cycle is optional and the touch control always works.'],
  ['Does it need an app?', 'No. Everything works on the lamp itself.'],
  ['When would it ship?', 'In a real offer, the delivery date and shipping cost go here, in plain words.'],
];
