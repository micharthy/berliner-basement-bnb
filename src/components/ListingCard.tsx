import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ListingCardProps {
  id?: number;
  image_url: string;
  title: string;
  location: string;
  price_per_month: number;
  rating: number;
  reviews: number;
  capacity: number;
  type: string;
}

const ListingCard = ({
  id,
  image_url,
  title,
  location,
  price_per_month,
  rating,
  reviews,
  capacity,
  type,
}: ListingCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (id) {
      navigate(`/listing/${id}`);
    }
  };

  return (
    <Card 
      className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 cursor-pointer"
      onClick={handleClick}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image_url}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <Badge className="absolute top-3 right-3 bg-card text-card-foreground shadow-lg">
          {type}
        </Badge>
      </div>
      <CardContent className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg text-foreground line-clamp-1">{title}</h3>
          <div className="flex items-center gap-1 text-sm whitespace-nowrap">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="font-medium">{rating}</span>
            <span className="text-muted-foreground">({reviews})</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{location}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>Up to {capacity} people</span>
        </div>

        <div className="pt-2 flex items-baseline gap-1">
          <span className="text-2xl font-bold text-foreground">€{price_per_month}</span>
          <span className="text-muted-foreground">/month</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ListingCard;
