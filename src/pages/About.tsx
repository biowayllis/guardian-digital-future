import empowermentImage from "@/assets/empowerment-fist.jpg";
import esiNewtonImg from "@/assets/team-esi-newton.jpg";
import brendaNewtonImg from "@/assets/team-brenda-newton.jpg";
import joshuaAdekolaImg from "@/assets/team-joshua-adekola.jpg";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Tooltip } from "recharts";

const chartData = [
  { name: "Cyber Resilience", value: 180, color: "#E74C6B" },
  { name: "Bridging Tech with Mission", value: 165, color: "#5B8DEF" },
  { name: "Voices Empowerment", value: 195, color: "#4CAF50" },
  { name: "Contributions", value: 120, color: "#FF9800" },
];
const About = () => {
  return <div>
      {/* Header Section */}
      <section className="section-spacing bg-gradient-to-br from-background to-muted">
        <div className="container-custom text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            Empowering Purpose Through Technology
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up" style={{
          animationDelay: "0.1s"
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
            <div className="relative animate-fade-up" style={{
            animationDelay: "0.2s"
          }}>
              <img src={empowermentImage} alt="Empowerment symbol" className="rounded-2xl shadow-xl w-full" />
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
            <div className="bg-card p-8 rounded-2xl shadow-lg animate-fade-up" style={{
            animationDelay: "0.1s"
          }}>
              <h3 className="font-display font-bold text-2xl mb-4">Students</h3>
              <p className="text-foreground/90 leading-relaxed">
                Young learners eager to enter the tech field with cutting-edge skills. We provide
                comprehensive training that prepares them for industry certifications and real-world
                challenges.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg animate-fade-up" style={{
            animationDelay: "0.2s"
          }}>
              <h3 className="font-display font-bold text-2xl mb-4">Career Changers</h3>
              <p className="text-foreground/90 leading-relaxed">
                Professionals seeking new opportunities in cybersecurity and technology. We offer
                pathways that honor their existing experience while building new technical expertise.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg animate-fade-up" style={{
            animationDelay: "0.3s"
          }}>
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

      {/* Meet the Team Section */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-16">
            Meet the Team
          </h2>

          {/* Team Members */}
          <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
            <div className="text-center animate-fade-up">
              <div className="relative w-64 h-64 mx-auto mb-4 overflow-hidden rounded-[3rem] bg-secondary">
                <img alt="Esi Newton" className="w-full h-full object-cover" src="/lovable-uploads/9324359f-eff5-48ca-b0bb-9f4f954f12a0.jpg" />
              </div>
              <h3 className="font-display font-semibold text-xl text-primary">Pat Newton, President/Chairperson</h3>
            </div>

            <div className="text-center animate-fade-up" style={{
            animationDelay: "0.1s"
          }}>
              <div className="relative w-64 h-64 mx-auto mb-4 overflow-hidden rounded-[3rem] bg-muted">
                <img alt="Brenda Newton" className="w-full h-full object-cover" src="/lovable-uploads/2d103d3a-0b97-48c2-80da-6ef051854085.webp" />
              </div>
              <h3 className="font-display font-semibold text-xl text-primary">Brenda Newton, Director</h3>
            </div>

            <div className="text-center animate-fade-up" style={{
            animationDelay: "0.2s"
          }}>
              <div className="relative w-64 h-64 mx-auto mb-4 overflow-hidden rounded-[3rem] bg-muted">
                <img alt="Joshua Adekola" className="w-full h-full object-cover" src="/lovable-uploads/d28e12a0-2acd-4a19-8ee5-cac247e0106d.webp" />
              </div>
              <h3 className="font-display font-semibold text-xl text-primary">Joshua Adekunle, Vice Chairperson</h3>
            </div>
          </div>

          {/* Awareness & Engagement Sections */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Awareness Section */}
            <div className="bg-[#C8E4F2] p-8 rounded-2xl animate-fade-up">
              <h3 className="font-display font-bold text-2xl mb-6 text-[#2B6B84]">Awareness</h3>
              <div className="space-y-4 text-[#2B6B84]">
                <div>
                  <h4 className="font-semibold mb-2">Stay Informed</h4>
                  <p className="text-sm leading-relaxed">Understanding with the Latest Insights, Security and strategies, Driving Cyber Resilience, Digital Wellness, and Evolving Technology</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Bridging Technology and Humanity:</h4>
                  <p className="text-sm leading-relaxed">The intersections cybersecurity and why social health matters in digital defense.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Empowering Veterans and Students:</h4>
                  <p className="text-sm leading-relaxed">Highlighting untold stories of recovery, purpose through hands-on, purpose-driven learning programs. Building cybersecurity capacity through hands-on, purpose-driven learning programs.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">The Future of Cyber Peace   </h4>
                  <p className="text-sm leading-relaxed">Collective protection, protect communities and safeguard global security.</p>
                </div>
              </div>
            </div>

            {/* Engagement Section */}
            <div className="bg-[#D4EEF7] p-8 rounded-2xl animate-fade-up" style={{
            animationDelay: "0.1s"
          }}>
              <h3 className="font-display font-bold text-2xl mb-6 text-[#2B6B84]">Engagement</h3>
              <div className="space-y-4 text-[#2B6B84]">
                <div>
                  <p className="text-sm leading-relaxed">Your organization, institution, or community can partner with <span className="font-semibold">Guardian Tech Alliance</span> to co-create impactful security solutions, elevate your network programs, or workforce development efforts that build safer, more resilient digital ecosystems for all.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Partner Ways to Collaborate:</h4>
                  <p className="text-sm leading-relaxed">Partner with us in cybersecurity education, digital wellness initiatives, or AI ethics research to advance your mission in connect, technology, funding, and purpose.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Request for Proposals:</h4>
                  <p className="text-sm leading-relaxed">Submit partnership ideas, community projects, or research collaborations that align with our mission to empower, advance technology, funding, and purpose.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Join Our Advisory Network:</h4>
                  <p className="text-sm leading-relaxed">Contribute expertise in cybersecurity, psychology, or education to guide our programs and help shape national standards for digital protection.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Volunteer or Mentor:</h4>
                  <p className="text-sm leading-relaxed">Empower the next generation of defenders by mentoring veterans, students, or career changers, professionals in trauma-informed technical learning.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Digital Defense & Social Impact Chart */}
          <div className="max-w-4xl mx-auto bg-card p-8 rounded-2xl shadow-xl animate-fade-up">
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
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                  cursor={{ fill: "hsl(var(--muted))", opacity: 0.3 }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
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
    </div>;
};
export default About;