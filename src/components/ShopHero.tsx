import heroImage from "@/assets/hero-plants.jpg";

export const ShopHero = () => {
  return (
    <section className="relative h-64 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-75" />
      
      {/* Content */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-white">
          Shop
        </h1>
      </div>
    </section>
  );
};