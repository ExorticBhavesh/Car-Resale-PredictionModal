import React, { useState } from 'react';
import CarBackground from '@/components/CarBackground';
import PredictionForm, { PredictionData } from '@/components/PredictionForm';
import PredictionResult from '@/components/PredictionResult';
import HowItWorks from '@/components/HowItWorks';
import { predictCarPrice, modelMetrics } from '@/lib/carPricePredictor';
import { Car, TrendingUp, Database, Zap } from 'lucide-react';

const Index = () => {
  const [prediction, setPrediction] = useState<number | null>(null);
  const [inputData, setInputData] = useState<PredictionData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async (data: PredictionData) => {
    setIsLoading(true);
    
    // Simulate API call delay for realism
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const result = predictCarPrice(data);
    setPrediction(result);
    setInputData(data);
    setIsLoading(false);
  };

  const handleReset = () => {
    setPrediction(null);
    setInputData(null);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Car Background */}
      <CarBackground />

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <header className="pt-8 pb-4 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                <Car className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Car<span className="text-gradient-primary">Price</span>ML
              </h1>
            </div>
          </div>
        </header>

        {/* Main Prediction Section */}
        <main className="px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Hero Text */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
                Predict Your Car's
                <br />
                <span className="text-gradient-primary">Resale Value</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Powered by Machine Learning algorithms trained on real market data. 
                Get instant, accurate price predictions for any used car.
              </p>
            </div>

            {/* Stats Banner */}
            <div className="grid grid-cols-3 gap-4 mb-12">
              {[
                { icon: Database, label: 'Training Data', value: `${modelMetrics.trainingDataSize}+ Cars` },
                { icon: TrendingUp, label: 'R² Score', value: modelMetrics.r2Score.toFixed(2) },
                { icon: Zap, label: 'Accuracy', value: modelMetrics.accuracy },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="glass-card p-4 text-center hover:border-primary/30 transition-all duration-300"
                >
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                  <p className="text-lg font-display font-semibold text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Prediction Card */}
            <div className="glass-card p-8 md:p-10 glow-primary">
              {prediction === null ? (
                <>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-display font-semibold text-foreground mb-2">
                      Enter Car Details
                    </h3>
                    <p className="text-muted-foreground">
                      Fill in the form below to get an AI-powered price prediction
                    </p>
                  </div>
                  <PredictionForm onPredict={handlePredict} isLoading={isLoading} />
                </>
              ) : (
                <PredictionResult
                  prediction={prediction}
                  inputData={inputData!}
                  onReset={handleReset}
                />
              )}
            </div>
          </div>
        </main>

        {/* How It Works Section */}
        <section className="px-4 pb-20">
          <div className="max-w-6xl mx-auto">
            <HowItWorks />
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 py-8 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-muted-foreground text-sm">
              Built with React, TypeScript & Machine Learning by Bhavesh Chaudhary 
            </p>
            <p className="text-muted-foreground/50 text-xs mt-2">
               Car Price Prediction with ML
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
