import { MessageCircle, Users, Presentation } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: MessageCircle,
    title: "Counselling Sessions",
    description: "One-to-one confidential support with trained mental health professionals who understand student life.",
  },
  {
    icon: Users,
    title: "Peer Support Circles",
    description: "Safe group sharing spaces where students connect with peers facing similar challenges.",
  },
  {
    icon: Presentation,
    title: "Campus Workshops",
    description: "Interactive sessions on stress management, burnout prevention, and building resilience.",
  },
];

const WhatWeDo = () => {
  return (
    <section id="what-we-do" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What We Do
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer comprehensive mental health support tailored specifically for university students in Pakistan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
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

export default WhatWeDo;
