"use client";

import { useState, useCallback, useMemo } from 'react';
import type { Order, OrderItem } from '@/types/order';
import type { MenuItem } from '@/services/pizza-vesuvio';

export function useOrder() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const addItem = useCallback((item: MenuItem) => {
    setOrderItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.name === item.name);
      if (existingItem) {
        return prevItems.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  }, []);

  const removeItem = useCallback((itemName: string) => {
    setOrderItems((prevItems) => prevItems.filter((i) => i.name !== itemName));
  }, []);

  const updateQuantity = useCallback((itemName: string, quantity: number) => {
    setOrderItems((prevItems) => {
      if (quantity <= 0) {
        return prevItems.filter((i) => i.name !== itemName);
      }
      return prevItems.map((i) =>
        i.name === itemName ? { ...i, quantity } : i
      );
    });
  }, []);

  const clearOrder = useCallback(() => {
    setOrderItems([]);
  }, []);

  const total = useMemo(() => {
    return orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [orderItems]);

  const order: Order = useMemo(() => ({ items: orderItems, total }), [orderItems, total]);

  return {
    order,
    addItem,
    removeItem,
    updateQuantity,
    clearOrder,
  };
}
