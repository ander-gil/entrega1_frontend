export interface Service {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  promotion: boolean;
  category: string;
}

export interface ServiceFormData {
  name: string;
  price: number;
  description: string;
  image: string;
  promotion: boolean;
  category: string;
}