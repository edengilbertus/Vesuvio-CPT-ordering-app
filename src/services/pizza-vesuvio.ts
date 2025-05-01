/**
 * Represents a menu item at Pizza Vesuvio.
 */
export interface MenuItem {
  /**
   * The unique identifier or name of the menu item.
   */
  name: string;
  /**
   * A brief description of the menu item.
   */
  description: string;
  /**
   * The price of the menu item.
   */
  price: number;
  /**
   * The category of the menu item (e.g., Pizza, Pasta, Dessert).
   */
  category: string;
}

/**
 * Asynchronously retrieves the menu from Pizza Vesuvio.
 *
 * Simulates fetching data. In a real application, this would involve
 * scraping the website or using an API if available.
 *
 * @returns A promise that resolves to an array of MenuItems.
 */
export async function getMenu(): Promise<MenuItem[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // TODO: Implement actual scraping or API call to https://pizzavesuviocpt.co.za/
  // The following is enhanced mock data based on typical pizzeria menus.
  return [
    // Pizzas
    {
      name: 'Margherita',
      description: 'Tomato base, mozzarella, basil.',
      price: 85.00,
      category: 'Pizza',
    },
    {
      name: 'Pepperoni',
      description: 'Tomato base, mozzarella, pepperoni.',
      price: 105.00,
      category: 'Pizza',
    },
     {
      name: 'Hawaiian',
      description: 'Tomato base, mozzarella, ham, pineapple.',
      price: 100.00,
      category: 'Pizza',
    },
    {
      name: 'Vegetarian',
      description: 'Tomato base, mozzarella, mixed peppers, mushrooms, olives, onion.',
      price: 110.00,
      category: 'Pizza',
    },
     {
      name: 'Quattro Stagioni',
      description: 'Tomato base, mozzarella, ham, mushrooms, artichokes, olives.',
      price: 120.00,
      category: 'Pizza',
    },
     {
      name: 'Vesuvio Special',
      description: 'Tomato base, mozzarella, salami, bacon, mushrooms, garlic, chilli.',
      price: 130.00,
      category: 'Pizza',
    },

    // Pastas (Example Category)
     {
      name: 'Spaghetti Bolognese',
      description: 'Classic meat sauce with spaghetti.',
      price: 95.00,
      category: 'Pasta',
    },
    {
      name: 'Penne Arrabbiata',
      description: 'Spicy tomato sauce with penne pasta.',
      price: 90.00,
      category: 'Pasta',
    },
    {
      name: 'Fettuccine Alfredo',
      description: 'Creamy parmesan sauce with fettuccine.',
      price: 105.00,
      category: 'Pasta',
    },

    // Desserts (Example Category)
    {
      name: 'Tiramisu',
      description: 'Classic Italian coffee-flavored dessert.',
      price: 65.00,
      category: 'Dessert',
    },
     {
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with a gooey center.',
      price: 70.00,
      category: 'Dessert',
    },

    // Drinks (Example Category)
     {
      name: 'Coca-Cola',
      description: '330ml Can',
      price: 20.00,
      category: 'Drinks',
    },
    {
      name: 'Sprite',
      description: '330ml Can',
      price: 20.00,
      category: 'Drinks',
    },
     {
      name: 'Still Water',
      description: '500ml Bottle',
      price: 15.00,
      category: 'Drinks',
    },
    {
      name: 'Sparkling Water',
      description: '500ml Bottle',
      price: 18.00,
      category: 'Drinks',
    }
  ];
}
