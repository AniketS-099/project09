import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { Lightbulb, Calendar } from "lucide-react";
import tipsIcon from "@/assets/tips-icon.jpg";

export function FarmingTips() {
  const { language } = useLanguage();

  const tips = [
    {
      id: 1,
      title: "Monsoon Care",
      titleHindi: "मानसून की देखभाल", 
      content: "Ensure proper drainage during heavy rains",
      contentHindi: "भारी बारिश के दौरान उचित जल निकासी सुनिश्चित करें",
      season: "Rainy",
      seasonHindi: "बारिश"
    },
    {
      id: 2,
      title: "Feed Quality",
      titleHindi: "चारे की गुणवत्ता",
      content: "Check fodder for mold before feeding",
      contentHindi: "खिलाने से पहले चारे में फफूंद की जांच करें", 
      season: "All Season",
      seasonHindi: "सभी मौसम"
    },
    {
      id: 3,
      title: "Health Check",
      titleHindi: "स्वास्थ्य जांच",
      content: "Regular vaccination schedule is important",
      contentHindi: "नियमित टीकाकरण अनुसूची महत्वपूर्ण है",
      season: "Monthly",
      seasonHindi: "मासिक"
    }
  ];

  return (
    <Card className="border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <img src={tipsIcon} alt="" className="w-6 h-6" />
          {language === 'hi' ? 'आज की सलाह' : 'Daily Tips'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {tips.map((tip) => (
          <div key={tip.id} className="p-3 bg-muted/50 rounded-lg border border-primary/10">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-sm">
                {language === 'hi' ? tip.titleHindi : tip.title}
              </h4>
              <Badge variant="secondary" className="text-xs">
                {language === 'hi' ? tip.seasonHindi : tip.season}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {language === 'hi' ? tip.contentHindi : tip.content}
            </p>
          </div>
        ))}
        
        <div className="mt-4 p-2 bg-primary/5 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 text-sm text-primary">
            <Calendar className="h-4 w-4" />
            <span>{language === 'hi' ? 'अगली सलाह कल आएगी' : 'New tips tomorrow'}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}