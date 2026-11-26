// Validation rules used by both the form and the API.
export const GOALS = ['Work faster', 'Get a better job', 'Organise my business'];
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;
const clean = (value) => (typeof value === 'string' ? value.trim() : '');

export function validateLead(input = {}) {
  const lead = {
    name: clean(input.name).replace(/\s+/g, ' '),
    email: clean(input.email).toLowerCase(),
    goal: clean(input.goal),
    message: clean(input.message),
    consent: input.consent === true,
  };
  const errors = {};
  if (lead.name.length < 2 || lead.name.length > 80) errors.name = 'Enter your name (2 to 80 characters).';
  if (lead.email.length > 160 || !EMAIL.test(lead.email)) errors.email = 'Enter a valid email address.';
  if (!GOALS.includes(lead.goal)) errors.goal = 'Choose your main goal.';
  if (lead.message.length > 1000) errors.message = 'Keep the message under 1000 characters.';
  if (!lead.consent) errors.consent = 'We need your permission to contact you.';
  return { lead, errors, ok: Object.keys(errors).length === 0 };
}
