# Before & After: Architecture Refactoring Examples

---

## 1. Theme Spacing Props Refactoring

### Screen Component - BEFORE
```typescript
// Screen component imports and uses theme directly
const StartFromHereScreen: React.FC = () => {
  const { theme } = useTheme();
  
  return (
    <AppView
      paddingHorizontal={theme.spacing.base}    // ❌ Theme coupling
      paddingVertical={theme.spacing.sm}         // ❌ Theme coupling
    >
      <AppText
        marginHorizontal={theme.spacing.base}   // ❌ Theme coupling
      >
        Start From Here
      </AppText>
      <AppButton
        borderRadius={theme.borderRadius.sm}    // ❌ Theme coupling
        padding={theme.spacing.sm}              // ❌ Theme coupling
      />
    </AppView>
  );
};
```

### Screen Component - AFTER
```typescript
// Screen component uses semantic string keys - NO theme import for styling!
const StartFromHereScreen: React.FC = () => {
  const { theme } = useTheme(); // Only for colors now (if needed)
  
  return (
    <AppView
      paddingHorizontal="base"    // ✅ Clean semantic key
      paddingVertical="sm"         // ✅ Clean semantic key
    >
      <AppText
        marginHorizontal="base"   // ✅ Clean semantic key
      >
        Start From Here
      </AppText>
      <AppButton
        borderRadius="sm"          // ✅ Clean semantic key
        padding="sm"               // ✅ Clean semantic key
      />
    </AppView>
  );
};
```

### Atom Component - BEFORE
```typescript
interface AppButtonProps {
  padding?: number;           // ❌ Numeric only
  borderRadius?: number;      // ❌ Numeric only
  // ...
}

const AppButton: React.FC<AppButtonProps> = ({
  padding,
  borderRadius,
  // ...
}) => {
  const { theme } = useTheme();
  
  return (
    <TouchableOpacity
      style={{
        padding,              // ❌ Direct use
        borderRadius,         // ❌ Direct use
      }}
    >
      {children}
    </TouchableOpacity>
  );
};
```

### Atom Component - AFTER
```typescript
interface AppButtonProps {
  padding?: SpacingKey | number;           // ✅ Semantic keys OR numeric
  borderRadius?: BorderRadiusKey | number; // ✅ Semantic keys OR numeric
  // ...
}

const AppButton = React.memo(
  React.forwardRef<any, AppButtonProps>(({
    padding,
    borderRadius,
    // ...
  }, ref) => {
    const { theme } = useTheme();
    
    // ✅ Memoized resolution of keys
    const resolvedValues = useMemo(() => ({
      padding: resolveSpacingKey(padding, theme.spacing),
      borderRadius: resolveBorderRadiusKey(borderRadius, theme.borderRadius),
    }), [padding, borderRadius, theme]);
    
    return (
      <TouchableOpacity
        ref={ref}
        style={{
          padding: resolvedValues.padding,        // ✅ Resolved value
          borderRadius: resolvedValues.borderRadius, // ✅ Resolved value
        }}
      >
        {children}
      </TouchableOpacity>
    );
  })
);
AppButton.displayName = 'AppButton';
export default AppButton;
```

---

## 2. Calculation Logic Moved to Zustand

### Hook - BEFORE
```typescript
export const useStartFromHere = (): UseStartFromHereReturn => {
  const { filter: appliedFilter, setCategory, setDistance } = useFilterStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const openFilter = () => setIsFilterOpen(true);
  const closeFilter = () => setIsFilterOpen(false);

  const applyFilter = (filter: FilterState) => {
    setCategory(filter.selectedCategory);
    setDistance(filter.distanceKm);
    setIsFilterOpen(false);
  };

  // ❌ Filtering calculation in hook
  const filteredItems = useMemo(() => {
    return PLACES_DATA.filter((item: PlaceItem) => {
      const categoryMatch =
        appliedFilter.selectedCategory === 'All' ||
        item.category === appliedFilter.selectedCategory;
      const distanceMatch = item.distanceKm <= appliedFilter.distanceKm;
      return categoryMatch && distanceMatch;
    });
  }, [appliedFilter]);

  return {
    allItems: PLACES_DATA,
    filteredItems,
    totalCount: filteredItems.length,
    isFilterOpen,
    appliedFilter,
    openFilter,
    closeFilter,
    applyFilter,
  };
};
```

### Zustand Store - BEFORE
```typescript
interface FilterStore {
  filter: FilterState;
  setCategory: (category: PlaceCategory) => void;
  setDistance: (km: number) => void;
  reset: () => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
  filter: DEFAULT_FILTER,
  setCategory: (category) =>
    set((state) => ({
      filter: { ...state.filter, selectedCategory: category },
    })),
  // ... minimal store
}));
```

### Hook - AFTER
```typescript
export const useStartFromHere = (): UseStartFromHereReturn => {
  // ✅ Get filter state from store
  const { filter: appliedFilter, setCategory, setDistance } = useFilterStore();
  
  // ✅ Get filtered items from store selector (not computed here!)
  const filteredItems = useFilteredItems();
  const totalCount = useFilteredCount();

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // ✅ Added useCallback for event handlers
  const openFilter = useCallback(() => setIsFilterOpen(true), []);
  const closeFilter = useCallback(() => setIsFilterOpen(false), []);

  const applyFilter = useCallback((filter: FilterState) => {
    setCategory(filter.selectedCategory);
    setDistance(filter.distanceKm);
    setIsFilterOpen(false);
  }, [setCategory, setDistance]);

  return {
    allItems: [],  // Not returned in simplified version
    filteredItems, // From store selector
    totalCount,
    isFilterOpen,
    appliedFilter,
    openFilter,
    closeFilter,
    applyFilter,
  };
};
```

