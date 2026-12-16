export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'How We Work', href: '#process' },
  { label: 'Industries', href: '#industries' },
  { label: 'Quality', href: '#quality' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const footerLinks = {
  quickLinks: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Products', href: '#products' },
    { label: 'How We Work', href: '#process' },
    { label: 'Quality Assurance', href: '#quality' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact Us', href: '#contact' },
  ],
  products: [
    { label: 'Aluminium Ingots', href: '#products' },
    { label: 'Aluminium Cubes', href: '#products' },
    { label: 'Aluminium Shots', href: '#products' },
    { label: 'Zinc Ingots', href: '#products' },
    { label: 'Copper Ingots', href: '#products' },
    { label: 'Lead Ingots', href: '#products' },
    { label: 'Steel & Iron', href: '#products' },
    { label: 'Metal Alloys', href: '#products' },
  ],
};

export const companyInfo = {
  name: 'Ladhani Metal Alloys',
  tagline: 'Your Trusted Partner for Ferrous & Non-Ferrous Metals.',
  contacts: [
    { name: 'Bhanwarlal Choudhary', phone: '+91 94268 77168', whatsapp: '+919426877168' },
    { name: 'Kishor Bokadia', phone: '+91 94268 88896', whatsapp: '+919426888896' },
  ],
  // Primary phone for header / footer
  phone: '+91 94268 77168',
  whatsapp: '+919426877168',
  email: 'ladhanimetalalloys@gmail.com',
  address: 'Plot No. 28, Mira Cycle, G.I.D.C., Antalia-396325, Bilimora, Gujarat',
  workingHours: [
    { days: 'Monday', hours: '8:00 AM – 12:00 PM' },
    { days: 'Tuesday – Sunday', note: 'Open Tuesday through Saturday & Sunday', hours: '8:00 AM – 7:00 PM' },
  ],
  // Exact coordinates from Google Maps
  lat: 20.76610638966912,
  lng: 72.99884876215177,
  // Clickable Google Maps link (opens Ladhani Metal Alloys directly)
  mapsUrl: 'https://www.google.com/maps?q=20.76610638966912,72.99884876215177',
  // Embed URL using exact coordinates
  mapEmbed: 'https://maps.google.com/maps?q=20.76610638966912,72.99884876215177&z=17&output=embed',
  social: {
    facebook: '#',
    linkedin: '#',
    twitter: '#',
    instagram: '#',
    youtube: '#',
  },
};

export const foundingYear = 1986;
export const yearsOfExperience = new Date().getFullYear() - foundingYear;

export const statistics = [
  { id: 1, value: 1000, suffix: '+', label: 'Happy Clients' },
  { id: 2, value: yearsOfExperience, suffix: '+', label: 'Years Experience' },
  { id: 3, value: 500, suffix: '+', label: 'Products in Stock' },
  { id: 4, value: 5000, suffix: '+', label: 'Tons Supplied Monthly' },
];
