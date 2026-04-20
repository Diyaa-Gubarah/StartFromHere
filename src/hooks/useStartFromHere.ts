import { useState, useCallback } from 'react';
import { FilterState, PlaceItem } from '@types';
import { useFilterStore, useFilteredItems, useFilteredCount } from '@store';

interface UseStartFromHereReturn {
  allItems: PlaceItem[];
  filteredItems: PlaceItem[];
  totalCount: number;
  isFilterOpen: boolean;
  appliedFilter: FilterState;
  openFilter: () => void;
  closeFilter: () => void;
  applyFilter: (filter: FilterState) => void;
}

/**
 * Custom hook for StartFromHere screen logic.
 * Handles:
 * - Modal state management (filter bottom sheet)
 * - Filter application via Zustand store
 *
 * Filtering logic is moved to the Zustand store selectors to centralize
 * business logic and improve performance with systematic subscriptions.
 */
export const useStartFromHere = (): UseStartFromHereReturn => {
  // Get filter state and actions from Zustand
  const { filter: appliedFilter, setCategory, setDistance } = useFilterStore();

  // Get filtered items and count from store selectors (automatically memoized)
  const filteredItems = useFilteredItems();
  const totalCount = useFilteredCount();

  // Local state for UI (filter modal visibility)
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const openFilter = useCallback(() => setIsFilterOpen(true), []);
  const closeFilter = useCallback(() => setIsFilterOpen(false), []);

  const applyFilter = useCallback((filter: FilterState) => {
    setCategory(filter.selectedCategory);
    setDistance(filter.distanceKm);
    setIsFilterOpen(false);
  }, [setCategory, setDistance]);

  // In a real app, this would come from an API or file-based module
  return {
    allItems: [],
    filteredItems,
    totalCount,
    isFilterOpen,
    appliedFilter,
    openFilter,
    closeFilter,
    applyFilter,
  };
};

