import { Link } from "react-router-dom";
import { Shield, Brain, Code, ArrowRight, CheckCircle, BookOpen, Lock, Cpu, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import studentsCodingImage from "@/assets/students-coding.jpg";
import cpuFiguresImage from "@/assets/cpu-figures.jpg";
import r2d2Image from "@/assets/r2d2-ai.jpg";

const Offerings = () => {
  const services = [
    {
      title: "Cybersecurity Training & Workforce Development",
      description:
        "Comprehensive programs designed to build foundational and advanced cybersecurity skills. From network defense to ethical hacking, we prepare students for industry certifications and real-world challenges.",
      imageSrc: studentsCodingImage,
      imageAlt: "Students learning cybersecurity",
      icon: Shield,
      gradient: "from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)]",
      features: [
        "Cybersecurity Foundations & Hands-On Labs",
        "Network Defense & Ethical Hacking",
        "Cyber Threat Intelligence & Risk Management",
        "Certification Pathways: CompTIA Security+, CISSP, CEH",
        "Real-World Incident Response Training",
        "Career Development & Job Placement Support",
      ],
    },
    {
      title: "Digital Forensics & eDiscovery Education",
      description:
        "Specialized training in collecting, preserving, and analyzing digital evidence. Learn the critical skills needed for investigations, legal proceedings, and corporate compliance.",
      imageSrc: cpuFiguresImage,
      imageAlt: "Digital forensics concept",
      icon: Code,
      gradient: "from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)]",
      features: [
        "Mobile & Computer Forensics Techniques",
        "Evidence Preservation & Chain of Custody",
        "eDiscovery Data Processing & Analysis",
        "Legal Expert Witness Training",
        "Forensic Tool Proficiency (EnCase, FTK, Autopsy)",
        "Courtroom Testimony Preparation",
      ],
    },
    {
      title: "AI & Emerging Technologies",
      description:
        "Explore the future of technology with our AI and machine learning programs. Learn to build intelligent systems while understanding the ethical implications of emerging tech.",
      imageSrc: r2d2Image,
      imageAlt: "AI and robotics",
      icon: Brain,
      gradient: "from-[hsl(270,60%,35%)] to-[hsl(280,55%,28%)]",
      features: [
        "AI Fundamentals & Machine Learning Concepts",
        "Ethical AI Development & Privacy Considerations",
        "Automation & Intelligent Systems Design",
        "Real-World AI Integration Projects",
        "Natural Language Processing & Computer Vision",
        "Emerging Tech Trends & Innovation",
      ],
    },
  ];

  const preventionModel = [
    {
      icon: BookOpen,
      title: "Prevention Through Awareness",
      subtitle: "🛡 Prevention Through Awareness",
      gradient: "from-[hsl(340,65%,47%)] to-[hsl(350,70%,40%)]",
      items: [
        "Education programs for youth",
        "Parent protection briefings",
        "Digital risk literacy training",
      ],
    },
    {
      icon: Lock,
      title: "Protection Through Cybersecurity",
      subtitle: "🔐 Protection Through Cybersecurity",
      gradient: "from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)]",
      items: [
        "Digital hygiene frameworks",
        "Personal cyber defense guidance",
        "Online risk mitigation strategies",
        "Safe technology usage standards",
      ],
    },
    {
      icon: Cpu,
      title: "AI & Emerging Technology Education",
      subtitle: "🤖 AI & Emerging Technology Education",
      gradient: "from-[hsl(270,60%,35%)] to-[hsl(280,55%,28%)]",
      items: [
        "Teaching how AI is used in grooming & exploitation",
        "Identifying manipulation patterns",
        "Understanding digital footprints",
        "Emerging tech risk awareness",
      ],
    },
    {
      icon: Users,
      title: "Empowerment Through Training",
      subtitle: "🎓 Empowerment Through Training",
      gradient: "from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)]",
      items: [
        "Community workshops",
        "Youth digital defense programs",
        "School assemblies (awareness focused)",
        "Faith-based organization partnerships",
      ],
    },
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="relative section-spacing overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="container-custom text-center relative z-10">
          <span className="inline-block text-sm font-button font-semibold text-accent uppercase tracking-widest mb-4 animate-fade-up">Programs</span>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-7xl mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[hsl(38,80%,55%)]">
              Offerings
            </span>
          </h1>
          <p className="text-xl text-background/70 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Comprehensive training programs designed to equip you with in-demand skills for the
            digital age
          </p>
        </div>
      </section>

      {/* Services - Large Feature Cards */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="space-y-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const isReversed = index % 2 === 1;
              
              return (
                <div
                  key={service.title}
                  className={`grid lg:grid-cols-2 gap-8 items-center animate-fade-up ${isReversed ? 'lg:grid-flow-dense' : ''}`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Image */}
                  <div className={`relative rounded-3xl overflow-hidden ${isReversed ? 'lg:col-start-2' : ''}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} mix-blend-multiply opacity-40`} />
                    <img 
                      src={service.imageSrc} 
                      alt={service.imageAlt}
                      className="w-full h-[400px] object-cover"
                    />
                    <div className="absolute top-6 left-6 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`space-y-6 ${isReversed ? 'lg:col-start-1' : ''}`}>
                    <h2 className="font-display font-bold text-2xl md:text-4xl">{service.title}</h2>
                    <p className="text-lg text-foreground/80 leading-relaxed">{service.description}</p>
                    
                    <div className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground/80">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button asChild className={`bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white font-button font-semibold group`}>
                      <Link to="/contact" className="inline-flex items-center">
                        Learn More
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GTA Prevention & Protection Model */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">Our Framework</span>
            <h1 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl mb-6">
              THE GTA PREVENTION & PROTECTION MODEL
            </h1>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              A comprehensive approach to protecting communities from cyber threats through awareness, cybersecurity education, and empowerment
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {preventionModel.map((model, index) => {
              const IconComponent = model.icon;
              return (
                <div
                  key={model.title}
                  className={`group relative rounded-3xl overflow-hidden bg-gradient-to-br ${model.gradient} p-8 min-h-[320px] flex flex-col justify-end animate-fade-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
                  <div className="absolute top-6 right-6 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-display font-bold text-3xl mb-6 text-white leading-tight">
                      {model.subtitle}
                    </h3>
                    <ul className="space-y-4 text-white/90">
                      {model.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-white/80 flex-shrink-0 mt-0.5 mr-3" />
                          <span className="text-lg">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-br from-[hsl(38,80%,50%)] to-[hsl(28,85%,45%)]">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <span className="inline-block text-sm font-button font-semibold text-white/80 uppercase tracking-widest mb-4">Get Started</span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Whether you're looking to start a new career, enhance your skills, or transform your
            life through technology, Guardian Tech Alliance is here to support you every step of the
            way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-foreground hover:bg-white/90 font-button font-semibold">
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 font-button font-semibold">
              <Link to="/about">Learn About Our Mission</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offerings;