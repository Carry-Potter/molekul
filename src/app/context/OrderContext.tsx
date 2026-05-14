import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}

export interface OrderItem {
  step1?: MenuItem;
  step2?: MenuItem;
  step3?: MenuItem[];
  step4?: MenuItem[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  type: 'custom' | 'premade';
  customOrder?: OrderItem;
}

interface OrderContextType {
  order: OrderItem;
  cart: CartItem[];
  updateOrder: (step: keyof OrderItem, item: MenuItem | MenuItem[]) => void;
  clearOrder: () => void;
  getTotalPrice: () => number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [order, setOrder] = useState<OrderItem>({});
  const [cart, setCart] = useState<CartItem[]>([]);

  const updateOrder = (step: keyof OrderItem, item: MenuItem | MenuItem[]) => {
    setOrder((prev) => ({ ...prev, [step]: item }));
  };

  const clearOrder = () => {
    setOrder({});
  };

  const getTotalPrice = () => {
    let total = 0;
    if (order.step1) total += order.step1.price;
    if (order.step2) total += order.step2.price;
    if (order.step3) total += order.step3.reduce((sum, item) => sum + item.price, 0);
    if (order.step4) total += order.step4.reduce((sum, item) => sum + item.price, 0);
    return total;
  };

  const addToCart = (item: CartItem) => {
    setCart((prev) => [...prev, { ...item, id: `${item.id}-${Date.now()}` }]);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  return (
    <OrderContext.Provider value={{ 
      order, 
      cart,
      updateOrder, 
      clearOrder, 
      getTotalPrice,
      addToCart,
      removeFromCart,
      clearCart,
      getCartTotal
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within OrderProvider');
  }
  return context;
};