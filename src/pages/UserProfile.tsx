import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, MapPin, ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";

// Mock user data
const mockUsers = [
  {
    id: 1,
    name: "Anna Schmidt",
    joined: "2022",
    verified: true,
    bio: "Berlin local with a passion for sharing spaces and building community. I believe in sustainable living and helping others find affordable solutions in our beautiful city.",
    totalReviews: 42,
    averageRating: 4.8,
    responseRate: 95,
    responseTime: "within an hour",
  },
  {
    id: 2,
    name: "Michael Weber",
    joined: "2021",
    verified: true,
    bio: "Property owner in Mitte with several basement spaces available for creative and business use. Always happy to work with reliable tenants.",
    totalReviews: 67,
    averageRating: 4.9,
    responseRate: 98,
    responseTime: "within a few hours",
  },
];

// Mock reviews
const mockReviews = [
  {
    id: 1,
    userId: 1,
    reviewerName: "Thomas M.",
    rating: 5,
    date: "March 2024",
    comment: "Anna was incredibly helpful and responsive. The space was exactly as described and perfect for my needs. Highly recommend!",
  },
  {
    id: 2,
    userId: 1,
    reviewerName: "Sarah K.",
    rating: 4.5,
    date: "February 2024",
    comment: "Great experience overall. Anna made the process very smooth and was always available to answer questions.",
  },
  {
    id: 3,
    userId: 1,
    reviewerName: "David L.",
    rating: 5,
    date: "January 2024",
    comment: "Professional and trustworthy host. The basement space exceeded my expectations. Will definitely work with Anna again.",
  },
  {
    id: 4,
    userId: 2,
    reviewerName: "Lisa R.",
    rating: 5,
    date: "March 2024",
    comment: "Michael is an excellent host! Very professional and the workspace is fantastic. Great communication throughout.",
  },
  {
    id: 5,
    userId: 2,
    reviewerName: "Jonas P.",
    rating: 4.8,
    date: "February 2024",
    comment: "Wonderful experience renting from Michael. The space is well-maintained and exactly what we needed for our startup.",
  },
];

// Mock user listings
const mockUserListings = [
  {
    id: 1,
    ownerId: 1,
    image_url: "/src/assets/listing-1.jpg",
    title: "Cozy Kreuzberg Storage Space",
    location: "Kreuzberg, Berlin",
    price_per_month: 299,
    rating: 4.8,
    reviews: 42,
    capacity: 2,
    type: "Storage" as const,
  },
  {
    id: 2,
    ownerId: 2,
    image_url: "/src/assets/listing-2.jpg",
    title: "Spacious Mitte Workspace",
    location: "Mitte, Berlin",
    price_per_month: 450,
    rating: 4.9,
    reviews: 67,
    capacity: 4,
    type: "Workspace" as const,
  },
  {
    id: 3,
    ownerId: 2,
    image_url: "/src/assets/listing-3.jpg",
    title: "Modern Prenzlauer Berg Studio",
    location: "Prenzlauer Berg, Berlin",
    price_per_month: 380,
    rating: 4.7,
    reviews: 28,
    capacity: 3,
    type: "Studio" as const,
  },
];

const UserProfile = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const user = mockUsers.find((u) => u.id === Number(userId));
  const userReviews = mockReviews.filter((r) => r.userId === Number(userId));
  const userListings = mockUserListings.filter((l) => l.ownerId === Number(userId));

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">User not found</h1>
          <Button onClick={() => navigate("/explore")}>Back to Explore</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        {/* User Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-4xl font-bold flex-shrink-0">
                {user.name.charAt(0)}
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-foreground">{user.name}</h1>
                    {user.verified && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground">Member since {user.joined}</p>
                </div>

                <p className="text-foreground leading-relaxed max-w-2xl">{user.bio}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Rating</p>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-semibold">{user.averageRating}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Reviews</p>
                    <p className="font-semibold">{user.totalReviews}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Response rate</p>
                    <p className="font-semibold">{user.responseRate}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Response time</p>
                    <p className="font-semibold">{user.responseTime}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Listings and Reviews */}
        <Tabs defaultValue="listings" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="listings">
              Listings ({userListings.length})
            </TabsTrigger>
            <TabsTrigger value="reviews">
              Reviews ({userReviews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings" className="mt-6">
            {userListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userListings.map((listing) => (
                  <ListingCard key={listing.id} {...listing} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground">No listings yet</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-4">
              {userReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-foreground">{review.reviewerName}</p>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="font-semibold">{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default UserProfile;
