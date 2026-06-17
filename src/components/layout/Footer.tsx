import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/30 pt-16 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-4 col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold text-primary">Temitope Home & Kitchen</h3>
            <p className="text-muted-foreground max-w-xs">
              Quality kitchen utensils and household essentials at affordable prices in Lagos.
              Upgrade your home with durable and stylish tools.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-green-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-green-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-green-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-green-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-muted-foreground hover:text-green-600 transition-colors">
                  Shop Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-green-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/order" className="text-muted-foreground hover:text-green-600 transition-colors">
                  How to Order
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-green-600 mt-1" />
                <span className="text-muted-foreground">+234 901 504 0279</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-green-600 mt-1" />
                <span className="text-muted-foreground">temitopeanthony62@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-600 mt-1" />
                <span className="text-muted-foreground">Lagos, Nigeria</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Store Hours</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex justify-between">
                <span>Mon - Fri:</span>
                <span>8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span>9:00 AM - 5:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t text-center text-muted-foreground text-sm">
          <p>&copy; {currentYear} Temitope Home & Kitchen Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
