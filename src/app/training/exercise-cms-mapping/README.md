# Exercise: CMS Mapping

**Goal:** Replace the site logo and the product intro with your own components.

## Files you will work on

- **Create** `src/app/training/exercise-cms-mapping/custom-logo.component.ts`: the custom logo component.
- **Create** `src/app/training/exercise-cms-mapping/custom-logo.component.html`: the logo template.
- **Create** `src/assets/training-styles/exercise-cms-mapping/custom-logo.component.scss`: logo styles.
- **Create** `src/app/training/exercise-cms-mapping/custom-pdp-based-on-brand.ts`: the brand message on the product page.
- **Create** `src/app/training/exercise-cms-mapping/cms-mapping.config.ts`: the CMS mapping.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Create the custom logo component

Create `custom-logo.component.ts`:

```ts
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CmsBannerComponent, RoutingService, UrlPipe } from '@spartacus/core';
import { BannerComponent, CmsComponentData } from '@spartacus/storefront';

@Component({
  selector: 'app-custom-logo',
  imports: [RouterLink, UrlPipe, BannerComponent],
  templateUrl: './custom-logo.component.html',
  styleUrl: '../../../assets/training-styles/exercise-cms-mapping/custom-logo.component.scss',
})
export class CustomLogoComponent {
  private componentData: CmsComponentData<CmsBannerComponent> = inject(CmsComponentData);
  protected data = toSignal(this.componentData.data$);

  private routingService = inject(RoutingService);

  goToCart(): void {
    this.routingService.go({ cxRoute: 'cart' });
  }
}
```

### Step 2: Create the logo template

Create `custom-logo.component.html`:

```html
@if (data()?.uid === 'SiteLogoComponent') {
  <a class="training-logo" [routerLink]="{ cxRoute: 'home' } | cxUrl">Training Store</a>
} @else {
  <cx-banner />
}

<p>
  <button (click)="goToCart()">click here</button>
</p>
```

### Step 3: Style the logo

Create `src/assets/training-styles/exercise-cms-mapping/custom-logo.component.scss`:

```scss
.training-logo {
  color: var(--cx-color-primary);
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}
```

### Step 4: Create the brand component

Create `custom-pdp-based-on-brand.ts`:

```ts
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrentProductService } from '@spartacus/storefront';

@Component({
  selector: 'app-custom-brand-pdp',
  standalone: true,
  template: `
    @if (product(); as prod) {
      @if (isCanon()) {
        <div class="alert alert-info border-primary my-3">
          <h4>Official Canon Storefront Experience</h4>
          <p>Includes extended 2-year Canon manufacturer warranty on <strong>{{ prod.name }}</strong>.</p>
        </div>
      } @else {
        <div class="my-2 text-muted">
          Brand: {{ prod.manufacturer || 'Standard Brand' }}
        </div>
      }
    }
  `,
})
export class CustomBrandPdpComponent {
  private currentProductService = inject(CurrentProductService);

  // Convert Spartacus Observable stream into  Signal
  product = toSignal(this.currentProductService.getProduct());

  // Derived signal checking brand/manufacturer
  isCanon = computed(() => {
    const prod = this.product();
    return (
      prod?.manufacturer?.toLowerCase().includes('canon') ||
      prod?.categories?.some((cat) => cat.name?.toLowerCase().includes('canon')) ||
      false
    );
  });
}
```

### Step 5: Register the components

Create `src/app/training/exercise-cms-mapping/cms-mapping.config.ts`:

```ts
import { Provider } from '@angular/core';
import { CmsConfig, provideConfig } from '@spartacus/core';
import { CustomLogoComponent } from './custom-logo.component';
import { CustomBrandPdpComponent } from './custom-pdp-based-on-brand';

export const exerciseCmsMapping: Provider[] = [
  // Custom site logo (CMS mapping)
  provideConfig(<CmsConfig>{
    cmsComponents: {
      SimpleBannerComponent: { component: CustomLogoComponent },
    },
  }),
  // Map to a PDP CMS component (e.g., ProductIntroComponent) via provideConfig
  provideConfig({
    cmsComponents: {
      ProductIntroComponent: {
        component: CustomBrandPdpComponent,
      },
    },
  }),
];
```

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { exerciseCmsMapping } from './exercise-cms-mapping/cms-mapping.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseCmsMapping,
];
```

### Step 6: Check your result

- The header shows **"Training Store"** instead of the logo image.
- Clicking **"click here"** takes you to the cart page.
- A Canon product page shows **"Official Canon Storefront Experience"**.
- Any other product page shows its brand, for example **"Brand: HP"** on `/p/300938`.

### Step 7: Load the brand component lazily

In `cms-mapping.config.ts`, replace the `ProductIntroComponent` mapping with a dynamic import:

```ts
ProductIntroComponent: {
  component: () => import('./custom-pdp-based-on-brand').then((m) => m.CustomBrandPdpComponent),
},
```

### Step 8: Check the lazy loading

Product pages show the same brand message as before.
