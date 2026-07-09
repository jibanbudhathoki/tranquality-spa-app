export interface ServiceCardData {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice60: number;
  basePrice90: number;
  basePrice120: number;
}

export const SPA_CATALOG_SERVICES: ServiceCardData[] = [
  {
    id: 'bli-1',
    title: 'Blissful Massage',
    category: 'Massages',
    description: 'An aromatic massage that calms the senses and promotes deep relaxation.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    basePrice60: 4500,
    basePrice90: 6150,
    basePrice120: 7500,
  },
  {
    id: 'bal-1',
    title: 'Balinese Traditional Massage',
    category: 'Massages',
    description: 'Deep pressure massage therapy that works muscle layers to dissolve fatigue and improve circulation using premium organic lavender oils.',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3528eb2?q=80&w=800&auto=format&fit=crop',
    basePrice60: 4500,
    basePrice90: 6150,
    basePrice120: 7500,
  },
  {
    id: 'shi-1',
    title: 'Shirodhara Healing Flow',
    category: 'Foot Reflexology',
    description: 'A traditional Ayurvedic scalp flow soothing the nervous sensory fields. Restores inner peace, deep sleep rhythms, and absolute calm.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop',
    basePrice60: 4800,
    basePrice90: 6500,
    basePrice120: 7900,
  },
  {
    id: 'fac-1',
    title: 'Detoxifying Facial Spa',
    category: 'Spa Facial',
    description: 'Nourish your skin cells with premium organic botanicals, high altitude honey, and specialized minerals for an immaculate glow.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop',
    basePrice60: 4200,
    basePrice90: 5800,
    basePrice120: 7100,
  },
  {
    id: 'scr-1',
    title: 'Wraps & Scrubs Special',
    category: 'Wraps & Scrubs',
    description: 'Exfoliate dead skin layers with pure local coffee blends and mineral salt crystals, followed by an organic clay full body wrap.',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3528eb2?q=80&w=800&auto=format&fit=crop',
    basePrice60: 4600,
    basePrice90: 6300,
    basePrice120: 7600,
  },
  {
    id: 'ped-1',
    title: 'Manicure & Pedicure Deluxe',
    category: 'Manicure & Pedicure',
    description: 'A relaxing premium hand and foot treatment utilizing specialized creams, organic base coats, and deep pressure oil hand and leg massages.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop',
    basePrice60: 3800,
    basePrice90: 5200,
    basePrice120: 6500,
  }
];

export const FILTER_CATEGORIES = [
  'All',
  'Massages',
  'Foot Reflexology',
  'Spa Facial',
  'Wraps & Scrubs',
  'Manicure & Pedicure'
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM'
];
