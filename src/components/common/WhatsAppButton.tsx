import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  text?: string;
  className?: string;
  size?: 'default' | 'sm' | 'lg' | 'icon';
  message?: string;
}

export default function WhatsAppButton({
  text = 'Order Now on WhatsApp',
  className = '',
  size = 'default',
  message = 'Hello! I would like to make an inquiry or place an order.'
}: WhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/2349015040279?text=${encodeURIComponent(message)}`;

  return (
    <Button
      className={`bg-green-600 hover:bg-green-700 text-white shadow-lg ${className}`}
      size={size}
      onClick={() => window.open(whatsappUrl, '_blank')}
    >
      <MessageCircle className="mr-2 h-5 w-5" />
      {text}
    </Button>
  );
}
