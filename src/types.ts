export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: number;
  image: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  badge?: string;
  period: string;
  features: string[];
  recommended: boolean;
}

export interface TransformationStory {
  id: string;
  name: string;
  metric: string;
  achievement: string;
  quote: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  plan: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "equipment" | "workout" | "groups" | "training";
  image: string;
}

export interface ScheduleClass {
  id: string;
  time: string;
  className: string;
  trainer: string;
}

export interface LeadSubmission {
  id: string;
  name: string;
  mobile: string;
  fitnessGoal: string;
  preferredTime: string;
  timestamp: string;
}
