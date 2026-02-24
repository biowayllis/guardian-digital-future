import empowermentImage from "@/assets/empowerment-fist.jpg";
import steveMackImage from "@/assets/partner-steve-mack-real.jpg";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { Shield, Users, Brain, Heart } from "lucide-react";
const chartData = [{
  name: "Cyber Resilience",
  value: 180,
  color: "#E74C6B"
}, {
  name: "Bridging Tech with Mission",
  value: 165,
  color: "#5B8DEF"
}, {
  name: "Voices Empowerment",
  value: 195,
  color: "#4CAF50"
}, {
  name: "Contributions",
  value: 120,
  color: "#FF9800"
}];

const About = () => {
  return <div>
      {/* Header Section */}
      <section className="relative section-spacing overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="container-custom text-center relative z-10">
          <span className="inline-block text-sm font-button font-semibold text-accent uppercase tracking-widest mb-4 animate-fade-up">Our Story</span>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-7xl mb-6 animate-fade-up" style={{
          animationDelay: "0.1s"
        }}>
            Empowering Purpose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              Through Technology
            </span>
          </h1>
          <p className="text-xl text-background/70 max-w-3xl mx-auto animate-fade-up" style={{
          animationDelay: "0.2s"
        }}>
            Building a culture of protection, purpose, and empowerment
          </p>
        </div>
      </section>

      {/* Mission Narrative Section */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-up">
              <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest">Our Mission</span>
              <h2 className="font-display font-bold text-3xl md:text-5xl">Why We Exist</h2>
              <p className="text-lg leading-relaxed text-foreground/90">
                At Guardian Tech Alliance, technology is a force for protection and transformation. 
                We believe innovation should strengthen people, families, and communities—not just systems. 
                By integrating cybersecurity leadership with digital safety and prevention strategies, 
                we equip individuals and organizations to defend against evolving digital threats while building resilience in an increasingly connected world.
              </p>
              <p className="text-lg leading-relaxed text-foreground/90">
                Our mission is to equip individuals and communities with the knowledge, skills, and
                support they need to thrive in an increasingly digital world. We don't just teach
                technology—we empower people to become guardians of their digital future.
              </p>
            </div>
            <div className="relative animate-fade-up" style={{
            animationDelay: "0.2s"
          }}>
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              <img src={empowermentImage} alt="Empowerment symbol" className="relative rounded-3xl shadow-2xl w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Empowerment Approach - Colorful Bento Grid */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">Communities We Serve</span>
            <h2 className="font-display font-bold text-3xl md:text-5xl">
              Who We Empower
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
            {/* Veterans - Deep Navy */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)] p-8 min-h-[280px] flex flex-col justify-end animate-fade-up">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
              <div className="absolute top-6 right-6 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3 text-white">Veterans</h3>
              <p className="text-white/80 leading-relaxed">
                Transitioning military personnel who bring discipline, leadership, and a commitment
                to service. We help them translate their skills into rewarding cybersecurity careers.
              </p>
            </div>

            {/* Students - Warm Amber */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(38,80%,50%)] to-[hsl(28,85%,45%)] p-8 min-h-[280px] flex flex-col justify-end animate-fade-up" style={{
            animationDelay: "0.1s"
          }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="absolute top-6 right-6 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3 text-white">Students</h3>
              <p className="text-white/80 leading-relaxed">
                Young learners eager to enter the tech field with cutting-edge skills. We provide
                comprehensive training that prepares them for industry certifications and real-world
                challenges.
              </p>
            </div>

            {/* Career Changers - Teal */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)] p-8 min-h-[280px] flex flex-col justify-end animate-fade-up" style={{
            animationDelay: "0.2s"
          }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="absolute top-6 right-6 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3 text-white">Career Changers</h3>
              <p className="text-white/80 leading-relaxed">
                Professionals seeking new opportunities in cybersecurity and technology. We offer
                pathways that honor their existing experience while building new technical expertise.
              </p>
            </div>

            {/* Underserved Communities - Deep Purple */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(270,60%,35%)] to-[hsl(280,55%,28%)] p-8 min-h-[280px] flex flex-col justify-end animate-fade-up" style={{
            animationDelay: "0.3s"
          }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="absolute top-6 right-6 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3 text-white">Underserved Communities</h3>
              <p className="text-white/80 leading-relaxed">
                Individuals who face barriers to entry in tech. We create accessible programs that
                remove obstacles and open doors to high-demand careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cyber Threats Awareness Section */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">Our Approach</span>
            <h2 className="font-display font-bold text-3xl md:text-5xl">
              Cyber Threats Awareness
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto mt-4">
              Understanding digital dangers to protect our communities. We provide comprehensive education and training to identify, prevent, and respond to cyber threats that target vulnerable populations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-16">
            {/* Cyberbullying - Red */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(340,65%,47%)] to-[hsl(350,70%,40%)] p-8 min-h-[380px] flex flex-col justify-end animate-fade-up">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="relative z-10">
                <h3 className="font-display font-bold text-2xl mb-4 text-white">Cyberbullying</h3>
                <p className="text-white/80 mb-4 text-sm leading-relaxed">
                  Digital harassment that targets individuals through online platforms, causing lasting emotional and psychological damage.
                </p>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Persistent harassment across multiple platforms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Reputation damage through doxing and impersonation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Psychological harm including anxiety and depression</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Prevention: Report, block, and document all incidents</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Cyber Sex Trafficking - Purple */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(270,60%,35%)] to-[hsl(280,55%,28%)] p-8 min-h-[380px] flex flex-col justify-end animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="relative z-10">
                <h3 className="font-display font-bold text-2xl mb-4 text-white">Cyber Sex Trafficking</h3>
                <p className="text-white/80 mb-4 text-sm leading-relaxed">
                  Online exploitation networks that manipulate and coerce victims into sexual exploitation through digital means.
                </p>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Online grooming tactics building false trust</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Manipulation via social platforms and messaging apps</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Digital recruitment schemes targeting vulnerable youth</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Prevention: Recognize warning signs, maintain privacy controls</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Cyber Pedophilia - Navy */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)] p-8 min-h-[380px] flex flex-col justify-end animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
              <div className="relative z-10">
                <h3 className="font-display font-bold text-2xl mb-4 text-white">Cyber Pedophilia</h3>
                <p className="text-white/80 mb-4 text-sm leading-relaxed">
                  Sophisticated online predator networks that exploit children through digital channels and encrypted communications.
                </p>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Anonymous predator networks on gaming and social platforms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Exploitation rings using encrypted messaging services</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Dark web ecosystems facilitating illegal content distribution</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Prevention: Monitor online activity, educate children on safety</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Digital Exploitation - Teal */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)] p-8 min-h-[380px] flex flex-col justify-end animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="relative z-10">
                <h3 className="font-display font-bold text-2xl mb-4 text-white">Digital Exploitation</h3>
                <p className="text-white/80 mb-4 text-sm leading-relaxed">
                  Psychological and emotional harm resulting from online abuse, harassment, or adverse digital experiences.
                </p>
                <ul className="space-y-3 text-white/90">
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Exposure to online abuse, hate speech, and violent content</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Prevention strategies through digital literacy training</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Healing and recovery support with mental health resources</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-white mr-3 mt-1">•</span>
                    <span>Building resilience through community support networks</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Additional Prevention Resources */}
          <div className="max-w-4xl mx-auto bg-muted/50 p-8 rounded-3xl animate-fade-up">
            <h3 className="font-display font-bold text-2xl text-center mb-6 text-foreground">Taking Action Against Cyber Threats</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Educate</h4>
                <p className="text-sm text-foreground/70">Learn the warning signs and red flags of online exploitation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold mb-2">Protect</h4>
                <p className="text-sm text-foreground/70">Implement strong privacy controls and security measures</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Respond</h4>
                <p className="text-sm text-foreground/70">Know how to report incidents and access support resources</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">Leadership</span>
            <h2 className="font-display font-bold text-3xl md:text-5xl">
              Meet the Team
            </h2>
          </div>

          {/* Team Members */}
          <div className="grid md:grid-cols-4 gap-8 mb-16 max-w-6xl mx-auto">
            <div className="text-center animate-fade-up group">
              <div className="relative w-48 h-48 mx-auto mb-6 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(203,78%,32%)] to-[hsl(210,80%,22%)] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <img alt="Pat Newton" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="/lovable-uploads/9324359f-eff5-48ca-b0bb-9f4f954f12a0.jpg" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">Pat Newton</h3>
              <p className="text-primary font-button font-semibold">President/Chairperson</p>
            </div>

            <div className="text-center animate-fade-up group" style={{
            animationDelay: "0.1s"
          }}>
              <div className="relative w-48 h-48 mx-auto mb-6 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(38,80%,50%)] to-[hsl(28,85%,45%)] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <img alt="Anna Garza" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="/lovable-uploads/6af2a70d-1937-4b59-b195-e15409cf2eea.jpg" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">Anna Garza</h3>
              <p className="text-primary font-button font-semibold">Executive Director</p>
            </div>

            <div className="text-center animate-fade-up group" style={{
            animationDelay: "0.2s"
          }}>
              <div className="relative w-48 h-48 mx-auto mb-6 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <img alt="Joshua Adekunle" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="/lovable-uploads/d28e12a0-2acd-4a19-8ee5-cac247e0106d.webp" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">Joshua Adekunle</h3>
              <p className="text-primary font-button font-semibold">Vice Chairperson</p>
            </div>

            <div className="text-center animate-fade-up group" style={{
            animationDelay: "0.3s"
          }}>
              <div className="relative w-48 h-48 mx-auto mb-6 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(270,60%,35%)] to-[hsl(280,55%,28%)] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <img alt="Steve Mack" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={steveMackImage} />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">Steve Mack</h3>
              <p className="text-primary font-button font-semibold">Director</p>
            </div>
          </div>

          {/* Awareness & Engagement Sections */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {/* Awareness Section - Teal */}
            <div className="bg-gradient-to-br from-[hsl(190,75%,42%)] to-[hsl(195,70%,35%)] p-8 rounded-3xl animate-fade-up">
              <h3 className="font-display font-bold text-2xl mb-6 text-white">Awareness</h3>
              <div className="space-y-4 text-white/90">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-white">Stay Informed</h4>
                  <p className="text-sm leading-relaxed">Understanding with the Latest Insights, Security and strategies, Driving Cyber Resilience, Digital Wellness, and Evolving Technology</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-white">Bridging Technology and Humanity</h4>
                  <p className="text-sm leading-relaxed">The intersections cybersecurity and why social health matters in digital defense.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-white">Empowering Veterans and Students</h4>
                  <p className="text-sm leading-relaxed">Highlighting untold stories of recovery, purpose through hands-on, purpose-driven learning programs.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-white">The Future of Cyber Peace</h4>
                  <p className="text-sm leading-relaxed">Collective protection, protect communities and safeguard global security.</p>
                </div>
              </div>
            </div>

            {/* Engagement Section - Indigo */}
            <div className="bg-gradient-to-br from-[hsl(240,55%,50%)] to-[hsl(250,60%,42%)] p-8 rounded-3xl animate-fade-up" style={{
            animationDelay: "0.1s"
          }}>
              <h3 className="font-display font-bold text-2xl mb-6 text-white">Engagement</h3>
              <div className="space-y-4 text-white/90">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <p className="text-sm leading-relaxed">Your organization, institution, or community can partner with <span className="font-semibold text-white">Guardian Tech Alliance</span> to co-create impactful security solutions.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-white">Partner Ways to Collaborate</h4>
                  <p className="text-sm leading-relaxed">Partner with us in cybersecurity education, digital wellness initiatives, or AI ethics research.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-white">Request for Proposals</h4>
                  <p className="text-sm leading-relaxed">Submit partnership ideas, community projects, or research collaborations that align with our mission.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-white">Join Our Advisory Network</h4>
                  <p className="text-sm leading-relaxed">Contribute expertise in cybersecurity, psychology, or education to guide our programs.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Digital Defense & Social Impact Chart */}
          <div className="max-w-4xl mx-auto bg-card p-8 rounded-3xl shadow-2xl animate-fade-up">
            <h3 className="font-display font-bold text-2xl text-center mb-8">Digital Defense & Social Impact</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 60
            }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} tick={{
                fill: "hsl(var(--foreground))",
                fontSize: 12
              }} />
                <YAxis tick={{
                fill: "hsl(var(--foreground))"
              }} />
                <Tooltip contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "12px"
              }} labelStyle={{
                color: "hsl(var(--foreground))"
              }} cursor={{
                fill: "hsl(var(--muted))",
                opacity: 0.3
              }} />
                <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                  {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="section-spacing bg-gradient-to-br from-[hsl(203,78%,25%)] to-[hsl(210,80%,15%)]">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <span className="inline-block text-sm font-button font-semibold text-accent uppercase tracking-widest mb-4">Looking Forward</span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 text-white">Our Vision</h2>
          <p className="text-xl md:text-2xl leading-relaxed text-white/90 italic">
            "To create a culture of protection, purpose, and empowerment—where technology serves as
            a force for good and people are equipped to thrive in both mind and mission."
          </p>
        </div>
      </section>
    </div>;
};
export default About;