import { z } from 'zod';

import { SpaService } from '@/types/spa.types';
import { SpaMembership } from '@/types/membership.types';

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
