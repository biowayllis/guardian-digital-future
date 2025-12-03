import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";
import guardianLogo from "@/assets/guardian-tech-logo-transparent.png";

const Footer = () => {
  const quickLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/offerings", label: "Services" },
    { to: "/partners", label: "Partners" },
    { to: "/contact", label: "Contact" },
    { to: "/donate", label: "Donate" },
  ];

  return (
    <footer className="bg-gradient-to-br from-secondary via-secondary to-secondary/90 text-secondary-foreground">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Logo & Mission */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img 
                src={guardianLogo} 
                alt="Guardian Tech Alliance Logo" 
                className="h-16 w-auto"
                style={{ filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.15))' }}
              />
            </Link>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed">
              Empowering communities through technology—training veterans, students, and career
              changers while integrating trauma-informed wellness to build safer digital futures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Connect</h4>
            <div className="space-y-3">
              <p className="text-sm text-secondary-foreground/80">
                <strong>Phone:</strong>{" "}
                <a href="tel:7132399779" className="hover:text-primary transition-colors">
                  713.239.9779
                </a>
              </p>
              <p className="text-sm text-secondary-foreground/80">
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:pnewton@guardiantechalliance.com"
                  className="hover:text-primary transition-colors"
                >
                  pnewton@guardiantechalliance.com
                </a>
              </p>
              <div className="flex space-x-4 pt-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-foreground/60 hover:text-primary transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-foreground/60 hover:text-primary transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-foreground/60 hover:text-primary transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} Guardian Tech Alliance. All rights reserved. |{" "}
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
