import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import { Suspense } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Hero />
      
      {/* Product Grid Section */}
      <section id="shop" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-tea-green">
              Our Product
            </h2>
            <div className="w-24 h-1 bg-tea-gold mx-auto"></div>
            <p className="text-gray-500 max-w-2xl mx-auto italic">
              Discover the art of exceptional tea, curated from the world's most pristine estates.
            </p>
          </div>

          <Suspense fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-gray-100 animate-pulse rounded-2xl"></div>
              ))}
            </div>
          }>
            <ProductGrid />
          </Suspense>

          <div className="mt-16 text-center">
            <Link href="/products" className="inline-block px-10 py-4 bg-tea-gold text-tea-green font-bold text-lg uppercase tracking-widest hover:bg-tea-green hover:text-white transition-all duration-300 shadow-xl">
              More Product
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-tea-cream px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=1000&h=1200&fit=crop" 
              alt="Tea preparation"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
            />
            <div className="absolute inset-0 bg-tea-green/20"></div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-tea-gold font-bold uppercase tracking-widest text-sm">Since 1924</span>
              <h2 className="text-4xl font-serif font-bold text-tea-green leading-tight">The Art of Manjia</h2>
              <div className="w-16 h-1 bg-tea-gold"></div>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              At Manjia, we believe tea is more than a beverage—it's a moment of clarity in a chaotic world. 
              Founded in the foothills of the Himalayas, our journey began with a single mission: to find 
              the perfect leaf.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Every blend in our collection is sustainably sourced directly from small-scale farmers 
              who have perfected their craft over generations. We invite you to experience tea as 
              nature intended.
            </p>
            <button className="border-2 border-tea-green text-tea-green px-8 py-3 font-bold hover:bg-tea-green hover:text-white transition-all duration-300">
              Discover Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-serif font-bold text-tea-green">Get in Touch</h2>
            <div className="w-24 h-1 bg-tea-gold mx-auto"></div>
            <p className="text-gray-500 italic">Have questions about our blends? We'd love to hear from you.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-tea-cream p-8 rounded-2xl space-y-6 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="bg-tea-green text-white p-3 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-tea-green">Email Us</h4>
                    <p className="text-gray-600">hello@manjiatea.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-tea-green text-white p-3 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-tea-green">Call Us</h4>
                    <p className="text-gray-600">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-tea-green text-white p-3 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-tea-green">Visit Us</h4>
                    <p className="text-gray-600">123, Tea Estate Road, Darjeeling, WB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-tea-green uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-tea-gold transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-tea-green uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-tea-gold transition-all"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-tea-green uppercase tracking-wider">Message</label>
                  <textarea 
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-tea-gold transition-all resize-none"
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button className="w-full md:w-auto bg-tea-green text-white px-12 py-4 rounded-xl font-bold flex items-center justify-center space-x-3 hover:bg-tea-gold transition-all duration-300 shadow-xl group">
                    <span>Send Message</span>
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
