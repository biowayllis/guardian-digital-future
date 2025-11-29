import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Shield, Users, Brain, Code } from "lucide-react";
import heroHandsImage from "@/assets/hero-hands.jpg";

const Index = () => {
  const features = [
    {
      icon: Shield,
      title: "Veterans",
      description: "Supporting those who served with career transformation",
    },
    {
      icon: Users,
      title: "Students",
      description: "Building the next generation of tech professionals",
    },
    {
      icon: Brain,
      title: "Career Changers",
      description: "Empowering transitions into cybersecurity",
    },
    {
      icon: Code,
      title: "Community Programs",
      description: "Accessible training for underserved communities",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Empowering People. Protecting Communities. Building a Safer Digital Future."
        description="Equipping communities through technology—training veterans, students, and career changers in cybersecurity, AI, and digital forensics while integrating trauma-informed wellness and strategic partnerships to build safer, resilient digital futures."
        ctaText="Learn More"
        ctaLink="#features"
        imageSrc={heroHandsImage}
        imageAlt="Hands clasped in solidarity"
      />

      {/* Features Section */}
      <section id="features" className="section-spacing bg-muted/30">
        <div className="container-custom">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">
            Who We Serve
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="text-center space-y-4 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-xl">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Focus Section */}
      <section className="section-spacing">
        <div className="container-custom text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">
            Technology as a Force for Good
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            We combine cutting-edge training in cybersecurity, AI, and digital forensics with
            trauma-informed wellness practices to create holistic, empowering learning experiences.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold"
          >
            <a href="/offerings">Explore Our Offerings</a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
