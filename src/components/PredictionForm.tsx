import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Car, Fuel, Calendar, Gauge, Users, Settings } from 'lucide-react';

interface PredictionFormProps {
  onPredict: (data: PredictionData) => void;
  isLoading: boolean;
}

export interface PredictionData {
  carName: string;
  year: number;
  presentPrice: number;
  drivenKms: number;
  fuelType: string;
  sellingType: string;
  transmission: string;
  owner: number;
}

const carBrands = [
  'ritz', 'sx4', 'ciaz', 'wagon r', 'swift', 'vitara brezza', 's cross',
  'alto 800', 'ertiga', 'dzire', '800', 'alto k10', 'ignis', 'fortuner',
  'innova', 'corolla altis', 'etios cross', 'etios g', 'etios liva',
  'city', 'brio', 'jazz', 'amaze', 'i20', 'grand i10', 'i10', 'eon',
  'xcent', 'creta', 'verna', 'land cruiser'
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 25 }, (_, i) => currentYear - i);

const PredictionForm: React.FC<PredictionFormProps> = ({ onPredict, isLoading }) => {
  const [formData, setFormData] = useState<PredictionData>({
    carName: '',
    year: currentYear - 3,
    presentPrice: 8,
    drivenKms: 30000,
    fuelType: 'Petrol',
    sellingType: 'Dealer',
    transmission: 'Manual',
    owner: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(formData);
  };

  const updateField = (field: keyof PredictionData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Car Brand */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <Car className="w-4 h-4 text-primary" />
            Car Brand
          </Label>
          <Select
            value={formData.carName}
            onValueChange={(value) => updateField('carName', value)}
          >
            <SelectTrigger className="glass-card border-border/50 focus:ring-primary">
              <SelectValue placeholder="Select car brand" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {carBrands.map((brand) => (
                <SelectItem key={brand} value={brand} className="capitalize">
                  {brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Year */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            Manufacturing Year
          </Label>
          <Select
            value={formData.year.toString()}
            onValueChange={(value) => updateField('year', parseInt(value))}
          >
            <SelectTrigger className="glass-card border-border/50 focus:ring-primary">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border max-h-60">
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Present Price */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <span className="text-primary font-bold">₹</span>
            Present Price (Lakhs)
          </Label>
          <Input
            type="number"
            step="0.01"
            min="0"
            value={formData.presentPrice}
            onChange={(e) => updateField('presentPrice', parseFloat(e.target.value) || 0)}
            className="glass-card border-border/50 focus:ring-primary"
            placeholder="e.g., 8.5"
          />
        </div>

        {/* Kilometers Driven */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <Gauge className="w-4 h-4 text-primary" />
            Kilometers Driven
          </Label>
          <Input
            type="number"
            min="0"
            value={formData.drivenKms}
            onChange={(e) => updateField('drivenKms', parseInt(e.target.value) || 0)}
            className="glass-card border-border/50 focus:ring-primary"
            placeholder="e.g., 45000"
          />
        </div>

        {/* Fuel Type */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <Fuel className="w-4 h-4 text-primary" />
            Fuel Type
          </Label>
          <Select
            value={formData.fuelType}
            onValueChange={(value) => updateField('fuelType', value)}
          >
            <SelectTrigger className="glass-card border-border/50 focus:ring-primary">
              <SelectValue placeholder="Select fuel type" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="Petrol">Petrol</SelectItem>
              <SelectItem value="Diesel">Diesel</SelectItem>
              <SelectItem value="CNG">CNG</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Selling Type */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            Seller Type
          </Label>
          <Select
            value={formData.sellingType}
            onValueChange={(value) => updateField('sellingType', value)}
          >
            <SelectTrigger className="glass-card border-border/50 focus:ring-primary">
              <SelectValue placeholder="Select seller type" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="Dealer">Dealer</SelectItem>
              <SelectItem value="Individual">Individual</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Transmission */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <Settings className="w-4 h-4 text-primary" />
            Transmission
          </Label>
          <Select
            value={formData.transmission}
            onValueChange={(value) => updateField('transmission', value)}
          >
            <SelectTrigger className="glass-card border-border/50 focus:ring-primary">
              <SelectValue placeholder="Select transmission" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="Manual">Manual</SelectItem>
              <SelectItem value="Automatic">Automatic</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Owner */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            Number of Previous Owners
          </Label>
          <Select
            value={formData.owner.toString()}
            onValueChange={(value) => updateField('owner', parseInt(value))}
          >
            <SelectTrigger className="glass-card border-border/50 focus:ring-primary">
              <SelectValue placeholder="Select owners" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="0">First Owner</SelectItem>
              <SelectItem value="1">Second Owner</SelectItem>
              <SelectItem value="2">Third Owner</SelectItem>
              <SelectItem value="3">Fourth+ Owner</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading || !formData.carName}
        className="w-full py-6 text-lg font-display font-semibold bg-gradient-to-r from-primary to-electric-glow hover:from-primary/90 hover:to-electric-glow/90 glow-primary transition-all duration-300 hover:scale-[1.02]"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Predicting...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Car className="w-5 h-5" />
            Predict Price
          </span>
        )}
      </Button>
    </form>
  );
};

export default PredictionForm;
