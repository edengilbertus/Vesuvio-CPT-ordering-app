
import type { MenuItem } from '@/services/pizza-vesuvio';

// OrderItem inherits all properties from MenuItem, including imageUrl
export interface OrderItem extends MenuItem {
  quantity: number;
}

export interface Order {
  items: OrderItem[];
  total: number;
}
