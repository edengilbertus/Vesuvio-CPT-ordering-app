import type { MenuItem } from '@/services/pizza-vesuvio';

export interface OrderItem extends MenuItem {
  quantity: number;
}

export interface Order {
  items: OrderItem[];
  total: number;
}
