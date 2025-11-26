export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  features: string[];
  description: string;
  imageUrl: string;
}

export interface CheckoutFormData {
  // Contact
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Appointment (Optional)
  appointmentDate?: string;
  appointmentTime?: string;

  // Address
  addressLine1: string;
  addressLine2: string;
  country: string;
  state: string;
  zipCode: string;
  city: string;

  // Payment
  cardNumber: string;
  expiry: string;
  cvv: string;
}

export type CheckoutStep = 'contact' | 'appointment' | 'shipping' | 'payment';

export const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", 
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", 
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", 
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", 
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];
