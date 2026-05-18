import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-tea-green text-tea-cream pt-16 pb-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Column 1: Brand Mission */}
        <div className="space-y-6">
          <h3 className="text-2xl font-serif font-bold tracking-wider">
            MANJIA <span className="text-tea-gold">TEA</span>
          </h3>
          <p className="text-tea-cream/80 leading-relaxed italic">
            "Sourcing the finest tea leaves from the most pristine plantations, 
            bringing centuries of tradition to your modern cup."
          </p>
          <div className="flex space-x-4">
            <Instagram className="hover:text-tea-gold cursor-pointer transition-colors" size={20} />
            <Facebook className="hover:text-tea-gold cursor-pointer transition-colors" size={20} />
            <Twitter className="hover:text-tea-gold cursor-pointer transition-colors" size={20} />
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold text-tea-gold uppercase tracking-widest">Company</h4>
          <ul className="space-y-3">
            <li><Link href="#" className="hover:text-tea-gold transition-colors">Our Story</Link></li>
            <li><Link href="#" className="hover:text-tea-gold transition-colors">Refund Policy</Link></li>
            <li><Link href="#" className="hover:text-tea-gold transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-tea-gold transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold text-tea-gold uppercase tracking-widest">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-tea-gold" />
              <span>hello@manjiatea.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-tea-gold" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-3 text-sm">
              <MapPin size={18} className="text-tea-gold flex-shrink-0" />
              <span>123, Tea Estate Road, Darjeeling, West Bengal, India</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Payment Methods */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold text-tea-gold uppercase tracking-widest">Payments</h4>
          <p className="text-sm text-tea-cream/70">Secure Checkout with Razorpay</p>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 p-2 rounded flex items-center justify-center text-[10px] font-bold">UPI</div>
            <div className="bg-white/10 p-2 rounded flex items-center justify-center text-[10px] font-bold">VISA</div>
            <div className="bg-white/10 p-2 rounded flex items-center justify-center text-[10px] font-bold">MASTERCARD</div>
            <div className="bg-white/10 p-2 rounded flex items-center justify-center text-[10px] font-bold">RUPAY</div>
            <div className="bg-white/10 p-2 rounded flex items-center justify-center text-[10px] font-bold text-center">NET BANKING</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-sm text-tea-cream/50">
        <p>&copy; {new Date().getFullYear()} Manjia Tea Co. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
