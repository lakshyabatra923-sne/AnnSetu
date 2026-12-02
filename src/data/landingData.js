import {
  Utensils,
  Building2,
  HandHeart,
  Leaf,
  Clock,
  ShieldCheck,
  ClipboardCheck,
  QrCode,
  Sparkles,
  MapPin,
  Bell,
  TrendingUp,
} from 'lucide-react';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'features', label: 'Features' },
  { id: 'impact', label: 'Our Impact' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_TRUST_ITEMS = [
  'Timely Redistribution',
  'Food Safety First',
  'Verified Pickup Workflow',
];

/**
 * Platform impact metrics initialised to 0 until live backend analytics APIs connect.
 */
export const IMPACT_METRICS = [
  {
    id: 'meals',
    label: 'Meals Redistributed',
    value: 0,
    suffix: '',
    icon: Utensils,
    note: 'Verified meals',
  },
  {
    id: 'kitchens',
    label: 'Partner Kitchens',
    value: 0,
    suffix: '',
    icon: Building2,
    note: 'Hostels & institutions',
  },
  {
    id: 'ngos',
    label: 'Connected NGOs',
    value: 0,
    suffix: '',
    icon: HandHeart,
    note: 'Community partners',
  },
  {
    id: 'waste',
    label: 'Food Waste Prevented',
    value: 0,
    suffix: ' kg',
    icon: Leaf,
    note: 'Surplus rescued',
  },
];

export const PROBLEM_POINTS = [
  {
    title: 'Excess food prepared by institutional kitchens',
    detail:
      'College hostels, canteens, and community events routinely prepare surplus meals due to fluctuating attendance.',
  },
  {
    title: 'Food wasted due to delayed coordination',
    detail:
      'Without instant alerts, edible cooked meals lose their safe consumption window before volunteers can reach.',
  },
  {
    title: 'Nearby communities facing food shortages',
    detail:
      'Shelters and grassroots NGOs within a few kilometres often lack visibility into available surplus food nearby.',
  },
  {
    title: 'Lack of an organised redistribution system',
    detail:
      'Ad-hoc phone calls and manual messaging fail to track quantities, deadlines, or verified handovers.',
  },
];

export const SOLUTION_POINTS = [
  {
    title: 'Real-time surplus food listings',
    detail:
      'Kitchen admins publish meal type, portion count, preparation time, and pickup window in under a minute.',
  },
  {
    title: 'Nearby NGO discovery',
    detail:
      'SmartMatch surfaces nearby verified NGOs aligned by distance, capacity, and pickup readiness.',
  },
  {
    title: 'Time-sensitive collection',
    detail:
      'RescueClock highlights urgency before provider-entered safe-use deadlines so perishable meals move fast.',
  },
  {
    title: 'Verified pickup and impact tracking',
    detail:
      'OTP or QR handover confirmation closes the loop and logs meals rescued for transparent reporting.',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'List Surplus Food',
    description:
      'Kitchen Admin publishes available food, quantity, preparation time, pickup location and safe-use deadline.',
    highlight: 'Published in < 60 sec',
  },
  {
    step: '02',
    title: 'Discover & Match',
    description:
      'NGOs discover nearby food listings and receive SmartMatch recommendations.',
    highlight: 'Distance & capacity aware',
  },
  {
    step: '03',
    title: 'Claim & Collect',
    description:
      'NGOs claim available quantities and coordinate volunteers for collection.',
    highlight: 'Supports partial claims',
  },
  {
    step: '04',
    title: 'Verify & Create Impact',
    description:
      'Pickup is verified through OTP or QR code, and completed donations contribute to impact tracking.',
    highlight: 'Transparent audit trail',
  },
];

export const ROLE_CARDS_DATA = [
  {
    id: 'kitchen',
    badge: 'For Kitchens',
    title: 'Turn Surplus into Support',
    description:
      'Make every extra meal count by connecting directly with NGOs that can redistribute it.',
    image: '/images/institutional-kitchen.jpg',
    imageAlt:
      'Institutional kitchen staff packing freshly cooked Indian surplus meals into clean stainless-steel containers',
    features: [
      'Publish surplus food listings',
      'Set quantity and safe-use deadlines',
      'Track donation requests',
      'Verify food collection',
      'Monitor your social impact',
    ],
    ctaLabel: 'Continue as Kitchen Admin',
    route: '/login?role=kitchen',
    accent: 'primary',
  },
  {
    id: 'ngo',
    badge: 'For NGOs',
    title: 'Bring Food Where It Matters',
    description:
      'Discover available surplus food nearby and coordinate timely collection for communities in need.',
    image: '/images/community-food-distribution.jpg',
    imageAlt:
      'Smiling Indian volunteers in green aprons distributing fresh meal boxes to community members',
    features: [
      'Discover nearby food listings',
      'Receive SmartMatch recommendations',
      'Claim available quantities',
      'Coordinate volunteer pickups',
      'Track completed collections',
    ],
    ctaLabel: 'Continue as NGO Admin',
    route: '/login?role=ngo',
    accent: 'emerald',
  },
];

export const KITCHEN_PREVIEW_DATA = {
  summaryStats: [
    { label: 'Active Food Listings', value: '04', tone: 'emerald' },
    { label: 'Donation Requests', value: '06', tone: 'gold' },
    { label: 'Completed Pickups', value: '18', tone: 'primary' },
    { label: 'Meals Redistributed', value: '640', tone: 'forest' },
  ],
  listings: [
    {
      id: 'L-104',
      item: 'Steamed Rice, Dal Tadka & Rotis',
      quantity: '120 portions',
      claimed: '80 claimed',
      countdownSeconds: 9840,
      status: 'Active • RescueClock',
    },
    {
      id: 'L-103',
      item: 'Vegetable Pulao & Boondi Raita',
      quantity: '75 portions',
      claimed: '75 claimed',
      countdownSeconds: 4120,
      status: 'Pickup In Progress',
    },
  ],
  requests: [
    {
      ngo: 'Seva Setu Foundation',
      portions: '80 portions',
      distance: '1.6 km',
      otp: '4829',
      state: 'Awaiting Handover',
    },
    {
      ngo: 'Aasha Community Kitchen',
      portions: '40 portions',
      distance: '2.9 km',
      otp: '7310',
      state: 'Requested',
    },
  ],
};

export const NGO_PREVIEW_DATA = {
  summaryStats: [
    { label: 'Nearby Listings', value: '05', tone: 'emerald' },
    { label: 'Available Quantities', value: '235 meals', tone: 'primary' },
    { label: 'SmartMatch Score', value: '96%', tone: 'gold' },
    { label: 'Active Pickups', value: '02', tone: 'forest' },
  ],
  listings: [
    {
      id: 'N-201',
      kitchen: 'Hostel Mess Block B',
      item: 'Dal Makhani, Jeera Rice & Phulka',
      available: '60 / 120 meals left',
      distance: '1.4 km',
      match: '96% Match',
      pickupStatus: 'Volunteer En Route',
      coords: { x: 28, y: 38 },
    },
    {
      id: 'N-202',
      kitchen: 'Central Campus Canteen',
      item: 'Mixed Veg Curry & Chapati',
      available: '95 / 95 meals left',
      distance: '2.3 km',
      match: '91% Match',
      pickupStatus: 'Ready to Claim',
      coords: { x: 66, y: 54 },
    },
    {
      id: 'N-203',
      kitchen: 'Annapurna Community Trust',
      item: 'Khichdi & Kadhi',
      available: '80 / 80 meals left',
      distance: '3.1 km',
      match: '87% Match',
      pickupStatus: 'Open Window',
      coords: { x: 48, y: 74 },
    },
  ],
};

export const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Role-Based Access',
    description:
      'Separate authenticated workflows for Kitchen Admins and NGO Admins keep coordination structured and accountable.',
  },
  {
    icon: ClipboardCheck,
    title: 'Food Handling Information',
    description:
      'Listings capture preparation time, storage state, vegetarian/allergen notes, and container guidance upfront.',
  },
  {
    icon: Clock,
    title: 'Deadline-Aware Listings',
    description:
      'Every surplus post includes a provider-entered safe-use deadline so urgent meals are prioritised first.',
  },
  {
    icon: QrCode,
    title: 'OTP/QR Pickup Verification',
    description:
      'Handover codes confirm that the right NGO volunteer collected the exact claimed quantity before logging impact.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is Annsetu?',
    answer:
      'Annsetu is a surplus food redistribution platform that connects college hostels, institutional kitchens, and community kitchens with nearby NGOs so wholesome excess food reaches communities before it goes to waste.',
  },
  {
    question: 'Who can donate surplus food?',
    answer:
      'Verified Kitchen Admins from college hostel messes, university canteens, corporate cafeterias, catering kitchens, and community kitchens can publish surplus meal listings for redistribution.',
  },
  {
    question: 'How can NGOs claim available food?',
    answer:
      'NGO Admins sign in to browse nearby active listings, review meal details and safe-use deadlines, select the portion quantity they can distribute, and dispatch a volunteer for pickup.',
  },
  {
    question: 'How does RescueClock work?',
    answer:
      'RescueClock displays a live countdown based on the safe-use deadline entered by the kitchen when posting a meal. It helps teams prioritise time-sensitive pickups, serving strictly as a coordination aid rather than a food-safety certification.',
  },
  {
    question: 'How is food collection verified?',
    answer:
      'Once an NGO claims a listing, the platform generates a unique OTP and QR code. The Kitchen Admin verifies this code at handover before the donation is marked completed.',
  },
  {
    question: 'Can NGOs claim only part of a food listing?',
    answer:
      'Yes. Partial claims allow an NGO to request only the number of portions its volunteers can distribute immediately, leaving remaining portions available for other nearby NGOs.',
  },
  {
    question: 'How does SmartMatch recommend NGOs?',
    answer:
      'SmartMatch scores and surfaces suitable NGO partners based on proximity to the kitchen, stated distribution capacity, and historical pickup reliability.',
  },
  {
    question: 'How can I register my organisation?',
    answer:
      'You can visit the registration page via Get Started or Register to view onboarding status. Kitchen and NGO onboarding workflows are being connected to the backend verification pipeline.',
  },
];

export const FEATURE_ICON_MAP = {
  Clock,
  Sparkles,
  MapPin,
  QrCode,
  TrendingUp,
  Bell,
  ClipboardCheck,
};
