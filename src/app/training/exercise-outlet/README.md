# Exercise: Outlets

**Goal:** Using outlets, add a delivery badge and a pickup status to the product page, and a promo banner and links to the homepage.

## Files you will work on

- **Create** `src/app/training/exercise-outlet/free-delivery-badge.component.ts`: the badge component.
- **Create** `src/app/training/exercise-outlet/free-delivery-badge.component.html`: the badge template.
- **Create** `src/app/training/exercise-outlet/custom-promo-banner.component.ts`: the promo banner component.
- **Create** `src/app/training/exercise-outlet/custom-promo-banner.component.html`: the banner template.
- **Create** `src/assets/training-styles/exercise-outlet/free-delivery-badge.component.scss`: badge and banner styles.
- **Create** `src/app/training/exercise-outlet/product-pickup-status.component.ts`: the pickup status component.
- **Create** `src/app/training/exercise-outlet/custom-pdp-category-links.ts`: the homepage links and product page templates.
- **Edit** `src/app/app.component.ts`: import the component.
- **Edit** `src/app/app.component.html`: show the component.
- **Create** `src/app/training/exercise-outlet/outlet.config.ts`: the outlets and the product URL with the brand.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Create the free delivery badge component

Create `free-delivery-badge.component.ts`:

```ts
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Product } from '@spartacus/core';
import { OutletContextData } from '@spartacus/storefront';

const FREE_DELIVERY_FROM = 50;

@Component({
  selector: 'app-free-delivery-badge',
  templateUrl: './free-delivery-badge.component.html',
  styleUrl: '../../../assets/training-styles/exercise-outlet/free-delivery-badge.component.scss',
})
export class FreeDeliveryBadgeComponent {
  // 1. Get the product from the PDP.PRICE outlet
  private outlet = inject<OutletContextData<{ product: Product }>>(OutletContextData);
  private context = toSignal(this.outlet.context$);

  // 2. Read the product price
  protected price = computed(() => this.context()?.product?.price);

  // 3. Amount missing for free delivery (undefined = no price, 0 = free delivery)
  protected missing = computed(() => {
    const value = this.price()?.value;
    return value === undefined ? undefined : Math.max(0, FREE_DELIVERY_FROM - value);
  });
}
```

Create `free-delivery-badge.component.html`:

```html
@if (missing() === 0) {
  <span class="free-delivery-badge">Free delivery</span>
} @else if (missing()) {
  <small>{{ missing()!.toFixed(2) }} {{ price()?.currencyIso }} away from free delivery</small>
}
```

### Step 2: Create the promo banner component

Create `custom-promo-banner.component.ts`:

```ts
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentSlotComponentData } from '@spartacus/core';
import { OutletContextData } from '@spartacus/storefront';
import { Observable, switchMap } from 'rxjs';

// The data a page slot gives to its outlet
export interface SlotOutletContext {
  components$: Observable<ContentSlotComponentData[]>;
}

@Component({
  selector: 'app-custom-promo-banner',
  templateUrl: './custom-promo-banner.component.html',
  styleUrl: '../../../assets/training-styles/exercise-outlet/free-delivery-badge.component.scss',
})
export class CustomPromoBannerComponent {
  // 1. Get the outlet this banner is placed in
  private outlet = inject<OutletContextData<SlotOutletContext>>(OutletContextData);

  // 2. Get the list of components in that slot
  private components$ = this.outlet.context$.pipe(
    switchMap((context) => context.components$)
  );

  // 3. Convert the list to a signal for the template
  protected components = toSignal(this.components$);
}
```

Create `custom-promo-banner.component.html`:

```html
<div class="promo-banner">
  <p>Free shipping on orders over €50!</p>

  @if (components(); as slotComponents) {
    <small>Active components in this slot: {{ slotComponents.length }}</small>
  }
</div>
```

### Step 3: Style the badge and the banner

Create `src/assets/training-styles/exercise-outlet/free-delivery-badge.component.scss`:

