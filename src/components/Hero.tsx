import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-basement.jpg";

const Hero = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    navigate('/explore');
  };

  return (
    <section className="relative h-[600px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      <div className="container relative mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            Find Your Perfect Basement Space in Berlin
          </h1>
          <p className="text-xl text-white/90">
            Discover unique underground spaces for living, working, or creating in Germany's vibrant capital.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 bg-white p-3 rounded-xl shadow-2xl">
            <div className="flex-1 flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Berlin, Germany"
                className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button size="lg" variant="hero" className="whitespace-nowrap" onClick={handleSearch}>
              <Search className="h-5 w-5" />
              Search Spaces
            </Button>
          </div>

          <div className="flex gap-8 text-white/90 text-sm">
            <div>
              <div className="text-2xl font-bold text-white">500+</div>
              <div>Listed Spaces</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">1,200+</div>
              <div>Happy Renters</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">98%</div>
              <div>Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
