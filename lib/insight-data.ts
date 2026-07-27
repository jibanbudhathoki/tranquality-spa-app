export interface InsightItem {
  id: string;
  title: string;
  date: string;
  image: string;
  alt: string;
}

export const INSIGHTS_DATA: InsightItem[] = [
  {
    id: "1",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    date: "February 24, 2026",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    alt: "Spa Facial Treatment",
  },
  {
    id: "2",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    date: "February 24, 2026",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop",
    alt: "Spa Back Massage Treatment",
  },
  {
    id: "3",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    date: "February 24, 2026",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    alt: "Spa Massage Neck Focus",
  },
  {
    id: "4",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    date: "February 24, 2026",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop",
    alt: "Spa Head and Scalp Therapy",
  },
  {
    id: "5",
    title: "Therapeutic Hot Stone Rituals: Restoring Balance and Wellness",
    date: "March 12, 2026",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop",
    alt: "Hot Stone Treatment",
  },
  {
    id: "6",
    title: "Himalayan aromatherapy: Local organic oils for mind serenity",
    date: "April 05, 2026",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
    alt: "Aromatherapy Essential Oils",
  },
];

export interface InsightDetail {
  id: string;
  title: string;
  author: string;
  date: string;
  bannerImage: string;
  alt: string;
}

export const ALL_INSIGHTS_DETAIL: InsightDetail[] = [
  {
    id: "1",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    author: "Tranquility Spa",
    date: "April 11",
    bannerImage:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1920&auto=format&fit=crop",
    alt: "Spa Face and Mask Therapy Header",
  },
  {
    id: "2",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    author: "Tranquility Spa",
    date: "April 11",
    bannerImage:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1920&auto=format&fit=crop",
    alt: "Spa Back Massage banner",
  },
  {
    id: "3",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    author: "Tranquility Spa",
    date: "April 11",
    bannerImage:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1920&auto=format&fit=crop",
    alt: "Massage Therapist neck focus header",
  },
  {
    id: "4",
    title: "Spa Treatments to beat summer heat : From Hot & Dry to Hot & Humid",
    author: "Tranquility Spa",
    date: "April 11",
    bannerImage:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1920&auto=format&fit=crop",
    alt: "Spa Scalp Facial Treatment banner",
  },
  {
    id: "5",
    title: "Therapeutic Hot Stone Rituals: Restoring Balance and Wellness",
    author: "Tranquility Spa",
    date: "May 02",
    bannerImage:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=1920&auto=format&fit=crop",
    alt: "Hot Stone Treatment Banner",
  },
  {
    id: "6",
    title: "Himalayan aromatherapy: Local organic oils for mind serenity",
    author: "Tranquility Spa",
    date: "May 18",
    bannerImage:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1920&auto=format&fit=crop",
    alt: "Aromatherapy oils banner",
  },
];
