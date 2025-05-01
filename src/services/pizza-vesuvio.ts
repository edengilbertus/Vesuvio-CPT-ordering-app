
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
      imageUrl: 'https://i.imgur.com/0Fo1ays.jpeg',
    },
    {
      name: 'Pepperoni',
      description: 'Tomato base, mozzarella, pepperoni.',
      price: 105.00,
      category: 'Pizza',
      imageUrl: 'https://picsum.photos/seed/pepperoni/300/200',
    },
     {
      name: 'Hawaiian',
      description: 'Tomato base, mozzarella, ham, pineapple.',
      price: 100.00,
      category: 'Pizza',
      imageUrl: 'https://picsum.photos/seed/hawaiian/300/200',
    },
    {
      name: 'Vegetarian',
      description: 'Tomato base, mozzarella, mixed peppers, mushrooms, olives, onion.',
      price: 110.00,
      category: 'Pizza',
      imageUrl: 'https://picsum.photos/seed/vegetarian/300/200',
    },
     {
      name: 'Quattro Stagioni',
      description: 'Tomato base, mozzarella, ham, mushrooms, artichokes, olives.',
      price: 120.00,
      category: 'Pizza',
      imageUrl: 'https://res.cloudinary.com/dvqmbznpg/image/upload/v1718378691/samples/food/olives-pizza.jpg',
    },
     {
      name: 'Vesuvio Special',
      description: 'Tomato base, mozzarella, salami, bacon, mushrooms, garlic, chilli.',
      price: 130.00,
      category: 'Pizza',
      imageUrl: 'https://i.pinimg.com/originals/c1/03/41/c10341e0cb265f1db86b48459942c056.jpg',
    },

    // Pastas (Example Category)
     {
      name: 'Spaghetti Bolognese',
      description: 'Classic meat sauce with spaghetti.',
      price: 95.00,
      category: 'Pasta',
      imageUrl: 'https://i.pinimg.com/564x/64/59/6b/64596bb47fa084f588c7ef0a1359e798.jpg',
    },
    {
      name: 'Penne Arrabbiata',
      description: 'Spicy tomato sauce with penne pasta.',
      price: 90.00,
      category: 'Pasta',
      imageUrl: 'https://picsum.photos/seed/arrabbiata/300/200',
    },
    {
      name: 'Fettuccine Alfredo',
      description: 'Creamy parmesan sauce with fettuccine.',
      price: 105.00,
      category: 'Pasta',
      imageUrl: 'https://picsum.photos/seed/alfredo/300/200',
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
      imageUrl: 'https://images.unsplash.com/photo-1606210094729-5c9d51c54e11?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      name: 'Sparkling Water',
      description: '500ml Bottle',
      price: 18.00,
      category: 'Drinks',
      imageUrl: 'https://images.unsplash.com/photo-1571623498272-2578ca581978?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    }
  ];
}


