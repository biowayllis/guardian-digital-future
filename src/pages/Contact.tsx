import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import getInTouchImage from "@/assets/get-in-touch.jpg";

const Contact = () => {
  return (
    <div>
      {/* Header Section */}
      <section className="relative section-spacing overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="container-custom text-center relative z-10">
          <span className="inline-block text-sm font-button font-semibold text-accent uppercase tracking-widest mb-4 animate-fade-up">Get In Touch</span>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-7xl mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Contact{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[hsl(168,70%,45%)]">
              Us
            </span>
          </h1>
          <p className="text-xl text-background/70 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Ready to start your journey? We're here to help you every step of the way.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <div className="space-y-8 animate-fade-up">
              <div>
                <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">Reach Out</span>
                <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">Get In Touch</h2>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  Whether you're interested in our training programs, looking to partner with us, or
                  just want to learn more about what we do, we'd love to hear from you.
                </p>
              </div>

              <div className="space-y-4">
                {/* Phone - Navy */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-[hsl(203,78%,25%)]/10 to-transparent border border-[hsl(203,78%,45%)]/20 hover:border-[hsl(203,78%,45%)]/40 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-[hsl(203,78%,32%)] to-[hsl(210,80%,22%)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-button font-semibold text-lg mb-1">Phone</h3>
                    <a
                      href="tel:7132399779"
                      className="text-foreground/80 hover:text-primary transition-colors"
                    >
                      713.239.9779
                    </a>
                  </div>
                </div>

                {/* Email - Teal */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-[hsl(168,70%,40%)]/10 to-transparent border border-[hsl(168,70%,45%)]/20 hover:border-[hsl(168,70%,45%)]/40 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-[hsl(168,70%,40%)] to-[hsl(175,65%,30%)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-button font-semibold text-lg mb-1">Email</h3>
                    <a
                      href="mailto:engage@guardiantechalliance.com"
                      className="text-foreground/80 hover:text-primary transition-colors break-all"
                    >
                      engage@guardiantechalliance.com
                    </a>
                  </div>
                </div>

                {/* Location - Purple */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-[hsl(270,60%,35%)]/10 to-transparent border border-[hsl(270,60%,50%)]/20 hover:border-[hsl(270,60%,50%)]/40 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-[hsl(270,60%,40%)] to-[hsl(280,55%,32%)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-button font-semibold text-lg mb-1">Location</h3>
                    <p className="text-foreground/80">Serving communities nationwide</p>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 mix-blend-multiply" />
                <img
                  src={getInTouchImage}
                  alt="Diverse hands reaching together symbolizing community connection"
                  className="w-full object-cover"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-card to-muted/50 p-8 md:p-10 rounded-3xl shadow-2xl border border-border animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="font-display font-bold text-2xl mb-2">Send Us a Message</h3>
              <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you shortly.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-button font-semibold text-primary uppercase tracking-widest mb-4">Availability</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl">Office Hours</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Weekdays - Amber */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(38,80%,50%)] to-[hsl(28,85%,45%)] p-8 animate-fade-up">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2 text-white">Weekdays</h3>
              <p className="text-white/80 text-lg">Monday - Friday: 9:00 AM - 6:00 PM</p>
            </div>

            {/* Weekends - Navy */}
            <div className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(203,78%,25%)] to-[hsl(210,80%,18%)] p-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2 text-white">Weekends</h3>
              <p className="text-white/80 text-lg">Saturday - Sunday: By appointment</p>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mt-8 text-center">
            All times are in Central Time (CT). We typically respond to inquiries within 24-48 hours.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;