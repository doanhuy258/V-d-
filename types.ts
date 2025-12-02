import React from 'react';

export interface ProductFeature {
  icon: React.ElementType;
  title: string;
  description: string;
}

export interface Review {
  id: number;
  name: string;
  avatar: string;
  content: string;
  rating: number;
}