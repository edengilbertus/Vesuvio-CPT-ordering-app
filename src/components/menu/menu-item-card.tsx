import type { MenuItem } from '@/services/pizza-vesuvio';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  onAddItem: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onAddItem }: MenuItemCardProps) {
  return (
    <Card className="flex flex-col justify-between h-full shadow-md hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <CardTitle>{item.name}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-lg font-semibold text-primary">
          R {item.price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter>
        <Button onClick={() => onAddItem(item)} className="w-full bg-accent hover:bg-accent/90">
          <PlusCircle className="mr-2 h-4 w-4" /> Add to Order
        </Button>
      </CardFooter>
    </Card>
  );
}
