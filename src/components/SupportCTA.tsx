import { Button } from "@/components/ui/button";

const SupportCTA = () => {
  return (
    <section id="support-cta" className="py-16 md:py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Help us support more students.
            </h2>
            <p className="text-primary-foreground/90 text-lg">
              Your donation funds free counselling sessions and campus programs.
            </p>
          </div>
          <div>
            <Button 
              size="lg" 
              variant="secondary"
              className="text-base font-medium px-8"
            >
              Donate Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportCTA;
