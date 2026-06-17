import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Home, Info, ShoppingBag, Phone, HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

const navLinks = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Shop', href: '/shop', icon: ShoppingBag },
  { name: 'About Us', href: '/about', icon: Info },
  { name: 'Order Now', href: '/order', icon: HelpCircle },
  { name: 'Contact', href: '/contact', icon: Phone },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? 'bg-background/80 shadow-md backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight text-primary md:text-2xl">
            Temitope <span className="text-green-600">Home & Kitchen</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center space-x-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                location.pathname === link.href ? 'text-green-600' : 'text-muted-foreground'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button className="bg-green-600 hover:bg-green-700" asChild>
            <Link to="/shop">Shop Now</Link>
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="flex items-center md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="text-left">Navigation Menu</SheetTitle>
              <nav className="mt-8 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`flex items-center space-x-4 px-2 py-3 text-lg font-medium transition-colors hover:bg-muted rounded-md ${
                      location.pathname === link.href ? 'text-green-600' : 'text-foreground'
                    }`}
                  >
                    <link.icon className="h-5 w-5" />
                    <span>{link.name}</span>
                  </Link>
                ))}
                <div className="pt-4">
                  <Button className="w-full bg-green-600 hover:bg-green-700" asChild>
                    <Link to="/shop">Shop Now on WhatsApp</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
