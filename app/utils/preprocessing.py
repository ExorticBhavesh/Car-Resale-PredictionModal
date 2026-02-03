"""
Data Preprocessing Module
Handles data cleaning, validation, and transformation
"""

import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder, StandardScaler
import logging

logger = logging.getLogger(__name__)

class DataPreprocessor:
    """
    Advanced data preprocessing for car price prediction
    """
    
    def __init__(self):
        self.label_encoders = {}
        self.scaler = StandardScaler()
        self.categorical_columns = ['Fuel_Type', 'Seller_Type', 'Transmission']
        self.numerical_columns = ['Year', 'Present_Price', 'Kms_Driven', 'Owner']
        self.fitted = False
        
    def fit(self, df):
        """Fit preprocessor on training data"""
        try:
            # Fit label encoders
            for col in self.categorical_columns:
                if col in df.columns:
                    le = LabelEncoder()
                    le.fit(df[col].astype(str))
                    self.label_encoders[col] = le
            
            # Fit scaler on numerical columns
            if all(col in df.columns for col in self.numerical_columns):
                self.scaler.fit(df[self.numerical_columns])
            
            self.fitted = True
            logger.info("Preprocessor fitted successfully")
            
        except Exception as e:
            logger.error(f"Error fitting preprocessor: {str(e)}")
            raise
    
    def transform(self, df):
        """Transform data using fitted preprocessor"""
        try:
            df_copy = df.copy()
            
            # Handle missing values
            df_copy = self._handle_missing_values(df_copy)
            
            # Validate data types
            df_copy = self._validate_data_types(df_copy)
            
            # Handle outliers
            df_copy = self._handle_outliers(df_copy)
            
            # Encode categorical variables
            for col in self.categorical_columns:
                if col in df_copy.columns:
                    if col in self.label_encoders:
                        # Use fitted encoder
                        df_copy[col] = self.label_encoders[col].transform(df_copy[col].astype(str))
                    else:
                        # Create new encoder if not fitted
                        le = LabelEncoder()
                        df_copy[col] = le.fit_transform(df_copy[col].astype(str))
                        self.label_encoders[col] = le
            
            return df_copy
            
        except Exception as e:
            logger.error(f"Error transforming data: {str(e)}")
            raise
    
    def fit_transform(self, df):
        """Fit and transform data"""
        self.fit(df)
        return self.transform(df)
    
    def _handle_missing_values(self, df):
        """Handle missing values in dataset"""
        # Fill numerical missing values with median
        for col in self.numerical_columns:
            if col in df.columns:
                if df[col].isnull().any():
                    df[col].fillna(df[col].median(), inplace=True)
        
        # Fill categorical missing values with mode
        for col in self.categorical_columns:
            if col in df.columns:
                if df[col].isnull().any():
                    df[col].fillna(df[col].mode()[0], inplace=True)
        
        return df
    
    def _validate_data_types(self, df):
        """Ensure correct data types"""
        # Numerical columns
        for col in ['Year', 'Kms_Driven', 'Owner']:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors='coerce')
        
        if 'Present_Price' in df.columns:
            df['Present_Price'] = pd.to_numeric(df['Present_Price'], errors='coerce')
        
        # Categorical columns
        for col in self.categorical_columns:
            if col in df.columns:
                df[col] = df[col].astype(str)
        
        return df
    
    def _handle_outliers(self, df):
        """Handle outliers using IQR method"""
        for col in self.numerical_columns:
            if col in df.columns and col != 'Owner':
                Q1 = df[col].quantile(0.25)
                Q3 = df[col].quantile(0.75)
                IQR = Q3 - Q1
                
                lower_bound = Q1 - 3 * IQR
                upper_bound = Q3 + 3 * IQR
                
                # Cap outliers instead of removing
                df[col] = df[col].clip(lower=lower_bound, upper=upper_bound)
        
        return df
    
    def inverse_transform_categorical(self, df, columns=None):
        """Inverse transform categorical columns"""
        if columns is None:
            columns = self.categorical_columns
        
        df_copy = df.copy()
        
        for col in columns:
            if col in df_copy.columns and col in self.label_encoders:
                df_copy[col] = self.label_encoders[col].inverse_transform(df_copy[col].astype(int))
        
        return df_copy
    
    def get_feature_stats(self, df):
        """Get statistical summary of features"""
        stats = {
            'numerical': df[self.numerical_columns].describe().to_dict(),
            'categorical': {}
        }
        
        for col in self.categorical_columns:
            if col in df.columns:
                stats['categorical'][col] = df[col].value_counts().to_dict()
        
        return stats


class DataValidator:
    """
    Validate input data for predictions
    """
    
    @staticmethod
    def validate_year(year):
        """Validate year input"""
        current_year = pd.Timestamp.now().year
        if not isinstance(year, (int, float)):
            raise ValueError("Year must be a number")
        if year < 1980 or year > current_year:
            raise ValueError(f"Year must be between 1980 and {current_year}")
        return int(year)
    
    @staticmethod
    def validate_price(price):
        """Validate price input"""
        if not isinstance(price, (int, float)):
            raise ValueError("Price must be a number")
        if price <= 0:
            raise ValueError("Price must be positive")
        if price > 10000:  # Assuming prices in lakhs
            raise ValueError("Price seems unrealistic (max 100 crore)")
        return float(price)
    
    @staticmethod
    def validate_kms(kms):
        """Validate kilometers driven"""
        if not isinstance(kms, (int, float)):
            raise ValueError("Kilometers must be a number")
        if kms < 0:
            raise ValueError("Kilometers cannot be negative")
        if kms > 1000000:
            raise ValueError("Kilometers seems unrealistic (max 10 lakh)")
        return int(kms)
    
    @staticmethod
    def validate_owner(owner):
        """Validate owner count"""
        if not isinstance(owner, (int, float)):
            raise ValueError("Owner count must be a number")
        if owner < 0 or owner > 3:
            raise ValueError("Owner count must be between 0 and 3")
        return int(owner)
    
    @staticmethod
    def validate_categorical(value, allowed_values, field_name):
        """Validate categorical input"""
        if value not in allowed_values:
            raise ValueError(f"{field_name} must be one of {allowed_values}")
        return value
    
    @classmethod
    def validate_input(cls, data):
        """Validate complete input data"""
        validated = {}
        
        # Validate year
        if 'Year' in data:
            validated['Year'] = cls.validate_year(data['Year'])
        
        # Validate price
        if 'Present_Price' in data:
            validated['Present_Price'] = cls.validate_price(data['Present_Price'])
        
        # Validate kilometers
        if 'Kms_Driven' in data:
            validated['Kms_Driven'] = cls.validate_kms(data['Kms_Driven'])
        
        # Validate owner
        if 'Owner' in data:
            validated['Owner'] = cls.validate_owner(data['Owner'])
        
        # Validate fuel type
        if 'Fuel_Type' in data:
            allowed = ['Petrol', 'Diesel', 'CNG']
            validated['Fuel_Type'] = cls.validate_categorical(
                data['Fuel_Type'], allowed, 'Fuel Type'
            )
        
        # Validate seller type
        if 'Seller_Type' in data:
            allowed = ['Dealer', 'Individual']
            validated['Seller_Type'] = cls.validate_categorical(
                data['Seller_Type'], allowed, 'Seller Type'
            )
        
        # Validate transmission
        if 'Transmission' in data:
            allowed = ['Manual', 'Automatic']
            validated['Transmission'] = cls.validate_categorical(
                data['Transmission'], allowed, 'Transmission'
            )
        
        return validated