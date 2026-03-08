import { Card } from "@/components/ui/card";
import { Scissors, Palette, Video, Music, Sparkles, Clock } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Scissors,
      title: "Video Editing",
      description: "Professional editing for all types of content, from commercials to feature films.",
      features: ["Multi-cam editing", "Pacing & timing", "Seamless transitions"],
    },
    {
      icon: Palette,
      title: "Color Grading",
      description: "Cinematic color correction and grading to enhance mood and storytelling.",
      features: ["LUT creation", "Color matching", "Cinematic looks"],
    },
    {
      icon: Video,
      title: "Motion Graphics",
      description: "Eye-catching motion graphics and animated elements for dynamic content.",
      features: ["Title animations", "Lower thirds", "Visual effects"],
    },
    {
      icon: Music,
      title: "Sound Design",
      description: "Professional audio mixing, sound effects, and music synchronization.",
      features: ["Audio mixing", "Sound effects", "Voice-over editing"],
    },
    {
      icon: Sparkles,
      title: "YouTube Editing",
      description: "Specialized editing for YouTube content, vlogs, and social media videos.",
      features: ["Fast turnaround", "Thumbnail creation", "SEO optimization"],
    },
    {
      icon: Clock,
      title: "Rush Delivery",
      description: "Need it fast? I offer expedited editing services for urgent projects.",
      features: ["24-48h delivery", "Priority support", "Flexible revisions"],
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive video editing solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="p-6 bg-gradient-card border-border hover:border-primary transition-all hover:shadow-card group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-sm text-muted-foreground flex items-center">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
