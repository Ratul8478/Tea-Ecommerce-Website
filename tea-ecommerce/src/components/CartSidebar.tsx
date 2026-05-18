'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';

const CartSidebar = () => {
  const { 
    items, 
    isCartOpen, 
    setCartOpen, 
    updateQuantity, 
    removeItem,
    getSubtotal,
    getShipping,
    getGrandTotal
  } = useCartStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-tea-green text-white">
              <div className="flex items-center space-x-3">
                <ShoppingBag size={24} className="text-tea-gold" />
                <h2 className="text-xl font-serif font-bold tracking-wide">Your Cart</h2>
              </div>
              <button 
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-tea-cream rounded-full flex items-center justify-center">
                    <ShoppingBag size={40} className="text-tea-green/20" />
                  </div>
                  <div>
                    <p className="text-tea-green font-bold text-lg">Your cart is empty</p>
                    <p className="text-gray-400 text-sm">Looks like you haven't added any tea yet.</p>
                  </div>
                  <button 
                    onClick={() => setCartOpen(false)}
                    className="text-tea-gold font-bold hover:underline"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex space-x-4 border-b border-gray-50 pb-6">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between">
                        <h3 className="font-serif font-bold text-tea-green leading-tight">{item.name}</h3>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:bg-gray-50 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:bg-gray-50 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-bold text-tea-green">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {items.length > 0 && (
              <div className="p-6 bg-tea-cream space-y-4 border-t border-gray-100">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-bold text-tea-green">₹{getSubtotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Shipping</span>
                    <span className="font-bold text-tea-green">
                      {getShipping() === 0 ? 'FREE' : `₹${getShipping()}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-xl border-t border-tea-green/10 pt-4">
                    <span className="font-serif font-bold text-tea-green">Total</span>
                    <span className="font-bold text-tea-gold">₹{getGrandTotal().toLocaleString()}</span>
                  </div>
                </div>

                <Link 
                  href="/checkout" 
                  onClick={() => setCartOpen(false)}
                  className="w-full bg-tea-green text-white py-4 rounded-xl font-bold tracking-widest text-center block hover:bg-tea-gold transition-colors duration-300 shadow-xl"
                >
                  PROCEED TO CHECKOUT
                </Link>
                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">
                  Secure Payment powered by Razorpay
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
