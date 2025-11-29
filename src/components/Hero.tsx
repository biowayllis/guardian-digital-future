import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  children?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  variant?: "default" | "centered";
}

const Hero = ({
  title,
  subtitle,
  description,
  ctaText,
  ctaLink,
  children,
  imageSrc,
  imageAlt,
  variant = "default",
}: HeroProps) => {
  if (variant === "centered") {
    return (
      <section className="section-spacing bg-gradient-to-br from-background to-muted">
        <div className="container-custom text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-balance mb-6 animate-fade-up">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
              {subtitle}
            </p>
          )}
          {description && (
            <div className="bg-card shadow-lg rounded-2xl p-8 max-w-4xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <p className="text-lg leading-relaxed text-foreground/90">{description}</p>
            </div>
          )}
          {ctaText && ctaLink && (
            <div className="mt-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold text-lg px-8 py-6"
              >
                <a href={ctaLink}>{ctaText}</a>
              </Button>
            </div>
          )}
          {children}
        </div>
      </section>
    );
  }

  return (
    <section className="section-spacing">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-balance animate-fade-up">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xl md:text-2xl text-muted-foreground animate-fade-up" style={{ animationDelay: "0.1s" }}>
                {subtitle}
              </p>
            )}
            {description && (
              <div className="bg-card shadow-lg rounded-2xl p-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
                <p className="text-lg leading-relaxed text-foreground/90">{description}</p>
              </div>
            )}
            {ctaText && ctaLink && (
              <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-button font-semibold text-lg px-8"
                >
                  <a href={ctaLink}>{ctaText}</a>
                </Button>
              </div>
            )}
            {children}
          </div>
          {imageSrc && (
            <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <img
                src={imageSrc}
                alt={imageAlt || "Hero image"}
                className="rounded-2xl shadow-xl w-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
