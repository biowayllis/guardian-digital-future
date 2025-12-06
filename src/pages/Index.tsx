import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Users, Brain, Code, ArrowRight, Sun } from "lucide-react";
import communityLearningBg from "@/assets/hero-community-learning.jpg";
import veteransTrainingBg from "@/assets/hero-veterans-training.jpg";
import studentsCodingBg from "@/assets/hero-students-coding.jpg";
import careerChangersBg from "@/assets/hero-career-changers.jpg";
import communityTechBg from "@/assets/hero-community-tech.jpg";
const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const heroSlides = [{
    image: communityLearningBg,
    alt: "Diverse community learning technology together"
  }, {
    image: veteransTrainingBg,
    alt: "Veterans training in cybersecurity"
  }, {
    image: studentsCodingBg,
    alt: "Students learning cybersecurity skills"
  }, {
    image: careerChangersBg,
    alt: "Career changers in digital forensics training"
  }, {
    image: communityTechBg,
    alt: "Community members learning AI and technology"
  }];

  // Auto-rotate carousel
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isHovered, heroSlides.length]);
  return <div className="overflow-hidden">
      {/* Fullscreen Hero Carousel Section */}
      <section className="relative h-screen flex items-center justify-center" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        {/* Carousel Background Images */}
        {heroSlides.map((slide, index) => <div key={index} className={`absolute inset-0 z-0 transition-opacity duration-1000 overflow-hidden ${index === currentSlide ? "opacity-100" : "opacity-0"}`}>
            <img src={slide.image} alt={slide.alt} className={`w-full h-full object-cover ${index === currentSlide ? index % 2 === 0 ? "animate-ken-burns" : "animate-ken-burns-alt" : ""}`} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/55" />
            <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0,0,0,0.3) 100%)' }} />
          </div>)}

        {/* Centered Content */}
        <div className="container-custom relative z-10 text-center">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 animate-fade-up">
              <Sun className="text-white w-[20px] h-[20px]" />
              <span className="text-sm font-button font-semibold text-white">
                Empowering Communities Through Technology
              </span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-8xl leading-tight text-white animate-fade-up" style={{
            animationDelay: "0.1s"
          }}>
              Empowering People.{" "}
              <span className="text-[#2bccb1]/85">Protecting Communities.</span>
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 leading-relaxed max-w-4xl mx-auto animate-fade-up" style={{
            animationDelay: "0.2s"
          }}>
              Building a Safer Digital Future through technology training, trauma-informed wellness, and strategic partnerships.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{
            animationDelay: "0.3s"
          }}>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold text-lg group px-8 py-6">
                <a href="#features" className="inline-flex items-center text-black bg-[#bab050]/85">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-foreground font-button font-semibold text-lg px-8 py-6">
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {heroSlides.map((_, index) => <button key={index} onClick={() => setCurrentSlide(index)} className={`transition-all duration-300 rounded-full ${index === currentSlide ? "w-12 h-3 bg-white" : "w-3 h-3 bg-white/50 hover:bg-white/75"}`} aria-label={`Go to slide ${index + 1}`} />)}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Who We Serve - Asymmetric Bento Grid */}
      <section id="features" className="section-spacing relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">Our Mission</span>
            <h2 className="font-display font-bold text-4xl md:text-6xl mb-6">
              Who We Serve
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Empowering diverse communities with accessible, trauma-informed technology education
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Large Feature Card - Veterans - Deep Navy */}
            <div className="group lg:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)] p-8 md:p-12 min-h-[300px] md:min-h-[400px] flex flex-col justify-end animate-fade-up">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDF6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
              <Shield className="w-16 h-16 text-white/80 mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">Veterans</h3>
              <p className="text-white/80 text-lg md:text-xl max-w-md">
                Supporting those who served with meaningful career transformation into cybersecurity and tech leadership roles.
              </p>
            </div>

            {/* Students Card - Warm Amber/Gold */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(38,80%,50%)] to-[hsl(28,85%,45%)] p-6 md:p-8 min-h-[200px] flex flex-col justify-end transition-all duration-300 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-2 text-white">Students</h3>
              <p className="text-white/80">Building the next generation of tech professionals</p>
            </div>

            {/* Career Changers Card - Teal/Emerald */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)] p-6 md:p-8 min-h-[200px] flex flex-col justify-end transition-all duration-300 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-2 text-white">Career Changers</h3>
              <p className="text-white/80">Empowering transitions into cybersecurity</p>
            </div>

            {/* Community Programs - Wide Card - Deep Purple */}
            <div className="group lg:col-span-3 relative rounded-3xl overflow-hidden bg-gradient-to-r from-[hsl(270,60%,35%)] via-[hsl(280,55%,40%)] to-[hsl(290,50%,35%)] p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 transition-all duration-300 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%)]" />
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Code className="w-8 h-8 text-white" />
              </div>
              <div className="text-center md:text-left relative z-10">
                <h3 className="font-display font-bold text-2xl md:text-3xl mb-2 text-white">Community Programs</h3>
                <p className="text-white/80 text-lg">Accessible training for underserved communities—bringing digital skills to those who need them most.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Focus Section - Split Design */}
      <section className="section-spacing relative overflow-hidden bg-foreground text-background">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <span className="inline-block text-sm font-button font-semibold text-accent uppercase tracking-widest">What We Teach</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
                Technology as a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                  Force for Good
                </span>
              </h2>
              <p className="text-xl text-background/70 leading-relaxed">
                We combine cutting-edge training in cybersecurity, AI, and digital forensics with trauma-informed wellness practices to create holistic, empowering learning experiences.
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-button font-semibold text-lg group">
                <Link to="/offerings" className="inline-flex items-center">
                  Explore Our Offerings
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {/* Right - Stacked Cards */}
            <div className="space-y-4">
              {/* Cybersecurity - Deep Blue */}
              <div className="group bg-gradient-to-r from-[hsl(203,78%,25%)]/20 to-[hsl(210,80%,18%)]/10 backdrop-blur-sm border border-[hsl(203,78%,45%)]/30 rounded-2xl p-6 hover:border-[hsl(203,78%,45%)]/60 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[hsl(203,78%,35%)] to-[hsl(210,80%,25%)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-background">Cybersecurity</h3>
                    <p className="text-background/60">Comprehensive defense training</p>
                  </div>
                </div>
              </div>

              {/* AI & ML - Vibrant Purple */}
              <div className="group bg-gradient-to-r from-[hsl(270,60%,40%)]/20 to-[hsl(280,55%,35%)]/10 backdrop-blur-sm border border-[hsl(270,60%,50%)]/30 rounded-2xl p-6 hover:border-[hsl(270,60%,50%)]/60 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[hsl(270,60%,45%)] to-[hsl(280,55%,35%)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-background">AI & ML</h3>
                    <p className="text-background/60">Emerging tech education</p>
                  </div>
                </div>
              </div>

              {/* Forensics - Teal/Emerald */}
              <div className="group bg-gradient-to-r from-[hsl(168,70%,35%)]/20 to-[hsl(175,65%,28%)]/10 backdrop-blur-sm border border-[hsl(168,70%,45%)]/30 rounded-2xl p-6 hover:border-[hsl(168,70%,45%)]/60 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Code className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-background">Forensics</h3>
                    <p className="text-background/60">Digital investigation skills</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default Index;