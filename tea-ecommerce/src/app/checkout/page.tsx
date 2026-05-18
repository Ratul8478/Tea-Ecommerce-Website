'use client';

import React, { useEffect, useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import { Loader2, ShieldCheck, CreditCard } from 'lucide-react';

const CheckoutPage = () => {
  const { items, getGrandTotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (items.length === 0) {
      router.push('/');
    }
  }, [items, router]);

  const handlePayment = async () => {
    setLoading(true);
    try {
      // 1. Create order on the backend
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: getGrandTotal() }),
      });
      const order = await res.json();

      if (!order.id) throw new Error('Failed to create order');

      // 2. Initialize Razorpay Checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "Manjia Tea",
        description: "Premium Tea Purchase",
        order_id: order.id,
        handler: async (response: any) => {
          // 3. Verify payment
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();

          if (verifyData.message === 'Payment verified successfully') {
            clearCart();
            router.push('/success');
          } else {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: { color: "#1A2F1A" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment Error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div className="space-y-8">
          <h1 className="text-3xl font-serif font-bold text-tea-green">Order Summary</h1>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <span>{item.name} x {item.quantity}</span>
                <span className="font-bold">₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div className="border-t pt-4 flex justify-between text-xl font-bold">
              <span>Total to Pay</span>
              <span className="text-tea-gold">₹{getGrandTotal().toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 text-tea-green/60 text-sm italic">
            <ShieldCheck size={20} />
            <span>Secure SSL Encryption Enabled</span>
          </div>
        </div>

        {/* Action Section */}
        <div className="bg-tea-cream rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-8 border border-tea-green/5 shadow-inner">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
            <CreditCard size={32} className="text-tea-gold" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-serif font-bold text-tea-green">Complete Your Purchase</h2>
            <p className="text-gray-500 text-sm">
              Click below to initiate a secure payment via Razorpay. 
              We accept UPI, Cards, and Net Banking.
            </p>
          </div>
          <button 
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-tea-green text-white py-4 rounded-xl font-bold tracking-widest flex items-center justify-center space-x-3 hover:bg-tea-gold transition-colors duration-300 disabled:opacity-50 shadow-xl"
          >
            {loading ? <Loader2 className="animate-spin" /> : <span>PAY NOW ₹{getGrandTotal().toLocaleString()}</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
