import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ServiceCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  features: string[];
  ctaText?: string;
  ctaLink?: string;
}

const ServiceCard = ({
  title,
  description,
  imageSrc,
  imageAlt,
  features,
  ctaText,
  ctaLink,
}: ServiceCardProps) => {
  return (
    <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:scale-[1.02] bg-card">
      <div className="aspect-video overflow-hidden">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <CardContent className="p-6 space-y-4">
        <h3 className="font-display font-bold text-2xl text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="text-primary mr-2 mt-1">•</span>
              <span className="text-sm text-foreground/80">{feature}</span>
            </li>
          ))}
        </ul>
        {ctaText && ctaLink && (
          <Button
            asChild
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-button"
          >
            <a href={ctaLink}>{ctaText}</a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
