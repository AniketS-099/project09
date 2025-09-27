import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link, useLocation } from "react-router-dom";
import { Home, Camera, BookOpen, Plus } from "lucide-react";

export function MobileBottomNav() {
  const { t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { href: "/", label: t('nav.home'), icon: Home },
    { href: "/identify", label: t('nav.identify'), icon: Camera },
    { href: "/breeds", label: t('nav.breeds'), icon: BookOpen },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-primary/20 shadow-lg z-50">
      <div className="flex justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex flex-col items-center py-3 px-4 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
              }`}
            >
              <Icon className={`h-6 w-6 mb-1 ${isActive ? 'scale-110' : ''} transition-transform`} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
        <button className="flex flex-col items-center py-3 px-4 text-muted-foreground">
          <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center mb-1">
            <Plus className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-xs font-medium">More</span>
        </button>
      </div>
    </div>
  );
}