// Added React import to resolve the "Cannot find namespace 'React'" error in the Benefit interface
import React from 'react';

export interface Package {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}