# Exercise: OCC & normalizers

**Goal:** On the product page, show "Sold per: Piece" after the price, and "Only a few left!" when the product is low on stock.

## Files you will work on

- **Create** `src/app/training/exercise-occ-normalizers/product-unit-info.component.ts`: the component shown after the price.
- **Create** `src/app/training/exercise-occ-normalizers/product-unit-info.component.html`: the component template.
- **Create** `src/assets/training-styles/exercise-occ-normalizers/product-unit-info.component.scss`: the component styles.
- **Create** `src/app/training/exercise-occ-normalizers/product.model.ts`: adds `isLowStock` to `Product`.
- **Create** `src/app/training/exercise-occ-normalizers/low-stock.normalizer.ts`: the normalizer.
- **Create** `src/app/training/exercise-occ-normalizers/occ-normalizers.config.ts`: the product fields, the outlet and the normalizer.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Ask the backend for the sales unit

The backend knows each product's sales unit (`sapUnit`, for example "Piece"). `sapUnit` is already part of the Spartacus `Product` type, but Spartacus doesn't ask for it.

Create `occ-normalizers.config.ts`. The `details` value below is a list of product fields, with `sapUnit(name)` added at the end:

```ts
import { EnvironmentProviders, Provider } from '@angular/core';
import { OccConfig, provideConfig } from '@spartacus/core';

export const exerciseOccNormalizers: (Provider | EnvironmentProviders)[] = [
  // Ask the backend for sapUnit(name) too
  provideConfig(<OccConfig>{
    backend: {
      occ: {
        endpoints: {
          product: {
            details:
              'products/${productCode}?fields=DEFAULT,averageRating,images(FULL),classifications,manufacturer,numberOfReviews,categories(FULL),baseOptions,baseProduct,variantOptions,variantType,availableForPickup,sapUnit(name)',
          },
        },
      },
    },
  }),
];
```

### Step 2: Show "Sold per" after the price

Create `product-unit-info.component.ts`:

```ts
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Product } from '@spartacus/core';
import { OutletContextData } from '@spartacus/storefront';
import './product.model';

@Component({
  selector: 'app-product-unit-info',
  imports: [AsyncPipe],
  templateUrl: './product-unit-info.component.html',
  styleUrl: '../../../assets/training-styles/exercise-occ-normalizers/product-unit-info.component.scss',
})
export class ProductUnitInfoComponent {
  // Get the product from the PDP.PRICE outlet
  private outletContext: OutletContextData<{ product: Product }> = inject(OutletContextData);
  protected context$ = this.outletContext.context$;
}
```

Create `product-unit-info.component.html`:

```html
@if ((context$ | async)?.product; as product) {
  @if (product.sapUnit?.name) {
    <div class="sold-per">Sold per: {{ product.sapUnit?.name }}</div>
  }
}
```

Create `src/assets/training-styles/exercise-occ-normalizers/product-unit-info.component.scss`:

```scss
.sold-per {
  margin-top: 0.5rem;
  color: var(--cx-color-secondary);
}
.low-stock {
  margin-top: 0.25rem;
  color: var(--cx-color-danger);
  font-weight: 600;
}
```

In `occ-normalizers.config.ts`, add the outlet after the `provideConfig(...)`:

```ts
import { OutletPosition, ProductDetailOutlets, provideOutlet } from '@spartacus/storefront';
import { ProductUnitInfoComponent } from './product-unit-info.component';

  // "Sold per" and "Only a few left!" after the price
  provideOutlet({
    id: ProductDetailOutlets.PRICE,
    position: OutletPosition.AFTER,
    component: ProductUnitInfoComponent,
  }),
```

### Step 3: Add `isLowStock` to `Product`

Create `product.model.ts`:

```ts
// Add a new field to the Spartacus Product type
declare module '@spartacus/core' {
  interface Product {
    isLowStock?: boolean;
  }
}
export {};
```

### Step 4: Write the normalizer

The product page loads the product several times with different fields (details, price) and merges the results. Only set the flag when the response has `stock`, or the price response overwrites it with `false`.

Create `low-stock.normalizer.ts`:

```ts
import { Injectable } from '@angular/core';
import { Converter, Occ, Product } from '@spartacus/core';
import './product.model';

@Injectable({ providedIn: 'root' })
export class LowStockNormalizer implements Converter<Occ.Product, Product> {
  convert(source: Occ.Product, target: Product = {}): Product {
    // Only when this response has stock
    if (source.stock) {
      target.isLowStock = source.stock.stockLevelStatus === 'lowStock';
    }
    return target;
  }
}
```

In `occ-normalizers.config.ts`, add the normalizer at the end of the list:

```ts
import { PRODUCT_NORMALIZER } from '@spartacus/core';
import { LowStockNormalizer } from './low-stock.normalizer';

  // Add our normalizer to the Spartacus product normalizers
  { provide: PRODUCT_NORMALIZER, useExisting: LowStockNormalizer, multi: true },
```

### Step 5: Show "Only a few left!"

In `product-unit-info.component.html`, add inside the outer `@if`:

```html
  @if (product.isLowStock) {
    <div class="low-stock">Only a few left!</div>
  }
```

### Step 6: Turn the exercise on

In `custom-config.ts`:

```ts
import { exerciseOccNormalizers } from './exercise-occ-normalizers/occ-normalizers.config';

  // OCC & normalizers
  ...exerciseOccNormalizers,
```

### Step 7: Check your result

1. Open http://localhost:4200/product/1934793. "Sold per: Piece" appears below the price. There is no "Only a few left!".
2. In the DevTools Network tab, the product request contains `sapUnit(name)`.
3. Open http://localhost:4200/product/2140197. "Only a few left!" appears.
4. In `custom-config.ts`, comment out `...exerciseOccNormalizers`. Both texts are gone, and the product request no longer contains `sapUnit(name)`.
