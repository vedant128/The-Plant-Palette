import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import testimonialAvatar from "@/assets/testimonial-avatar.jpg";

export const AboutTestimonial = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-card border-border/50 shadow-soft">
          <CardContent className="p-8 text-center">
            <Quote className="w-8 h-8 text-accent mx-auto mb-6" />
            
            <blockquote className="text-xl sm:text-2xl font-medium text-foreground mb-8 italic leading-relaxed">
              "We love what we do & create partnerships with our clients to ensure their digital transformation is positioned for long-term success."
            </blockquote>
            
            <div className="flex items-center justify-center gap-4">
              <img 
                src={testimonialAvatar} 
                alt="Karen Lynn"
                className="w-16 h-16 rounded-full object-cover shadow-soft"
              />
              <div className="text-left">
                <h4 className="font-semibold text-foreground">Karen Lynn</h4>
                <p className="text-sm text-muted-foreground">CEO & Co-founder @ Company</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};