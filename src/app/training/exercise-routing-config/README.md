# Exercise: Routing Configuration

**Goal:** Using config only, add a `/help` page and an extra product URL.

## Files you will work on

- **Create** `src/app/training/exercise-routing-config/routing.config.ts`: the routes.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Add a `/help` route

Create `src/app/training/exercise-routing-config/routing.config.ts`:

```ts
import { Provider } from '@angular/core';
import { ROUTES } from '@angular/router';
import { CmsPageGuard, PageLayoutComponent } from '@spartacus/storefront';

export const exerciseRouting: Provider[] = [
  {
    provide: ROUTES,
    multi: true,
    useValue: [
      {
        path: 'help',
        component: PageLayoutComponent,
        canActivate: [CmsPageGuard],
        data: { pageLabel: '/faq' },
      },
    ],
  },
];
```

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { exerciseRouting } from './exercise-routing-config/routing.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseRouting,
];
```

### Step 2: Check the `/help` route

Open `http://localhost:4200/help`. The FAQ page is shown.

### Step 3: Add a second URL for product pages

In `routing.config.ts`, add the import:

```ts
import { provideConfig, RoutingConfig } from '@spartacus/core';
```

Add this provider at the start of `exerciseRouting`:

```ts
provideConfig(<RoutingConfig>{
  routing: {
    routes: {
      product: {
        paths: ['p/:productCode','item/:productCode'],
      }
    },
  },
}),
```

In the finished `routing.config.ts` you will also see the path `shop/:brand/:productCode` and a `paramsMapping`. They are added in the Outlets exercise.

### Step 4: Check the product URL

Open any product page and note its code from the URL, for example `/p/1934793`. Now open `/item/1934793`. The same product page loads.
