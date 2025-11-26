import React from 'react';
import { ShieldCheck, Star, Truck, Zap, Activity, Clock } from 'lucide-react';
import { Product } from '../types';

interface ProductSidebarProps {
  product: Product;
}

export const ProductSidebar: React.FC<ProductSidebarProps> = ({ product }) => {
  return (
    <div className="sticky top-8 space-y-6">
      
      {/* Testimonial / Social Proof */}
      <div className="text-center space-y-2 mb-6">
        <div className="flex justify-center gap-1 text-yellow-400">
          {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
        </div>
        <p className="text-sm text-gray-600 font-medium">Trusted by 100,000+ Patients</p>
      </div>

      {/* Main Product Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-brand-500 p-4 text-white">
          <h2 className="font-bold text-lg">Your Plan</h2>
          <p className="text-brand-100 text-sm">Monthly Supply • Cancel Anytime</p>
        </div>

        <div className="p-6">
          <div className="flex gap-4 mb-6">
            <div className="w-24 h-24 shrink-0 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 relative">
               <img 
                 src="https://picsum.photos/id/24/200/200" 
                 alt="NAD+ Vial" 
                 className="w-full h-full object-cover mix-blend-multiply" 
               />
               <div className="absolute inset-0 bg-brand-500/10"></div>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg leading-tight">{product.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{product.subtitle}</p>
              <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-brand-50 text-brand-700 border border-brand-200">
                <Zap size={12} className="mr-1" />
                High Potency Formula
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <h4 className="text-xs font-bold uppercase text-gray-500 tracking-wider">What's Included:</h4>
            <ul className="space-y-2.5">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <ShieldCheck className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                  <span className="leading-tight">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>${product.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span className="text-brand-600 font-medium">FREE</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 pt-2">
              <span>Total</span>
              <span>${product.price.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Benefits Box */}
        <div className="bg-brand-50 p-4 border-t border-brand-100">
          <div className="flex items-center gap-3 mb-2">
             <div className="bg-white p-1.5 rounded-full shadow-sm text-brand-600">
               <Activity size={16} />
             </div>
             <p className="text-sm font-semibold text-brand-800">Why NAD+?</p>
          </div>
          <p className="text-xs text-brand-700 leading-relaxed">
            NAD+ levels decline with age. Supplementing helps support cellular repair, energy production, and cognitive function for a revitalized feeling.
          </p>
        </div>
      </div>

      {/* Guarantee Badge */}
      <div className="flex items-center justify-center gap-3 p-4 bg-white rounded-lg border border-gray-200 shadow-sm text-center">
        <ShieldCheck className="text-gray-900 w-6 h-6" />
        <div className="text-left">
          <p className="text-sm font-bold text-gray-900">Money-Back Guarantee</p>
          <p className="text-xs text-gray-500">If you're not satisfied, we'll refund you.</p>
        </div>
      </div>
      
    </div>
  );
};