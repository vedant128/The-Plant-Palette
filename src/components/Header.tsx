import { useState } from "react";
import { ShoppingCart, Leaf, Facebook, Instagram, Youtube, Twitter, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Example cart data
  const cartItems = [
    {
      id: 1,
      name: "Desert Bloom",
      price: 70.0,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop"
    },
    {
      id: 2,
      name: "Zen Bamboo Grove",
      price: 90.0,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1463320726281-696a485928c7?w=400&h=400&fit=crop"
    }
  ];
  return (
    <>
  <header className="bg-transparent backdrop-blur-sm absolute top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Hamburger for mobile */}
            <div className="flex items-center space-x-3 text-white">
              {/* Hamburger for mobile - left side */}
              <button
                className="md:hidden flex flex-col justify-center items-center w-10 h-10 mr-2 focus:outline-none text-white"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <span className=" bg-white block w-5 h-0.5 bg-foreground mb-1 rounded transition-all text-white" />
                <span className=" bg-white block w-5 h-0.5 bg-foreground mb-1 rounded transition-all text-white" />
                <span className=" bg-white block w-5 h-0.5 bg-foreground rounded transition-all text-white" />
              </button>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground text-white">The Plant Palette</span>
            </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-foreground hover:text-primary transition-colors font-small text-white">
              Home
            </a>
            <a href="/shop" className="text-foreground hover:text-primary transition-colors font-small text-white">
              Shop
            </a>
            <a href="/about" className="text-foreground hover:text-primary transition-colors font-small text-white">
              About
            </a>
            <a href="/contact" className="text-foreground hover:text-primary transition-colors font-small text-white">
              Contact
            </a>
          </nav>

          {/* Right section */}
          <div className="flex items-center space-x-4">
            {/* Social Icons */}
            <div className="hidden lg:flex items-center space-x-2 ">
              <Button variant="ghost" size="icon" className="w-8 h-8  text-muted-foreground hover:text-primary">
                <Facebook className="w-4 h-4 text-white" />
              </Button>
              <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-primary">
                <Instagram className="w-4 h-4 text-white" />
              </Button>
              <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-primary">
                <Youtube className="w-4 h-4 text-white" />
              </Button>
              <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-primary">
                <Twitter className="w-4 h-4 text-white" />
              </Button>
            </div>

            {/* Cart */}
            <Button variant="ghost" size="icon" className="relative" onClick={() => setCartOpen(true)}>
              <ShoppingCart className="w-5 h-5 text-white" />
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </Button>
          </div>
        </div>
        </div>
      </header>
      {/* Mobile menu drawer */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${menuOpen ? "" : "pointer-events-none"}`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenuOpen(false)}
        />
        {/* Drawer */}
        <aside
          className={`absolute top-0 left-0  w-64 bg-white/30 backdrop-blur-md shadow-lg border-l border-white/20 border-border rounded-xl transform transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <span className="text-xl font-bold text-foreground text-white ">Menu</span>
            <button
              className="p-2 rounded hover:bg-muted "
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X className="w-6 h-6 text-foreground text-white " />
            </button>
          </div>
          <nav className="flex flex-col px-6 py-4 space-y-4  shadow-lg border-l border-white/20 border-border rounded-xl">
            <a href="/" className="text-white text-foreground hover:text-primary font-medium" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="/shop" className=" text-white text-foreground hover:text-primary font-medium" onClick={() => setMenuOpen(false)}>
              Shop
            </a>
            <a href="/about" className="text-white  text-foreground hover:text-primary font-medium" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="/contact" className="text-white  text-foreground hover:text-primary font-medium" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>
        </aside>
      </div>
      {/* Cart Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${cartOpen ? "" : "pointer-events-none"}`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${cartOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setCartOpen(false)}
        />
        {/* Drawer */}
        <aside
          className={`absolute top-0 right-0 w-full sm:w-96 bg-white/30 backdrop-blur-md shadow-lg border-l border-white/20 border-border rounded-xl transform transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <span className="text-lg font-semibold text-foreground text-white">Shopping Cart</span>
            <button
              className="p-2 rounded hover:bg-muted text-white"
              aria-label="Close cart"
              onClick={() => setCartOpen(false)}
            >
              <X className="w-6 h-6 text-foreground text-white" />
            </button>
          </div>
          <hr className="border-muted" />
          {/* Cart Items */}
          <div className="px-6 py-4 ">
            {cartItems.length === 0 ? (
              <div className="text-center text-muted-foreground py-8 text-white">Your cart is empty.</div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex items-center mb-6">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover mr-3 border" />
                  <div className="flex-1 flex items-center">
                    <span className="font-medium text-foreground mr-2 text-white">{item.name}</span>
                  </div>
                  <button className="ml-2 p-1" aria-label="Remove item">
                    <X className="w-4 h-4 text-muted-foreground text-white" />
                  </button>
                </div>
              ))
            )}
          </div>
          {/* Subtotal */}
          <div className="px-6 pb-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-muted-foreground text-white">Subtotal:</span>
              <span className="font-semibold text-foreground text-white">
                ${cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}
              </span>
            </div>
            <div className="flex flex-col space-y-3">
              <button className="w-full py-2 rounded bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition">View cart</button>
              <button className="w-full py-2 rounded bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition">Checkout</button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};