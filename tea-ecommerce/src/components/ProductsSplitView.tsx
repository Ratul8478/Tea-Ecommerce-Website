'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/mockProducts';
import { Star, StarHalf, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductsSplitView({ products }: { products: Product[] }) {
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});
  const [userReviewText, setUserReviewText] = useState<Record<string, string>>({});
  const addItem = useCartStore((state) => state.addItem);

  const handleRating = (rating: number) => {
    setUserRatings(prev => ({ ...prev, [selectedProduct.id]: rating }));
  };

  const renderStars = (rating: number) => {
    const displayRating = userRatings[selectedProduct.id] !== undefined ? userRatings[selectedProduct.id] : rating;
    const stars = [];
    const fullStars = Math.floor(displayRating);
    const hasHalfStar = displayRating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      const starValue = i + 1;
      if (i < fullStars) {
        stars.push(
          <Star 
            key={i} 
            size={20} 
            className="fill-yellow-500 text-yellow-500 cursor-pointer hover:scale-110 transition-transform" 
            onClick={() => handleRating(starValue)}
          />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <StarHalf 
            key={i} 
            size={20} 
            className="fill-yellow-500 text-yellow-500 cursor-pointer hover:scale-110 transition-transform" 
            onClick={() => handleRating(starValue)}
          />
        );
      } else {
        stars.push(
          <Star 
            key={i} 
            size={20} 
            className="text-gray-300 cursor-pointer hover:scale-110 hover:text-yellow-500 transition-colors" 
            onClick={() => handleRating(starValue)}
          />
        );
      }
    }
    return stars;
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 pt-20">
      
      {/* Left Side: Product List */}
      <div className="w-full md:w-[30%] bg-white border-r border-gray-200 overflow-y-auto md:h-[calc(100vh-80px)] custom-scrollbar">
        <div className="p-6 sticky top-0 bg-white z-10 border-b border-gray-100 shadow-sm">
          <h1 className="text-2xl font-serif font-bold text-gray-800">Our Collection</h1>
          <p className="text-gray-500 text-sm mt-1">{products.length} unique varieties</p>
        </div>
        
        <div className="flex overflow-x-auto md:flex-col md:overflow-x-visible md:overflow-y-visible">
          {products.map((product) => (
            <div 
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className={`flex-shrink-0 w-64 md:w-auto flex items-center p-4 border-b border-gray-100 cursor-pointer transition-colors duration-200 ${
                selectedProduct.id === product.id ? 'bg-orange-50 border-l-4 border-l-orange-500' : 'hover:bg-gray-50 border-l-4 border-l-transparent'
              }`}
            >
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 shadow-sm">
                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="ml-4 flex-1">
                <h3 className={`font-bold text-sm ${selectedProduct.id === product.id ? 'text-orange-600' : 'text-gray-800'}`}>
                  {product.name}
                </h3>
                <p className="text-gray-500 text-sm font-medium mt-1">₹{product.price_inr.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side: Product Details */}
      <div className="w-full md:w-[70%] p-6 md:p-12 lg:p-16 flex justify-center items-start md:h-[calc(100vh-80px)] md:overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedProduct.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row"
          >
            {/* Big Image */}
            <div className="w-full lg:w-1/2 h-80 lg:h-[600px] relative bg-gray-100">
              <img 
                src={selectedProduct.image_url} 
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Premium Selection</span>
              </div>
            </div>

            {/* Product Details Content */}
            <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-between">
              <div className="space-y-6">
                
                {/* Title & Price */}
                <div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-tight">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-3xl font-bold text-orange-500 mt-4">
                    ₹{selectedProduct.price_inr.toLocaleString()}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-3 bg-gray-50 p-4 rounded-xl w-fit">
                  <div className="flex items-center">
                    {renderStars(selectedProduct.rating)}
                  </div>
                  <div className="text-sm font-bold text-gray-700">
                    {userRatings[selectedProduct.id] !== undefined ? userRatings[selectedProduct.id] : selectedProduct.rating} <span className="text-gray-400 font-normal">({selectedProduct.review_count} reviews)</span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Description</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {selectedProduct.description}
                  </p>
                </div>

                {/* Flavours */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Tasting Notes</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.flavours.map((flavour, idx) => (
                      <span 
                        key={idx}
                        className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-2 rounded-lg text-sm font-bold"
                      >
                        {flavour}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Leave a Review Section */}
                <div className="space-y-4 pt-6 border-t border-gray-100">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Leave a Review</h3>
                  
                  <div className="flex items-center space-x-4">
                    <label className="text-sm font-medium text-gray-700">Your Rating (0-5):</label>
                    <input 
                      type="number" 
                      min="0" 
                      max="5" 
                      step="0.1"
                      value={userRatings[selectedProduct.id] !== undefined ? userRatings[selectedProduct.id] : selectedProduct.rating}
                      onChange={(e) => {
                        let val = parseFloat(e.target.value);
                        if (isNaN(val)) val = 0;
                        if (val > 5) val = 5;
                        if (val < 0) val = 0;
                        setUserRatings(prev => ({ ...prev, [selectedProduct.id]: val }));
                      }}
                      className="w-24 border border-gray-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>

                  <textarea 
                    placeholder="Write your review here..."
                    value={userReviewText[selectedProduct.id] || ''}
                    onChange={(e) => setUserReviewText(prev => ({ ...prev, [selectedProduct.id]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-orange-500 outline-none resize-none h-24"
                  />
                </div>

              </div>

              {/* Action Button */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <button
                  onClick={() => addItem({
                    id: selectedProduct.id,
                    name: selectedProduct.name,
                    price: selectedProduct.price_inr,
                    image: selectedProduct.image_url
                  })}
                  className="w-full bg-gray-900 text-white hover:bg-orange-500 transition-colors duration-300 py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 shadow-lg hover:shadow-orange-500/30"
                >
                  <ShoppingCart size={22} />
                  <span>ADD TO CART</span>
                </button>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
