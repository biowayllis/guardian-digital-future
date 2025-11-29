import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Shield, Users, Brain, Code, ArrowRight, Sparkles } from "lucide-react";
import heroHandsImage from "@/assets/hero-hands.jpg";
import communityPeopleBg from "@/assets/community-people-bg.jpg";
import veteransBg from "@/assets/veterans-cybersecurity-bg.jpg";
import studentsBg from "@/assets/students-cybersecurity-bg.jpg";
import careerChangersBg from "@/assets/career-changers-bg.jpg";
import communityTechBg from "@/assets/community-tech-training-bg.jpg";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const heroSlides = [
    {
      image: communityPeopleBg,
      alt: "Diverse community learning technology together",
    },
    {
      image: veteransBg,
      alt: "Veterans training in cybersecurity",
    },
    {
      image: studentsBg,
      alt: "Students learning cybersecurity skills",
    },
    {
      image: careerChangersBg,
      alt: "Career changers in digital forensics training",
    },
    {
      image: communityTechBg,
      alt: "Community members learning AI and technology",
    },
  ];

  // Auto-rotate carousel
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isHovered, heroSlides.length]);

  const features = [
    {
      icon: Shield,
      title: "Veterans",
      description: "Supporting those who served with career transformation",
      gradient: "from-primary/20 to-primary/5",
    },
    {
      icon: Users,
      title: "Students",
      description: "Building the next generation of tech professionals",
      gradient: "from-accent/20 to-accent/5",
    },
    {
      icon: Brain,
      title: "Career Changers",
      description: "Empowering transitions into cybersecurity",
      gradient: "from-primary/20 to-primary/5",
    },
    {
      icon: Code,
      title: "Community Programs",
      description: "Accessible training for underserved communities",
      gradient: "from-accent/20 to-accent/5",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Fullscreen Hero Carousel Section */}
      <section 
        className="relative h-screen flex items-center justify-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Carousel Background Images */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 z-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
          </div>
        ))}

        {/* Centered Content */}
        <div className="container-custom relative z-10 text-center">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 animate-fade-up">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-button font-semibold text-white">
                Empowering Communities Through Technology
              </span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-8xl leading-tight text-white animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Empowering People.{" "}
              <span className="text-primary">Protecting Communities.</span>
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 leading-relaxed max-w-4xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Building a Safer Digital Future through technology training, trauma-informed wellness, and strategic partnerships.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold text-lg group px-8 py-6"
              >
                <a href="#features" className="inline-flex items-center">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-foreground font-button font-semibold text-lg px-8 py-6"
              >
                <a href="/contact">Get Started</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? "w-12 h-3 bg-white"
                  : "w-3 h-3 bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Modern Features Grid */}
      <section id="features" className="section-spacing relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Who We Serve
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Empowering diverse communities with accessible, trauma-informed technology education
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group relative animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative bg-card border border-border hover:border-primary/50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="font-display font-bold text-2xl">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Focus Section - Modern Design */}
      <section className="section-spacing bg-gradient-to-br from-muted/30 to-background relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              Technology as a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Force for Good
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed">
              We combine cutting-edge training in cybersecurity, AI, and digital forensics with
              trauma-informed wellness practices to create holistic, empowering learning experiences.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                <div className="text-4xl font-bold text-primary mb-2">Cybersecurity</div>
                <p className="text-muted-foreground">Comprehensive defense training</p>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                <div className="text-4xl font-bold text-primary mb-2">AI & ML</div>
                <p className="text-muted-foreground">Emerging tech education</p>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                <div className="text-4xl font-bold text-primary mb-2">Forensics</div>
                <p className="text-muted-foreground">Digital investigation skills</p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold text-lg mt-8 group"
            >
              <a href="/offerings" className="inline-flex items-center">
                Explore Our Offerings
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
