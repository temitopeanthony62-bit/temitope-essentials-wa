import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About Temitope Home & Kitchen Store</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Temitope Home & Kitchen Store is your trusted partner for high-quality and affordable household items in Lagos, Nigeria. 
                We specialize in premium kitchen utensils, cookware, and essential home supplies that bring comfort and style to your home.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our focus is on durability, affordability, and customer satisfaction. We believe every family deserves quality tools to make their home life easier and more enjoyable.
              </p>
              <Button className="bg-green-600 hover:bg-green-700 h-12 px-8" asChild>
                <Link to="/shop">Explore Our Collection</Link>
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7330d3b0-e559-4aa7-8a6a-05f1262e6e7f/hero-image-7a8a6713-1781729697427.webp"
                alt="Temitope Store"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-xl hidden lg:block">
                <p className="text-3xl font-bold">5000+</p>
                <p className="text-sm">Happy Families Served</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Defines Us</h2>
            <p className="text-muted-foreground text-lg">
              We are committed to excellence in everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Durability</h3>
              <p className="text-muted-foreground">Products built to last through years of daily use in your home.</p>
            </div>
            
            <div className="text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Affordability</h3>
              <p className="text-muted-foreground">Premium quality household items at prices that won't break the bank.</p>
            </div>
            
            <div className="text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Satisfaction</h3>
              <p className="text-muted-foreground">Our customer support team is always ready to assist you via WhatsApp.</p>
            </div>
            
            <div className="text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Trust</h3>
              <p className="text-muted-foreground">A reputation built on transparency and fast delivery across Nigeria.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl leading-relaxed text-muted-foreground mb-8 italic">
            "Helping families get better home essentials is at the heart of what we do. 
            We started with a simple vision: to make quality kitchen tools accessible 
            to every home in Lagos and beyond."
          </p>
          <p className="text-lg text-muted-foreground">
            Whether you are setting up a new kitchen or upgrading your household tools, 
            Temitope Home & Kitchen Store is here to provide the best solutions. 
            We take pride in our fast delivery and personal connection with our customers.
          </p>
        </div>
      </section>
    </div>
  );
}
