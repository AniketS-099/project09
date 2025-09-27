import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link, useLocation } from "react-router-dom";
import { Beef, Home, Camera, BookOpen } from "lucide-react";

export function Navigation() {
  const { t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { href: "/", label: t('nav.home'), icon: Home },
    { href: "/identify", label: t('nav.identify'), icon: Camera },
    { href: "/breeds", label: t('nav.breeds'), icon: BookOpen },
  ];

  return (
    <header className="border-b bg-card shadow-soft sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-primary rounded-lg">
              <Beef className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-primary">PashuAI</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Button
                  key={item.href}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  asChild
                >
                  <Link to={item.href}>
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-3">
            <LanguageToggle />
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden mt-3 flex justify-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Button
                key={item.href}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to={item.href}>
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}