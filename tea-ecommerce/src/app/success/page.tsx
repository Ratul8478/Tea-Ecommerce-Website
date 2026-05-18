'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Package } from 'lucide-react';

const SuccessPage = () => {
  const orderNumber = `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md w-full bg-white rounded-3xl p-10 text-center shadow-2xl border border-gray-100"
      >
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10, delay: 0.2 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600"
          >
            <CheckCircle size={40} />
          </motion.div>
        </div>

        <h1 className="text-3xl font-serif font-bold text-tea-green mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 mb-8">
          Thank you for choosing Manjia Tea. Your premium blend is being prepared with care.
        </p>

        <div className="bg-tea-cream rounded-2xl p-6 mb-8 flex flex-col items-center space-y-2">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest">Order Reference</span>
          <span className="text-xl font-bold text-tea-green tracking-wider">{orderNumber}</span>
          <div className="flex items-center space-x-2 text-xs text-tea-gold pt-2">
            <Package size={14} />
            <span>Tracking details sent to your email</span>
          </div>
        </div>

        <Link 
          href="/"
          className="w-full bg-tea-green text-white py-4 rounded-xl font-bold tracking-widest flex items-center justify-center space-x-2 hover:bg-tea-gold transition-colors duration-300 shadow-lg"
        >
          <span>CONTINUE SHOPPING</span>
          <ArrowRight size={18} />
        </Link>
      </motion.div>
    </div>
  );
};

export default SuccessPage;
