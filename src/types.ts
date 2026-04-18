export interface FoodItem {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  pricePerKg: number;
  category: 'Khaman' | 'Dhokla' | 'Snacks' | 'Sweets';
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  image: string;
}

export interface CartItem {
  foodItem: FoodItem;
  quantity: number; // in kg
}

export interface UserProfile {
  name: string;
  address: string;
}
