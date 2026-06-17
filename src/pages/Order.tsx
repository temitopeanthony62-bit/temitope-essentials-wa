import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageSquare, CreditCard, Truck } from 'lucide-react';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: ShoppingBag,
    title: 'Choose Products',
    description: 'Browse our shop and find the kitchen and home items you love.'
  },
  {
    icon: MessageSquare,
    title: 'Click WhatsApp',
    description: 'Click the "Order on WhatsApp" button on the product page.'
  },
  {
    icon: CreditCard,
    title: 'Confirm & Pay',
    description: 'Send the automated message, confirm your details, and make payment.'
  },
  {
    icon: Truck,
    title: 'Get Delivery',
    description: 'Relax while we deliver your high-quality items to your doorstep.'
  }
];

export default function Order() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">How to Order</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ordering from Temitope Home & Kitchen Store is simple and fast. 
            Follow these 4 easy steps to get your items.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative text-center"
            >
              <div className="h-16 w-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <step.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[70%] w-full h-[2px] bg-green-100 -z-10" />
              )}
            </motion.div>
          ))}
        </div>

        <Card className="bg-secondary/30 border-none">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to start shopping?</h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Our WhatsApp sales team is ready to take your order and provide 
              personalized assistance with your purchase.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WhatsAppButton size="lg" className="h-14 px-10 text-xl font-bold" />
              <Button size="lg" variant="outline" className="h-14 px-10 text-xl font-bold border-green-600 text-green-600 hover:bg-green-50" asChild>
                <Link to="/shop">View All Products</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background p-6 rounded-xl border">
              <h4 className="font-bold mb-3">How long does delivery take?</h4>
              <p className="text-muted-foreground">Delivery within Lagos usually takes 24-48 hours. Outside Lagos takes 3-5 working days.</p>
            </div>
            <div className="bg-background p-6 rounded-xl border">
              <h4 className="font-bold mb-3">Do you offer payment on delivery?</h4>
              <p className="text-muted-foreground">Please chat with our WhatsApp representative to find out current payment options for your location.</p>
            </div>
            <div className="bg-background p-6 rounded-xl border">
              <h4 className="font-bold mb-3">What if my item arrives damaged?</h4>
              <p className="text-muted-foreground">We take pride in our packaging, but if anything arrives damaged, contact us immediately via WhatsApp for a replacement.</p>
            </div>
            <div className="bg-background p-6 rounded-xl border">
              <h4 className="font-bold mb-3">Can I order items not in the shop?</h4>
              <p className="text-muted-foreground">Yes! Send us a picture of what you're looking for on WhatsApp and we'll let you know if we can source it for you.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
