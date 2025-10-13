import ListingCard from "./ListingCard";
import listing1 from "@/assets/listing-1.jpg";
import listing2 from "@/assets/listing-2.jpg";
import listing3 from "@/assets/listing-3.jpg";
import listing4 from "@/assets/listing-4.jpg";

const listings = [
  {
    id: 1,
    image: listing1,
    title: "Industrial Loft Bedroom",
    location: "Kreuzberg, Berlin",
    price: 850,
    rating: 4.9,
    reviews: 127,
    capacity: 2,
    type: "Living",
  },
  {
    id: 2,
    image: listing2,
    title: "Creative Workspace Studio",
    location: "Friedrichshain, Berlin",
    price: 680,
    rating: 4.8,
    reviews: 94,
    capacity: 4,
    type: "Office",
  },
  {
    id: 3,
    image: listing3,
    title: "Music Production Studio",
    location: "Neukölln, Berlin",
    price: 920,
    rating: 5.0,
    reviews: 156,
    capacity: 6,
    type: "Studio",
  },
  {
    id: 4,
    image: listing4,
    title: "Private Fitness Center",
    location: "Prenzlauer Berg, Berlin",
    price: 1100,
    rating: 4.7,
    reviews: 83,
    capacity: 8,
    type: "Fitness",
  },
];

const FeaturedListings = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-foreground mb-3">Featured Basements</h2>
          <p className="text-lg text-muted-foreground">
            Handpicked spaces that offer the best of Berlin's underground scene
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
