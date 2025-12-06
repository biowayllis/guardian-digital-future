import { Card, CardContent } from "@/components/ui/card";

interface PartnerCardProps {
  name: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
}

const PartnerCard = ({ name, bio, imageSrc, imageAlt }: PartnerCardProps) => {
  return (
    <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:scale-[1.02] bg-card">
      <div className="aspect-square overflow-hidden">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <CardContent className="p-6 space-y-3">
        <h3 className="font-display font-bold text-xl text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
      </CardContent>
    </Card>
  );
};

export default PartnerCard;
