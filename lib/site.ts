// All the words, numbers and pictures on the site live in this file.

const base = process.env.NEXT_PUBLIC_ASSET_BASE ?? '';
export const asset = (path: string) => `${base}${path}`;

export const company = {
  name: 'Saint Wireless Limited',
  whatsapp: '2348033245381',
  phones: [
    { label: '0803 324 5381', tel: '+2348033245381' },
    { label: '0803 843 7667', tel: '+2348038437667' },
    { label: '0803 844 0715', tel: '+2348038440715' },
  ],
  email: 'stwirelesscoms@gmail.com',
  address: '21, Warehouse Road, Apapa, Lagos',
};

export const whatsapp = (text: string) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const slides = [
  {
    id: 'radios', tab: 'Radios', tone: '#f08a2c', image: asset('/img/hero-radios.jpg'), focus: '62% 0%',
    alt: 'Two handheld radios standing in front of an HF transceiver',
    title: 'Radios that keep your team in contact',
    text: 'Handheld, base and HF radios supplied, installed and repaired for security, industry and defence.',
    cta: 'See the radios', href: '#equipment',
  },
  {
    id: 'marine', tab: 'Marine', tone: '#9ad0ea', image: asset('/img/hero-marine.jpg'), focus: '88% 70%',
    alt: 'A container ship at sea with a radar scanner above its bridge',
    title: 'Marine electronics, fitted on board',
    text: 'HF and VHF radio, AIS, GPS and radar, supplied and installed on your vessel from our base in Apapa.',
    cta: 'Equip a vessel', href: '#finder',
  },
  {
    id: 'masts', tab: 'Masts', tone: '#9ad0ea', image: asset('/img/hero-masts.jpg'), focus: '74% 0%',
    alt: 'A red and white lattice mast on a quay beside stacked containers',
    title: 'Masts and links that cover the distance',
    text: 'Communication masts supplied and erected, with the antennas and radio link to go on them.',
    cta: 'Plan a mast', href: '#quote',
  },
];

export type Product = {
  id: string; name: string; image: string; tint: string; line: string; detail: string; points: string[];
};

export const products: Product[] = [
  { id: 'handhelds', name: 'Handheld radios', image: asset('/img/handhelds.webp'), tint: '#cdeaf6',
    line: 'Instant contact for guards, crews and site teams.',
    detail: 'We supply handheld radios on UHF and VHF, and repair the ones you already own.',
    points: ['Motorola GP-340 and GP-380', 'Icom and Kenwood', 'Digital UHF and VHF models', 'Repair and spare batteries'] },
  { id: 'base-radio', name: 'Base and mobile radios', image: asset('/img/base-radio.webp'), tint: '#ffd9ae',
    line: 'The fixed point for control rooms, vehicles and bridges.',
    detail: 'A base radio gives your control room more reach than a handheld. We install the radio, power supply and antenna together.',
    points: ['Motorola GM-340 and GM-160', 'Icom VHF base radios', 'Installed by our team', 'Power supply and antenna'] },
  { id: 'hf-transceiver', name: 'HF transceivers', image: asset('/img/hf-transceiver.webp'), tint: '#cdeaf6',
    line: 'Long-distance contact where there is no network.',
    detail: 'HF radio links sites that are cities apart. We have installed an HF link to a site in Ondo and HF sets on ships.',
    points: ['Yaesu System 600', 'Icom IC-718', 'Ship and shore stations', 'Antenna and mast to match'] },
  { id: 'gps-ais', name: 'AIS and GPS', image: asset('/img/gps-ais.webp'), tint: '#ffd9ae',
    line: 'See your position and the traffic around you.',
    detail: 'AIS shows nearby vessels and lets them see you. We supply and fit AIS and GPS units on board.',
    points: ['Shipboard AIS units', 'GPS navigation units', 'Fitted on the vessel', 'Works alongside radar and VHF'] },
  { id: 'marine-radar', name: 'Marine radar', image: asset('/img/marine-radar.webp'), tint: '#cdeaf6',
    line: 'Spot land and ships in the dark or bad weather.',
    detail: 'We supply marine radar and install it on board, alongside the radio equipment on your bridge.',
    points: ['Scanner and display', 'Installed on your vessel', 'HF, VHF, AIS and GPS to go with it'] },
  { id: 'accessories', name: 'Accessories and power', image: asset('/img/accessories.webp'), tint: '#ffd9ae',
    line: 'The parts that keep a radio system on the air.',
    detail: 'Replacement parts for the radios you run today, supplied singly or for a whole fleet.',
    points: ['Handheld batteries', 'Mobile and base antennas', 'Cables and power supplies', 'Repeater equipment'] },
];

