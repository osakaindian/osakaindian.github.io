// ---------------------------------------------------------------------------
// Everything a future committee is likely to change lives in this one file.
// Edit it on github.com directly — no need to run the site locally.
// ---------------------------------------------------------------------------
import { topics } from './data/guide';

export const site = {
  name: 'Osaka Indian Association',
  nameJa: '大阪インド人会',
  short: 'OIA',
  tagline:
    'A community for Indian students, researchers, professionals and alumni living in Osaka.',
  // TODO: replace with the official address once the handover is done.
  email: 'osakaindian@gmail.com',
  // Leave a value empty ('') and the link disappears from the site.
  social: {
    instagram: '',
    facebook: '',
    whatsapp: '',
    line: '',
  },
  // The form new members fill in. Any Google Form link works.
  joinFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdCuaZlb8dgd-da58DhV63rHkHzsHcwPMCsxwzmStHXjYaB8A/viewform',
  // ...existing settings
  contactFormKey: 'a1af640c-3eff-43ca-899e-07288f182b6a',
};

export const nav = [
  { href: '/events', label: 'Events' },
  { href: '/posts', label: 'Posts' },
  { href: '/resources', label: 'FAQ', children: topics },
  { href: '/team', label: 'Team' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

// Committee members. Order here is the order on the page.
export const team = [
  {
    name: 'Vidhan Kashyap',
    role: '',
    affiliation: 'The University of Osaka',
    photo: '/images/team/vidhan.jpg', // e.g. '/images/team/name.jpg' — blank shows initials instead
  },
  {
    name: 'Prof. Vikas Pandey',
    role: '',
    affiliation: 'The University of Osaka',
    photo: '/images/team/vikas_ji.png',
  },
];

export const whoWeAre = [
  {
    group: 'Students',
    note: 'Students pursuing undergraduate, graduate, and research programs at universities across Osaka and the Kansai region. Prospective students and newcomers looking for practical information and connections before and after arriving in Japan.',
  },
  {
    group: 'Researchers',
    note: 'Researchers, Doctors and academics working at universities and research institutions.',
  },
  {
    group: 'Professionals',
    note: 'Working professionals from a wide range of industries and backgrounds.',
  },
  {
    group: 'Alumni',
    note: 'Alumni who continue to contribute to and support the Indian community in Osaka. People who studied here and stayed in touch.',
  },
];

