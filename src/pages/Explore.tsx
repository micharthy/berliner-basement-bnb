import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";
import listing1 from "@/assets/listing-1.jpg";
import listing2 from "@/assets/listing-2.jpg";
import listing3 from "@/assets/listing-3.jpg";
import listing4 from "@/assets/listing-4.jpg";

const allListings = [
  {
    id: 1,
    image_url: listing1,
    title: "Industrial Loft Bedroom",
    location: "Kreuzberg, Berlin",
    price_per_month: 850,
    rating: 4.9,
    reviews: 127,
    capacity: 2,
    type: "Living",
  },
  {
    id: 2,
    image_url: listing2,
    title: "Creative Workspace Studio",
    location: "Friedrichshain, Berlin",
    price_per_month: 680,
    rating: 4.8,
    reviews: 94,
    capacity: 4,
    type: "Office",
  },
  {
    id: 3,
    image_url: listing3,
    title: "Music Production Studio",
    location: "Neukölln, Berlin",
    price_per_month: 920,
    rating: 5.0,
    reviews: 156,
    capacity: 6,
    type: "Studio",
  },
  {
    id: 4,
    image_url: listing4,
    title: "Private Fitness Center",
    location: "Prenzlauer Berg, Berlin",
    price_per_month: 1100,
    rating: 4.7,
    reviews: 83,
    capacity: 8,
    type: "Fitness",
  },
  {
    id: 5,
    image_url: listing1,
    title: "Cozy Storage Space",
    location: "Mitte, Berlin",
    price_per_month: 450,
    rating: 4.6,
    reviews: 65,
    capacity: 1,
    type: "Storage",
  },
  {
    id: 6,
    image_url: listing2,
    title: "Artist Workshop",
    location: "Kreuzberg, Berlin",
    price_per_month: 780,
    rating: 4.9,
    reviews: 112,
    capacity: 3,
    type: "Studio",
  },
];

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [selectedType, setSelectedType] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredListings = allListings.filter((listing) => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = listing.price_per_month >= priceRange[0] && listing.price_per_month <= priceRange[1];
    const matchesType = selectedType === "all" || listing.type === selectedType;
    const matchesLocation = selectedLocation === "all" || listing.location.includes(selectedLocation);
    
    return matchesSearch && matchesPrice && matchesType && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Explore Basements</h1>
          <p className="text-muted-foreground">Discover your perfect underground space in Berlin</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-80 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-card border border-border rounded-lg p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Filters</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setPriceRange([0, 1500]);
                    setSelectedType("all");
                    setSelectedLocation("all");
                  }}
                >
                  Clear all
                </Button>
              </div>

              {/* Search */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by title or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Location Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Location</label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="All locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All locations</SelectItem>
                    <SelectItem value="Kreuzberg">Kreuzberg</SelectItem>
                    <SelectItem value="Friedrichshain">Friedrichshain</SelectItem>
                    <SelectItem value="Neukölln">Neukölln</SelectItem>
                    <SelectItem value="Prenzlauer Berg">Prenzlauer Berg</SelectItem>
                    <SelectItem value="Mitte">Mitte</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Type Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Type</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All types</SelectItem>
                    <SelectItem value="Living">Living</SelectItem>
                    <SelectItem value="Office">Office</SelectItem>
                    <SelectItem value="Studio">Studio</SelectItem>
                    <SelectItem value="Fitness">Fitness</SelectItem>
                    <SelectItem value="Storage">Storage</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="space-y-4">
                <label className="text-sm font-medium text-foreground">
                  Price Range: €{priceRange[0]} - €{priceRange[1]}/month
                </label>
                <Slider
                  min={0}
                  max={1500}
                  step={50}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="w-full"
                />
              </div>
            </div>
          </aside>

          {/* Listings Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                {filteredListings.length} {filteredListings.length === 1 ? 'space' : 'spaces'} found
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </div>

            {filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <ListingCard key={listing.id} {...listing} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">No spaces match your filters</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setPriceRange([0, 1500]);
                    setSelectedType("all");
                    setSelectedLocation("all");
                  }}
                  className="mt-4"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Explore;
