import { Link } from "react-router-dom";
import { Heart, Users, Lightbulb, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import steveImage from "@/assets/partner-steve-mack-real.jpg";
import annaImage from "@/assets/partner-anna-garza.jpg";
import kenTappImage from "@/assets/partner-ken-tapp.png";
import jasonBergImage from "@/assets/partner-jason-berg.jpeg";

const Partners = () => {
  const partners = [
    {
      name: "Steve Mack",
      title: "Director",
      bio: "eDiscovery consultant with extensive experience in global investigations and litigation technology. Steve brings decades of expertise in digital forensics, helping organizations navigate complex legal challenges through innovative technology solutions.",
      imageSrc: steveImage,
      imageAlt: "Steve Mack portrait",
      gradient: "from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)]",
    },
    {
      name: "Anna Garza",
      bio: "Anti-trafficking advocate and national training expert with strong federal partnerships. Anna has dedicated her career to fighting human trafficking through education, policy advocacy, and community empowerment, bringing critical social impact expertise to our mission.",
      imageSrc: annaImage,
      imageAlt: "Anna Garza portrait",
      gradient: "from-[hsl(340,65%,47%)] to-[hsl(350,70%,40%)]",
    },
    {
      name: "Ken Tapp",
      bio: "Aerospace growth leader, technology-driven Chairman, and strategic Company Secretary advancing innovation, resilience, and business performance. Experienced in guiding organizations toward scalable growth, operational excellence, and long-term impact across multiple sectors.",
      imageSrc: kenTappImage,
      imageAlt: "Ken Tapp portrait",
      gradient: "from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)]",
    },
    {
      name: "Jason Berg",
      bio: "National-security and defense executive with expertise in advancing strategic initiatives, government partnerships, and mission-critical capabilities across armory, aerospace, technology, and public-safety domains.",
      imageSrc: jasonBergImage,
      imageAlt: "Jason Berg portrait",
      gradient: "from-[hsl(270,60%,35%)] to-[hsl(280,55%,28%)]",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Expertise Meets Compassion",
      description: "Our partners bring decades of combined experience in technology, legal services, social impact, and mental health. This multidisciplinary approach ensures our programs are technically rigorous, legally sound, and trauma-informed.",
      gradient: "from-[hsl(340,65%,47%)] to-[hsl(350,70%,40%)]",
    },
    {
      icon: Users,
      title: "Community-Centered Mission",
      description: "Every partner shares our commitment to serving underserved communities, veterans, students, and career changers. We work together to remove barriers and create pathways to success in technology careers.",
      gradient: "from-[hsl(38,80%,50%)] to-[hsl(28,85%,45%)]",
    },
    {
      icon: Lightbulb,
      title: "Holistic Development",
      description: "By integrating technical training with mental health support, career development, and community wellness, we create comprehensive programs that address the whole person—not just their technical skills.",
      gradient: "from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)]",
    },
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="relative section-spacing overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="container-custom text-center relative z-10">
          <span className="inline-block text-sm font-button font-semibold text-accent uppercase tracking-widest mb-4 animate-fade-up">Our Team</span>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-7xl mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[hsl(340,65%,55%)]">
              Partners
            </span>
          </h1>
          <p className="text-xl text-background/70 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Meet the dedicated professionals who bring expertise, compassion, and commitment to
            Guardian Tech Alliance
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {partners.map((partner, index) => (
              <div
                key={partner.name}
                className={`group relative rounded-3xl overflow-hidden bg-gradient-to-br ${partner.gradient} p-8 min-h-[400px] flex flex-col justify-end animate-fade-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
                
                {/* Image */}
                <div className="absolute top-6 right-6 w-24 h-24 rounded-2xl overflow-hidden border-2 border-white/20 group-hover:scale-105 transition-transform duration-300">
                  <img 
                    src={partner.imageSrc} 
                    alt={partner.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="relative z-10">
                  <h3 className="font-display font-bold text-2xl md:text-3xl mb-1 text-white">{partner.name}</h3>
                  {partner.title && (
                    <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">{partner.title}</p>
                  )}
                  <p className="text-white/80 leading-relaxed">{partner.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">How We Work</span>
            <h2 className="font-display font-bold text-3xl md:text-5xl">
              Our Collaborative Approach
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div 
                  key={value.title}
                  className={`group relative rounded-3xl overflow-hidden bg-gradient-to-br ${value.gradient} p-8 min-h-[320px] flex flex-col animate-fade-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3 text-white">{value.title}</h3>
                  <p className="text-white/80 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-br from-[hsl(203,78%,25%)] to-[hsl(210,80%,15%)]">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <span className="inline-block text-sm font-button font-semibold text-accent uppercase tracking-widest mb-4">Join Us</span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 text-white">
            Interested in Partnering With Us?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            We're always looking for passionate professionals and organizations who share our
            mission of empowering communities through technology and trauma-informed care.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-button font-semibold group">
            <Link to="/contact" className="inline-flex items-center">
              Get In Touch
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Partners;