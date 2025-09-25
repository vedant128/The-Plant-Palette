import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-plants.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-75" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <p className="text-accent text-sm md:text-base font-medium mb-4 tracking-wide uppercase">
          Welcome to Urban Jungle Co.
        </p>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Discover the Beauty of{" "}
          <span className="text-accent">Nature</span>{" "}
          at Your Fingertips
        </h1>
        
        <Button variant="hero" size="lg" className="mt-8" onClick={() => window.location.href = '/shop'}>
          Shop Now
        </Button>
      </div>
    </section>
  );
};