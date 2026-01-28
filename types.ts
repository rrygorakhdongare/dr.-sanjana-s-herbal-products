
export interface Product {
  id: string;
  name: string;
  category: 'Skin Care' | 'Hair Care' | 'Health Support';
  description: string;
  price: string;
  image: string;
  benefits: string[];
  ingredients: string[];
  usage: string;
}

export interface Herb {
  name: string;
  description: string;
  benefits: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
}