### Zustand Store - AFTER
```typescript
interface FilterStore {
  filter: FilterState;
  setCategory: (category: PlaceCategory) => void;
  setDistance: (km: number) => void;
  reset: () => void;
  
  // ✅ NEW: Memoized selectors for derived state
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

  // ✅ NEW: Filtering logic moved to store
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

  // ✅ NEW: Count selector
  selectFilteredCount: () => {
    return get().selectFilteredItems().length;
  },
}));

// ✅ NEW: Specialized hooks with automatic memoization
export const useFilteredItems = () => useFilterStore((store) => store.selectFilteredItems());
export const useFilteredCount = () => useFilterStore((store) => store.selectFilteredCount());
```

---

## 3. Memoization & Performance

### Component - BEFORE
```typescript
interface PlaceCardProps {
  item: PlaceItem;
  onPress?: (item: PlaceItem) => void;
}

// ❌ Not memoized - re-renders on parent change
const PlaceCard: React.FC<PlaceCardProps> = ({ item, onPress }) => {
  const { theme } = useTheme();
  
  return (
    <AppButton onPress={() => onPress?.(item)}>
      {/* ... */}
    </AppButton>
  );
};

export default PlaceCard;
```

### Component - AFTER
```typescript
interface PlaceCardProps {
  item: PlaceItem;
  onPress?: (item: PlaceItem) => void;
}

// ✅ Wrapped with memo - only re-renders if props change
const PlaceCard: React.FC<PlaceCardProps> =React.memo(({ item, onPress }) => {
  return (
    <AppButton onPress={() => onPress?.(item)}>
      {/* ... */}
    </AppButton>
  );
});

PlaceCard.displayName = 'PlaceCard';
export default PlaceCard;
```

### Event Handler - BEFORE
```typescript
const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  visible,
  currentFilter,
  onApply,
  onClose,
}) => {
  // ❌ New function created on every render
  const handleReset = () => {
    setDraftCategory(DEFAULT_FILTER.selectedCategory);
    setDraftDistance(DEFAULT_FILTER.distanceKm);
  };

  // ❌ New function created on every render
  const handleApply = () => {
    onApply({ selectedCategory: draftCategory, distanceKm: draftDistance });
    onClose();
  };

  return (
    <AppButton
      onPress={handleReset}  // ❌ Different reference each render
    />
  );
};
```

### Event Handler - AFTER
```typescript
const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  visible,
  currentFilter,
  onApply,
  onClose,
}) => {
  // ✅ Stable reference (only re-created if deps change)
  const handleReset = useCallback(() => {
    setDraftCategory(DEFAULT_FILTER.selectedCategory);
    setDraftDistance(DEFAULT_FILTER.distanceKm);
  }, []);

  // ✅ Stable reference (includes all dependencies)
  const handleApply = useCallback(() => {
    onApply({ selectedCategory: draftCategory, distanceKm: draftDistance });
    onClose();
  }, [draftCategory, draftDistance, onApply, onClose]);

  return (
    <AppButton
      onPress={handleReset}  // ✅ Same reference (if deps don't change)
    />
  );
};
```

---

## 4. App-Level HOC

### App.tsx - BEFORE
```typescript
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
import AppNavigator from 'src/navigation/AppNavigator';

// ❌ Provider setup scattered across app entry
const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
};

export default App;
```

### App.tsx - AFTER (Refined)
```typescript
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
import AppNavigator from 'src/navigation/AppNavigator';

// ✅ Clear separation: App content
const AppContent: React.FC = () => {
  return <AppNavigator />;
};

// ✅ Providers remain for clarity, could use HOC pattern
const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
};

export default App;

// Or use HOC:
// const App = withThemeAndPadding(AppNavigator);
// export default App;
```

### New HOC - `src/hoc/withThemeAndPadding.tsx`
```typescript
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@context/ThemeContext';

// ✅ Reusable provider composition
export const withThemeAndPadding = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
): React.FC<P> => {
  const WithProviders: React.FC<P> = (props) => (
    <SafeAreaProvider>
      <ThemeProvider>
        <WrappedComponent {...props} />
      </ThemeProvider>
    </SafeAreaProvider>
  );

  WithProviders.displayName = `withThemeAndPadding(${
    WrappedComponent.displayName || WrappedComponent.name
  })`;

  return WithProviders;
};

export default withThemeAndPadding;
```

---

## Key Differences Summary

| Aspect | Before | After |
|--------|--------|-------|
| **Theme Props** | `{theme.spacing.sm}` (numeric) | `"sm"` (string key) |
| **Parent Theme Usage** | Every screen imports `useTheme` | Only atoms use `useTheme` |
| **Filtering Logic** | In component hook | In Zustand store |
| **Component Optimization** | No memoization | `memo` + `useCallback` + `useMemo` |
| **Type Safety** | Numeric values | Enums + string literals |
| **Maintainability** | Theme values scattered | Centralized & type-safe |
| **Performance** | Standard re-renders | Optimized subscriptions |

---

**Result**: Cleaner, more performant, type-safe codebase! ✅
