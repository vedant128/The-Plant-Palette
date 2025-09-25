import aboutImage from "@/assets/about-us.jpg";

export const AboutStory = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <img 
              src={aboutImage} 
              alt="Our plant workspace"
              className="w-full h-96 object-cover rounded-lg shadow-medium"
            />
          </div>
          
          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              We strive to provide our customers with the highest quality
            </h2>
            
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Urban Jungle Co. was founded in 1960 by a group of plant enthusiasts who recognized the positive impact that plants can have on our lives. Whether it's purifying the air, reducing stress, or simply adding a touch of beauty to your environment, plants are more than just decoration—they're a lifestyle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};