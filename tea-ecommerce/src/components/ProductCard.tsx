'use client';

import React from 'react';
import { Star, StarHalf, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    price_inr: number;
    image_url: string;
    rating: number;
    review_count: number;
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem);
  const [userRating, setUserRating] = React.useState<number | null>(null);

  const renderStars = (rating: number) => {
    const displayRating = userRating !== null ? userRating : rating;
    const stars = [];
    const fullStars = Math.floor(displayRating);
    const hasHalfStar = displayRating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      const starValue = i + 1;
      if (i < fullStars) {
        stars.push(
          <Star 
            key={i} 
            size={16} 
            className="fill-prof-yellow text-prof-yellow cursor-pointer hover:scale-110 transition-transform" 
            onClick={() => setUserRating(starValue)} 
          />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <StarHalf 
            key={i} 
            size={16} 
            className="fill-prof-yellow text-prof-yellow cursor-pointer hover:scale-110 transition-transform" 
            onClick={() => setUserRating(starValue)} 
          />
        );
      } else {
        stars.push(
          <Star 
            key={i} 
            size={16} 
            className="text-gray-300 cursor-pointer hover:scale-110 hover:text-prof-yellow transition-colors" 
            onClick={() => setUserRating(starValue)} 
          />
        );
      }
    }
    return stars;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
    >
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden">
        <motion.img 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          src={product.image_url} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-tea-green uppercase">
          Premium
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-serif font-bold text-tea-green group-hover:text-tea-gold transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mt-1">
            {product.description}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex">{renderStars(product.rating)}</div>
          <span className="text-xs font-bold text-gray-700">
            {userRating !== null ? userRating : product.rating}
          </span>
          <span className="text-xs text-gray-400">({product.review_count})</span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-tea-green">
            ₹{product.price_inr.toLocaleString()}
          </span>
          <button 
            onClick={() => addItem({
              id: product.id,
              name: product.name,
              price: product.price_inr,
              image: product.image_url
            })}
            className="flex items-center space-x-2 bg-tea-green text-white px-4 py-2 rounded-lg hover:bg-tea-gold transition-colors duration-300 shadow-lg active:scale-95"
          >
            <ShoppingCart size={18} />
            <span className="font-bold text-sm">Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
