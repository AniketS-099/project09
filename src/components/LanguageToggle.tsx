import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
      className="border-primary/20 hover:border-primary/40 hover:bg-primary/5"
    >
      <Globe className="mr-2 h-4 w-4" />
      {language === 'en' ? 'हिंदी' : 'English'}
    </Button>
  );
}