import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/FeatureCard";
import { WeatherCard } from "@/components/WeatherCard";
import { FarmingTips } from "@/components/FarmingTips";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { ArrowRight, Users, TrendingUp, Phone } from "lucide-react";
import heroImage from "@/assets/hero-cattle-orange.jpg";
import aiCameraIcon from "@/assets/ai-camera-icon.jpg";
import speedIcon from "@/assets/speed-icon.jpg";
import offlineIcon from "@/assets/offline-icon.jpg";

export function HomePage() {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-primary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
                {t('home.title')}
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                {t('home.tagline')}
              </p>
              <Button 
                variant="hero" 
                size="lg" 
                asChild
                className="text-lg px-8 py-6 h-auto"
              >
                <Link to="/identify">
                  {t('home.cta')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Indian cattle in farm setting"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-foreground rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
              {t('home.features.title')}
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: aiCameraIcon, title: t('home.features.accurate'), desc: t('home.features.accurate.desc') },
              { icon: speedIcon, title: t('home.features.fast'), desc: t('home.features.fast.desc') },
              { icon: offlineIcon, title: t('home.features.offline'), desc: t('home.features.offline.desc') }
            ].map((feature, index) => (
              <div key={index} className="animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.desc}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farmer Dashboard Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="lg:col-span-2">
              <WeatherCard />
            </div>
            <div>
              <FarmingTips />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
            {language === 'hi' ? 'त्वरित सेवाएं' : 'Quick Services'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-6 text-center border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-card">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'hi' ? 'किसान समुदाय' : 'Farmer Community'}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {language === 'hi' ? 'अन्य किसानों से जुड़ें' : 'Connect with other farmers'}
              </p>
              <Button variant="outline" size="sm" className="w-full">
                {language === 'hi' ? 'समुदाय में शामिल हों' : 'Join Community'}
              </Button>
            </div>

            <div className="bg-card rounded-2xl p-6 text-center border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-card">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'hi' ? 'बाजार दर' : 'Market Prices'}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {language === 'hi' ? 'आज की दूध की कीमत' : "Today's milk prices"}
              </p>
              <Button variant="outline" size="sm" className="w-full">
                {language === 'hi' ? 'दरें देखें' : 'View Prices'}
              </Button>
            </div>

            <div className="bg-card rounded-2xl p-6 text-center border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-card">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'hi' ? 'पशु चिकित्सक' : 'Veterinarian'}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {language === 'hi' ? 'तुरंत सलाह पाएं' : 'Get instant advice'}
              </p>
              <Button variant="outline" size="sm" className="w-full">
                {language === 'hi' ? 'संपर्क करें' : 'Contact Now'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            {language === 'hi' ? 'तैयार हैं अपने पशु की नस्ल जानने के लिए?' : 'Ready to identify your cattle breed?'}
          </h2>
          <Button variant="cta" size="lg" asChild>
            <Link to="/identify">
              {t('home.cta')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}