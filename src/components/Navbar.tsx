import { Button } from "@/components/ui/button";
import { Building2, Menu, Heart, User, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">BerlinBasements</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => navigate("/explore")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Explore
            </button>
            <button 
              onClick={() => navigate("/list-your-space")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              List Your Space
            </button>
            <button 
              onClick={() => navigate("/about")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              About
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => navigate("/inbox")}>
              <Mail className="h-5 w-5" />
            </Button>
            <Button variant="outline" onClick={() => navigate("/account")}>
              <User className="h-4 w-4" />
              My Account
            </Button>
            <Button size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
