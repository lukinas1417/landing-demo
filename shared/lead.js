// Validation rules used by both the form and the API.
import { FINISHES, findPlan } from './catalog.js';

export const INTERESTS = FINISHES.map((finish) => finish.name);
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;
const clean = (value) => (typeof value === 'string' ? value.trim() : '');

export function validateLead(input = {}) {
  const lead = {
    name: clean(input.name).replace(/\s+/g, ' '),
    email: clean(input.email).toLowerCase(),
    interest: clean(input.interest),
    plan: clean(input.plan),
    message: clean(input.message),
    consent: input.consent === true,
  };
  const errors = {};
  if (lead.name.length < 2 || lead.name.length > 80) errors.name = 'Enter your name (2 to 80 characters).';
  if (lead.email.length > 160 || !EMAIL.test(lead.email)) errors.email = 'Enter a valid email address.';
  if (!INTERESTS.includes(lead.interest)) errors.interest = 'Choose a finish.';
  if (!findPlan(lead.plan)) errors.plan = 'Choose a set.';
  if (lead.message.length > 1000) errors.message = 'Keep the message under 1000 characters.';
  if (!lead.consent) errors.consent = 'We need your permission to contact you.';
  return { lead, errors, ok: Object.keys(errors).length === 0 };
}
