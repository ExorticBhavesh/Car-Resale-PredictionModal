"""
Feature Engineering Module
Creates advanced features for better predictions
"""

import pandas as pd
import numpy as np
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class FeatureEngineer:
    """
    Advanced feature engineering for car price prediction
    """
    
    def __init__(self):
        self.current_year = datetime.now().year
        
    def transform(self, df):
        """
        Create engineered features from input data
        """
        try:
            df_copy = df.copy()
            
            # Age-based features
            df_copy = self._create_age_features(df_copy)
            
            # Mileage features
            df_copy = self._create_mileage_features(df_copy)
            
            # Price features
            df_copy = self._create_price_features(df_copy)
            
            # Categorical interaction features
            df_copy = self._create_interaction_features(df_copy)
            
            # Polynomial features
            df_copy = self._create_polynomial_features(df_copy)
            
            # Depreciation features
            df_copy = self._create_depreciation_features(df_copy)
            
            logger.info(f"Feature engineering complete. Total features: {len(df_copy.columns)}")
            
            return df_copy
            
        except Exception as e:
            logger.error(f"Error in feature engineering: {str(e)}")
            raise
    
    def _create_age_features(self, df):
        """Create age-related features"""
        if 'Year' in df.columns:
            # Car age
            df['Car_Age'] = self.current_year - df['Year']
            
            # Age categories
            df['Age_Category'] = pd.cut(
                df['Car_Age'],
                bins=[0, 3, 7, 12, float('inf')],
                labels=[0, 1, 2, 3]  # New, Recent, Old, Very Old
            ).astype(int)
            
            # Age squared (non-linear depreciation)
            df['Car_Age_Squared'] = df['Car_Age'] ** 2
            
            # Is new car (less than 3 years)
            df['Is_New_Car'] = (df['Car_Age'] <= 3).astype(int)
            
        return df
    
    def _create_mileage_features(self, df):
        """Create mileage-related features"""
        if 'Kms_Driven' in df.columns and 'Car_Age' in df.columns:
            # Average kilometers per year
            df['Kms_Per_Year'] = df['Kms_Driven'] / (df['Car_Age'] + 1)  # +1 to avoid division by zero
            
            # Mileage category
            df['Mileage_Category'] = pd.cut(
                df['Kms_Driven'],
                bins=[0, 30000, 70000, 120000, float('inf')],
                labels=[0, 1, 2, 3]  # Low, Medium, High, Very High
            ).astype(int)
            
            # Usage intensity (kms per year category)
            df['Usage_Intensity'] = pd.cut(
                df['Kms_Per_Year'],
                bins=[0, 10000, 15000, 20000, float('inf')],
                labels=[0, 1, 2, 3]  # Light, Normal, Heavy, Extreme
            ).astype(int)
            
            # Log of kilometers (reduce skewness)
            df['Kms_Driven_Log'] = np.log1p(df['Kms_Driven'])
            
        return df
    
    def _create_price_features(self, df):
        """Create price-related features"""
        if 'Present_Price' in df.columns:
            # Price categories
            df['Price_Category'] = pd.cut(
                df['Present_Price'],
                bins=[0, 5, 10, 20, float('inf')],
                labels=[0, 1, 2, 3]  # Economy, Mid-range, Premium, Luxury
            ).astype(int)
            
            # Log of price (reduce skewness)
            df['Present_Price_Log'] = np.log1p(df['Present_Price'])
            
            # Price per year of age
            if 'Car_Age' in df.columns:
                df['Price_Per_Year'] = df['Present_Price'] / (df['Car_Age'] + 1)
        
        return df
    
    def _create_interaction_features(self, df):
        """Create interaction features"""
        # Fuel type and transmission interaction
        if 'Fuel_Type' in df.columns and 'Transmission' in df.columns:
            df['Fuel_Trans_Interaction'] = df['Fuel_Type'].astype(str) + '_' + df['Transmission'].astype(str)
            # Encode the interaction
            df['Fuel_Trans_Code'] = pd.Categorical(df['Fuel_Trans_Interaction']).codes
            df.drop('Fuel_Trans_Interaction', axis=1, inplace=True)
        
        # Seller type and owner interaction
        if 'Seller_Type' in df.columns and 'Owner' in df.columns:
            df['Seller_Owner_Interaction'] = df['Seller_Type'] * (df['Owner'] + 1)
        
        # Age and mileage interaction
        if 'Car_Age' in df.columns and 'Kms_Driven' in df.columns:
            df['Age_Mileage_Interaction'] = df['Car_Age'] * df['Kms_Driven']
        
        return df
    
    def _create_polynomial_features(self, df):
        """Create polynomial features for key variables"""
        # Present price squared
        if 'Present_Price' in df.columns:
            df['Present_Price_Squared'] = df['Present_Price'] ** 2
            df['Present_Price_Cubed'] = df['Present_Price'] ** 3
        
        # Kilometers squared
        if 'Kms_Driven' in df.columns:
            df['Kms_Driven_Squared'] = df['Kms_Driven'] ** 2
        
        return df
    
    def _create_depreciation_features(self, df):
        """Create depreciation-related features"""
        if 'Present_Price' in df.columns and 'Car_Age' in df.columns:
            # Estimated annual depreciation rate
            # Assuming average depreciation of 15% per year
            base_depreciation_rate = 0.15
            df['Estimated_Depreciation_Rate'] = base_depreciation_rate * (1 + df['Car_Age'] / 10)
            
            # Expected value based on standard depreciation
            df['Standard_Depreciated_Value'] = df['Present_Price'] * ((1 - base_depreciation_rate) ** df['Car_Age'])
        
        # Owner impact on depreciation
        if 'Owner' in df.columns:
            # Each additional owner reduces value by ~5%
            df['Owner_Depreciation_Factor'] = 1 - (df['Owner'] * 0.05)
        
        return df
    
    def get_feature_names(self, df):
        """Get list of all feature names"""
        return df.columns.tolist()
    
    def get_feature_importance_mapping(self):
        """Get mapping of features to their importance categories"""
        return {
            'critical': ['Car_Age', 'Present_Price', 'Kms_Driven', 'Fuel_Type', 'Transmission'],
            'important': ['Seller_Type', 'Owner', 'Kms_Per_Year', 'Age_Category'],
            'supportive': ['Price_Category', 'Mileage_Category', 'Usage_Intensity'],
            'experimental': ['Fuel_Trans_Code', 'Age_Mileage_Interaction', 'Present_Price_Squared']
        }


