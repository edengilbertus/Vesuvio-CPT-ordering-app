
'use client';

import Image from 'next/image'; // Import next/image
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Separator } from "@/components/ui/separator";
import type { Order } from "@/types/order";
import { Phone, Mail, MapPin } from 'lucide-react';

interface OrderSubmissionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

// Contact info from website footer
const contactNumber = "087 702 1302";
const email = "campsbay@pizzavesuviocpt.co.za"; // Using Camps Bay as example, adjust if needed
const address = "Shop 2, The Promenade Centre, Victoria Rd, Camps Bay, Cape Town, 8040"; // Example address

export function OrderSubmissionDialog({ isOpen, onClose, order }: OrderSubmissionDialogProps) {

  const generateOrderString = () => {
    let orderDetails = "Order Details:\n";
    order.items.forEach(item => {
        orderDetails += `- ${item.quantity}x ${item.name} (R ${(item.price * item.quantity).toFixed(2)})\n`;
    });
    orderDetails += `\nTotal: R ${order.total.toFixed(2)}`;
    return orderDetails;
  };

  const mailtoLink = `mailto:${email}?subject=New Online Order&body=${encodeURIComponent(generateOrderString())}`;
  const telLink = `tel:${contactNumber.replace(/\s/g, '')}`; // Remove spaces for tel link

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Submit Your Order</AlertDialogTitle>
          <AlertDialogDescription>
            Please confirm your order details below. To finalize, please contact Pizza Vesuvio directly using the options provided.
            Your order summary will be pre-filled if you choose email.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="my-4 max-h-60 overflow-y-auto rounded-md border p-4 text-sm"> {/* Increased max-h */}
            <h4 className="font-semibold mb-2">Order Summary:</h4>
             <ul className="space-y-2"> {/* Increased spacing */}
                {order.items.map((item) => (
                    <li key={item.name} className="flex justify-between items-center space-x-2">
                         <div className="flex items-center space-x-2 flex-1 min-w-0">
                             <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-sm"> {/* Smaller image */}
                                <Image
                                    src={item.imageUrl}
                                    alt={item.name}
                                    fill
                                    sizes="32px"
                                    style={{ objectFit: 'cover' }}
                                    className="bg-muted"
                                    data-ai-hint={`${item.category.toLowerCase()} ${item.name.split(' ')[0].toLowerCase()}`}
                                />
                            </div>
                            <span className="truncate">{item.quantity}x {item.name}</span>
                        </div>
                        <span>R {(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                ))}
             </ul>
             <Separator className="my-2" />
             <div className="flex justify-between font-bold">
                <span>Total:</span>
                <span>R {order.total.toFixed(2)}</span>
             </div>
        </div>


        <div className="space-y-3 text-sm">
            <p className="font-semibold">Contact Pizza Vesuvio:</p>
            <a href={telLink} className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4"/>
                <span>Call: {contactNumber}</span>
            </a>
             <a href={mailtoLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="h-4 w-4"/>
                <span>Email: {email}</span>
            </a>
            <div className="flex items-start gap-2 text-muted-foreground">
                 <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0"/>
                 <span>Address: {address}</span>
            </div>
            <p className="text-xs text-muted-foreground italic mt-2">
                Note: This app facilitates order creation. Final submission and payment must be arranged directly with the restaurant.
            </p>
        </div>

        <AlertDialogFooter>
          <AlertDialogAction onClick={onClose}>Close</AlertDialogAction>
          {/* We don't need a 'Confirm' action as submission is manual */}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
