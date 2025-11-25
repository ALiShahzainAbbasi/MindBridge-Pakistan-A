import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-student.jpg";

const Hero = () => {
  const scrollToPrograms = () => {
    const element = document.getElementById("what-we-do");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToCTA = () => {
    const element = document.getElementById("support-cta");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                Non-Profit · Student Mental Health
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              No student should struggle in silence.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We provide free, confidential mental health support for university students in Pakistan, 
              so they never have to face anxiety and depression alone.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={scrollToCTA}
                className="text-base font-medium"
              >
                Talk to Someone
              </Button>
              <button 
                onClick={scrollToPrograms}
                className="inline-flex items-center justify-center text-primary hover:text-accent font-medium transition-colors"
              >
                Learn more about our programs
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage}
                alt="Student receiving support"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-6 right-6">
                <span className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground shadow-lg">
                  Free & Confidential
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
