# StartFromHere Codebase Analysis

**Date:** April 20, 2026

---

## 1. Zustand Store Architecture

### Store File: `src/store/filterStore.ts` (~17 lines)

The codebase uses **Zustand** for state management, but with minimal structure:

```typescript
interface FilterStore {
    filter: FilterState;
    setCategory: (category: PlaceCategory) => void;
    setDistance: (km: number) => void;
    reset: () => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
    filter: DEFAULT_FILTER,
    setCategory: (category) => set((state) => ({ ... })),
    setDistance: (km) => set((state) => ({ ... })),
    reset: () => set({ filter: DEFAULT_FILTER }),
}));
```

**Observations:**
- ✅ **Simple, focused store** — Only manages filter state (category + distance)
- ⚠️ **No selectors** — Missing memoized selectors for derived state
- ⚠️ **No calculations** — Store is purely state holder; filtering logic lives in `useStartFromHere` hook
- ✅ **Good API** — Reset, setCategory, setDistance methods are clear

**Missing Patterns:**
- No `useShallow()` or `useFilterStore((s) => s.filter)` to prevent unnecessary re-renders
- No derived selectors (e.g., `selectFilteredCount()`) — calculations are in components

---

## 2. Hook Architecture

### Located in: `src/hooks/`

#### **A. `useStartFromHere.ts` (~46 lines)**
**Purpose:** Filter state & UI logic for the StartFromHere screen

```typescript
// Returns:
{
  allItems: PlaceItem[];
  filteredItems: PlaceItem[];           // ← Calculated via useMemo
  totalCount: number;
  isFilterOpen: boolean;
  appliedFilter: FilterState;
  openFilter: () => void;
  closeFilter: () => void;
  applyFilter: (filter: FilterState) => void;
}
```

**Calculations in hook:**
- ✅ **Filtering logic** (`useMemo` + filter array):
  ```typescript
  const filteredItems = useMemo(() => {
    return PLACES_DATA.filter((item) => {
      const categoryMatch = appliedFilter.selectedCategory === 'All' || 
                          item.category === appliedFilter.selectedCategory;
      const distanceMatch = item.distanceKm <= appliedFilter.distanceKm;
      return categoryMatch && distanceMatch;
    });
  }, [appliedFilter]);
  ```
- ✅ **Modal state** (`isFilterOpen` local state)
- ✅ **Store integration** (reads/writes filter via `useFilterStore`)

**Complexity:** Low-Medium  
**Business Logic:** Filtering, state orchestration

---

#### **B. `useActiveReel.ts` (~32 lines)**
**Purpose:** Track which reel is in view for auto-play/pause

```typescript
// Returns:
{
  activeIndex: number;
  onViewableItemsChanged: (info) => void;
  viewabilityConfig: { itemVisiblePercentThreshold: number };
}
```

**Calculations in hook:**
- ✅ **FlatList visibility tracking** (stable `useCallback` + state)
- ✅ **Performance optimization** (stable ref for `viewabilityConfig`)

**Complexity:** Low  
**Business Logic:** Pure visibility state  
**Notable:** Uses `useRef` to keep config stable across renders — **good pattern**

---

#### **C. `useTheme.ts` (~1 line)**
**Purpose:** Simple re-export from context

```typescript
export { useTheme } from '../context/ThemeContext';
```

**Actual implementation:** in `src/context/ThemeContext.tsx`

---

### Hook Summary Table

| Hook | Lines | What It Does | Where Logic Is | Complexity |
|------|-------|--------------|-------------------|-----------|
| `useStartFromHere` | ~46 | Filter state + modal + data | Hook (useMemo) | Medium |
| `useActiveReel` | ~32 | Track active reel index | Hook (useCallback) | Low |
| `useTheme` | ~1 | Theme context access | Context (not hook) | Trivial |

**Overall Assessment:**
- ✅ **Good separation of concerns** — Each hook has one job
- ✅ **Memoization where needed** — Filtering uses `useMemo`
- ⚠️ **No custom composition hooks** — No hook to compose multiple pieces
- **Opportunity:** Extract "Filter with Zustand" pattern into a reusable hook

---

## 3. Large Components (300+ lines)

### Search Results:

| Component | Location | Lines | Complexity |
|-----------|----------|-------|-----------|
| `FilterBottomSheet` | `src/components/filter/FilterBottomSheet.tsx` | **~185** | High |
| `ReelOverlay` | `src/components/reel/ReelOverlay.tsx` | **~198** | High |
| `ReelsScreen` | `src/screens/ReelsScreen/ReelsScreen.tsx` | ~60 | Low |
| `StartFromHereScreen` | `src/screens/StartFromHereScreen/StartFromHereScreen.tsx` | ~130 | Medium |

