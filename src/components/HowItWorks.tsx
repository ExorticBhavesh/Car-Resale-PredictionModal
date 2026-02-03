import React from 'react';
import { Database, Cpu, BarChart3, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: 'Data Collection',
    description: 'We collect comprehensive car data including brand, age, mileage, fuel type, and ownership history.',
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
  },
  {
    icon: Cpu,
    title: 'Feature Engineering',
    description: 'Advanced preprocessing transforms raw data into meaningful features for accurate predictions.',
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
  {
    icon: BarChart3,
    title: 'Model Training',
    description: 'Regression models learn patterns from historical data using Scikit-learn algorithms.',
    color: 'text-green-400',
    bgColor: 'bg-green-400/10',
  },
  {
    icon: Sparkles,
    title: 'Price Prediction',
    description: 'The trained model analyzes your inputs to predict the most accurate resale value.',
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          How It <span className="text-gradient-primary">Works</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Our machine learning pipeline uses advanced regression algorithms to deliver accurate price predictions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
      <div
            key={index}
            className="glass-card p-6 relative group hover:border-primary/30 transition-all duration-300"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Step number */}
            <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center">
              <span className="text-sm font-display font-bold text-primary">
                {index + 1}
              </span>
            </div>

            {/* Icon */}
            <div className={`${step.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
              <step.icon className={`w-7 h-7 ${step.color}`} />
            </div>

            {/* Content */}
            <h3 className="font-display font-semibold text-lg text-foreground mb-2">
              {step.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {step.description}
            </p>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-border" />
            )}
          </div>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="mt-16 text-center">
        <p className="text-sm text-muted-foreground mb-4">Powered by</p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'React'].map((tech) => (
            <div
              key={tech}
              className="px-4 py-2 rounded-full bg-secondary/50 border border-border/50 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all duration-300"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
