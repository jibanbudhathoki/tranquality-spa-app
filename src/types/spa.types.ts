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

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  imageUrl: string;
}
