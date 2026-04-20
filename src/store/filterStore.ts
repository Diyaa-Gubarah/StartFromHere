import { create } from 'zustand';
import { FilterState, DEFAULT_FILTER, PlaceCategory, PlaceItem } from '@types';
import { PLACES_DATA } from '@utils';

interface FilterStore {
    filter: FilterState;
    setCategory: (category: PlaceCategory) => void;
    setDistance: (km: number) => void;
    reset: () => void;
    selectFilteredItems: () => PlaceItem[];
    selectFilteredCount: () => number;
}

export const useFilterStore = create<FilterStore>((set, get) => ({
    filter: DEFAULT_FILTER,

    setCategory: (category) =>
        set((state) => ({
            filter: { ...state.filter, selectedCategory: category },
        })),

    setDistance: (km) =>
        set((state) => ({
            filter: { ...state.filter, distanceKm: km },
        })),

    reset: () => set({ filter: DEFAULT_FILTER }),

    selectFilteredItems: () => {
        const { filter } = get();
        return PLACES_DATA.filter((item: PlaceItem) => {
            const categoryMatch =
                filter.selectedCategory === 'All' ||
                item.category === filter.selectedCategory;
            const distanceMatch = item.distanceKm <= filter.distanceKm;
            return categoryMatch && distanceMatch;
        });
    },


    selectFilteredCount: () => {
        return get().selectFilteredItems().length;
    },
}));


export const useFilter = () => useFilterStore((store) => store.filter);

export const useFilteredItems = () => useFilterStore((store) => store.selectFilteredItems());

export const useFilteredCount = () => useFilterStore((store) => store.selectFilteredCount());
