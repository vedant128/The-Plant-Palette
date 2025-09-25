import { Heart, Users, Lightbulb, Award, Smile, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Heart,
    title: "Passionate About Work",
    description: "Passion for work is a enthusiasm and excitement for what you do."
  },
  {
    icon: Users,
    title: "Creative team members",
    description: "A creative team is to design and execute campaigns & encourage"
  },
  {
    icon: Lightbulb,
    title: "Innovation solutions", 
    description: "Using either completely concepts finding new ways of using existing"
  },
  {
    icon: Award,
    title: "Qualitiful products",
    description: "Product quality refers to how well a product satisfies our customer"
  },
  {
    icon: Smile,
    title: "Customer satisfaction",
    description: "Happy customers are delighted because of the customer service"
  },
  {
    icon: Zap,
    title: "Simplicity interface",
    description: "Simplicity is used loosely to refer to the need to minimize a process"
  }
];

export const AboutValues = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our Core Values that Drive Everything We Do
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="bg-gradient-card border-border/50 shadow-soft hover:shadow-medium transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};