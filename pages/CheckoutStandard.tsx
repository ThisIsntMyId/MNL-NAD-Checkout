import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { ProductSidebar } from '../components/ProductSidebar';
import { AccordionStep } from '../components/ui/AccordionStep';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { mockProduct } from '../services/mockData';
import { CheckoutFormData, US_STATES, CheckoutStep } from '../types';
import { CreditCard, Lock } from 'lucide-react';

const CheckoutStandard: React.FC = () => {
  const [activeStep, setActiveStep] = useState<CheckoutStep>('contact');
  const [completedSteps, setCompletedSteps] = useState<Set<CheckoutStep>>(new Set());
  
  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: '', lastName: '', email: '', phone: '',
    addressLine1: '', addressLine2: '', country: 'United States', state: '', zipCode: '', city: '',
    cardNumber: '', expiry: '', cvv: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCompleteStep = (step: CheckoutStep, nextStep?: CheckoutStep) => {
    setCompletedSteps(prev => new Set(prev).add(step));
    if (nextStep) {
      setActiveStep(nextStep);
    }
  };

  const toggleStep = (step: CheckoutStep) => {
    // Only allow opening if previous steps are done or it's already completed
    if (activeStep === step) {
       // clicking active step, do nothing or close? usually keep open
       return;
    }
    // Basic logic: allow going back to any completed step
    if (completedSteps.has(step) || step === 'contact') { // Contact is always accessible if we want to reset
       setActiveStep(step);
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-7 space-y-2">
          
          <h1 className="text-2xl font-bold mb-6 text-gray-900">Secure Checkout</h1>

          {/* SECTION 1: CONTACT */}
          <AccordionStep
            title="Contact Information"
            stepNumber={1}
            isOpen={activeStep === 'contact'}
            isCompleted={completedSteps.has('contact')}
            onToggle={() => toggleStep('contact')}
            summary={formData.email ? `${formData.firstName} ${formData.lastName} (${formData.email})` : undefined}
          >
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="First Name" 
                name="firstName" 
                placeholder="Jane" 
                value={formData.firstName} 
                onChange={handleChange} 
              />
              <Input 
                label="Last Name" 
                name="lastName" 
                placeholder="Doe" 
                value={formData.lastName} 
                onChange={handleChange} 
              />
              <Input 
                label="Email" 
                name="email" 
                type="email" 
                placeholder="jane@example.com" 
                className="col-span-2"
                value={formData.email} 
                onChange={handleChange} 
              />
              <Input 
                label="Phone" 
                name="phone" 
                type="tel" 
                placeholder="(555) 123-4567" 
                className="col-span-2"
                value={formData.phone} 
                onChange={handleChange} 
              />
              
              <div className="col-span-2 mt-4 flex justify-end">
                <button
                  onClick={() => handleCompleteStep('contact', 'shipping')}
                  className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors w-full sm:w-auto"
                >
                  Continue to Shipping
                </button>
              </div>
            </div>
          </AccordionStep>

          {/* SECTION 2: SHIPPING */}
          <AccordionStep
            title="Shipping Address"
            stepNumber={2}
            isOpen={activeStep === 'shipping'}
            isCompleted={completedSteps.has('shipping')}
            onToggle={() => toggleStep('shipping')}
            summary={formData.addressLine1 ? `${formData.addressLine1}, ${formData.city}` : undefined}
          >
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Address Line 1" 
                name="addressLine1" 
                placeholder="123 Wellness Blvd" 
                className="col-span-2"
                value={formData.addressLine1} 
                onChange={handleChange} 
              />
              <Input 
                label="Address Line 2 (Optional)" 
                name="addressLine2" 
                placeholder="Apt 4B" 
                className="col-span-2"
                value={formData.addressLine2} 
                onChange={handleChange} 
              />
              <Input 
                label="City" 
                name="city" 
                placeholder="New York" 
                value={formData.city} 
                onChange={handleChange} 
              />
               <Select 
                label="State" 
                name="state" 
                options={US_STATES.map(s => ({ value: s, label: s }))}
                value={formData.state} 
                onChange={handleChange} 
              />
              <Input 
                label="Zip Code" 
                name="zipCode" 
                placeholder="10001" 
                value={formData.zipCode} 
                onChange={handleChange} 
              />
              <Input 
                label="Country" 
                name="country" 
                value="United States" 
                disabled 
                className="bg-gray-50"
              />

              <div className="col-span-2 mt-4 flex justify-end">
                <button
                  onClick={() => handleCompleteStep('shipping', 'payment')}
                  className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors w-full sm:w-auto"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          </AccordionStep>

          {/* SECTION 3: PAYMENT */}
          <AccordionStep
            title="Payment Method"
            stepNumber={3}
            isOpen={activeStep === 'payment'}
            isCompleted={completedSteps.has('payment')}
            onToggle={() => toggleStep('payment')}
          >
             <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 border border-brand-200 bg-brand-50 rounded-lg text-brand-800 text-sm mb-4">
                  <Lock size={16} />
                  <span>All transactions are secure and encrypted.</span>
                </div>

                <div className="border rounded-md overflow-hidden">
                    <div className="bg-white p-4 border-b flex items-center gap-3">
                         <input type="radio" checked readOnly className="accent-black h-4 w-4" />
                         <span className="font-medium">Credit Card</span>
                         <div className="ml-auto flex gap-1">
                             {/* Icons for cards */}
                             <div className="w-8 h-5 bg-gray-200 rounded text-[10px] flex items-center justify-center text-gray-500">VISA</div>
                             <div className="w-8 h-5 bg-gray-200 rounded text-[10px] flex items-center justify-center text-gray-500">MC</div>
                             <div className="w-8 h-5 bg-gray-200 rounded text-[10px] flex items-center justify-center text-gray-500">AMEX</div>
                         </div>
                    </div>
                    <div className="bg-gray-50 p-4 grid grid-cols-2 gap-4">
                        <Input 
                            label="Card Number" 
                            name="cardNumber" 
                            placeholder="0000 0000 0000 0000" 
                            className="col-span-2 bg-white"
                            icon={<CreditCard size={18} />}
                            value={formData.cardNumber} 
                            onChange={handleChange} 
                        />
                         <Input 
                            label="Expiration (MM/YY)" 
                            name="expiry" 
                            placeholder="MM / YY" 
                            className="bg-white"
                            value={formData.expiry} 
                            onChange={handleChange} 
                        />
                         <Input 
                            label="Security Code" 
                            name="cvv" 
                            placeholder="CVC" 
                            className="bg-white"
                            icon={<Lock size={18} />}
                            value={formData.cvv} 
                            onChange={handleChange} 
                        />
                         <Input 
                            label="Name on Card" 
                            name="cardName" 
                            placeholder="Name on card" 
                            className="col-span-2 bg-white"
                        />
                    </div>
                </div>

                <div className="border rounded-md p-4 flex items-center justify-between text-gray-500 opacity-60 cursor-not-allowed">
                     <div className="flex items-center gap-3">
                        <input type="radio" disabled className="h-4 w-4" />
                        <span>PayPal</span>
                     </div>
                     <span className="text-xs font-bold italic">PayPal</span>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => alert("Order Processed!")}
                    className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-900 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <span>Pay Now</span>
                    <span>•</span>
                    <span>${mockProduct.price.toFixed(2)}</span>
                  </button>
                  <p className="text-center text-xs text-gray-500 mt-3">
                    By clicking Pay Now, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </div>
             </div>
          </AccordionStep>

        </div>

        {/* Right Column: Product Summary */}
        <div className="lg:col-span-5">
          <ProductSidebar product={mockProduct} />
        </div>
        
      </div>
    </Layout>
  );
};

export default CheckoutStandard;