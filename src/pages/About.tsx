import empowermentImage from "@/assets/empowerment-fist.jpg";

const About = () => {
  return (
    <div>
      {/* Header Section */}
      <section className="section-spacing bg-gradient-to-br from-background to-muted">
        <div className="container-custom text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            Empowering Purpose Through Technology
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Building a culture of protection, purpose, and empowerment
          </p>
        </div>
      </section>

      {/* Mission Narrative Section */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-up">
              <h2 className="font-display font-bold text-3xl md:text-4xl">Our Mission</h2>
              <p className="text-lg leading-relaxed text-foreground/90">
                At Guardian Tech Alliance, we believe technology is more than code and circuits—it's
                a tool for protection, healing, and transformation. We're committed to serving
                humanity with integrity by combining cybersecurity excellence with mental health
                awareness and workforce development.
              </p>
              <p className="text-lg leading-relaxed text-foreground/90">
                Our mission is to equip individuals and communities with the knowledge, skills, and
                support they need to thrive in an increasingly digital world. We don't just teach
                technology—we empower people to become guardians of their digital future.
              </p>
            </div>
            <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <img
                src={empowermentImage}
                alt="Empowerment symbol"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Empowerment Approach */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">
            Who We Empower
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-card p-8 rounded-2xl shadow-lg animate-fade-up">
              <h3 className="font-display font-bold text-2xl mb-4">Veterans</h3>
              <p className="text-foreground/90 leading-relaxed">
                Transitioning military personnel who bring discipline, leadership, and a commitment
                to service. We help them translate their skills into rewarding cybersecurity careers.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <h3 className="font-display font-bold text-2xl mb-4">Students</h3>
              <p className="text-foreground/90 leading-relaxed">
                Young learners eager to enter the tech field with cutting-edge skills. We provide
                comprehensive training that prepares them for industry certifications and real-world
                challenges.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="font-display font-bold text-2xl mb-4">Career Changers</h3>
              <p className="text-foreground/90 leading-relaxed">
                Professionals seeking new opportunities in cybersecurity and technology. We offer
                pathways that honor their existing experience while building new technical expertise.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="font-display font-bold text-2xl mb-4">Underserved Communities</h3>
              <p className="text-foreground/90 leading-relaxed">
                Individuals who face barriers to entry in tech. We create accessible programs that
                remove obstacles and open doors to high-demand careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trauma-Informed Approach */}
      <section className="section-spacing">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-8">
            Trauma-Informed Care
          </h2>
          <div className="bg-card p-10 rounded-2xl shadow-xl space-y-6">
            <p className="text-lg leading-relaxed text-foreground/90">
              We recognize that many of the people we serve have experienced trauma—whether from
              combat, personal hardship, or systemic barriers. That's why we integrate
              trauma-informed practices into everything we do.
            </p>
            <ul className="space-y-3 text-foreground/90">
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1 font-bold">•</span>
                <span>
                  <strong>Licensed Therapists:</strong> Access to mental health professionals who
                  understand the unique challenges of our community
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1 font-bold">•</span>
                <span>
                  <strong>Trauma Specialists:</strong> Training environments designed with safety,
                  dignity, and respect at the forefront
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1 font-bold">•</span>
                <span>
                  <strong>Social Impact Partners:</strong> Collaboration with organizations focused
                  on community wellness and justice
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1 font-bold">•</span>
                <span>
                  <strong>Burnout Awareness:</strong> Programs that prioritize work-life balance and
                  sustainable career practices
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1 font-bold">•</span>
                <span>
                  <strong>Digital Safety Wellness:</strong> Education about healthy technology use
                  and online safety
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="section-spacing bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">Our Vision</h2>
          <p className="text-xl md:text-2xl leading-relaxed text-foreground/90">
            "To create a culture of protection, purpose, and empowerment—where technology serves as
            a force for good and people are equipped to thrive in both mind and mission."
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
