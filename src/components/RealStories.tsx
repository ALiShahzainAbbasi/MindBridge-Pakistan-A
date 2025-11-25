import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "I was drowning in exam stress and anxiety. MindBridge gave me a safe space to talk and helped me develop coping strategies that actually work.",
    student: "Computer Science student, 3rd year",
  },
  {
    quote: "The peer support circles showed me I wasn't alone. Hearing others share similar struggles made me feel understood for the first time.",
    student: "Business Administration student, 2nd year",
  },
  {
    quote: "I never thought I'd ask for help, but the counselling sessions changed my perspective completely. I learned it's okay to not be okay.",
    student: "Engineering student, 4th year",
  },
];

const RealStories = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Real Stories from Students
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border bg-card">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <p className="text-sm text-muted-foreground font-medium">
                  — {testimonial.student}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealStories;
