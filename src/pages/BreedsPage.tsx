import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { MapPin, Milk, Star, Search, Filter } from "lucide-react";
import { useState } from "react";
import girCattle from "@/assets/gir-cattle.jpg";
import murrahBuffalo from "@/assets/murrah-buffalo.jpg";
import sahiwalCattle from "@/assets/sahiwal-cattle.jpg";

interface Breed {
  id: string;
  name: string;
  nameHindi: string;
  origin: string;
  originHindi: string;
  milkYield: string;
  features: string[];
  featuresHindi: string[];
  image: string;
}

const breeds: Breed[] = [
  {
    id: "gir",
    name: "Gir",
    nameHindi: "गिर",
    origin: "Gujarat, India",
    originHindi: "गुजरात, भारत",
    milkYield: "10-12 liters/day",
    features: ["Heat resistant", "Good milk quality", "Docile nature"],
    featuresHindi: ["गर्मी प्रतिरोधी", "अच्छी दूध गुणवत्ता", "शांत स्वभाव"],
    image: girCattle
  },
  {
    id: "murrah",
    name: "Murrah Buffalo",
    nameHindi: "मुर्रा भैंस",
    origin: "Haryana, Punjab",
    originHindi: "हरियाणा, पंजाब",
    milkYield: "12-15 liters/day",
    features: ["High milk yield", "Rich milk fat", "Hardy breed"],
    featuresHindi: ["उच्च दूध उत्पादन", "समृद्ध दूध वसा", "मजबूत नस्ल"],
    image: murrahBuffalo
  },
  {
    id: "sahiwal",
    name: "Sahiwal",
    nameHindi: "साहीवाल",
    origin: "Punjab, Pakistan",
    originHindi: "पंजाब, पाकिस्तान",
    milkYield: "8-10 liters/day",
    features: ["Disease resistant", "Good for hot climate", "High butterfat"],
    featuresHindi: ["रोग प्रतिरोधी", "गर्म जलवायु के लिए अच्छा", "उच्च मक्खन वसा"],
    image: sahiwalCattle
  },
  {
    id: "kankrej",
    name: "Kankrej",
    nameHindi: "कांकरेज",
    origin: "Gujarat, Rajasthan",
    originHindi: "गुजरात, राजस्थान",
    milkYield: "6-8 liters/day",
    features: ["Drought resistant", "Strong build", "Good for plowing"],
    featuresHindi: ["सूखा प्रतिरोधी", "मजबूत शरीर", "हल चलाने के लिए अच्छा"],
    image: girCattle
  },
  {
    id: "tharparkar",
    name: "Tharparkar",
    nameHindi: "थारपारकर",
    origin: "Rajasthan, Gujarat",
    originHindi: "राजस्थान, गुजरात",
    milkYield: "8-10 liters/day",
    features: ["Desert adapted", "White color", "Milk production"],
    featuresHindi: ["रेगिस्तान अनुकूलित", "सफेद रंग", "दूध उत्पादन"],
    image: sahiwalCattle
  },
  {
    id: "red-sindhi",
    name: "Red Sindhi",
    nameHindi: "लाल सिंधी",
    origin: "Sindh, Pakistan",
    originHindi: "सिंध, पाकिस्तान",
    milkYield: "7-9 liters/day",
    features: ["Red color", "Heat tolerant", "Good milk quality"],
    featuresHindi: ["लाल रंग", "गर्मी सहनशील", "अच्छी दूध गुणवत्ता"],
    image: sahiwalCattle
  }
];

export function BreedsPage() {
  const { t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filteredBreeds = breeds.filter(breed => {
    const matchesSearch = breed.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         breed.nameHindi.includes(searchTerm);
    const matchesFilter = filterType === "all" || 
                         (filterType === "cattle" && !breed.name.toLowerCase().includes("buffalo")) ||
                         (filterType === "buffalo" && breed.name.toLowerCase().includes("buffalo"));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cattle & Buffalo Breeds
            {language === 'hi' && (
              <span className="block text-2xl md:text-3xl mt-2">
                गाय और भैंस की नस्लें
              </span>
            )}
          </h1>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-8"></div>
          
          {/* Search and Filter */}
          <div className="max-w-md mx-auto space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'नस्ल खोजें...' : 'Search breeds...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary/30 bg-card text-lg"
              />
            </div>
            
            <div className="flex justify-center space-x-2">
              <Button
                variant={filterType === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType("all")}
              >
                {language === 'hi' ? 'सभी' : 'All'}
              </Button>
              <Button
                variant={filterType === "cattle" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType("cattle")}
              >
                {language === 'hi' ? 'गाय' : 'Cattle'}
              </Button>
              <Button
                variant={filterType === "buffalo" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType("buffalo")}
              >
                {language === 'hi' ? 'भैंस' : 'Buffalo'}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBreeds.map((breed, index) => (
            <Card key={breed.id} className="group hover:shadow-card transition-all duration-300 border-primary/10 hover:border-primary/30 overflow-hidden animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
              <CardHeader className="pb-4">
                <div className="aspect-video bg-gradient-secondary rounded-lg mb-4 overflow-hidden">
                  <img 
                    src={breed.image} 
                    alt={breed.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardTitle className="text-center">
                  {language === 'hi' ? breed.nameHindi : breed.name}
                  {language === 'hi' && (
                    <div className="text-sm font-normal text-muted-foreground mt-1">
                      ({breed.name})
                    </div>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2 text-primary" />
                  <span>{t('breed.origin')}: </span>
                  <span className="ml-1">
                    {language === 'hi' ? breed.originHindi : breed.origin}
                  </span>
                </div>
                
                <div className="flex items-center text-sm">
                  <Milk className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-muted-foreground">{t('breed.milkYield')}: </span>
                  <span className="ml-1 font-medium">{breed.milkYield}</span>
                </div>

                <div>
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Star className="h-4 w-4 mr-2 text-primary" />
                    <span>{t('breed.features')}:</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(language === 'hi' ? breed.featuresHindi : breed.features).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}