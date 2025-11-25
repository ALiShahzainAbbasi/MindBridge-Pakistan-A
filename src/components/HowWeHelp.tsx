import { Phone, UserCheck, Heart } from "lucide-react";

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "Reach Out",
    description: "Contact us through our helpline, website, or campus representative. It's completely anonymous and free.",
  },
  {
    icon: UserCheck,
    number: "02",
    title: "Get Matched",
    description: "We'll connect you with the right support—a counsellor, peer group, or workshop based on your needs.",
  },
  {
    icon: Heart,
    number: "03",
    title: "Ongoing Support",
    description: "Receive continuous care through regular sessions, check-ins, and access to our support community.",
  },
];

const HowWeHelp = () => {
  return (
    <section id="how-we-help" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How We Help Students
          </h2>
          <p className="text-lg text-muted-foreground">
            Getting support is simple and straightforward. Here's how it works.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 relative">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-1/2" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowWeHelp;