export const situations = [
  { id: 'vessel', label: 'On a vessel', image: asset('/img/ship-bridge.jpg'), alt: 'Radar scanner and antennas above a ship’s bridge',
    text: 'Talk ship to shore, see the traffic around you and navigate safely in poor visibility.',
    items: ['base-radio', 'gps-ais', 'marine-radar'] },
  { id: 'team', label: 'Security or site team', image: asset('/img/hero-radios.jpg'), alt: 'Handheld radios ready for a team',
    text: 'Give every person a radio, with a base set in the control room and spare batteries for long shifts.',
    items: ['handhelds', 'base-radio', 'accessories'] },
  { id: 'distance', label: 'Between distant sites', image: asset('/img/mast-up.jpg'), alt: 'Looking up a red and white lattice mast',
    text: 'Link offices, depots and project sites with HF radio and an antenna mast at each end.',
    items: ['hf-transceiver', 'accessories'], extra: 'Mast supply and erection' },
];

export const stats = [
  { value: 1990, suffix: '', text: 'Incorporated in Nigeria, in full operation since 1994' },
  { value: 100, suffix: ' ft', text: 'Lattice mast erected in aviation colours' },
  { value: 6, suffix: ' states', text: 'Covered in one telecom base survey' },
  { value: 3, suffix: ' cities', text: 'Masts built in Lagos, Port Harcourt and Calabar' },
];

export const sectors = ['All', 'Maritime', 'Defence', 'Industry and energy', 'Security and telecoms'] as const;

export const projects = [
  { group: 'Maritime', client: 'Daddo Maritime Services', sector: 'Maritime', work: 'Motorola handheld and base radios, power supplies and mobile antennas, supplied and installed.' },
  { group: 'Industry and energy', client: 'Piccolo Brunelli Construction', sector: 'Construction', work: '100-foot lattice mast in aviation colours, with an HF radio link to a site in Ondo.' },
  { group: 'Defence', client: 'Defence client', sector: 'Defence', work: 'Icom HF radio and Motorola handhelds, plus digital UHF/VHF radios and repeater equipment.' },
  { group: 'Maritime', client: 'Blue Sea Maritime', sector: 'Maritime', work: 'Base and handheld radios, shipboard radar, and masts in Lagos, Port Harcourt and Calabar.' },
  { group: 'Industry and energy', client: 'Honeywell Flour Mills', sector: 'Manufacturing', work: 'Motorola base and handheld radios supplied and installed, with repair and maintenance.' },
  { group: 'Defence', client: 'Defence client', sector: 'Defence', work: 'Yaesu System 600 HF transceiver and air-band radio, with mast erection.' },
  { group: 'Maritime', client: 'Chyzob Nigeria', sector: 'Maritime', work: 'Onboard HF and VHF base radios installed and maintained, with AIS, GPS and radar.' },
  { group: 'Industry and energy', client: 'Folawiyo Energy', sector: 'Energy, with Rapid Vigil Security', work: 'Handheld radio repairs, new Motorola GP-340 handhelds and a GM-340 base radio.' },
  { group: 'Security and telecoms', client: 'E. U. Prime Project', sector: 'Telecoms', work: 'Survey of telecommunications bases, with recommendations, across six project states.' },
  { group: 'Defence', client: 'Defence client', sector: 'Defence', work: 'Spare radio batteries, mobile antennas, repeater equipment and cable.' },
  { group: 'Security and telecoms', client: 'Rapid Vigil Security', sector: 'Security', work: 'Icom, Motorola and Kenwood handheld radios repaired and reinstalled.' },
  { group: 'Defence', client: 'Defence client', sector: 'Defence', work: 'Toolboxes, testing equipment, compressor, trolley and hydraulic jack.' },
];
