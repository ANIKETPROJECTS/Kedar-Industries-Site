import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";

const productsNav = [
  { name: "Power Control Centres", href: "/products/power-control-centres" },
  { name: "Motor Control Centres", href: "/products/motor-control-centres" },
  { name: "APFC / RTPFC Panels", href: "/products/apfc-rtpfc-panels" },
  { name: "Passive Harmonic Filters", href: "/products/passive-harmonic-filter" },
  { name: "MV Capacitor Panels", href: "/products/mv-capacitor-panels" },
  { name: "Soldering & Brazing", href: "/products/soldering-brazing" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-border shadow-sm py-3"
            : "bg-white border-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 z-50">
              <img src="/kedar-logo.jpeg" alt="Kedar Industries Logo" className="h-12 w-auto object-contain rounded-full border-2 border-primary/20" />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl md:text-2xl text-foreground leading-none tracking-tight">
                  Kedar Industries
                </span>
                <span className="text-[10px] md:text-xs text-muted-foreground font-medium uppercase tracking-wider hidden sm:block">
                  ISO 9001:2015 Certified
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="/" className={`text-sm font-semibold transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-foreground'}`}>Home</Link>
              <Link href="/about" className={`text-sm font-semibold transition-colors hover:text-primary ${location === '/about' ? 'text-primary' : 'text-foreground'}`}>About Us</Link>
              
              <div className="relative group">
                <Link href="/products" className={`text-sm font-semibold transition-colors hover:text-primary flex items-center gap-1 ${location.startsWith('/products') ? 'text-primary' : 'text-foreground'}`}>
                  Products
                </Link>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="w-64 bg-white rounded-lg shadow-xl border border-border overflow-hidden">
                    {productsNav.map((product) => (
                      <Link 
                        key={product.href} 
                        href={product.href}
                        className="block px-4 py-3 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors border-b border-border/50 last:border-0"
                      >
                        {product.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/credentials" className={`text-sm font-semibold transition-colors hover:text-primary ${location === '/credentials' ? 'text-primary' : 'text-foreground'}`}>Credentials</Link>
              <Link href="/clients" className={`text-sm font-semibold transition-colors hover:text-primary ${location === '/clients' ? 'text-primary' : 'text-foreground'}`}>Clients</Link>
              <Link href="/contact" className={`text-sm font-semibold transition-colors hover:text-primary ${location === '/contact' ? 'text-primary' : 'text-foreground'}`}>Contact Us</Link>
              
              <Button asChild variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-6">
                <Link href="/contact">Get Quote</Link>
              </Button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden z-50 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div 
          className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out pt-24 px-6 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          } lg:hidden overflow-y-auto pb-20`}
        >
          <div className="flex flex-col gap-6">
            <Link href="/" className="text-2xl font-bold text-foreground">Home</Link>
            <Link href="/about" className="text-2xl font-bold text-foreground">About Us</Link>
            
            <div className="flex flex-col gap-4 border-l-2 border-primary/20 pl-4 py-2 my-2">
              <Link href="/products" className="text-xl font-bold text-foreground mb-2">All Products</Link>
              {productsNav.map((product) => (
                <Link 
                  key={product.href} 
                  href={product.href}
                  className="text-lg text-muted-foreground hover:text-primary"
                >
                  {product.name}
                </Link>
              ))}
            </div>

            <Link href="/credentials" className="text-2xl font-bold text-foreground">Credentials</Link>
            <Link href="/clients" className="text-2xl font-bold text-foreground">Clients</Link>
            <Link href="/contact" className="text-2xl font-bold text-foreground">Contact Us</Link>
            
            <Button asChild className="mt-4 w-full py-6 text-lg font-bold">
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-[88px]">
        {children}
      </main>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 20 }}
            transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-200"
            aria-label="Scroll to top"
            data-testid="button-scroll-top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="bg-[#1a1a2e] text-white pt-20 pb-10 border-t-4 border-primary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link href="/" className="inline-block bg-white p-2 rounded-lg">
                <img src="/kedar-logo.jpeg" alt="Kedar Industries Logo" className="h-16 w-auto object-contain" />
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed">
                Manufacturers of Electrical Panel, Box Capacitor, Capacitor Part Fabrication and Soldering / Brazing Activity. ISO 9001:2015 & ZED Silver Certified.
              </p>
              <div className="flex items-center gap-4 text-primary">
                <span className="font-bold text-xl tracking-wider">ISO 9001:2015</span>
              </div>
            </div>

            <div>
              <h3 className="font-heading font-bold text-xl mb-6 text-white border-b-2 border-primary/30 pb-2 inline-block">Quick Links</h3>
              <ul className="space-y-4">
                <li><Link href="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="/products" className="text-gray-400 hover:text-primary transition-colors">Products</Link></li>
                <li><Link href="/credentials" className="text-gray-400 hover:text-primary transition-colors">Credentials</Link></li>
                <li><Link href="/clients" className="text-gray-400 hover:text-primary transition-colors">Clients</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-primary transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-bold text-xl mb-6 text-white border-b-2 border-[hsl(2,77%,45%)]/30 pb-2 inline-block">Our Products</h3>
              <ul className="space-y-4">
                {productsNav.slice(0, 5).map((product) => (
                  <li key={product.href}>
                    <Link href={product.href} className="text-gray-400 hover:text-[hsl(2,77%,45%)] transition-colors line-clamp-1">
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-bold text-xl mb-6 text-white border-b-2 border-[hsl(133,65%,29%)]/30 pb-2 inline-block">Contact Info</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <MapPin className="text-[hsl(133,65%,29%)] shrink-0 mt-1" size={24} />
                  <span className="text-gray-400 text-sm leading-relaxed">
                    Plot No. M20, Siemens Road, MIDC, Ambad, Nashik, Maharashtra - 422010
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="text-[hsl(133,65%,29%)] shrink-0" size={24} />
                  <div className="flex flex-col">
                    <a href="tel:+919518514576" className="text-gray-400 hover:text-white transition-colors">+91 95185 14576</a>
                    <a href="tel:+919657519210" className="text-gray-400 hover:text-white transition-colors">+91 96575 19210</a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="text-[hsl(133,65%,29%)] shrink-0" size={24} />
                  <div className="flex flex-col">
                    <a href="mailto:info@kedarindustries.net" className="text-gray-400 hover:text-white transition-colors text-sm break-all">info@kedarindustries.net</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Kedar Industries. All rights reserved.</p>
            <p>ISO 9001:2015 | ISO 45001:2018 | ISO 14001:2015 | IATF 16949:2016</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
