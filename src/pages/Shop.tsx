import { useState } from 'react';
import ProductCard, { Product } from '@/components/common/ProductCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const allProducts: Product[] = [
  {
    id: '1',
    name: 'Stainless Cooking Pots Set',
    price: '₦45,000',
    description: 'A set of 5 durable stainless steel pots with glass lids. Perfect for every household.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/stainless-pots-450e8246-1781729697819.webp',
    category: 'Cookware'
  },
  {
    id: '2',
    name: 'Non-stick Frying Pan',
    price: '₦12,500',
    description: 'High-quality non-stick pan with ergonomic handle for easy cooking and cleaning.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/frying-pan-a5eab471-1781729696793.webp',
    category: 'Cookware'
  },
  {
    id: '3',
    name: 'Plastic Food Storage Containers',
    price: '₦8,000',
    description: 'Set of 10 airtight containers in various sizes to keep your food fresh for longer.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/storage-containers-87e6cf03-1781729697531.webp',
    category: 'Storage'
  },
  {
    id: '4',
    name: 'Professional Knife Set',
    price: '₦18,000',
    description: 'Includes chef knife, bread knife, paring knife and more in a beautiful wooden block.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/knife-set-11ac3ad5-1781729697194.webp',
    category: 'Kitchen Utensils'
  },
  {
    id: '5',
    name: 'Plates and Bowls Set',
    price: '₦25,000',
    description: 'Elegant 24-piece ceramic dinnerware set. Ideal for family meals and guest hosting.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/plates-bowls-set-fbd20f21-1781729697837.webp',
    category: 'Home Essentials'
  },
  {
    id: '6',
    name: 'Mop and Bucket Set',
    price: '₦15,000',
    description: 'Easy-wring mop system with durable bucket for efficient and effortless floor cleaning.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/mop-bucket-set-d1f76c49-1781729697294.webp',
    category: 'Cleaning Items'
  },
];

const categories = [
  'All Items',
  'Kitchen Utensils',
  'Cookware',
  'Storage',
  'Cleaning Items',
  'Home Essentials'
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All Items');

  const filteredProducts = activeCategory === 'All Items'
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse our wide selection of quality kitchen utensils and household essentials.
          </p>
        </div>

        <Tabs defaultValue="All Items" onValueChange={setActiveCategory} className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="flex flex-wrap h-auto p-1 bg-secondary/50">
              {categories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="px-6 py-2 text-sm md:text-base data-[state=active]:bg-green-600 data-[state=active]:text-white"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value={activeCategory} className="mt-0">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">No products found in this category yet.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
