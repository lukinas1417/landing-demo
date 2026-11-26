// What can be reserved. Shared by the page and the API, so both accept the same choices.
// Prices are fictional.
export const FINISHES = [
  { name: 'Graphite', body: '#6f7480' },
  { name: 'Sand', body: '#d8c3a0' },
  { name: 'Forest', body: '#5f8a70' },
];

export const PLANS = [
  { id: 'single', name: 'One lamp', lamps: 1, price: 129, pitch: 'For the desk where you spend the day.' },
  { id: 'pair', name: 'Desk and bedside', lamps: 2, price: 229, pitch: 'The same calm light where you work and where you sleep.' },
  { id: 'studio', name: 'Studio of four', lamps: 4, price: 419, pitch: 'For a shared office or a whole family.' },
];

export const WARRANTY_YEARS = 5;
export const DEFAULT_PLAN = 'pair';

export const findPlan = (id) => PLANS.find((plan) => plan.id === id);
// Real arithmetic only: the saving against buying single lamps and the cost spread over the warranty.
export const saving = (plan) => plan.lamps * PLANS[0].price - plan.price;
export const centsPerDay = (plan) => Math.ceil((plan.price * 100) / (WARRANTY_YEARS * 365) / plan.lamps);