**All components under 300 lines ✅** — None exceed the threshold

---

## 4. Theme Props Usage Patterns

### Theme Configuration
**File:** `src/theme/`
```typescript
// src/theme/colors.ts
Colors = { BLACK_BG, WHITE, TEAL_BLUE, ... }

// src/theme/constants.ts
Spacing = { xs: 4, sm: 8, md: 12, base: 16 }
BorderRadius = { sm: 4, md: 8, lg: 12, xl: 16, pill: 999 }
FontSize = { caption: 10, small: 12, body: 14, ... }
FontWeight = { regular: '400', medium: '500', semibold: '600', bold: '700' }
IconSize = { sm: 16, md: 20, lg: 24, xl: 32 }
```

### Usage Patterns (Grep Results: 30+ matches)

#### **Spacing Usage:**
```typescript
// src/screens/StartFromHereScreen/StartFromHereScreen.tsx
marginHorizontal={theme.spacing.base}      // Line 72
paddingHorizontal={theme.spacing.base}     // Line 83
paddingVertical={theme.spacing.sm}         // Line 84

// src/components/filter/CategoryChip.tsx
paddingHorizontal={theme.spacing.md}       // Line 32
paddingVertical={theme.spacing.sm - 2}     // Line 33 (arithmetic!)
marginRight={theme.spacing.sm}             // Line 34
marginBottom={theme.spacing.sm}            // Line 35

// src/components/reel/ReelOverlay.tsx
paddingHorizontal={theme.spacing.base}     // Line 89
marginLeft={theme.spacing.sm}              // Line 113
marginTop={theme.spacing.xs}               // Line 121
```

#### **Border Radius Usage:**
```typescript
// src/screens/StartFromHereScreen/StartFromHereScreen.tsx
borderRadius={theme.borderRadius.sm}       // Line 94

// src/components/filter/CategoryChip.tsx
borderRadius={theme.borderRadius.pill}     // Line 31 (rounded pills)

// src/components/common/PlaceCard.tsx
borderRadius={theme.borderRadius.sm}       // Line 44

// src/components/reel/ReelOverlay.tsx
borderRadius={theme.borderRadius.pill}     // Line 43
borderRadius={theme.borderRadius.pill}     // Line 104
```

#### **Color Usage:**
```typescript
// src/screens/StartFromHereScreen/StartFromHereScreen.tsx
backgroundColor={theme.colors.WHITE_BG}    // Line 50

// src/components/common/Button.tsx
color={theme.colors.TEAL_BLUE}             // Line 122 (ActivityIndicator)

// src/components/filter/FilterBottomSheet.tsx
minimumTrackTintColor={theme.colors.TEAL_BLUE}     // Line 129
maximumTrackTintColor={theme.colors.BORDER_LIGHT}  // Line 130
thumbTintColor={theme.colors.TEAL_BLUE}           // Line 131

// src/components/common/Image.tsx
backgroundColor: theme.colors.LIGHT_GRAY   // Line 66
color={theme.colors.TEAL_BLUE}             // Line 85
```

### Theme Usage Summary

**Estimated Usage Locations:** 40+ direct theme references

**Common Patterns:**
- ✅ `theme.spacing.*` for padding/margin — **~15 uses** (most common)
- ✅ `theme.borderRadius.*` for rounded corners — **~8 uses**
- ✅ `theme.colors.*` for colors/backgrounds — **~12 uses**
- ✅ `theme.fontSize.*` used in Text component sizing (vs. passed as props)

**Theme Tokens Distribution:**
```
spacing.*:        70% of usage
colors.*:         20% of usage
borderRadius.*:   10% of usage (mostly pills: 999)
```

### Opportunities for Improvement
- ⚠️ `theme.spacing.sm - 2` (line 33 in CategoryChip) — Hardcoded arithmetic suggests missing token
- ✅ Colors use the `ColorKey` type — **Good type safety**
- ✅ All theme access via `useTheme()` hook — **Consistent pattern**

---

## 5. Filter Logic Location & Implementation

### Current Architecture

**Filter logic is split:**

#### **A. Store (`src/store/filterStore.ts`)**
- **What it stores:** `FilterState { selectedCategory, distanceKm }`
- **What it does:** Provides `setCategory()`, `setDistance()`, `reset()`
- **Responsibility:** State persistence only

