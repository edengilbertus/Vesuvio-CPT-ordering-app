import type { MenuItem } from '@/services/pizza-vesuvio';
import { MenuItemCard } from './menu-item-card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Pizza, Soup, CakeSlice, CupSoda } from 'lucide-react'; // Example icons

interface MenuDisplayProps {
  menu: MenuItem[];
  onAddItem: (item: MenuItem) => void;
}

const categoryIcons: { [key: string]: React.ElementType } = {
  Pizza: Pizza,
  Pasta: Soup, // Using Soup as a placeholder for Pasta
  Dessert: CakeSlice,
  Drinks: CupSoda,
  // Add more categories and icons as needed
};

export function MenuDisplay({ menu, onAddItem }: MenuDisplayProps) {
  // Group items by category
  const groupedMenu = menu.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const categories = Object.keys(groupedMenu).sort();

  return (
    <Accordion type="multiple" defaultValue={categories} className="w-full">
      {categories.map((category) => {
        const Icon = categoryIcons[category] || Pizza; // Default to Pizza icon
        return (
          <AccordionItem value={category} key={category}>
            <AccordionTrigger className="text-xl font-semibold hover:no-underline px-2 bg-secondary/50 rounded-t-md">
              <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-primary" />
                {category}
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-4 border border-t-0 rounded-b-md bg-background">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedMenu[category].map((item) => (
                  <MenuItemCard key={item.name} item={item} onAddItem={onAddItem} />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
