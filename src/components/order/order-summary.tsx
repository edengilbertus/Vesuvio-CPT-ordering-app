
import Image from 'next/image'; // Import next/image
import type { Order } from '@/types/order';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Trash2, Minus, Plus } from 'lucide-react';

interface OrderSummaryProps {
  order: Order;
  onUpdateQuantity: (itemName: string, quantity: number) => void;
  onRemoveItem: (itemName: string) => void;
  onSubmitOrder: () => void;
}

export function OrderSummary({ order, onUpdateQuantity, onRemoveItem, onSubmitOrder }: OrderSummaryProps) {
  return (
    <Card className="sticky top-20 shadow-lg">
      <CardHeader>
        <CardTitle>Your Order</CardTitle>
        <CardDescription>Review items and submit your order.</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px] px-4 md:px-6"> {/* Adjusted padding */}
          {order.items.length === 0 ? (
            <p className="text-muted-foreground text-center py-10">Your order is empty.</p>
          ) : (
            <ul className="space-y-4">
              {order.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between space-x-2 py-2 border-b border-border last:border-b-0">
                  <div className="flex items-center space-x-2 flex-1 min-w-0">
                     <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-sm">
                        <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            sizes="40px"
                            style={{ objectFit: 'cover' }}
                            className="bg-muted"
                            data-ai-hint={`${item.category.toLowerCase()} ${item.name.split(' ')[0].toLowerCase()}`}
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        R {item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                     <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-muted-foreground hover:text-primary"
                        onClick={() => onUpdateQuantity(item.name, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                       <Minus className="h-3 w-3" /> {/* Slightly smaller icon */}
                     </Button>
                     <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => onUpdateQuantity(item.name, parseInt(e.target.value) || 1)}
                        className="h-7 w-10 text-center px-1 text-sm" // Smaller input
                        aria-label={`Quantity for ${item.name}`}
                      />
                      <Button
                         variant="ghost"
                         size="icon"
                         className="h-6 w-6 text-muted-foreground hover:text-primary"
                         onClick={() => onUpdateQuantity(item.name, item.quantity + 1)}
                         aria-label="Increase quantity"
                       >
                        <Plus className="h-3 w-3" /> {/* Slightly smaller icon */}
                      </Button>
                  </div>
                   <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:bg-destructive/10" // Slightly smaller button
                      onClick={() => onRemoveItem(item.name)}
                      aria-label={`Remove ${item.name}`}
                    >
                    <Trash2 className="h-4 w-4" />
                   </Button>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>
      </CardContent>
      {order.items.length > 0 && (
          <>
            <Separator className="my-2" /> {/* Reduced margin */}
            <CardFooter className="flex flex-col space-y-3 px-4 md:px-6 py-4"> {/* Adjusted padding */}
                <div className="flex justify-between w-full text-base font-semibold"> {/* Slightly smaller text */}
                    <span>Total:</span>
                    <span>R {order.total.toFixed(2)}</span>
                </div>
                 <Button
                    className="w-full"
                    onClick={onSubmitOrder}
                    disabled={order.items.length === 0}
                  >
                   Submit Order
                 </Button>
            </CardFooter>
          </>
       )}
    </Card>
  );
}
