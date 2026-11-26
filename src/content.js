// Everything a client would change lives here and in shared/catalog.js.
// The product, prices and policies are fictional. No health claims, reviews or sales numbers.
export const BRAND = 'Duskline';

export const HERO = {
  title: ['Light', 'that', 'follows', 'your', 'day.'],
  lead: 'One desk lamp that is crisp in the morning, calm in the evening and barely there at night.',
  cta: 'Reserve mine',
  assurances: ['No payment to reserve', '30-day return', '5-year warranty', 'No app, no account'],
};

export const PROBLEM = {
  title: 'Your ceiling light was not made for this.',
  text: 'One flat, cold light for work, reading and the end of the night. Drag to compare.',
  before: 'Ceiling light',
  after: 'Duskline',
  points: [
    ['Glare on the screen', 'Light lands on the desk, below your line of sight.'],
    ['The same tone all day', 'The tone moves from cool to warm as the day goes.'],
    ['The whole room on at night', 'A low pool of amber, only where you need it.'],
  ],
};

// Scrolling blends one moment into the next.
export const MOMENTS = [
  { time: '09:00', minutes: 540, name: 'Focus', title: 'Start sharp.', text: 'Cool, bright light spreads over the desk so details stay clear.', kelvin: 5600, power: 1, tilt: 0 },
  { time: '18:30', minutes: 1110, name: 'Unwind', title: 'Slow down.', text: 'The tone turns warm and the beam moves toward your book.', kelvin: 3200, power: 0.75, tilt: -16 },
  { time: '23:15', minutes: 1395, name: 'Night', title: 'Just enough.', text: 'A low amber glow to find your glass of water without waking the room.', kelvin: 2200, power: 0.32, tilt: 20 },
];

export const PARTS = [
  { id: 'shell', title: 'Deep shade', text: 'The light source stays out of your eyes.' },
  { id: 'diffuser', title: 'Soft diffuser', text: 'One even pool, without hard dots or double shadows.' },
  { id: 'arm', title: 'Two firm joints', text: 'Put it where you want it. It stays there.' },
  { id: 'dial', title: 'Touch dimmer', text: 'One touch to change, and it remembers.' },
  { id: 'base', title: 'Weighted base', text: 'Reach far over the desk without tipping.' },
];

export const PRESETS = [
  { name: 'Video call', kelvin: 4300, power: 85 },
  { name: 'Reading', kelvin: 3000, power: 65 },
  { name: 'Late night', kelvin: 2200, power: 20 },
];

export const COMPARE = {
  columns: ['Duskline', 'Basic desk lamp', 'Ceiling light'],
  rows: [
    ['Tone changes through the day', true, false, false],
    ['Dims to a night glow', true, false, false],
    ['Aims where you work', true, true, false],
    ['Remembers your setting', true, false, false],
    ['Works without an app', true, true, true],
  ],
};

export const FACTS = [
  { value: 900, unit: 'lm', label: 'at full power' },
  { value: 95, unit: 'CRI', label: 'colours look true' },
  { value: 2200, unit: 'K', label: 'warmest tone' },
  { value: 5, unit: 'yr', label: 'warranty' },
];

export const INCLUDED = ['Lamp and USB-C power adapter for each unit', 'Touch dimmer with memory', '30-day return (sample policy)', '5-year warranty (sample policy)'];

export const STEPS = [
  ['Reserve', 'Leave your name and email. No card, no payment.'],
  ['Confirm', 'You receive the price, delivery date and terms by email.'],
  ['Decide', 'Pay only if you agree. Ignoring the email cancels it.'],
];

export const FAQ = [
  ['Am I buying now?', 'No. A reservation holds your choice. Payment would only happen after you confirm by email.'],
  ['Will it suit a small desk?', 'The weighted base takes little room and the two joints let the head sit where there is space.'],
  ['Can I change the light by hand?', 'Yes. The automatic day cycle is optional and the touch control always works.'],
  ['Does it need an app?', 'No. Everything works on the lamp itself.'],
  ['What if I do not like it?', 'This sample offer allows a return within 30 days. A real page must state the seller’s actual terms.'],
  ['When would it ship?', 'In a real offer, the delivery date and shipping cost go here, in plain words.'],
];
