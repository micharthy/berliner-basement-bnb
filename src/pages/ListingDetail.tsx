import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, MapPin, Users, ArrowLeft, Wifi, Plug, Lock, Thermometer } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Mock data - would come from API/database
const mockListings = [
  {
    id: 1,
    image_url: "/src/assets/listing-1.jpg",
    title: "Cozy Kreuzberg Storage Space",
    location: "Kreuzberg, Berlin",
    price_per_month: 299,
    rating: 4.8,
    reviews: 42,
    capacity: 2,
    type: "Storage",
    description: "A beautifully renovated basement space in the heart of Kreuzberg. Perfect for storage or a small workshop. Features include climate control, 24/7 access, and security monitoring.",
    size: 25,
    amenities: ["WiFi", "Electricity", "Security", "Climate Control"],
    host: {
      name: "Anna Schmidt",
      joined: "2022",
      verified: true,
    },
  },
  {
    id: 2,
    image_url: "/src/assets/listing-2.jpg",
    title: "Spacious Mitte Workspace",
    location: "Mitte, Berlin",
    price_per_month: 450,
    rating: 4.9,
    reviews: 67,
    capacity: 4,
    type: "Workspace",
    description: "Modern basement workspace ideal for creative projects or small business operations. High ceilings, natural light from windows, and excellent soundproofing.",
    size: 45,
    amenities: ["WiFi", "Electricity", "Security", "Climate Control"],
    host: {
      name: "Michael Weber",
      joined: "2021",
      verified: true,
    },
  },
];

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isBooking, setIsBooking] = useState(false);

  // Find listing by ID
  const listing = mockListings.find((l) => l.id === Number(id));

  if (!listing) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Listing not found</h1>
          <Button onClick={() => navigate("/explore")}>Back to Explore</Button>
        </div>
      </div>
    );
  }

  const handleBookingRequest = async () => {
    setIsBooking(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Booking request sent!",
      description: "The host will review your request and get back to you soon.",
    });
    
    setIsBooking(false);
  };

  const amenityIcons = {
    WiFi: Wifi,
    Electricity: Plug,
    Security: Lock,
    "Climate Control": Thermometer,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/explore")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Explore
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden">
              <img
                src={listing.image_url}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-4 right-4 bg-card text-card-foreground shadow-lg">
                {listing.type}
              </Badge>
            </div>

            {/* Title and Location */}
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {listing.title}
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-medium">{listing.rating}</span>
                  <span>({listing.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{listing.location}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold mb-3">About this space</h2>
              <p className="text-muted-foreground leading-relaxed">
                {listing.description}
              </p>
            </div>

            {/* Details */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Space details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Size</p>
                    <p className="font-semibold">{listing.size} m²</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Capacity</p>
                    <p className="font-semibold flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      Up to {listing.capacity} people
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Amenities</h2>
                <div className="grid grid-cols-2 gap-3">
                  {listing.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity as keyof typeof amenityIcons];
                    return (
                      <div key={amenity} className="flex items-center gap-2">
                        {Icon && <Icon className="h-5 w-5 text-primary" />}
                        <span>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Host Info */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Hosted by {listing.host.name}</h2>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-semibold">
                    {listing.host.name.charAt(0)}
                  </div>
                  <div>
                    <button
                      onClick={() => navigate(`/profile/${listing.id}`)}
                      className="font-medium hover:underline text-foreground"
                    >
                      {listing.host.name}
                    </button>
                    <p className="text-sm text-muted-foreground">
                      Joined in {listing.host.joined}
                    </p>
                    {listing.host.verified && (
                      <Badge variant="secondary" className="mt-2">
                        Verified Host
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8 shadow-lg">
              <CardContent className="p-6 space-y-4">
                <div className="pb-4 border-b border-border">
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold">€{listing.price_per_month}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-medium">{listing.rating}</span>
                    <span className="text-muted-foreground">({listing.reviews} reviews)</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <p className="font-medium">{listing.location}</p>
                  </div>
                  
                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm text-muted-foreground mb-1">Space type</p>
                    <p className="font-medium">{listing.type}</p>
                  </div>
                </div>

                <Button
                  onClick={handleBookingRequest}
                  disabled={isBooking}
                  className="w-full"
                  size="lg"
                >
                  {isBooking ? "Sending request..." : "Request Booking"}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  You won't be charged yet
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ListingDetail;
