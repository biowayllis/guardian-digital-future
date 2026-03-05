import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Shield, Users, Target, CheckCircle, ArrowRight, Send, Mail, Phone, Facebook, Twitter, Linkedin, Instagram, Zap, Briefcase, GraduationCap, AlertTriangle, Award, Code, FileText, Lock, FileKey } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const Events = () => {
  const [formData, setFormData] = useState({
    organization: '',
    contactName: '',
    email: '',
    phone: '',
    level: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sponsor inquiry submitted:', formData);
    alert('Thank you for your interest! We will contact you shortly.');
    setFormData({ organization: '', contactName: '', email: '', phone: '', level: '', message: '' });
  };

  const challenges = [
    { icon: Zap, title: "Rapid AI misuse and deepfake proliferation" },
    { icon: AlertTriangle, title: "Increasing cyber-enabled crime affecting communities nationwide" },
    { icon: Shield, title: "Prosecutorial and evidentiary challenges in digital cases" },
    { icon: Users, title: "Shortage of trained cybersecurity and forensic professionals" },
    { icon: Briefcase, title: "Legislative lag behind technological change" },
    { icon: GraduationCap, title: "Limited workforce pathways into high-demand technology careers" },
  ];

  const differences = [
    { icon: Users, title: "Federal, state, and local enforcement" },
    { icon: FileText, title: "District Attorneys and policymakers" },
    { icon: Lock, title: "Technology executives" },
    { icon: Code, title: "Digital forensic experts" },
    { icon: Briefcase, title: "Workforce development partners" },
    { icon: GraduationCap, title: "Apprentices and future professionals" },
  ];

  const day1Sessions = [
    { time: "9:00 – 9:30 AM", title: "Opening Welcome & Strategic Overview" },
    { time: "9:30 – 10:30 AM", title: "Panel: Digital Forensics\nEmerging investigative techniques, evidentiary standards, and case development." },
    { time: "10:30 – 11:30 AM", title: "Panel: Artificial Intelligence\nAI risk mitigation, responsible deployment, and protection strategies." },
    { time: "11:30 – 12:30 PM", title: "Lunch & Networking" },
    { time: "12:30 – 1:30 PM", title: "Panel: Cybersecurity\nCurrent threat landscapes and enterprise defense strategy." },
    { time: "1:30 – 2:30 PM", title: "E-Discovery & Data Intelligence Session" },
    { time: "2:30 – 3:30 PM", title: "Industry Leadership Forum" },
    { time: "3:30 – 4:30 PM", title: "Audience Q&A & Strategic Dialogue" },
  ];

  const day2Sessions = [
    { time: "9:00 – 9:30 AM", title: "Welcome & Day Two Briefing" },
    { time: "9:30 – 10:30 AM", title: "Panel: Crime & Enforcement\nHomeland Security Investigations\nDistrict Attorney, Sheriff, Legislator" },
    { time: "10:30 – 11:30 AM", title: "Keynote Address\nBrandon Guffey" },
    { time: "11:30 – 12:30 PM", title: "Lunch & Strategic Networking" },
    { time: "12:30 – 1:30 PM", title: "Digital Forensics in Action\nCase-driven investigation discussion" },
    { time: "1:30 – 2:30 PM", title: "Panel: Policy & Practical Solutions Panel" },
    { time: "2:30 – 3:30 PM", title: "Closing Strategic Discussion" },
  ];

  const attendees = [
    "Federal, state, and local law enforcement",
    "District Attorneys and prosecutors",
    "Legislators and policymakers",
    "Cybersecurity leaders",
    "AI specialists and technologists",
    "K-12 administrators",
    "Workforce development agencies",
    "Registered apprentices",
    "Corporate partners",
    "Community leaders",
  ];

  const impacts = [
    "Stronger digital crime enforcement",
    "Improved evidentiary standards",
    "Expanded apprenticeship pipelines",
    "Workforce-ready cybersecurity professionals",
    "Reduced digital crime exposure",
    "Public-private national coordination",
  ];

  return (
    <div className="min-h-screen bg-[#1F2937] text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/e3906ea913d7c97b5ffb0f826bde2970.jpg"
            alt="Technology Conference Background"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1F2937]/20 via-[#0d2847]/15 to-[#0B1F3B]/10" />
        </div>
        
        {/* Content Overlay */}
        <div className="relative z-10 container-custom py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <div className="space-y-4">
                <div className="bg-[#FF9999]/20 border border-[#FF9999]/40 rounded-full px-6 py-3 mb-6">
                  <span className="text-[#FF9999] font-bold text-sm uppercase tracking-widest">Conference</span>
                </div>

                <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
                  <span className="text-white">National Technology,</span>
                  <br className="hidden sm:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9999] via-[#6A0DAD] to-[#6A0DAD]">
                    Crime & Digital Protection Conference
                  </span>
                </h1>

                <div className="h-1 w-32 bg-gradient-to-r from-[#FF9999] to-[#6A0DAD]" />

                <p className="text-2xl md:text-3xl text-white/90 font-light">
                  Hosted by
                  <span className="font-semibold">NN Forensics & Guardian Tech Alliance (GTA)</span>
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-[#6A0DAD] flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-lg">September 10–13, 2026</div>
                      <div className="text-white/70">Four transformative days</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-[#6A0DAD] flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-lg">NYLO Las Colinas Hotel</div>
                      <div className="text-white/70">Tapestry Collection by Hilton</div>
                      <div className="text-white/60">Irving, Texas</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-[#FF9999] flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-lg">National Movement</div>
                      <div className="text-white/70">Building safer digital futures</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <Button size="lg" className="bg-gradient-to-r from-[#FF9999] to-[#6A0DAD] hover:opacity-90 text-white font-bold text-lg px-8 py-4">
                  Register Interest
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-[#6A0DAD] text-[#6A0DAD] hover:bg-[#6A0DAD]/10 font-semibold text-lg px-8 py-4"
                  onClick={() => document.getElementById('sponsors')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Become a Sponsor
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
          <ArrowRight className="w-8 h-8 text-white/50 rotate-90" />
        </div>
      </section>

      {/* Executive Summary */}
      <section className="section-spacing bg-gradient-to-b from-[#1F2937] to-[#8B0000]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">Our Vision</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Executive Summary
            </h2>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-12 mb-12">
            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-white/90 mb-8">
              Technology is evolving faster than institutions can secure it. <span className="text-[#FF9999] font-semibold">Artificial intelligence misuse, deepfakes, cybercrime, digital exploitation, and cross-border criminal networks</span> present escalating risks to families, schools, businesses, and public agencies.
            </p>

            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-white/90 mb-8">
              The National Technology, Crime & Digital Protection Conference is a multi-day convening designed to unite law enforcement, prosecutors, legislators, technologists, educators, and workforce leaders around one objective:
            </p>

            <div className="inline-block bg-gradient-to-r from-[#FF9999] via-[#6A0DAD] to-[#6A0DAD] rounded-full px-8 py-3 mb-8">
              <span className="font-bold text-xl md:text-2xl">Prevention. Protection. Workforce Readiness.</span>
            </div>

            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-white/90">
              Hosted by Guardian Tech Alliance and NN Forensics, the conference integrates expertise across:
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {[
                "Artificial Intelligence",
                "Cybersecurity",
                "Digital Forensics",
                "E-Discovery",
                "Law Enforcement & Prosecution",
                "Legislative Policy",
                "Registered Apprenticeship Pathways",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#6A0DAD] flex-shrink-0" />
                  <span className="text-sm md:text-base font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-white/90 text-center mt-8">
              This conference is designed as a national coordination platform focused on <span className="font-semibold text-white">real-world execution and measurable outcomes.</span>
            </p>
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="section-spacing bg-[#8B0000]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">The Challenge</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              The Challenge
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {challenges.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-[#FF9999]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-[#FF9999]" />
                  </div>
                  <p className="text-base md:text-lg text-white/90">{item.title}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-white/90">
              Without alignment between technology leaders, law enforcement, and workforce systems, these risks will accelerate.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="section-spacing bg-gradient-to-b from-[#8B0000] to-[#1F2937]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#6A0DAD] uppercase tracking-widest mb-4">Our Purpose</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Our Mission
            </h2>
          </div>

          <div className="bg-gradient-to-br from-[#6A0DAD]/20 to-[#6A0DAD]/10 border border-[#6A0DAD]/30 rounded-2xl md:rounded-3xl p-8 md:p-12">
            <p className="text-xl md:text-2xl leading-relaxed text-white/90 mb-8">
              To strengthen digital protection across communities by delivering practical education, enforcement collaboration, and registered apprenticeship pipelines in:
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {[
                "Artificial Intelligence",
                "Cybersecurity",
                "Digital Forensics",
                "E-Discovery",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#6A0DAD] flex-shrink-0" />
                  <span className="text-base md:text-lg font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Makes This Conference Different */}
      <section className="section-spacing bg-[#1F2937]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">Our Approach</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              What Makes This Conference Different
            </h2>
          </div>

          <div className="bg-gradient-to-br from-[#FF9999]/20 to-[#FF9999]/10 border border-[#FF9999]/30 rounded-2xl md:rounded-3xl p-8 md:p-12">
            <p className="text-lg md:text-xl leading-relaxed text-white/90 mb-8">
              Most conferences focus on innovation.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-white/90 mb-8">
              <span className="font-bold text-xl md:text-2xl text-white">This conference focuses on implementation.</span>
            </p>

            <div className="space-y-6">
              {differences.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#6A0DAD]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-[#6A0DAD]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg md:text-xl font-bold text-white">{item.title}</span>
                      </div>
                      <div className="h-px w-8 bg-[#FF9999]/30" />
                    </div>
                    <p className="text-base md:text-lg text-white/80">We unite:</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-6 bg-[#6A0DAD]/20 border border-[#6A0DAD]/30 rounded-xl text-center">
              <p className="text-lg md:text-xl text-white/90">
                In one unified program designed for <span className="font-bold text-white">operational impact.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conference Program */}
      <section className="section-spacing bg-gradient-to-b from-[#1F2937] to-[#8B0000]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">Agenda</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Conference Program
            </h2>
          </div>

          {/* Day 1 */}
          <div className="mb-16">
            <div className="bg-gradient-to-br from-[#6A0DAD]/20 to-[#6A0DAD]/10 border border-[#6A0DAD]/30 rounded-2xl md:rounded-3xl overflow-hidden">
              <div className="bg-[#6A0DAD] p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-bold text-2xl md:text-3xl">Day 1 – Technology Foundations & Digital Defense</h3>
                  <div className="bg-[#FF9999]/20 rounded-full px-6 py-2 text-sm font-bold text-[#FF9999]">
                    September 10, 2026
                  </div>
                </div>
                <div className="space-y-4 md:space-y-6">
                  {day1Sessions.map((session, index) => (
                    <div key={index} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 bg-white/5 rounded-xl p-4 md:p-5">
                      <div className="text-[#FF9999] font-bold text-sm md:text-base mb-2">{session.time}</div>
                      <p className="text-base md:text-lg text-white/90">{session.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Day 2 */}
          <div className="mb-16">
            <div className="bg-gradient-to-br from-[#8B0000]/20 to-[#8B0000]/10 border border-white/20 rounded-2xl md:rounded-3xl overflow-hidden">
              <div className="bg-[#8B0000] p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-bold text-2xl md:text-3xl">Day 2 – Crime, Forensics & Solutions</h3>
                  <div className="bg-[#6A0DAD]/20 rounded-full px-6 py-2 text-sm font-bold text-white">
                    September 11, 2026
                  </div>
                </div>
                <div className="space-y-4 md:space-y-6">
                  {day2Sessions.map((session, index) => (
                    <div key={index} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 bg-white/10 rounded-xl p-4 md:p-5">
                      <div className="text-[#FF9999] font-bold text-sm md:text-base mb-2">{session.time}</div>
                      <p className="text-base md:text-lg text-white/90">{session.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Attends */}
      <section className="section-spacing bg-[#8B0000]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">Attendees</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Who Attends
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {attendees.map((attendee, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 flex items-start gap-3 hover:border-[#6A0DAD]/50 transition-colors"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#6A0DAD]/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 md:w-6 md:h-6 text-[#6A0DAD]" />
                </div>
                <span className="text-sm md:text-base lg:text-lg text-white/90">{attendee}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Investment Overview */}
      <section className="section-spacing bg-gradient-to-b from-[#8B0000] to-[#1F2937]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">Investment</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Event Investment Overview
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Venue */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-8 h-8 text-[#6A0DAD]" />
                <div>
                  <h3 className="font-display font-bold text-xl md:text-2xl mb-2">Venue</h3>
                  <p className="text-white/90">NYLO Las Colinas Hotel | Tapestry Collection by Hilton</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                  <span className="text-sm md:text-base">Continental Breakfast</span>
                  <span className="font-bold text-lg md:text-xl">$5,400</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                  <span className="text-sm md:text-base">Boxed Lunches</span>
                  <span className="font-bold text-lg md:text-xl">$7,000</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                  <span className="text-sm md:text-base">Service Charge (24%) & Tax (8.25%)</span>
                  <span className="font-bold text-lg md:text-xl">$4,244</span>
                </div>
                <div className="h-px w-full bg-white/20 my-4" />
                <div className="text-right">
                  <span className="text-sm md:text-base text-white/70">Estimated Total Per Day</span>
                  <span className="font-display font-bold text-2xl md:text-3xl text-[#6A0DAD]">$16,645</span>
                </div>
              </div>

              <div className="bg-[#6A0DAD]/20 border border-[#6A0DAD]/30 rounded-xl p-4">
                <h4 className="font-semibold text-lg mb-3">Venue Food & Beverage Commitment</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Minimum</span>
                    <span className="font-bold">$20,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gratuity</span>
                    <span className="font-bold">$4,800</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span className="font-bold">$2,046</span>
                  </div>
                </div>
                <div className="h-px w-full bg-[#6A0DAD]/30 my-3" />
                <div className="text-right font-display font-bold text-2xl text-white">
                  Total Venue Commitment
                  <span className="text-[#6A0DAD] ml-2">$26,846</span>
                </div>
              </div>
            </div>

            {/* Deposit */}
            <div className="bg-gradient-to-br from-[#FF9999]/20 to-[#FF9999]/10 border border-[#FF9999]/30 rounded-2xl md:rounded-3xl p-6 md:p-8">
              <h3 className="font-display font-bold text-xl md:text-2xl mb-6">Deposit Required</h3>
              <div className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-[#6A0DAD] mb-4">
                $6,711.50
              </div>
              <p className="text-base md:text-lg text-white/90">
                Every sponsorship dollar offsets costs and expands accessibility.
              </p>
              <div className="flex gap-4 mt-6">
                <Button 
                  size="lg" 
                  className="flex-1 bg-gradient-to-r from-[#FF9999] to-[#6A0DAD] hover:opacity-90 text-white font-bold text-lg"
                  onClick={() => document.getElementById('sponsors')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Sponsorship Levels
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="flex-1 border-2 border-[#6A0DAD] text-[#6A0DAD] hover:bg-[#6A0DAD]/10 font-bold text-lg"
                  onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Become a Sponsor
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship Levels */}
      <section id="sponsors" className="section-spacing bg-[#1F2937]">
        <div className="container-custom max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">Partnership</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Sponsorship Levels
            </h2>
            <p className="text-lg md:text-xl text-white/70 mb-12">
              Custom partnership packages available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Community Guardian */}
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border-2 border-white/10 transition-all hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000] to-[#1F2937]" />
              <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
                <div className="mb-6">
                  <h3 className="font-display font-bold text-xl md:text-2xl mb-2">Community Guardian</h3>
                  <div className="text-3xl md:text-4xl font-display font-bold text-[#6A0DAD] mb-4">$1,000</div>
                  <p className="text-sm md:text-base text-white/80">Sponsors 10 registrations</p>
                </div>

                <ul className="space-y-3 flex-grow">
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-[#6A0DAD] flex-shrink-0 mt-1" />
                    <span>Recognition in program materials</span>
                  </li>
                </ul>

                <Button 
                  className="w-full mt-6 bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20"
                  onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Select Level
                </Button>
              </div>
            </div>

            {/* Digital Defender */}
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border-2 border-[#6A0DAD] transition-all hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6A0DAD]/80 to-[#6A0DAD]/40" />
              <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
                <div className="mb-6">
                  <h3 className="font-display font-bold text-xl md:text-2xl mb-2">Digital Defender</h3>
                  <div className="text-3xl md:text-4xl font-display font-bold text-white mb-4">$5,000</div>
                  <p className="text-sm md:text-base text-white/80">Funds one youth technology lab</p>
                </div>

                <ul className="space-y-3 flex-grow">
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>All Community Guardian benefits</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>Logo placement on website and signage</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>Speaking opportunity</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>Two complimentary passes</span>
                  </li>
                </ul>

                <Button 
                  className="w-full mt-6 bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20"
                  onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Select Level
                </Button>
              </div>
            </div>

            {/* Technology Protector */}
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border-2 border-white/10 transition-all hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1F2937] to-[#8B0000]" />
              <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
                <div className="mb-6">
                  <h3 className="font-display font-bold text-xl md:text-2xl mb-2">Technology Protector</h3>
                  <div className="text-3xl md:text-4xl font-display font-bold text-[#6A0DAD] mb-4">$10,000</div>
                  <p className="text-sm md:text-base text-white/80">Sponsors law enforcement training track</p>
                </div>

                <ul className="space-y-3 flex-grow">
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-[#6A0DAD] flex-shrink-0 mt-1" />
                    <span>All Digital Defender benefits</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-[#6A0DAD] flex-shrink-0 mt-1" />
                    <span>Main stage recognition</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-[#6A0DAD] flex-shrink-0 mt-1" />
                    <span>VIP dinner access</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-[#6A0DAD] flex-shrink-0 mt-1" />
                    <span>Five complimentary passes</span>
                  </li>
                </ul>

                <Button 
                  className="w-full mt-6 bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20"
                  onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Select Level
                </Button>
              </div>
            </div>

            {/* Founding Partner */}
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border-2 border-[#FF9999] transition-all hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF9999]/80 via-[#6A0DAD] to-[#6A0DAD]/60" />
              <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-xl md:text-2xl mb-2">Founding Partner</h3>
                      <div className="text-3xl md:text-4xl font-display font-bold text-white mb-4">$25,000+</div>
                    </div>
                    <div className="bg-[#FF9999]/20 rounded-full px-3 py-1 text-xs font-bold text-[#FF9999]">
                      PREMIUM
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-white/80">Supports national scholarship fund + keynote recognition</p>
                </div>

                <ul className="space-y-3 flex-grow">
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>All Technology Protector benefits</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>Keynote speaking slot</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>Vendor booth + speaking opportunity</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>Prominent branding across all materials</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>15 complimentary passes</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm md:text-base text-white/90">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <span>Advisory board seat</span>
                  </li>
                </ul>

                <Button 
                  className="w-full mt-6 bg-[#FF9999]/20 hover:bg-[#FF9999]/30 text-white font-semibold border border-[#FF9999]/40"
                  onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Select Level
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Long-Term Impact */}
      <section className="section-spacing bg-[#8B0000]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-xs md:text-sm font-bold text-[#6A0DAD] uppercase tracking-widest mb-4">Our Impact</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Building National Digital Protection Infrastructure
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {impacts.map((impact, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#6A0DAD]/20 to-[#6A0DAD]/10 border border-[#6A0DAD]/30 rounded-xl md:rounded-2xl p-4 md:p-6"
              >
                <div className="flex items-start gap-3">
                  <Target className="w-6 h-6 text-[#6A0DAD] flex-shrink-0 mt-1" />
                  <p className="text-sm md:text-base lg:text-lg text-white/90">{impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-spacing bg-gradient-to-br from-[#1F2937] via-[#8B0000] to-[#8B0000]">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-[#1F2937] to-[#8B0000] border border-white/10 rounded-2xl md:rounded-3xl p-8 md:p-12 text-center">
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Stand With Guardian Tech Alliance
            </h2>

            <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed">
              Together we can ensure innovation strengthens security, enforcement remains effective, and the next generation is prepared to defend the digital landscape.
            </p>

            <div className="mb-8">
              <p className="text-2xl md:text-3xl font-bold text-[#6A0DAD] mb-4">
                Prevention. Protection. Workforce Readiness.
              </p>
              <p className="text-base md:text-lg text-white/80">Tagline</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-gradient-to-r from-[#FF9999] to-[#6A0DAD] hover:opacity-90 text-white font-bold text-lg px-10 py-4"
                onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Become a Sponsor
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto border-2 border-[#6A0DAD] text-[#6A0DAD] hover:bg-[#6A0DAD]/10 font-bold text-lg px-10 py-4"
                onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Request Conference Information
              </Button>
            </div>

            <div className="h-px w-full bg-white/10 my-6" />

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto border-2 border-white/20 text-white hover:bg-white/10 font-semibold text-lg px-10 py-4"
                onClick={() => document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Sponsor Inquiry Form
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto border-2 border-white/20 text-white hover:bg-white/10 font-semibold text-lg px-10 py-4"
                asChild
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsor Inquiry Form */}
      <section id="sponsor-form" className="section-spacing bg-[#1F2937]">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs md:text-sm font-bold text-[#FF9999] uppercase tracking-widest mb-4">Get In Touch</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Sponsorship Inquiry
            </h2>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="organization" className="text-base font-semibold mb-2">Organization Name</Label>
                <Input
                  id="organization"
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="Enter your organization name"
                  className="py-4"
                />
              </div>

              <div>
                <Label htmlFor="contactName" className="text-base font-semibold mb-2">Contact Name</Label>
                <Input
                  id="contactName"
                  type="text"
                  required
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  placeholder="Enter contact name"
                  className="py-4"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-base font-semibold mb-2">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email address"
                  className="py-4"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-base font-semibold mb-2">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter your phone number (optional)"
                  className="py-4"
                />
              </div>

              <div>
                <Label htmlFor="level" className="text-base font-semibold mb-2">Sponsorship Level Interest</Label>
                <select
                  id="level"
                  required
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  className="w-full px-4 py-4 border-2 border-border rounded-xl focus:outline-none focus:border-[#6A0DAD] bg-white"
                >
                  <option value="">Select sponsorship level</option>
                  <option value="community">$1,000 - Community Guardian</option>
                  <option value="digital">$5,000 - Digital Defender</option>
                  <option value="technology">$10,000 - Technology Protector</option>
                  <option value="founding">$25,000+ - Founding Partner</option>
                </select>
              </div>

              <div>
                <Label htmlFor="message" className="text-base font-semibold mb-2">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your interest (optional)"
                  rows={4}
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#FF9999] to-[#6A0DAD] hover:opacity-90 text-white font-bold text-lg py-4"
              >
                <Send className="w-5 h-5 mr-2" />
                Submit Sponsorship Inquiry
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F2937] border-t border-white/10">
        <div className="container-custom py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Organization */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-[#6A0DAD]" />
                <div>
                  <h3 className="font-display font-bold text-xl md:text-2xl">Guardian Tech Alliance</h3>
                  <p className="text-white/70">Digital Defense. Human Security.</p>
                </div>
              </div>
              <p className="text-base text-white/80 leading-relaxed">
                Strengthening communities through cybersecurity, digital forensics, and workforce development.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg mb-3">Contact</h4>
              <div className="flex items-center gap-2 mb-3">
                <Mail className="w-5 h-5 text-[#6A0DAD]" />
                <span className="text-white/90">info@guardiantechalliance.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#6A0DAD]" />
                <span className="text-white/90">713.239.9779</span>
              </div>
            </div>

            {/* Social */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg mb-3">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5 text-[#6A0DAD]" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5 text-[#6A0DAD]" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                  <Linkedin className="w-5 h-5 text-[#6A0DAD]" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5 text-[#6A0DAD]" />
                </a>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-2">
            <div className="h-px w-full bg-white/10 mb-2" />
            <div className="text-center text-sm text-white/60">
              <p>© {new Date().getFullYear()} Guardian Tech Alliance. All rights reserved.</p>
              <div className="flex justify-center gap-4 mt-2">
                <Link to="/privacy" className="hover:text-[#6A0DAD] transition-colors">Privacy Policy</Link>
                <span>•</span>
                <Link to="/terms" className="hover:text-[#6A0DAD] transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Events;