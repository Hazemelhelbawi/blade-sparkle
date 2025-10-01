import React, { useEffect } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Moon, Sun, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/contexts/AppContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Layout: React.FC = () => {
  const { theme, language, toggleTheme, setLanguage, t } = useApp();
  const location = useLocation();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Alt+H for Home
      if (e.altKey && e.key === "h") {
        e.preventDefault();
        window.location.href = "/";
      }
      // Alt+U for Users
      if (e.altKey && e.key === "u") {
        e.preventDefault();
        window.location.href = "/users";
      }
      // Alt+T for Theme toggle
      if (e.altKey && e.key === "t") {
        e.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [toggleTheme]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
                {t("appName")}
              </Link>
              
              <div className="hidden md:flex gap-6">
                <Link
                  to="/"
                  className={`text-sm font-medium transition-all duration-200 ${
                    isActive("/")
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t("home")} <span className="text-xs text-muted-foreground ml-1">(Alt+H)</span>
                </Link>
                <Link
                  to="/users"
                  className={`text-sm font-medium transition-all duration-200 ${
                    isActive("/users")
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t("users")} <span className="text-xs text-muted-foreground ml-1">(Alt+U)</span>
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Globe className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-popover">
                  <DropdownMenuItem
                    onClick={() => setLanguage("en")}
                    className={language === "en" ? "bg-accent" : ""}
                  >
                    English
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setLanguage("ar")}
                    className={language === "ar" ? "bg-accent" : ""}
                  >
                    العربية
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          <div className="md:hidden flex gap-4 pb-3">
            <Link
              to="/"
              className={`text-sm font-medium transition-all duration-200 ${
                isActive("/")
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("home")}
            </Link>
            <Link
              to="/users"
              className={`text-sm font-medium transition-all duration-200 ${
                isActive("/users")
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("users")}
            </Link>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
};
