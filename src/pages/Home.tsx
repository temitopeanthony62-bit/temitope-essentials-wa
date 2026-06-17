import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { CheckCircle, Truck, ShieldCheck, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard, { Product } from '@/components/common/ProductCard';
import WhatsAppButton from '@/components/common/WhatsAppButton';

const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Stainless Cooking Pots',
    price: '₦45,000',
    description: 'Durable, high-quality stainless steel pots for all your cooking needs.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/stainless-pots-450e8246-1781729697819.webp',
    category: 'Kitchen Utensils'
  },
  {
    id: '2',
    name: 'Non-stick Frying Pan',
    price: '₦12,500',
    description: 'Cook with less oil and enjoy easy cleanup with our premium non-stick pan.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/frying-pan-a5eab471-1781729696793.webp',
    category: 'Cookware'
  },
  {
    id: '3',
    name: 'Professional Knife Set',
    price: '₦18,000',
    description: 'Sharp, ergonomic knives for precision cutting in the kitchen.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/knife-set-11ac3ad5-1781729697194.webp',
    category: 'Kitchen Utensils'
  },
  {
    id: '4',
    name: 'Mop and Bucket Set',
    price: '₦15,000',
    description: 'Make cleaning a breeze with our durable and efficient mop set.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/mop-bucket-set-d1f76c49-1781729697294.webp',
    category: 'Home Essentials'
  }
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/hero-image-7a8a6713-1781729697427.webp"
            alt="Kitchen and household products"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Quality Kitchen Utensils & Household Essentials at Affordable Prices in Lagos
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Upgrade your home with durable, stylish, and affordable kitchen tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <WhatsAppButton size="lg" className="h-14 px-8 text-lg" />
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg text-white border-white hover:bg-white/10" asChild>
                <Link to="/shop">Browse Store</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg">
              We provide the best household items to help families in Lagos create better homes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-secondary/30 flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
              <p className="text-muted-foreground">
                We only source durable and high-quality items that stand the test of time.
              </p>
            </div>
            
            <div className="p-8 rounded-xl bg-secondary/30 flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Truck className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Get your items delivered quickly to your doorstep anywhere in Lagos and across Nigeria.
              </p>
            </div>
            
            <div className="p-8 rounded-xl bg-secondary/30 flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Star className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Customer Trust</h3>
              <p className="text-muted-foreground">
                Join thousands of happy families who trust us for their home and kitchen needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Essentials</h2>
              <p className="text-muted-foreground text-lg">Our most popular items this week.</p>
            </div>
            <Button variant="link" className="text-green-600 text-lg group" asChild>
              <Link to="/shop">
                View All Products <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-green-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-white/10 rounded-full" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to upgrade your kitchen?</h2>
              <p className="text-xl text-green-50 mb-10">
                Chat with us on WhatsApp to place your order or ask any questions about our products.
              </p>
              <WhatsAppButton text="Order Now on WhatsApp" size="lg" className="bg-white text-green-700 hover:bg-gray-100 h-14 px-10 text-xl font-bold" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
