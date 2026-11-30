import { Resend } from 'resend';

const resend = new Resend('API_KEY');

resend.emails.send({
  from: 'onboarding@resend.dev',
  to: 'amburlesarvil@gmail.com',
  subject: 'Hello World',
  html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
});