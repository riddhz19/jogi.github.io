import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FoodItem, CartItem, UserProfile } from './types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: FoodItem, quantity: number) => void;
  removeFromCart: (foodItemId: string) => void;
  updateQuantity: (foodItemId: string, quantity: number) => void;
  clearCart: () => void;
  user: UserProfile;
  updateUser: (user: UserProfile) => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : { name: '', address: '' };
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(user));
  }, [user]);

  const addToCart = (foodItem: FoodItem, quantity: number) => {
    const finalQty = Math.max(1, quantity);
    setCart(prev => {
      const existing = prev.find(item => item.foodItem.id === foodItem.id);
      if (existing) {
        return prev.map(item => 
          item.foodItem.id === foodItem.id 
            ? { ...item, quantity: item.quantity + finalQty }
            : item
        );
      }
      return [...prev, { foodItem, quantity: finalQty }];
    });
  };

  const removeFromCart = (foodItemId: string) => {
    setCart(prev => prev.filter(item => item.foodItem.id !== foodItemId));
  };

  const updateQuantity = (foodItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(foodItemId);
      return;
    }
    const finalQty = Math.max(1, quantity);
    setCart(prev => 
      prev.map(item => 
        item.foodItem.id === foodItemId 
          ? { ...item, quantity: finalQty } 
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const updateUser = (newUser: UserProfile) => setUser(newUser);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + (item.foodItem.pricePerKg * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, clearCart, 
      user, updateUser, totalItems, totalPrice 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