class AdvancedFeatureSelector:
    """
    Select most important features using various techniques
    """
    
    def __init__(self, method='correlation'):
        self.method = method
        self.selected_features = []
        
    def select_features(self, df, target_col, n_features=20):
        """
        Select top n features based on specified method
        """
        if self.method == 'correlation':
            return self._correlation_selection(df, target_col, n_features)
        elif self.method == 'variance':
            return self._variance_selection(df, n_features)
        else:
            return df.columns.tolist()
    
    def _correlation_selection(self, df, target_col, n_features):
        """Select features based on correlation with target"""
        if target_col not in df.columns:
            return df.columns.tolist()
        
        # Calculate correlations
        correlations = df.corr()[target_col].abs().sort_values(ascending=False)
        
        # Select top n features
        selected = correlations.head(n_features + 1).index.tolist()
        
        # Remove target column from selection
        if target_col in selected:
            selected.remove(target_col)
        
        self.selected_features = selected[:n_features]
        return self.selected_features
    
    def _variance_selection(self, df, n_features):
        """Select features based on variance"""
        # Calculate variance for numerical columns
        variances = df.var().sort_values(ascending=False)
        
        # Select top n features
        self.selected_features = variances.head(n_features).index.tolist()
        return self.selected_features
    
    def transform(self, df):
        """Transform dataframe to include only selected features"""
        if not self.selected_features:
            return df
        
        available_features = [f for f in self.selected_features if f in df.columns]
        return df[available_features]