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
  onSubmitOrder: () => void; // Add onSubmitOrder prop
}

export function OrderSummary({ order, onUpdateQuantity, onRemoveItem, onSubmitOrder }: OrderSummaryProps) {
  return (
    <Card className="sticky top-20 shadow-lg">
      <CardHeader>
        <CardTitle>Your Order</CardTitle>
        <CardDescription>Review items and submit your order.</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px] px-6">
          {order.items.length === 0 ? (
            <p className="text-muted-foreground text-center py-10">Your order is empty.</p>
          ) : (
            <ul className="space-y-4">
              {order.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between space-x-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      R {item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1">
                     <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-muted-foreground hover:text-primary"
                        onClick={() => onUpdateQuantity(item.name, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                       <Minus className="h-4 w-4" />
                     </Button>
                     <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => onUpdateQuantity(item.name, parseInt(e.target.value) || 1)}
                        className="h-8 w-12 text-center px-1"
                        aria-label={`Quantity for ${item.name}`}
                      />
                      <Button
                         variant="ghost"
                         size="icon"
                         className="h-6 w-6 text-muted-foreground hover:text-primary"
                         onClick={() => onUpdateQuantity(item.name, item.quantity + 1)}
                         aria-label="Increase quantity"
                       >
                        <Plus className="h-4 w-4" />
                      </Button>
                  </div>
                   <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:bg-destructive/10"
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
            <Separator className="my-4" />
            <CardFooter className="flex flex-col space-y-4">
                <div className="flex justify-between w-full text-lg font-semibold">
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
