/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Pricing {
  sizeRange: string;
  priceRange: string;
  startingRange: number; // For calculations (e.g. 1500000 for 15 Lakhs)
  startingFromText: string;
  emiStartsText: string;
}

export interface Project {
  id: string;
  name: string;
  state: "Uttar Pradesh" | "Bihar" | "Madhya Pradesh";
  category: "Residential" | "Commercial";
  status: "New Launch" | "Ready to Registry" | "Under Development" | "Sold Out";
  location: string;
  city: string;
  tagline: string;
  description: string;
  droneImage: string;
  siteVideoUrl: string; // Simulated cinematic drone streams 
  masterPlanUrl: string;
  locationMapUrl: string;
  gallery: string[];
  amenities: string[];
  pricing: Pricing;
  investmentRoi: {
    expectedAppreciationYearlyPercent: number;
    initialPlotValue: number;
    possessionTimelineMonths: number;
  };
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  category: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  qualifications: string[];
  signature?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  occupation: string;
  text: string;
  rating: number;
  projectBought: string;
  investmentGrowthText: string;
  avatarUrl: string;
}

export interface BookingResponse {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  date: string;
  timeSlot: string;
  notes?: string;
  createdAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: "Launch" | "Corporate" | "Award" | "Event";
  summary: string;
  content: string;
  image: string;
  reads: string;
}

export interface SearchFilters {
  state: "All" | "Uttar Pradesh" | "Bihar" | "Madhya Pradesh";
  category: "All" | "Residential" | "Commercial";
  status: "All" | "New Launch" | "Ready to Registry" | "Under Development" | "Sold Out";
}
