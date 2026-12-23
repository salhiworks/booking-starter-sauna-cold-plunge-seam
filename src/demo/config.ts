import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'sauna-cold-plunge-seam',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@emberandfjord.example',
  referencePrefix: 'EF',
  sampleNotes: [
    'Four of us, two have never been in cold water. Please go slowly with the tour.',
    'It’s our anniversary, so we may be early. Is there somewhere to park?',
    'Just me this time. No music, please.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Maren Solberg', email: 'maren.solberg@example.com', phone: '(612) 555-0112' },
    { name: 'Theo Lindahl', email: 'theo.lindahl@example.com', phone: '(612) 555-0128' },
    { name: 'Priya Raman', email: 'priya.raman@example.com', phone: '(651) 555-0133' },
    { name: 'Caleb Yang', email: 'caleb.yang@example.com', phone: '(612) 555-0156' },
    { name: 'Hodan Warsame', email: 'hodan.warsame@example.com', phone: '(612) 555-0171' },
    { name: 'June Petersen', email: 'june.petersen@example.com', phone: '(763) 555-0104' },
    { name: 'Marcus Bell', email: 'marcus.bell@example.com', phone: '(612) 555-0189' },
    { name: 'Ana Villalobos', email: 'ana.villalobos@example.com', phone: '(651) 555-0162' },
    { name: 'Erik Nystrom', email: 'erik.nystrom@example.com', phone: '(952) 555-0117' },
    { name: 'Dana Kowalski', email: 'dana.kowalski@example.com', phone: '(612) 555-0195' },
  ],
};
