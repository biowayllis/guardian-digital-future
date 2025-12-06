import PartnerCard from "@/components/PartnerCard";
import steveImage from "@/assets/partner-steve-mack.jpg";
import annaImage from "@/assets/partner-anna-garza.jpg";
import placeholderImage from "@/assets/partner-placeholder.jpg";
import kenTappImage from "@/assets/partner-ken-tapp.png";
import jasonBergImage from "@/assets/partner-jason-berg.jpeg";

const Partners = () => {
  const partners = [
    {
      name: "Steve Mack",
      bio: "eDiscovery consultant with extensive experience in global investigations and litigation technology. Steve brings decades of expertise in digital forensics, helping organizations navigate complex legal challenges through innovative technology solutions.",
      imageSrc: steveImage,
      imageAlt: "Steve Mack portrait",
      linkedinUrl: "https://linkedin.com",
    },
    {
      name: "Anna Garza",
      bio: "Anti-trafficking advocate and national training expert with strong federal partnerships. Anna has dedicated her career to fighting human trafficking through education, policy advocacy, and community empowerment, bringing critical social impact expertise to our mission.",
      imageSrc: annaImage,
      imageAlt: "Anna Garza portrait",
      linkedinUrl: "https://linkedin.com",
    },
    {
      name: "Ken Tapp",
      bio: "Aerospace growth leader, technology-driven Chairman, and strategic Company Secretary advancing innovation, resilience, and business performance. Experienced in guiding organizations toward scalable growth, operational excellence, and long-term impact across multiple sectors.",
      imageSrc: kenTappImage,
      imageAlt: "Ken Tapp portrait",
      linkedinUrl: "https://linkedin.com",
    },
    {
      name: "Jason Berg",
      bio: "National-security and defense executive with expertise in advancing strategic initiatives, government partnerships, and mission-critical capabilities across armory, aerospace, technology, and public-safety domains.",
      imageSrc: jasonBergImage,
      imageAlt: "Jason Berg portrait",
      linkedinUrl: "https://www.linkedin.com/in/jasontberg/",
    },
    {
      name: "Education Partner",
      bio: "Committed to accessible education and skills development for underserved communities. Our education partners provide curriculum expertise, mentorship programs, and pathways to certification and career advancement.",
      imageSrc: placeholderImage,
      imageAlt: "Partner portrait",
      linkedinUrl: "https://linkedin.com",
    },
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="section-spacing bg-gradient-to-br from-background to-muted">
        <div className="container-custom text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            Our Partners
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Meet the dedicated professionals who bring expertise, compassion, and commitment to
            Guardian Tech Alliance
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {partners.map((partner, index) => (
              <div
                key={partner.name}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <PartnerCard
                  name={partner.name}
                  bio={partner.bio}
                  imageSrc={partner.imageSrc}
                  imageAlt={partner.imageAlt}
                  linkedinUrl={partner.linkedinUrl}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">
            Our Collaborative Approach
          </h2>
          <div className="space-y-6">
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="font-display font-bold text-2xl mb-3">Expertise Meets Compassion</h3>
              <p className="text-foreground/90 leading-relaxed">
                Our partners bring decades of combined experience in technology, legal services,
                social impact, and mental health. This multidisciplinary approach ensures our
                programs are technically rigorous, legally sound, and trauma-informed.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="font-display font-bold text-2xl mb-3">Community-Centered Mission</h3>
              <p className="text-foreground/90 leading-relaxed">
                Every partner shares our commitment to serving underserved communities, veterans,
                students, and career changers. We work together to remove barriers and create
                pathways to success in technology careers.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="font-display font-bold text-2xl mb-3">Holistic Development</h3>
              <p className="text-foreground/90 leading-relaxed">
                By integrating technical training with mental health support, career development,
                and community wellness, we create comprehensive programs that address the whole
                person—not just their technical skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">
            Interested in Partnering With Us?
          </h2>
          <p className="text-lg text-foreground/90 mb-8">
            We're always looking for passionate professionals and organizations who share our
            mission of empowering communities through technology and trauma-informed care.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold rounded-lg transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
};

export default Partners;