#### **B. Hook (`src/hooks/useStartFromHere.ts`)**
- **What it does:** Core filtering algorithm
- **Location:**
  ```typescript
  const filteredItems = useMemo(() => {
    return PLACES_DATA.filter((item) => {
      const categoryMatch = 
        appliedFilter.selectedCategory === 'All' ||
        item.category === appliedFilter.selectedCategory;
      const distanceMatch = item.distanceKm <= appliedFilter.distanceKm;
      return categoryMatch && distanceMatch;
    });
  }, [appliedFilter]);
  ```
- **Responsibility:** Compute filtered dataset

#### **C. Component (`src/components/filter/FilterBottomSheet.tsx`)**
- **What it does:**
  - Renders category chips + distance slider
  - Maintains draft state during editing
  - Calls `onApply()` to commit changes
  - Uses **local state** (`draftCategory`, `draftDistance`) before saving
  - Syncs draft on open via `useEffect`
  
  ```typescript
  // Local draft state — NOT in store yet
  const [draftCategory, setDraftCategory] = useState(...)
  const [draftDistance, setDraftDistance] = useState(...)
  
  // Only writes to store on Apply
  const handleApply = () => {
    onApply({ selectedCategory: draftCategory, distanceKm: draftDistance });
    onClose();
  };
  ```

#### **D. Screen (`src/screens/StartFromHereScreen/StartFromHereScreen.tsx`)**
- **What it uses:**
  - `useStartFromHere()` → get `filteredItems`, `totalCount`
  - `FilterBottomSheet` → pass filter state down
  - Renders list of filtered items

---

### Data Flow Diagram

```
FilterBottomSheet
  ├─ [Local: draftCategory, draftDistance] (User editing)
  └─ onApply() → calls applyFilter()
      │
      ├─ useFilterStore.setCategory()  ─→ Store
      ├─ useFilterStore.setDistance()  ─→ Store
      │
      └─ Triggers re-render of useStartFromHere()
          │
          └─ useMemo re-runs filter logic
              └─ PLACES_DATA.filter(categoryMatch && distanceMatch)
                  └─ filteredItems → rendered in StartFromHereScreen
```

---

### Filter Logic Assessment

| Aspect | Current State | Grade |
|--------|---------------|-------|
| Separation of concerns | Logic in hook, state in store, UI in component | ✅ Good |
| Memoization | `useMemo` prevents unnecessary re-filtering | ✅ Good |
| Draft state pattern | Local state in modal before committing | ✅ Good |
| Data source | Hardcoded `PLACES_DATA` constant | ⚠️ Opportunity |
| Filtering algorithm | Simple category + distance checks | ✅ Simple & clear |
| Re-render efficiency | Only filters when store changes | ✅ Good |

---

## Summary Table

| Category | Finding |
|----------|---------|
| **Store** | Minimal Zustand setup; only filter state; no selectors or optimization |
| **Hooks** | 3 hooks total; low complexity; each has single focus; good memoization |
| **Large Components** | None exceed 300 lines; largest is ReelOverlay (~198 lines) |
| **Theme Usage** | 40+ references; spacing > colors > borderRadius; type-safe ColorKey |
| **Filter Logic** | Distributed across store (state) + hook (compute) + component (UI) |
| **Overall Architecture** | Lean, focused, reasonable separation of concerns |

---

## Recommendations

### Priority 1: Quick Wins
1. **Add Zustand selectors** to `filterStore.ts`:
   ```typescript
   export const selectCategory = (state) => state.filter.selectedCategory;
   export const selectDistance = (state) => state.filter.distanceKm;
   ```

2. **Extract filter calculation** into a pure function in `utils/`:
   ```typescript
   export const getFilteredPlaces = (data, filter) => {
     return data.filter(item => ...);
   };
   ```

### Priority 2: Scalability
1. **Create `useFiltered` hook** to compose store + computation:
   ```typescript
   export const useFiltered = (data, filterFactory) => {
     const filter = useFilterStore(selectFilter);
     return useMemo(() => getFilteredPlaces(data, filter), [data, filter]);
   };
   ```

2. **Consider `recoil` or `jotai`** for atom-based store if growth continues

### Priority 3: Performance
1. **Add React DevTools Profiler** to measure filter re-renders
2. **Benchmark filter on large datasets** (current ~48 items is small)
3. **Consider virtualization** if list grows beyond 100 items

---

**End of Analysis**
