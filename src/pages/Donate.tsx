import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, GraduationCap, Shield } from "lucide-react";

const Donate = () => {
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
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-bold text-xl px-12 py-7 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Heart className="mr-2 w-6 h-6" />
            Donate Now
          </Button>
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
        <div className="container-custom max-w-5xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-10">
            Donation Levels
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-primary transition-all">
              <h3 className="font-display font-bold text-2xl mb-3">Guardian</h3>
              <p className="text-3xl font-bold text-primary mb-4">$50</p>
              <p className="text-foreground/80">
                Provides study materials and resources for one student
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-primary scale-105">
              <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-button font-semibold mb-3">
                Most Popular
              </div>
              <h3 className="font-display font-bold text-2xl mb-3">Defender</h3>
              <p className="text-3xl font-bold text-primary mb-4">$250</p>
              <p className="text-foreground/80">
                Covers certification exam fees for one student
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-primary transition-all">
              <h3 className="font-display font-bold text-2xl mb-3">Champion</h3>
              <p className="text-3xl font-bold text-primary mb-4">$1,000</p>
              <p className="text-foreground/80">
                Sponsors a full scholarship for one student's training program
              </p>
            </div>
          </div>
          <p className="text-center text-muted-foreground mt-8">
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
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-button font-bold text-xl px-12 py-7"
          >
            Donate Now
          </Button>
          <p className="text-sm opacity-75 mt-6">
            Questions about donating? <a href="/contact" className="underline hover:no-underline">Contact us</a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Donate;
