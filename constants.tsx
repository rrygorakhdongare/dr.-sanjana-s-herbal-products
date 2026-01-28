
import React from 'react';
import { Product, Herb, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Glow Herbal Face Serum',
    category: 'Skin Care',
    description: 'A potent blend of Saffron and Turmeric for natural radiance.',
    price: '$24.99',
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400',
    benefits: ['Brightens complexion', 'Reduces dark spots', 'Hydrates deeply'],
    ingredients: ['Saffron', 'Turmeric', 'Aloe Vera'],
    usage: 'Apply 2-3 drops on clean face before bedtime.'
  },
  {
    id: '2',
    name: 'Root Revive Hair Oil',
    category: 'Hair Care',
    description: 'Cold-pressed coconut oil infused with 12 ancient herbs.',
    price: '$19.99',
    image: 'https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&q=80&w=400',
    benefits: ['Promotes growth', 'Prevents dandruff', 'Strengthens roots'],
    ingredients: ['Amla', 'Bhringraj', 'Neem'],
    usage: 'Massage into scalp 2 hours before washing.'
  },
  {
    id: '3',
    name: 'Vitality Health Tonic',
    category: 'Health Support',
    description: 'Natural immunity booster with Ashwagandha and Giloy.',
    price: '$29.99',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400',
    benefits: ['Boosts energy', 'Reduces stress', 'Improves digestion'],
    ingredients: ['Ashwagandha', 'Giloy', 'Honey'],
    usage: 'Take 10ml twice daily after meals.'
  },
  {
    id: '4',
    name: 'Neem Clarifying Mask',
    category: 'Skin Care',
    description: 'Detoxify and clear pores with active neem extracts.',
    price: '$15.99',
    image: 'https://images.unsplash.com/photo-1594125350482-7aa7b0754804?auto=format&fit=crop&q=80&w=400',
    benefits: ['Deep cleansing', 'Acne control', 'Pore tightening'],
    ingredients: ['Neem', 'Kaolin Clay', 'Tulsi'],
    usage: 'Apply for 15 minutes, wash with cold water.'
  }
];

export const HERBS: Herb[] = [
  {
    name: 'Neem',
    description: 'The Miracle Tree',
    benefits: 'Antiseptic, antimicrobial, and skin healing properties.',
    image: 'https://images.unsplash.com/photo-1543364195-077a16c30ff3?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'Aloe Vera',
    description: 'The Plant of Immortality',
    benefits: 'Soothing hydration, sun protection, and cooling effect.',
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'Ashwagandha',
    description: 'Indian Ginseng',
    benefits: 'Adaptogen for stress relief and physical vitality.',
    image: 'https://images.unsplash.com/photo-1615485240384-552e4007b814?auto=format&fit=crop&q=80&w=200'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Priya Sharma',
    role: 'Verified Patient',
    text: "Dr. Sanjana's products transformed my stubborn acne when nothing else worked.",
    image: 'https://picsum.photos/seed/priya/100/100'
  },
  {
    name: 'Robert Miller',
    role: 'Wellness Enthusiast',
    text: 'The Vitality Tonic is my secret to staying energized throughout my 12-hour shifts.',
    image: 'https://picsum.photos/seed/rob/100/100'
  }
];
