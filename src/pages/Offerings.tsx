import ServiceCard from "@/components/ServiceCard";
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

  return (
    <div>
      {/* Header Section */}
      <section className="section-spacing bg-gradient-to-br from-background to-muted">
        <div className="container-custom text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            Our Offerings
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Comprehensive training programs designed to equip you with in-demand skills for the
            digital age
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  imageSrc={service.imageSrc}
                  imageAlt={service.imageAlt}
                  features={service.features}
                  ctaText="Learn More"
                  ctaLink="/contact"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-foreground/90 mb-8">
            Whether you're looking to start a new career, enhance your skills, or transform your
            life through technology, Guardian Tech Alliance is here to support you every step of the
            way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold rounded-lg transition-colors"
            >
              Contact Us
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center px-8 py-4 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-button font-semibold rounded-lg transition-colors"
            >
              Learn About Our Mission
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offerings;
