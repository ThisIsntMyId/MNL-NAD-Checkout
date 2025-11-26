import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { ProductSidebar } from '../components/ProductSidebar';
import { AccordionStep } from '../components/ui/AccordionStep';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { mockProduct, getNextTwoWeeks, availableTimes } from '../services/mockData';
import { CheckoutFormData, US_STATES, CheckoutStep } from '../types';
import { CreditCard, Lock, Calendar, Clock, ChevronRight } from 'lucide-react';

const CheckoutAppointment: React.FC = () => {
  const [activeStep, setActiveStep] = useState<CheckoutStep>('contact');
  const [completedSteps, setCompletedSteps] = useState<Set<CheckoutStep>>(new Set());
  
  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: '', lastName: '', email: '', phone: '',
    addressLine1: '', addressLine2: '', country: 'United States', state: '', zipCode: '', city: '',
    cardNumber: '', expiry: '', cvv: '',
    appointmentDate: '', appointmentTime: ''
  });

  const dates = getNextTwoWeeks();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateSelect = (fullDate: string) => {
    setFormData(prev => ({ ...prev, appointmentDate: fullDate }));
  };

  const handleTimeSelect = (time: string) => {
    setFormData(prev => ({ ...prev, appointmentTime: time }));
  };

  const handleCompleteStep = (step: CheckoutStep, nextStep?: CheckoutStep) => {
    setCompletedSteps(prev => new Set(prev).add(step));
    if (nextStep) {
      setActiveStep(nextStep);
    }
  };

  const toggleStep = (step: CheckoutStep) => {
    if (activeStep === step) return;
    if (completedSteps.has(step) || step === 'contact') {
       setActiveStep(step);
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-7 space-y-2">
           <div className="mb-6">
               <h1 className="text-2xl font-bold text-gray-900">Book & Checkout</h1>
               <p className="text-gray-500 text-sm">Schedule your consultation and secure your medication.</p>
           </div>
          

          {/* SECTION 1: CONTACT */}
          <AccordionStep
            title="Contact Information"
            stepNumber={1}
            isOpen={activeStep === 'contact'}
            isCompleted={completedSteps.has('contact')}
            onToggle={() => toggleStep('contact')}
            summary={formData.email ? `${formData.firstName} ${formData.lastName}` : undefined}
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
                  onClick={() => handleCompleteStep('contact', 'appointment')}
                  className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors w-full sm:w-auto flex items-center gap-2"
                >
                  Next Step <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </AccordionStep>

          {/* SECTION 2: APPOINTMENT (New Section) */}
          <AccordionStep
            title="Telehealth Consultation"
            stepNumber={2}
            isOpen={activeStep === 'appointment'}
            isCompleted={completedSteps.has('appointment')}
            onToggle={() => toggleStep('appointment')}
            summary={formData.appointmentDate ? `${formData.appointmentDate} @ ${formData.appointmentTime}` : undefined}
          >
             <div className="space-y-6">
                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100 flex items-start gap-3">
                   <Calendar className="text-brand-600 mt-0.5 shrink-0" size={20} />
                   <div>
                      <h4 className="font-semibold text-brand-900 text-sm">Select a Date & Time</h4>
                      <p className="text-xs text-brand-700 mt-1">
                        A licensed physician will review your history and prescribe your medication during this short video call.
                      </p>
                   </div>
                </div>

                {/* Date Scroller */}
                <div>
                   <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 block ml-1">Select Date</label>
                   <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                      {dates.map((d) => {
                         const isSelected = formData.appointmentDate === d.fullDate;
                         return (
                            <button
                              key={d.fullDate}
                              onClick={() => handleDateSelect(d.fullDate)}
                              className={`
                                flex-shrink-0 w-16 h-20 rounded-lg border flex flex-col items-center justify-center transition-all
                                ${isSelected 
                                    ? 'bg-black text-white border-black shadow-md transform scale-105' 
                                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:bg-gray-50'
                                }
                              `}
                            >
                               <span className="text-xs font-medium uppercase">{d.dayName}</span>
                               <span className="text-xl font-bold">{d.dayNumber}</span>
                            </button>
                         )
                      })}
                   </div>
                </div>

                {/* Time Grid - Only show if date selected */}
                <div className={`transition-opacity duration-300 ${formData.appointmentDate ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                   <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 block ml-1">Select Time (EST)</label>
                   <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {availableTimes.map((time) => {
                         const isSelected = formData.appointmentTime === time;
                         return (
                           <button
                             key={time}
                             onClick={() => handleTimeSelect(time)}
                             className={`
                                py-2 px-3 rounded-md text-sm font-medium border transition-all flex items-center justify-center gap-1
                                ${isSelected
                                   ? 'bg-brand-500 text-white border-brand-500 shadow-sm'
                                   : 'bg-white text-gray-700 border-gray-200 hover:border-brand-300 hover:text-brand-700'
                                }
                             `}
                           >
                             <Clock size={14} />
                             {time}
                           </button>
                         )
                      })}
                   </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    disabled={!formData.appointmentDate || !formData.appointmentTime}
                    onClick={() => handleCompleteStep('appointment', 'shipping')}
                    className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                  >
                    Confirm Time
                  </button>
                </div>
             </div>
          </AccordionStep>

          {/* SECTION 3: SHIPPING */}
          <AccordionStep
            title="Shipping Address"
            stepNumber={3}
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

          {/* SECTION 4: PAYMENT */}
          <AccordionStep
            title="Payment Method"
            stepNumber={4}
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
                             <div className="w-8 h-5 bg-gray-200 rounded text-[10px] flex items-center justify-center text-gray-500">VISA</div>
                             <div className="w-8 h-5 bg-gray-200 rounded text-[10px] flex items-center justify-center text-gray-500">MC</div>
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
                    </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => alert("Appointment Booked & Order Processed!")}
                    className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-900 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book & Pay</span>
                    <span>•</span>
                    <span>${mockProduct.price.toFixed(2)}</span>
                  </button>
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

export default CheckoutAppointment;