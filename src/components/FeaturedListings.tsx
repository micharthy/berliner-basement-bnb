import { useState, useEffect } from "react";
import ListingCard from "./ListingCard";

const FeaturedListings = () => {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/listings");
        const data = await response.json();
        setListings(data);
      } catch (error) {
        console.error("Error fetching listings:", error);
      }
    };

    fetchListings();
  }, []);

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
            <ListingCard key={listing.id} {...listing} image_url="/placeholder.svg" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;

