import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = `https://wa.me/2349015040279?text=Hello, I am interested in ordering the ${product.name} (Price: ${product.price})`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden h-full flex flex-col group border-none shadow-sm hover:shadow-md transition-shadow">
        <div className="aspect-square overflow-hidden relative">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-2 right-2">
            <span className="bg-background/90 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider backdrop-blur-sm">
              {product.category}
            </span>
          </div>
        </div>
        <CardHeader className="p-4 pb-0">
          <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
          <p className="text-green-700 font-bold text-lg mt-1">{product.price}</p>
        </CardHeader>
        <CardContent className="p-4 pt-2 flex-grow">
          <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            onClick={() => window.open(whatsappUrl, '_blank')}
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Order on WhatsApp
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
