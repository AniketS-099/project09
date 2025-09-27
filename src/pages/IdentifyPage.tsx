import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { Upload, Camera, Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BreedResult {
  breed: string;
  confidence: number;
  breedHindi?: string;
}

export function IdentifyPage() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<BreedResult[] | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResults(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const analyzeImage = async () => {
    if (!selectedImage) {
      toast({
        title: "No Image Selected",
        description: "Please select an image first",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate API call - replace with actual API integration
    setTimeout(() => {
      const mockResults: BreedResult[] = [
        { breed: "Gir", confidence: 92, breedHindi: "गिर" },
        { breed: "Sahiwal", confidence: 78, breedHindi: "साहीवाल" },
        { breed: "Red Sindhi", confidence: 65, breedHindi: "लाल सिंधी" }
      ];
      setResults(mockResults);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis Complete!",
        description: "Breed identification successful",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('identify.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('identify.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="border-primary/20 animate-fade-in">
            <CardHeader>
              <CardTitle className="text-center text-xl">
                {language === 'hi' ? 'तस्वीर अपलोड करें' : 'Upload Image'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                {selectedImage ? (
                  <div className="space-y-4">
                    <img 
                      src={selectedImage} 
                      alt="Selected animal" 
                      className="max-h-48 md:max-h-64 mx-auto rounded-lg object-cover w-full"
                    />
                    <Button 
                      variant="outline" 
                      onClick={handleUploadClick}
                      className="w-full text-base py-3"
                    >
                      <Upload className="mr-2 h-5 w-5" />
                      {language === 'hi' ? 'दूसरी तस्वीर चुनें' : 'Choose Different Photo'}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="mx-auto w-20 h-20 bg-gradient-secondary rounded-full flex items-center justify-center">
                      <Camera className="h-10 w-10 text-primary" />
                    </div>
                    <div className="space-y-4">
                      <p className="text-muted-foreground text-lg">
                        {language === 'hi' ? 'अपने गाय/भैंस की तस्वीर अपलोड करने के लिए क्लिक करें' : 'Click to upload an image of your cattle or buffalo'}
                      </p>
                      <Button onClick={handleUploadClick} className="w-full text-lg py-4">
                        <Upload className="mr-2 h-5 w-5" />
                        {t('identify.upload')}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              <Button 
                variant="hero" 
                size="lg" 
                onClick={analyzeImage}
                disabled={!selectedImage || isAnalyzing}
                className="w-full text-lg py-4"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {language === 'hi' ? 'विश्लेषण हो रहा है...' : 'Analyzing...'}
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    {t('identify.analyze')}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-center">{t('identify.results.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              {!results && !isAnalyzing && (
                <div className="text-center py-16 text-muted-foreground">
                  <Camera className="mx-auto h-16 w-16 mb-6 opacity-50" />
                  <p className="text-lg">
                    {language === 'hi' ? 'तस्वीर अपलोड करें और परिणाम देखने के लिए विश्लेषण करें' : 'Upload an image and click analyze to see results'}
                  </p>
                </div>
              )}
              
              {isAnalyzing && (
                <div className="text-center py-16">
                  <Loader2 className="mx-auto h-16 w-16 animate-spin text-primary mb-6" />
                  <p className="text-muted-foreground text-lg">
                    {language === 'hi' ? 'आपकी तस्वीर का विश्लेषण हो रहा है...' : 'Analyzing your image...'}
                  </p>
                </div>
              )}

              {results && (
                <div className="space-y-4">
                  {results.map((result, index) => (
                    <div 
                      key={index}
                      className={`p-4 rounded-lg border ${
                        index === 0 
                          ? 'bg-gradient-secondary border-primary/30' 
                          : 'bg-muted/50 border-border'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {result.breed}
                            {result.breedHindi && (
                              <span className="text-muted-foreground ml-2">
                                ({result.breedHindi})
                              </span>
                            )}
                          </h3>
                          {index === 0 && (
                            <p className="text-sm text-primary font-medium">
                              Most Likely Match
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">
                            {result.confidence}%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {t('identify.confidence')}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}