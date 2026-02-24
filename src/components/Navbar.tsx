import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import guardianLogo from "@/assets/guardian-tech-logo-transparent.png";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navLinks = [{
    to: "/",
    label: "Home"
  }, {
    to: "/about",
    label: "About"
  }, {
    to: "/offerings",
    label: "Offerings"
  }, {
    to: "/events",
    label: "Events"
  }, {
    to: "/engagement",
    label: "Engagement"
  }, {
    to: "/partners",
    label: "Partners"
  }, {
    to: "/contact",
    label: "Contact"
  }, {
    to: "/donate",
    label: "Donate Now"
  }];
  return <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isOpen ? "bg-background/95 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img alt="Guardian Tech Alliance Logo" className="h-16 w-auto" style={{
            filter: 'drop-shadow(0 3px 12px rgba(0, 0, 0, 0.35))'
          }} src="/lovable-uploads/4095013b-7c0b-4038-bdf1-c17ec15263bd.webp" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map(link => <NavLink key={link.to} to={link.to} className={`px-4 py-2 transition-colors relative group ${scrolled ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white"}`} activeClassName={`${scrolled ? "text-primary" : "text-white"} font-semibold`}>
                {link.label}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${scrolled ? "bg-primary" : "bg-white"}`} />
              </NavLink>)}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <Button className={`font-button font-semibold ${scrolled ? "bg-primary hover:bg-primary/90 text-primary-foreground" : "bg-white hover:bg-white/90 text-foreground"}`}>
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className={`lg:hidden p-2 transition-colors ${scrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"}`}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && <div className="lg:hidden py-4 border-t border-border animate-fade-in bg-background/95 backdrop-blur-md">
            <div className="flex flex-col space-y-2">
              {navLinks.map(link => <NavLink key={link.to} to={link.to} onClick={() => setIsOpen(false)} className="px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted/50 rounded-md transition-colors" activeClassName="text-primary font-semibold bg-muted">
                  {link.label}
                </NavLink>)}
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold mx-4 mt-4">
                Book Now
              </Button>
            </div>
          </div>}
      </div>
    </nav>;
};
export default Navbar;