```scss
.free-delivery-badge {
  display: inline-block;
  margin-top: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  background: var(--cx-color-success);
  color: var(--cx-color-inverse);
  font-size: 0.875rem;
  font-weight: 600;
}

.promo-banner {
  margin: 0 auto;
  padding: 1rem;
  background-color: aquamarine;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 700;
}
```

### Step 4: Create the pickup status component

Create `product-pickup-status.component.ts`:

```ts
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrentProductService } from '@spartacus/storefront';

@Component({
  selector: 'app-product-pickup-status',
  standalone: true,
  template: `
    @if (product(); as prod) {
      <div class="my-3">
        @if (prod.availableForPickup) {
          <span class="badge bg-success p-2">
            ✓ Available for In-Store Pickup
          </span>
        } @else {
          <span class="badge bg-secondary p-2">
            ✗ Online Delivery Only (Not Available for Pickup)
          </span>
        }
      </div>
    }
  `,
})
export class ProductPickupStatusComponent {
  private currentProductService = inject(CurrentProductService);

  product = toSignal(this.currentProductService.getProduct());
}
```

### Step 5: Create the outlet templates component

Create `custom-pdp-category-links.ts`:

```ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UrlModule } from '@spartacus/core';
import { OutletPosition, OutletRefModule } from '@spartacus/storefront';

// Contains only outlet templates. It is placed once in app.component.html,
// so the templates are available on every page.
@Component({
  selector: 'app-custom-home-links',
  standalone: true,
  imports: [RouterLink, UrlModule, OutletRefModule],
  template: `
    <!-- Homepage: links after the first section -->
    <ng-template cxOutletRef="Section1" [cxOutletPos]="position.AFTER">
      <div class="container my-4 d-flex">
        <!-- Only code: /p/300938 -->
        <a
          class="btn btn-primary mr-3"
          [routerLink]="{ cxRoute: 'product', params: { code: '300938' } } | cxUrl"
        >
          Camera (code only)
        </a>

        <!-- Code and manufacturer: /shop/HP/300938 -->
        <a
          class="btn btn-primary mr-3"
          [routerLink]="{ cxRoute: 'product', params: { code: '300938', manufacturer: 'HP' } } | cxUrl"
        >
          Camera (code + brand)
        </a>

        <!-- Category link: /category/575 -->
        <a
          class="btn btn-outline-secondary"
          [routerLink]="{ cxRoute: 'category', params: { code: '575' } } | cxUrl"
        >
          Browse Digital Compacts
        </a>
      </div>
    </ng-template>

    <!-- Demo 1: cxOutletRef before and after the product summary -->
    <ng-template cxOutletRef="ProductSummaryComponent" [cxOutletPos]="position.BEFORE">
      <p>2-year warranty included</p>
    </ng-template>

    <ng-template cxOutletRef="ProductSummaryComponent" [cxOutletPos]="position.AFTER">
      <p>30-day return policy</p>
    </ng-template>

    <!-- Demo 2: let-model gives the outlet context -->
    <ng-template cxOutletRef="PDP.PRICE" [cxOutletPos]="position.AFTER" let-model>
      @if (model?.product?.stock?.stockLevel < 10) {
        <p>Hurry, low stock!</p>
      } @else {
        <p>Stock fine</p>
      }

      <!-- Demo 3: link built with paramsMapping (outlet.config.ts) -->
      @if (model?.product; as product) {
        <a [routerLink]="{ cxRoute: 'product', params: product } | cxUrl">
          Link to this {{ product.manufacturer }} product
        </a>
      }
    </ng-template>
  `,
})
export class CustomHomeLinksComponent {
  // Makes the OutletPosition enum available in the template
  protected readonly position = OutletPosition;
}
```

Open `src/app/app.component.ts`, import the component, and add it to `imports`:

```ts
import { CustomHomeLinksComponent } from './training/exercise-outlet/custom-pdp-category-links';
```

Open `src/app/app.component.html` and add the tag above the storefront:

