
'use client'; // Mark as client component due to hooks (useState, useEffect, useOrder)

import { useState, useEffect } from 'react';
import { getMenu, type MenuItem } from '@/services/pizza-vesuvio';
import { Header } from '@/components/header';
import { MenuDisplay } from '@/components/menu/menu-display';
import { OrderSummary } from '@/components/order/order-summary';
import { OrderSubmissionDialog } from '@/components/order/order-submission-dialog';
import { useOrder } from '@/hooks/use-order';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator'; // Import Separator

export default function Home() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);

  const { order, addItem, removeItem, updateQuantity } = useOrder();

  useEffect(() => {
    async function fetchMenu() {
      try {
        setIsLoading(true);
        setError(null);
        const menuData = await getMenu();
        // Simulate website data structure (assuming it has category)
        // In a real scenario, scraping logic would be complex.
        // For now, we use the mocked data which already has categories.
        setMenu(menuData);
      } catch (err) {
        console.error('Failed to fetch menu:', err);
        setError('Could not load the menu. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }
    fetchMenu();
  }, []);

  const handleSubmitOrder = () => {
    // Basic validation: Ensure there are items before opening dialog
    if (order.items.length === 0) {
      // Optionally show a toast message here
      console.log("Cannot submit empty order");
      return;
    }
    setIsSubmitDialogOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold mb-6 text-primary">Menu</h1>
            {isLoading && (
              <div className="space-y-4">
                <Skeleton className="h-12 w-1/3 mb-4" />
                 <div className="space-y-6">
                    {[...Array(3)].map((_, index) => (
                      <div key={index}>
                        <Skeleton className="h-8 w-1/4 mb-4" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          <Skeleton className="h-64" />
                          <Skeleton className="h-64" />
                          <Skeleton className="h-64" />
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            )}
            {error && <p className="text-destructive text-center">{error}</p>}
            {!isLoading && !error && (
              <MenuDisplay menu={menu} onAddItem={addItem} />
            )}
          </div>
          <div className="lg:col-span-1">
             <OrderSummary
                order={order}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onSubmitOrder={handleSubmitOrder} // Pass handler
              />
          </div>
        </div>
      </main>
      <OrderSubmissionDialog
         isOpen={isSubmitDialogOpen}
         onClose={() => setIsSubmitDialogOpen(false)}
         order={order}
       />
       <footer className="py-4 text-center text-xs text-muted-foreground border-t mt-8">
          Vesuvio CPT Ordering App - Created for demo purposes. Please verify details with the restaurant.
       </footer>
    </div>
  );
}
