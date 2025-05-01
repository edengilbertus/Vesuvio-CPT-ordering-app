
import Image from 'next/image';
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
    <Card className="flex flex-col justify-between h-full shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
       <div className="relative w-full h-40">
         <Image
           src={item.imageUrl}
           alt={item.name}
           fill
           sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" // Example sizes, adjust as needed
           style={{ objectFit: 'cover' }}
           className="bg-muted"
           data-ai-hint={`${item.category.toLowerCase()} ${item.name.split(' ')[0].toLowerCase()}`} // Simple hint based on category and name
         />
       </div>
      <CardHeader>
        <CardTitle>{item.name}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-2"> {/* Reduced top padding */}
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
