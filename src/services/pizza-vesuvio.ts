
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
  /**
   * The URL of an image representing the menu item.
   */
  imageUrl: string;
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
      imageUrl: 'https://i.imgur.com/ROM4V8Z.jpeg',
    },
    {
      name: 'Pepperoni',
      description: 'Tomato base, mozzarella, pepperoni.',
      price: 105.00,
      category: 'Pizza',
      imageUrl: 'https://i.imgur.com/SiLMNon.jpeg',
    },
     {
      name: 'Hawaiian',
      description: 'Tomato base, mozzarella, ham, pineapple.',
      price: 100.00,
      category: 'Pizza',
      imageUrl: 'https://i.imgur.com/sERmtx1.jpeg', // Updated URL
    },
    {
      name: 'Vegetarian',
      description: 'Tomato base, mozzarella, mixed peppers, mushrooms, olives, onion.',
      price: 110.00,
      category: 'Pizza',
      imageUrl: 'https://i.imgur.com/UQ80wKP.jpeg',
    },
     {
      name: 'Quattro Stagioni',
      description: 'Tomato base, mozzarella, ham, mushrooms, artichokes, olives.',
      price: 120.00,
      category: 'Pizza',
      imageUrl: 'https://i.imgur.com/uv6zgYd.jpeg',
    },
     {
      name: 'Vesuvio Special',
      description: 'Tomato base, mozzarella, salami, bacon, mushrooms, garlic, chilli.',
      price: 130.00,
      category: 'Pizza',
      imageUrl: 'https://i.imgur.com/p14UbV7.jpeg',
    },

    // Pastas (Example Category)
     {
      name: 'Spaghetti Bolognese',
      description: 'Classic meat sauce with spaghetti.',
      price: 95.00,
      category: 'Pasta',
      imageUrl: 'https://i.imgur.com/ZGXL5tX.jpeg',
    },
    {
      name: 'Penne Arrabbiata',
      description: 'Spicy tomato sauce with penne pasta.',
      price: 90.00,
      category: 'Pasta',
      imageUrl: 'https://i.imgur.com/Wt77N3Q.jpeg',
    },
    {
      name: 'Fettuccine Alfredo',
      description: 'Creamy parmesan sauce with fettuccine.',
      price: 105.00,
      category: 'Pasta',
      imageUrl: 'https://i.imgur.com/7yRUCbw.jpeg',
    },

    // Desserts (Example Category)
    {
      name: 'Tiramisu',
      description: 'Classic Italian coffee-flavored dessert.',
      price: 65.00,
      category: 'Dessert',
      imageUrl: 'https://image.pollinations.ai/prompt/slice%20of%20tiramisu%20on%20a%20plate',
    },
     {
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with a gooey center.',
      price: 70.00,
      category: 'Dessert',
      imageUrl: 'https://image.pollinations.ai/prompt/chocolate%20lava%20cake',
    },

    // Drinks (Example Category)
     {
      name: 'Coca-Cola',
      description: '330ml Can',
      price: 20.00,
      category: 'Drinks',
      imageUrl: 'https://image.pollinations.ai/prompt/coca%20cola%20can%20on%20ice',
    },
    {
      name: 'Sprite',
      description: '330ml Can',
      price: 20.00,
      category: 'Drinks',
      imageUrl: 'https://image.pollinations.ai/prompt/sprite%20can', // Updated image URL
    },
     {
      name: 'Still Water',
      description: '500ml Bottle',
      price: 15.00,
      category: 'Drinks',
      imageUrl: 'https://i.imgur.com/OSNNB92.jpeg',
    },
    {
      name: 'Sparkling Water',
      description: '500ml Bottle',
      price: 18.00,
      category: 'Drinks',
      imageUrl: 'https://i.imgur.com/vBz8nAK.jpeg',
    }
  ];
}





