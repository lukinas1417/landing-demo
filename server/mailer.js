import nodemailer from 'nodemailer';

// Returns null when SMTP is not configured; leads then stay pending until it is.
export function createMailer(env) {
  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = env;
  if (!SMTP_HOST || !MAIL_FROM || !MAIL_TO) return null;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return (lead) =>
    transport.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: lead.email,
      subject: `New reservation: ${lead.plan}, ${lead.interest}`,
      // Plain text only, so visitor input is never rendered as HTML.
      text: `Name: ${lead.name}\nEmail: ${lead.email}\nSet: ${lead.plan}\nFinish: ${lead.interest}\n\n${lead.message || '(no message)'}`,
    });
}
