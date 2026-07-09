import { z } from 'zod';

export interface SpaLocation {
  id: string;
  name: string;
  city: string;
  type: '5-Star Hotel' | 'Resort' | 'Mall' | 'High-End Street';
  hotelName: string;
  address: string;
}

export interface SpaService {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  price: number; // in NRs
  discountPrice?: number; // in NRs (if on sale)
  category: string;
  imageUrl: string;
}

export interface SpaMembership {
  id: string;
  title: string;
  price: number;
  durationMonths: number;
  discountRate: string;
  benefits: string[];
  terms: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  imageUrl: string;
}

// Nepali locations base of Tranquility Spa
export const SPA_OUTLETS: SpaLocation[] = [
  { id: 'soaltee', name: 'Tranquility Spa - The Soaltee Hotel', city: 'Kathmandu', type: '5-Star Hotel', hotelName: 'The Soaltee Kathmandu', address: 'Tahachal, Kathmandu' },
  { id: 'radisson', name: 'Tranquility Spa - Radisson Hotel', city: 'Kathmandu', type: '5-Star Hotel', hotelName: 'Radisson Hotel Kathmandu', address: 'Lazimpat, Kathmandu' },
  { id: 'shanker', name: 'Tranquility Spa - Hotel Shanker', city: 'Kathmandu', type: '5-Star Hotel', hotelName: 'Hotel Shanker', address: 'Lazimpat, Kathmandu' },
  { id: 'ramada', name: 'Tranquility Spa - Ramada Encore', city: 'Kathmandu', type: '4-Star Hotel' as any, hotelName: 'Ramada Encore Kathmandu', address: 'Thamel, Kathmandu' },
  { id: 'royaltulip', name: 'Tranquility Spa - Royal Tulip', city: 'Kathmandu', type: '5-Star Hotel', hotelName: 'Royal Tulip Kathmandu', address: 'Jhamsikhel, Lalitpur' },
  { id: 'crowne', name: 'Tranquility Spa - Hotel Crowne Imperial', city: 'Kathmandu', type: '5-Star Hotel', hotelName: 'Hotel Crowne Imperial', address: 'Rabi Bhawan, Kathmandu' },
  { id: 'sarowar', name: 'Tranquility Spa - Waterfront Resort / Hotel Sarowar', city: 'Pokhara', type: 'Resort', hotelName: 'Hotel Sarowar Pokhara', address: 'Lakeside, Pokhara' },
  { id: 'chandragiri', name: 'Tranquility Spa - Chandragiri Hills Resort', city: 'Chandragiri', type: 'Resort', hotelName: 'Chandragiri Hills Resort', address: 'Chandragiri, Kathmandu Outskirts' },
  { id: 'marriott', name: 'Tranquility Spa - Kathmandu Marriott', city: 'Kathmandu', type: '5-Star Hotel', hotelName: 'Kathmandu Marriott Hotel', address: 'Naxal, Kathmandu' },
];

export const SPECIAL_OFFERS: SpaService[] = [
  {
    id: 'off-1',
    title: 'Rush Hour Rejuvenation',
    description: 'A deeply restorative full body therapy combining long flowing movements and customized pressure to target muscular fatigue. Highly recommended during happy hours.',
    duration: 90,
    price: 8000,
    discountPrice: 6150,
    category: 'Foot Reflexology',
    imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'off-2',
    title: 'Shirodhara Healing Flow',
    description: 'A traditional Ayurvedic treatment where a steady stream of warm herbal oil is poured on the third eye, soothing the nervous system and deep calm.',
    duration: 75,
    price: 7500,
    discountPrice: 5900,
    category: 'Ayurvedic Therapy',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'off-3',
    title: 'Deep Tissue Renewal',
    description: 'An intense physical therapy that addresses chronic muscle knots, releases trigger points, and re-aligns deep muscle layers.',
    duration: 90,
    price: 9000,
    discountPrice: 6800,
    category: 'Swedish Massage',
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'off-4',
    title: 'Himalayan Hot Stone',
    description: 'Warm basalt stones combined with rich organic oils are placed strategically on energy meridians to melt away deep muscle tension.',
    duration: 80,
    price: 8500,
    discountPrice: 6500,
    category: 'Stone Therapy',
    imageUrl: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop'
  }
];

export const SIGNATURE_SERVICES: SpaService[] = [
  {
    id: 'sig-1',
    title: 'Rejuvenation Massage 90 Min',
    description: 'A Balinese massage that refreshes the body and uplifts the spirit using natural fragrant oils and deep rhythmic strokes.',
    duration: 90,
    price: 8000,
    category: 'Massage',
    imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'sig-2',
    title: 'Balinese Traditional Massage 60 Min',
    description: 'Deep pressure massage that works the muscle layers to dissolve blockages and promote circulation using classic Indonesian methods.',
    duration: 60,
    price: 6500,
    category: 'Massage',
    imageUrl: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'sig-3',
    title: 'Deep Tissue Sports Therapy 90 Min',
    description: 'An intense physical therapy that addresses chronic muscle knots, releases trigger points, and re-aligns deep muscle layers.',
    duration: 90,
    price: 9000,
    category: 'Therapy',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'sig-4',
    title: 'Detoxifying Facial Spa 60 Min',
    description: 'Nourish your skin cells with premium organic botanicals, gentle steam, a cleansing honey scrub, and mineral mask for absolute glow.',
    duration: 60,
    price: 5500,
    category: 'Facial',
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop'
  }
];

