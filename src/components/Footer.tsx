import { Building2, Instagram, Facebook, Twitter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-foreground">BerlinBasements</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted platform for finding unique basement spaces in Berlin.
            </p>
            <div className="flex gap-3">
              <button className="p-2 hover:bg-secondary rounded-full transition-colors">
                <Instagram className="h-5 w-5 text-muted-foreground" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-full transition-colors">
                <Facebook className="h-5 w-5 text-muted-foreground" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-full transition-colors">
                <Twitter className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Search Listings</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Neighborhoods</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Popular Spaces</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Hosting</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">List Your Space</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Host Resources</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Community Forum</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => navigate("/about")} className="hover:text-primary transition-colors">About Us</button></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><button onClick={() => navigate("/contact")} className="hover:text-primary transition-colors">Contact Us</button></li>
              <li><button onClick={() => navigate("/terms-of-service")} className="hover:text-primary transition-colors">Terms of Service</button></li>
              <li><button onClick={() => navigate("/privacy-policy")} className="hover:text-primary transition-colors">Privacy Policy</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © 2025 BerlinBasements. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
