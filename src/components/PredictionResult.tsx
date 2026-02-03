import React from 'react';
import { TrendingUp, TrendingDown, Car, IndianRupee, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PredictionData } from './PredictionForm';

interface PredictionResultProps {
  prediction: number;
  inputData: PredictionData;
  onReset: () => void;
}

const PredictionResult: React.FC<PredictionResultProps> = ({
  prediction,
  inputData,
  onReset,
}) => {
  const depreciation = ((inputData.presentPrice - prediction) / inputData.presentPrice) * 100;
  const isGoodDeal = depreciation < 30;

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Main Price Display */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
          <Car className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-medium capitalize">
            {inputData.carName} ({inputData.year})
          </span>
        </div>
        
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm uppercase tracking-wider">
            Estimated Resale Value
          </p>
          <div className="flex items-center justify-center gap-2 animate-count-up">
            <IndianRupee className="w-10 h-10 text-accent" />
            <span className="text-6xl md:text-7xl font-display font-bold text-gradient-accent">
              {prediction.toFixed(2)}
            </span>
            <span className="text-2xl text-muted-foreground font-display">Lakhs</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Original Price
          </p>
          <p className="text-lg font-display font-semibold text-foreground">
            ₹{inputData.presentPrice.toFixed(2)}L
          </p>
        </div>
        
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Depreciation
          </p>
          <p className={`text-lg font-display font-semibold flex items-center justify-center gap-1 ${
            isGoodDeal ? 'text-green-400' : 'text-red-400'
          }`}>
            {isGoodDeal ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {depreciation.toFixed(1)}%
          </p>
        </div>
        
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Kms Driven
          </p>
          <p className="text-lg font-display font-semibold text-foreground">
            {(inputData.drivenKms / 1000).toFixed(0)}k
          </p>
        </div>
        
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Car Age
          </p>
          <p className="text-lg font-display font-semibold text-foreground">
            {new Date().getFullYear() - inputData.year} years
          </p>
        </div>
      </div>

      {/* Deal Assessment */}
      <div className={`glass-card p-6 border-l-4 ${
        isGoodDeal ? 'border-l-green-400' : 'border-l-amber-400'
      }`}>
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-full ${
            isGoodDeal ? 'bg-green-400/10' : 'bg-amber-400/10'
          }`}>
            {isGoodDeal ? (
              <TrendingUp className="w-6 h-6 text-green-400" />
            ) : (
              <TrendingDown className="w-6 h-6 text-amber-400" />
            )}
          </div>
          <div>
            <h4 className={`font-display font-semibold text-lg ${
              isGoodDeal ? 'text-green-400' : 'text-amber-400'
            }`}>
              {isGoodDeal ? 'Good Value Retention!' : 'Average Depreciation'}
            </h4>
            <p className="text-muted-foreground text-sm mt-1">
              {isGoodDeal
                ? 'This car has maintained its value well. A good investment if purchased at the right price.'
                : 'The depreciation is within expected range for this vehicle type and age.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      <Button
        onClick={onReset}
        variant="outline"
        className="w-full py-6 text-lg font-display border-border/50 hover:bg-secondary hover:border-primary/50 transition-all duration-300"
      >
        <RotateCcw className="w-5 h-5 mr-2" />
        Predict Another Car
      </Button>
    </div>
  );
};

export default PredictionResult;
