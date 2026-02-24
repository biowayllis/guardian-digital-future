import { Link } from "react-router-dom";
import { Calendar, MapPin, Shield, Users, Target, CheckCircle, ArrowRight, Download, Star, Zap, Code, Lock, GraduationCap, Award, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Events = () => {
  const programDays = [
    {
      day: "Day 1",
      title: "Vision & Technology Foundations",
      items: [
        { icon: Star, title: "Opening Keynote", desc: "Vision for protecting children through technology" },
        { icon: Users, title: "AI, Cybersecurity & Forensics Panel", desc: "Expert perspectives on emerging threats" },
        { icon: Code, title: "Apprentice-Led Labs", desc: "Hands-on technical demonstrations" },
      ],
    },
    {
      day: "Day 2",
      title: "Deep Dives",
      items: [
        {
          category: "Technical Tracks",
          tracks: [
            "Deepfake detection workshops",
            "Cyber defense simulations",
            "E-Discovery labs",
            "Advanced digital forensics",
          ],
        },
        {
          category: "Community Tracks",
          tracks: [
            "AI & children safety",
            "Home cybersecurity",
            "Digital footprints management",
            "Resilience-Focused Cyber Safety",
          ],
        },
        {
          category: "Workforce & Collaboration",
          tracks: [
            "National apprenticeship roundtable",
            "Law enforcement panels",
            "Career pathways in AI & Cyber",
          ],
        },
      ],
    },
  ];

  const attendees = [
    { icon: Heart, title: "Parents & Guardians" },
    { icon: GraduationCap, title: "K–12 Educators" },
    { icon: Shield, title: "Law Enforcement" },
    { icon: Lock, title: "Cybersecurity Leaders" },
    { icon: Users, title: "Workforce Partners" },
    { icon: Target, title: "Registered Apprentices" },
    { icon: Award, title: "Community & Nonprofit Leaders" },
  ];

  const sponsorLevels = [
    {
      name: "Community Guardian",
      price: "$1,000",
      highlight: "Sponsors 10 parent registrations",
      features: ["Logo on conference materials", "Social media recognition", "2 attendee passes"],
      gradient: "from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)]",
    },
    {
      name: "Digital Defender",
      price: "$5,000",
      highlight: "Funds one youth safety lab session",
      features: ["All Community Guardian benefits", "Exhibit booth space", "Speaking opportunity", "5 attendee passes"],
      gradient: "from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)]",
      popular: true,
    },
    {
      name: "Technology Protector",
      price: "$10,000",
      highlight: "Sponsors law enforcement training track",
      features: ["All Digital Defender benefits", "Prime booth location", "VIP dinner access", "10 attendee passes"],
      gradient: "from-[hsl(270,60%,35%)] to-[hsl(280,55%,28%)]",
    },
    {
      name: "Founding Partner",
      price: "$25,000+",
      highlight: "Supports scholarship fund + keynote recognition",
      features: ["All Technology Protector benefits", "Keynote speaking slot", "Logo on all marketing", "15 attendee passes", "Advisory board seat"],
      gradient: "from-[hsl(38,80%,50%)] to-[hsl(28,85%,45%)]",
    },
  ];

  const impacts = [
    "Safer schools with enhanced digital protection",
    "Stronger families equipped with knowledge",
    "Trained technology workforce",
    "Reduced digital exploitation cases",
    "Early digital harm prevention and intervention",
    "Enhanced community resilience",
  ];

  return (
    <div className="bg-[#0B1F3B] text-white">
      {/* Hero Section - Flyer Style */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F3B] via-[#0d2847] to-[#0B1F3B]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
        
        {/* AI Network Overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 bg-[radial-gradient(circle,rgba(59,130,246,0.3),transparent_70%)] animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-40 h-40 md:w-80 md:h-80 bg-[radial-gradient(circle,rgba(6,182,212,0.3),transparent_70%)] animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container-custom relative z-10 min-h-screen flex items-center py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <div className="space-y-4 relative">
                <div className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[14rem] font-bold leading-none bg-gradient-to-br from-white/5 to-white/2 text-transparent bg-clip-text select-none">
                  2026
                </div>
                <div className="absolute top-24 sm:top-32 md:top-40 left-0 text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[14rem] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-br from-[#06b6d4] to-[#00BFFF] opacity-40 select-none pointer-events-none -z-10">
                  2026
                </div>
              </div>

              <div className="space-y-4 md:space-y-6 -mt-56 md:-mt-72 lg:-mt-80">
                <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl xl:text-6xl lg:text-7xl leading-tight">
                  <span className="text-[#FF4DB8] font-extrabold">Technology Meets Human Security</span>
                  <br className="hidden sm:block" />
                  <span className="text-[#00BFFF] font-extrabold">
                    Conference
                  </span>
                </h1>
                
                <div className="h-1 w-24 md:w-32 bg-gradient-to-r from-[#00BFFF] to-[#06b6d4]" />
                
                <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/90 font-light">
                  Where Technology Protects Children Before Harm Occurs
                </p>

                <p className="text-white/70 text-sm md:text-base lg:text-lg">
                  Hosted by: <span className="text-white font-semibold">NN Forensics & Guardian Tech Alliance (GTA)</span>
                </p>
              </div>
            </div>

            {/* Right Side - Event Info Block */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8 lg:p-10 space-y-6 md:space-y-8 order-1 lg:order-2">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#00BFFF]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-7 h-7 text-[#00BFFF]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-1">September 10–13, 2026</h3>
                    <p className="text-white/70">Four transformative days</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#00BFFF]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-7 h-7 text-[#00BFFF]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-1">NYLO Las Colinas Hotel</h3>
                    <p className="text-white/70">Tapestry Collection by Hilton</p>
                    <p className="text-white/60">Irving, Texas</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#dc2626]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-7 h-7 text-[#dc2626]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-1">National Movement</h3>
                    <p className="text-white/70">Building safer digital futures</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <Button asChild size="lg" className="w-full bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-bold text-lg">
                  <Link to="#register">Register Now</Link>
                </Button>
                <Button asChild size="lg" className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20">
                  <Link to="#sponsors">Become a Sponsor</Link>
                </Button>
                <Button asChild size="lg" className="w-full bg-[#dc2626]/20 hover:bg-[#dc2626]/30 text-white font-semibold border border-[#dc2626]/30">
                  <Link to="/donate">Support Our Mission</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowRight className="w-8 h-8 text-white/50 rotate-90" />
        </div>
      </section>

      {/* Executive Summary */}
      <section className="section-spacing bg-gradient-to-b from-[#0B1F3B] to-[#0d2847]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-button font-semibold text-[#00BFFF] uppercase tracking-widest mb-4">Our Vision</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6">
              Why This Conference Matters
            </h2>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 mb-12">
            <p className="text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed text-white/90 mb-6 md:mb-8">
              Technology is advancing faster than our ability to protect children from digital harm. 
              <span className="text-[#dc2626] font-semibold">Artificial intelligence, deepfakes, online exploitation, and cyber-enabled trafficking</span> 
              have created new risks for families and communities.
            </p>

            <p className="text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed text-white/90 mb-6">
              Technology Meets Human Security shifts the conversation from reaction to prevention by bringing together leaders in:
            </p>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
              {[
                "Artificial Intelligence",
                "Cybersecurity",
                "Digital Forensics",
                "Public Safety",
                "Digital Harm Prevention",
                "Community Protection",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 bg-white/10 rounded-xl p-3 md:p-4">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-[#00BFFF] flex-shrink-0" />
                  <span className="text-sm md:text-base font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <div className="inline-block bg-[#00BFFF]/20 border-2 border-[#00BFFF] rounded-2xl px-4 md:px-6 sm:px-8 py-4 md:py-6">
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
                This is not just a conference —{" "}
                <span className="text-[#00BFFF]">it is a national movement.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem We're Solving */}
      <section className="section-spacing bg-[#0d2847]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-button font-semibold text-[#dc2626] uppercase tracking-widest mb-4">The Challenge</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6">
              The Problem We Are Solving
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-12">
            {[
              "Children exposed daily to AI-generated exploitation",
              "Parents lack practical digital safety tools",
              "Law enforcement faces rapidly evolving tech",
              "Digital harm is often detected long after the damage is done",
            ].map((problem, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#dc2626]/20 to-[#dc2626]/10 border border-[#dc2626]/30 rounded-xl md:rounded-2xl p-4 md:p-6 flex items-start gap-3 md:gap-4"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#dc2626]/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 md:w-6 md:h-6 text-[#dc2626]" />
                </div>
                <p className="text-sm md:text-base lg:text-lg text-white/90">{problem}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg md:text-2xl lg:text-3xl font-semibold text-white/90">
              Without proactive education and collaboration, these risks will continue to grow.
            </p>
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <section id="program" className="section-spacing bg-gradient-to-b from-[#0d2847] to-[#0B1F3B]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-button font-semibold text-[#00BFFF] uppercase tracking-widest mb-4">What to Expect</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6">
              Program Highlights
            </h2>
          </div>

          <div className="space-y-8 md:space-y-12">
            {programDays.map((day, dayIndex) => (
              <div key={dayIndex} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12">
                <div className="mb-6 md:mb-8">
                  <div className="inline-block bg-[#00BFFF]/20 border border-[#00BFFF]/30 rounded-full px-4 md:px-6 py-2 mb-4">
                    <span className="text-[#00BFFF] font-bold text-base md:text-lg">{day.day}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mb-2">{day.title}</h3>
                </div>

                {day.items && day.items.map((item, itemIndex) => {
                  // Check if item has category property (Day 2 structure)
                  if (item.category) {
                    return (
                      <div key={itemIndex} className="mb-6 md:mb-8 last:mb-0">
                        <h4 className="font-semibold text-lg md:text-xl mb-3 md:mb-4 text-[#00BFFF]">{item.category}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 md:gap-4">
                          {item.tracks.map((track, trackIndex) => (
                            <div key={trackIndex} className="flex items-center gap-2 md:gap-3 bg-white/10 rounded-lg md:rounded-xl p-3 md:p-4">
                              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-[#00BFFF] flex-shrink-0" />
                              <span className="text-sm md:text-base text-white/90">{track}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  
                  // Day 1 structure with icon, title, desc
                  const IconComponent = item.icon;
                  return (
                    <div key={itemIndex} className="mb-4 md:mb-6 last:mb-0">
                      <div className="flex items-start gap-3 md:gap-4 mb-2 md:mb-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-[#00BFFF]/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-[#00BFFF]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg md:text-xl mb-1">{item.title}</h4>
                          <p className="text-sm md:text-base text-white/70">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Attends */}
      <section className="section-spacing bg-[#0B1F3B]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-button font-semibold text-[#00BFFF] uppercase tracking-widest mb-4">Join Us</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6">
              Who Attends
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {attendees.map((attendee, index) => {
              const IconComponent = attendee.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 flex items-center gap-3 md:gap-4 hover:border-[#00BFFF]/50 transition-colors"
                >
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-[#00BFFF]/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-5 h-5 md:w-7 md:h-7 text-[#00BFFF]" />
                  </div>
                  <h3 className="font-semibold text-sm md:text-base lg:text-lg">{attendee.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sponsorship Levels */}
      <section id="sponsors" className="section-spacing bg-gradient-to-b from-[#0B1F3B] to-[#0d2847]">
        <div className="container-custom max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-button font-semibold text-[#00BFFF] uppercase tracking-widest mb-4">Partnership</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6">
              Sponsorship & Impact Levels
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 max-w-3xl mx-auto">
              Your partnership directly supports youth digital safety education and creates lasting impact
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {sponsorLevels.map((level, index) => (
              <div
                key={index}
                className={`relative rounded-2xl md:rounded-3xl overflow-hidden border-2 transition-all hover:scale-105 ${level.popular ? 'border-[#00BFFF]' : 'border-white/10'}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${level.gradient}`} />
                {level.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-[#00BFFF] text-center py-1.5 md:py-2 font-bold text-xs md:text-sm">
                    MOST POPULAR
                  </div>
                )}
                <div className="relative z-10 p-4 md:p-6 flex flex-col h-full">
                  <div className="mb-6">
                    <h3 className="font-display font-bold text-xl mb-2">{level.name}</h3>
                    <div className="text-3xl font-bold mb-2">{level.price}</div>
                    <div className="text-sm text-white/80">{level.highlight}</div>
                  </div>

                  <ul className="space-y-3 flex-grow">
                    {level.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-white/80 flex-shrink-0 mt-0.5" />
                        <span className="text-white/90">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild className={`w-full mt-6 bg-white text-foreground hover:bg-white/90 font-semibold ${level.popular ? 'font-bold' : ''}`}>
                    <Link to="#register">Become {level.name}</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg text-white/70 mb-6">Custom packages available for organizations with specific goals</p>
            <Button asChild size="lg" variant="outline" className="border-[#00BFFF] text-[#00BFFF] hover:bg-[#00BFFF]/10">
              <Link to="/contact">
                <Download className="w-5 h-5 mr-2" />
                Download Sponsor Prospectus
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Long-Term Impact */}
      <section className="section-spacing bg-[#0d2847]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-button font-semibold text-[#00BFFF] uppercase tracking-widest mb-4">Our Mission</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6">
              Building Safer Digital Futures
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {impacts.map((impact, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#00BFFF]/20 to-[#00BFFF]/10 border border-[#00BFFF]/30 rounded-xl md:rounded-2xl p-4 md:p-6"
              >
                <div className="flex items-start gap-3 md:gap-4">
                  <Target className="w-5 h-5 md:w-6 md:h-6 text-[#00BFFF] flex-shrink-0 mt-0.5 md:mt-1" />
                  <p className="text-sm md:text-base lg:text-lg text-white/90">{impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="register" className="section-spacing bg-gradient-to-br from-[#00BFFF]/20 to-[#06b6d4]/20">
        <div className="container-custom max-w-5xl mx-auto text-center">
          <div className="bg-gradient-to-br from-[#0B1F3B] to-[#0d2847] border border-white/10 rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 md:mb-6">
              Together, we can build a safer digital future for every child.
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-white/70 mb-8 md:mb-12 max-w-3xl mx-auto">
              Join the movement that's shifting from reaction to prevention. Your participation matters.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
              <Button asChild size="lg" className="w-full sm:w-auto bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-bold text-base md:text-lg px-6 md:px-8 sm:px-10 py-4">
                <Link to="#register">Register Today</Link>
              </Button>
              <Button asChild size="lg" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold text-base md:text-lg px-6 md:px-8 sm:px-10 py-4 border border-white/20">
                <Link to="#sponsors">Become a Founding Partner</Link>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-2 border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626]/10 font-semibold text-base md:text-lg px-6 md:px-8 sm:px-10 py-4">
                <Link to="/donate">Donate Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white/20 text-white hover:bg-white/10 font-semibold text-base md:text-lg px-6 md:px-8 sm:px-10 py-4">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;