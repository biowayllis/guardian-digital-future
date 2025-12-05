import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MapPin } from "lucide-react";
import getInTouchImage from "@/assets/get-in-touch.jpg";

const Contact = () => {
  return (
    <div>
      {/* Header Section */}
      <section className="section-spacing bg-gradient-to-br from-background to-muted">
        <div className="container-custom text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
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
                <h2 className="font-display font-bold text-3xl mb-6">Get In Touch</h2>
                <p className="text-lg text-foreground/90 leading-relaxed mb-8">
                  Whether you're interested in our training programs, looking to partner with us, or
                  just want to learn more about what we do, we'd love to hear from you.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone className="w-6 h-6 text-primary" />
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

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail className="w-6 h-6 text-primary" />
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

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-button font-semibold text-lg mb-1">Location</h3>
                    <p className="text-foreground/80">Serving communities nationwide</p>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl mt-8">
              <img
                  src={getInTouchImage}
                  alt="Diverse hands reaching together symbolizing community connection"
                  className="w-full object-cover"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card p-8 rounded-2xl shadow-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="font-display font-bold text-2xl mb-6">Send Us a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="section-spacing bg-muted/30">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl mb-6">Office Hours</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-xl">
              <h3 className="font-button font-semibold text-lg mb-2">Weekdays</h3>
              <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
            </div>
            <div className="bg-card p-6 rounded-xl">
              <h3 className="font-button font-semibold text-lg mb-2">Weekends</h3>
              <p className="text-muted-foreground">Saturday - Sunday: By appointment</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            All times are in Central Time (CT). We typically respond to inquiries within 24-48 hours.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