```html
<app-custom-home-links></app-custom-home-links>

<cx-storefront></cx-storefront>
```

### Step 6: Register the outlets and the product URL with the brand

Create `src/app/training/exercise-outlet/outlet.config.ts`:

```ts
import { Provider } from '@angular/core';
import { provideConfig, RoutingConfig } from '@spartacus/core';
import { OutletPosition, ProductDetailOutlets, provideOutlet } from '@spartacus/storefront';
import { CustomPromoBannerComponent } from './custom-promo-banner.component';
import { FreeDeliveryBadgeComponent } from './free-delivery-badge.component';
import { ProductPickupStatusComponent } from './product-pickup-status.component';

export const exerciseOutlet: Provider[] = [
  // Attach component to the PDP Add-to-Cart outlet
  provideOutlet({
    id: 'ProductAddToCartComponent',
    position: OutletPosition.AFTER,
    component: ProductPickupStatusComponent,
  }),
  // Free delivery badge after the price (outlet)
  provideOutlet({
    id: ProductDetailOutlets.PRICE,
    position: OutletPosition.AFTER,
    component: FreeDeliveryBadgeComponent,
  }),
  // Custom banner (outlet)
  provideOutlet({
    id: 'Section1',                       // Target CMS slot or outlet reference
    position: OutletPosition.BEFORE,      // Renders above the existing slot content
    component: CustomPromoBannerComponent,
  }),
  // Product URL with the brand, used by the brand links in custom-pdp-category-links.ts
  provideConfig(<RoutingConfig>{
    routing: {
      routes: {
        product: {
          paths: ['shop/:brand/:productCode', 'p/:productCode', 'item/:productCode'],
          paramsMapping: { productCode: 'code', brand: 'manufacturer' },
        },
      },
    },
  }),
];
```

About the product URL with the brand:

- `paramsMapping`: `brand` takes its value from `manufacturer`, and `productCode` takes its value from `code`.
- When Spartacus builds a product link, it uses the **first path it can fill** with the link's params.
  - Params with `code` and `manufacturer`: `shop/:brand/:productCode` is used, for example `/shop/HP/300938`.
  - Params with only `code`: Spartacus skips the first path and uses `p/:productCode`, for example `/p/300938`.
- Keep `shop/:brand/:productCode` first. If `p/:productCode` were first, every link would be `/p/...`, because every product has a `code`.
- Links in product lists and carousels use `/p/...`, because their product data has no `manufacturer`.
- Typing any of the three URLs in the browser opens the same product page.

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { exerciseOutlet } from './exercise-outlet/outlet.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseOutlet,
];
```

### Step 7: Check your result

- The homepage shows an aquamarine **"Free shipping on orders over €50!"** banner above the first section and three link buttons below it.
- **"Camera (code only)"** opens `/p/300938`, and **"Camera (code + brand)"** opens `/shop/HP/300938`.
- **"Browse Digital Compacts"** opens `/category/575`.
- A product page with a price of 50 or more shows a green **"Free delivery"** badge under the price.
- A product page with a price below 50 shows how much is missing, for example **"12.50 USD away from free delivery"**.
- `/p/300938` shows **"Available for In-Store Pickup"** below the add-to-cart button.
- `/p/300938` shows **"2-year warranty included"** before the price, and **"Stock fine"** and **"30-day return policy"** after it.
- Clicking **"Link to this HP product"** on that page changes the URL to `/shop/HP/300938`.

### Step 8: Change the URL in the configuration

Open `src/app/training/exercise-outlet/outlet.config.ts` and change `'p/:productCode'` to `'camera/:productCode'`:

```ts
paths: ['shop/:brand/:productCode', 'camera/:productCode', 'item/:productCode'],
```

Refresh the homepage with **Ctrl+Shift+R** and check:

- **"Camera (code only)"** now opens `/camera/300938`.
- **"Camera (code + brand)"** still opens `/shop/HP/300938`.

Change `'camera/:productCode'` back to `'p/:productCode'`.
