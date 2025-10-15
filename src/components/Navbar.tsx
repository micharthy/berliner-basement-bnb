import { Button } from "@/components/ui/button";
import { Building2, Menu, Heart, User, Mail, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, login, logout } = useAuth();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const backendResponse = await fetch('http://localhost:3000/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: tokenResponse.access_token }),
        });

        if (!backendResponse.ok) {
          throw new Error('Failed to authenticate with backend');
        }

        const { user: backendUser, token: sessionToken } = await backendResponse.json();

        login(backendUser, sessionToken);

      } catch (error) {
        console.error("Error during backend authentication:", error);
      }
    },
    onError: (error) => {
      console.error("Login Failed:", error);
    },
  });

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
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
            {user ? (
              <>
                <Button variant="ghost" size="icon" className="hidden md:flex">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => navigate("/inbox")}>
                  <Mail className="h-5 w-5" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Avatar>
                      <AvatarImage src={user.picture} alt={user.name} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate("/account")}>Profile</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/inbox")}>Inbox</DropdownMenuItem>
                    <DropdownMenuItem>Favorites</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button onClick={() => googleLogin()}>
                Sign in with Google
              </Button>
            )}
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
