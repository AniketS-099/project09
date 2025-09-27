import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { Cloud, Sun, Droplets, Wind } from "lucide-react";
import weatherIcon from "@/assets/weather-icon.jpg";

export function WeatherCard() {
  const { t, language } = useLanguage();

  // Mock weather data - replace with real API
  const weatherData = {
    temperature: 28,
    condition: "Partly Cloudy",
    conditionHindi: "आंशिक बादल",
    humidity: 65,
    windSpeed: 12,
    rainfall: 0.2
  };

  return (
    <Card className="border-primary/20 bg-gradient-secondary">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <img src={weatherIcon} alt="" className="w-6 h-6" />
          {language === 'hi' ? 'मौसम की जानकारी' : 'Weather Info'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-primary" />
            <span className="text-2xl font-bold">{weatherData.temperature}°C</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {language === 'hi' ? weatherData.conditionHindi : weatherData.condition}
          </span>
        </div>
        
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="text-center">
            <Droplets className="h-4 w-4 text-blue-500 mx-auto mb-1" />
            <div className="font-medium">{weatherData.humidity}%</div>
            <div className="text-xs text-muted-foreground">
              {language === 'hi' ? 'नमी' : 'Humidity'}
            </div>
          </div>
          <div className="text-center">
            <Wind className="h-4 w-4 text-gray-500 mx-auto mb-1" />
            <div className="font-medium">{weatherData.windSpeed} km/h</div>
            <div className="text-xs text-muted-foreground">
              {language === 'hi' ? 'हवा' : 'Wind'}
            </div>
          </div>
          <div className="text-center">
            <Cloud className="h-4 w-4 text-blue-400 mx-auto mb-1" />
            <div className="font-medium">{weatherData.rainfall} mm</div>
            <div className="text-xs text-muted-foreground">
              {language === 'hi' ? 'बारिश' : 'Rain'}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}