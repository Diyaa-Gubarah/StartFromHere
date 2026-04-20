
// Reel item
export interface ReelItem {
  id: string;
  videoUrl: string;
  username: string;
  avatarUrl: string;
  description: string;
  hashtags: string;
  viewCount: number;
  likeCount: number;
  shareCount: number;
}

// Place
export interface PlaceItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  year: number;
  source: string;
  distanceKm: number;
  category: PlaceCategory;
}

export type PlaceCategory =
  | 'All'
  | 'Museum'
  | 'Museum Item'
  | 'Historical'
  | 'Place'
  | 'Landmark'
  | 'Event';


export interface FilterState {
  selectedCategory: PlaceCategory;
  distanceKm: number;
}

export const DEFAULT_FILTER: FilterState = {
  selectedCategory: 'All',
  distanceKm: 5.0,
};

// Navigation
export type RootStackParamList = {
  Reels: undefined;
  StartFromHere: undefined;
};