export const MEMBERSHIPS: SpaMembership[] = [
  {
    id: 'mem-1',
    title: 'Tranquility Premium',
    price: 25000,
    durationMonths: 9,
    discountRate: '45% off on selected services',
    benefits: [
      'Valid for 9 months',
      'One complimentary service of 60 minutes',
      'Shareable between 2 people'
    ],
    terms: 'Offer and discounts are applicable only at selected standard Tranquility Spa locations. Prior reservations are recommended.',
    badge: 'Premium Club'
  },
  {
    id: 'mem-2',
    title: 'Tranquility Premium 2',
    price: 25000,
    durationMonths: 9,
    discountRate: '45% off on selected services',
    benefits: [
      'Valid for 9 months',
      'One complimentary service of 60 minutes',
      'Shareable between 2 people'
    ],
    terms: 'Offer and discounts are applicable only at selected standard Tranquility Spa locations. Prior reservations are recommended.',
    badge: 'Premium Club 2'
  },
  {
    id: 'mem-3',
    title: 'Tranquility Luxury',
    price: 25000,
    durationMonths: 9,
    discountRate: '45% off on selected services',
    benefits: [
      'Valid for 9 months at all 5-star outlets',
      'One complimentary premium 60-minute massage',
      'Steam/sauna access'
    ],
    terms: 'Offer and discounts are applicable only at selected standard Tranquility Spa locations. Prior reservations are recommended.',
    badge: 'Luxury Club'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Denzil Noronha',
    rating: 5,
    comment: 'The therapy at Radisson branch was exceptional! Experiencing authentic deep tissue touch from very skilled practitioners helped my shoulder alignment completely.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-2',
    name: 'Pragya Manandhar',
    rating: 5,
    comment: 'I am an esteemed Tranquility member and highly advise buying their premium package. Getting flat 45% discounts makes relaxing on weekends extremely affordable inside the five-star hotels!',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-3',
    name: 'Rohan Shrestha',
    rating: 5,
    comment: 'Outstanding hospitality and cleanliness at The Soaltee Hotel. Their therapists have immense knowledge of acupressure and traditional Balinese styles. Perfect retreat!',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];

export const BRAND_LOGOS = [
  { name: 'RAMADA BY WYNDHAM', subtitle: 'KATHMANDU DHUMBARAHI', imageUrl: '/brands/ramada.png' },
  { name: 'HOTEL SHANKER', subtitle: 'OLD WORLD ELEGANCE', imageUrl: '/brands/shankhar.png' },
  { name: 'RADISSON HOTEL & RESIDENCES', subtitle: 'KATHMANDU', imageUrl: '/brands/radisson.png' },
  { name: 'ROYAL TULIP', subtitle: 'KATHMANDU', imageUrl: '/brands/royal.png' },
  { name: 'HOTEL CROWNE IMPERIAL', subtitle: 'KATHMANDU', imageUrl: '/brands/crown.png' },
  { name: 'CHANDRAGIRI HILLS', subtitle: 'RESORT', imageUrl: '/brands/chandra.png' },
  { name: 'SAROWAR POKHARA', subtitle: 'WATERFRONT SENSATION', imageUrl: '/brands/saro.png' },
  { name: 'THE SOALTEE KATHMANDU', subtitle: 'AUTOGRAPH COLLECTION HOTELS', imageUrl: '/brands/shankhar.png' } // using shankhar as fallback for missing 8th image
];

// Zod validation schemas
export const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long." }),
});

export const signupSchema = z.object({
  fullName: z.string().min(3, { message: "Full name must be at least 3 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(8, { message: "Please enter a valid phone number." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"]
});

export const bookingSchema = z.object({
  fullName: z.string().min(3, { message: "Please enter your full name." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid 10-digit mobile number." }),
  locationId: z.string().min(1, { message: "Please select an outlet." }),
  serviceId: z.string().min(1, { message: "Please select a wellness treatment." }),
  date: z.string().min(1, { message: "Please pick a preferred booking date." }),
  timeSlot: z.string().min(1, { message: "Please select an available timing." }),
  notes: z.string().optional(),
});

export const giftCardSchema = z.object({
  senderName: z.string().min(2, { message: "Please enter sender's name." }),
  recipientName: z.string().min(2, { message: "Please enter recipient's name." }),
  recipientEmail: z.string().email({ message: "Please enter a valid recipient email." }),
  amount: z.number().min(2000, { message: "Minimum gift amount is NRs. 2,000" }),
  customMessage: z.string().max(250, { message: "Message is limited to 250 characters" }).optional(),
});
