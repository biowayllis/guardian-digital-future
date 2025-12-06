import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, GraduationCap, Shield, Loader2 } from "lucide-react";

const ZEFFY_EMBED_URL = "https://www.zeffy.com/en-US/embed/donation-form/defenders-are-made-not-born";

const Donate = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  const impactAreas = [
    {
      icon: GraduationCap,
      title: "Student Scholarships",
      description: "Fund training programs for underserved students entering cybersecurity careers",
    },
    {
      icon: Shield,
      title: "Veteran Support",
      description: "Provide transition assistance and certification costs for military veterans",
    },
    {
      icon: Heart,
      title: "Mental Health Services",
      description: "Support trauma-informed care and wellness programs for all participants",
    },
    {
      icon: Users,
      title: "Community Outreach",
      description: "Expand access to technology training in underserved communities",
    },
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="section-spacing bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            Support Our Mission
          </h1>
          <p className="text-xl text-muted-foreground mb-10 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Your donation empowers individuals to build safer digital futures through technology
            training, trauma-informed care, and community support.
          </p>
        </div>
      </section>

      {/* Zeffy Donation Form Embed */}
      <section className="section-spacing bg-muted/20">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-8">
            Make Your Donation
          </h2>
          <div className="bg-card rounded-2xl shadow-xl overflow-hidden border border-border/50 p-4 sm:p-6 md:p-8 relative">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-card z-10">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
              </div>
            )}
            <iframe
              title="Donation form powered by Zeffy"
              src={ZEFFY_EMBED_URL}
              className="w-full border-none rounded-xl min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px]"
              allow="payment"
              onLoad={() => setIsLoading(false)}
            />
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">
            Your Impact
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {impactAreas.map((area, index) => (
              <Card
                key={area.title}
                className="overflow-hidden transition-all duration-300 hover:shadow-xl animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <area.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3">{area.title}</h3>
                  <p className="text-foreground/80 leading-relaxed">{area.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-10">
            Why Your Support Matters
          </h2>
          <div className="space-y-6">
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="font-display font-bold text-2xl mb-3 text-primary">
                Breaking Barriers
              </h3>
              <p className="text-foreground/90 leading-relaxed">
                Many talented individuals face financial barriers to entering the cybersecurity
                field. Your donation helps cover tuition, certification costs, equipment, and
                support services that make training accessible to everyone.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="font-display font-bold text-2xl mb-3 text-primary">
                Holistic Support
              </h3>
              <p className="text-foreground/90 leading-relaxed">
                We don't just teach technology—we provide mental health support, career counseling,
                and community connections. Your contribution funds the comprehensive services that
                help students thrive both professionally and personally.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="font-display font-bold text-2xl mb-3 text-primary">
                Building Safer Communities
              </h3>
              <p className="text-foreground/90 leading-relaxed">
                Every graduate becomes a guardian of digital safety in their community. By investing
                in our students, you're helping build a more secure digital future for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Levels */}
      <section className="section-spacing">
        <div className="container-custom max-w-6xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-primary mb-3">
            How Your Gift Helps
          </h2>
          <p className="text-muted-foreground mb-10">
            Every contribution strengthens the shield protecting our communities.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border/50 hover:shadow-lg transition-all duration-300">
              <span className="text-xs font-button font-semibold text-primary uppercase tracking-wider">
                Starter Impact
              </span>
              <p className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">$100</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Funds online safety training for one youth or family.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border/50 hover:shadow-lg transition-all duration-300">
              <span className="text-xs font-button font-semibold text-primary uppercase tracking-wider">
                Learning Tools
              </span>
              <p className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">$150</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Provides cybersecurity course materials and labs.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border/50 hover:shadow-lg transition-all duration-300">
              <span className="text-xs font-button font-semibold text-primary uppercase tracking-wider">
                Resilience Support
              </span>
              <p className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">$350</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Supports trauma-informed counseling & mentorship.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border/50 hover:shadow-lg transition-all duration-300">
              <span className="text-xs font-button font-semibold text-primary uppercase tracking-wider">
                Scholarship
              </span>
              <p className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">$1,000+</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Funds certification + workforce placement pathways.
              </p>
            </div>
          </div>
          <p className="text-center text-muted-foreground mt-10 text-sm">
            All donations are tax-deductible. Custom amounts are welcome and deeply appreciated.
          </p>
        </div>
      </section>


      {/* Final CTA */}
      <section className="section-spacing bg-gradient-to-br from-primary to-accent text-primary-foreground">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Every contribution, no matter the size, helps us empower more people to build safer,
            more secure digital futures.
          </p>
          <p className="text-sm opacity-75 mt-6">
            Questions about donating? <a href="/contact" className="underline hover:no-underline">Contact us</a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Donate;
