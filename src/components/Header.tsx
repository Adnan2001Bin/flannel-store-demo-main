import { Link } from "react-router-dom";
import { Search, User, Heart, ShoppingBag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Catalog", path: "/catalog" },
    { name: "Cart", path: "/cart" },
    { name: "Black Friday", path: "/black-friday" },
    { name: "Christmas", path: "/christmas" },
    { name: "New", path: "/new" },
    { name: "Beauty", path: "/beauty" },
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Junior", path: "/junior" },
    { name: "Designers", path: "/designers" },
    { name: "Outlet", path: "/outlet" },
    { name: "Flannels", path: "/flannels" },
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="bg-neon text-foreground py-2 px-4 text-center text-sm font-medium">
        Black Friday - £100 Voucher When You Spend £500* Shop Now - T&Cs Apply
      </div>

      {/* Main Header */}
      <header className="bg-header text-header-foreground sticky top-0 z-50">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-4 border-b border-white/10">
            <Link to="/" className="flex items-center gap-3 text-2xl font-bold tracking-wider">
              <img src="/favicon.svg" alt="Flannels" className="h-8 w-8" />
              FLANNELS
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Shop by product or designer"
                  className="pl-10 bg-white/10 border-white/20 text-header-foreground placeholder:text-white/60"
                />
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button className="text-sm hover:text-neon transition-colors">
                £ GBP
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:text-neon outline-none">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-background border-white/10 text-foreground">
                  <DropdownMenuLabel>{isAuthenticated ? `Hi, ${user?.name}` : "My Account"}</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/10" />
                  {isAuthenticated ? (
                    <>
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="cursor-pointer hover:bg-white/10 hover:text-neon w-full flex items-center">
                          Admin Panel
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer hover:bg-white/10 hover:text-neon w-full flex items-center" onClick={logout}>
                        Logout
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <DropdownMenuItem asChild>
                        <Link to="/login" className="cursor-pointer hover:bg-white/10 hover:text-neon w-full flex items-center">
                          Sign In
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/signup" className="cursor-pointer hover:bg-white/10 hover:text-neon w-full flex items-center">
                          Create Account
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="ghost" size="icon" className="hover:text-neon">
                <Heart className="h-5 w-5" />
              </Button>
              <Link to="/cart">
                <Button variant="ghost" size="icon" className="hover:text-neon relative">
                  <ShoppingBag className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 bg-neon text-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    1
                  </span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <nav className="py-3">
            <ul className="flex items-center justify-center gap-8">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className={`text-sm font-medium hover:text-neon transition-colors ${link.name === "Outlet" ? "text-neon" : ""}`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
