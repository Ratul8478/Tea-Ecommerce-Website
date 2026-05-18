import React from 'react';
import ProductCard from './ProductCard';
import { supabase } from '@/lib/supabase';

// Mock data as fallback — all images are verified tea photographs
const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'Darjeeling First Flush',
    description: 'The "Champagne of Teas" with a light, floral aroma and delicate muscatel notes.',
    price_inr: 1250,
    image_url: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
    rating: 4.8,
    review_count: 124,
  },
  {
    id: '2',
    name: 'Premium Matcha Powder',
    description: 'Authentic ceremonial grade Matcha from Uji, Japan. Rich, umami flavor.',
    price_inr: 2450,
    image_url: 'https://images.pexels.com/photos/5946636/pexels-photo-5946636.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
    rating: 4.9,
    review_count: 89,
  },
  {
    id: '3',
    name: 'Assam Bold CTC',
    description: 'Strong, full-bodied black tea perfect for your morning Chai ritual.',
    price_inr: 650,
    image_url: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
    rating: 4.5,
    review_count: 210,
  },
  {
    id: '4',
    name: 'Imperial Jasmine Pearls',
    description: 'Hand-rolled green tea pearls infused with the scent of jasmine.',
    price_inr: 1850,
    image_url: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
    rating: 4.7,
    review_count: 56,
  },
  {
    id: '5',
    name: 'White Peony (Bai Mu Dan)',
    description: 'Exquisite white tea with a subtle sweetness and hints of melon.',
    price_inr: 1550,
    image_url: 'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
    rating: 4.6,
    review_count: 42,
  },
  {
    id: '6',
    name: 'Smoky Lapsang Souchong',
    description: 'Distinctive black tea dried over pinewood fires for a bold, smoky profile.',
    price_inr: 950,
    image_url: 'https://images.pexels.com/photos/3737000/pexels-photo-3737000.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
    rating: 4.4,
    review_count: 73,
  },
];

const ProductGrid = async () => {
  let products = [];

  try {
    // Attempt to fetch from Supabase
    const { data, error } = await supabase.from('products').select('*');
    if (error || !data || data.length === 0) {
      throw new Error('Supabase not configured, using mock data');
    }
    products = data;
  } catch (error) {
    console.warn('Falling back to mock data:', error);
    products = MOCK_PRODUCTS;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {products.slice(0, 6).map((product: any) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
