# Exercise: Layout Configuration

**Goal:** Using config only, change which slots appear in the header and the order of the slots on the homepage.

## Files you will work on

- **Create** `src/app/training/exercise-layout-config/layout.config.ts`: the layout slots.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Change the header slots per screen size

Create `src/app/training/exercise-layout-config/layout.config.ts`:

```ts
import { Provider } from '@angular/core';
import { provideConfig } from '@spartacus/core';
import { LayoutConfig } from '@spartacus/storefront';

export const exerciseLayoutConfig: Provider[] = [
  provideConfig(<LayoutConfig>{
    layoutSlots: {
      header: {
        md: { slots: ['SiteLogo', 'SearchBox', 'MiniCart'] },
        // xs: {
        //   slots: ['SiteLogo', 'MiniCart'], // SearchBox removed from DOM on mobile
        // },
      },
    },
  }),
];
```

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { exerciseLayoutConfig } from './exercise-layout-config/layout.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseLayoutConfig,
];
```

### Step 2: Check the header

In `layout.config.ts`, uncomment the three `xs` lines. Make the browser window narrow, like a phone. The search box disappears from the header. Make it wide again and the search box comes back.

### Step 3: Change the slot order on the homepage

In `layout.config.ts`, add `LandingPage2Template` next to `header`:

```ts
LandingPage2Template: {
  slots: ['Section2B', 'Section2A', 'Section1', 'Section3', 'Section4'],
},
```

### Step 4: Check the homepage

Open the homepage. The order of the content sections has changed, and `Section2B` is now at the top.
