# Exercise: Extending components

**Goal:** On the product page, show a "Bestseller" label for products rated 4.5 stars or more, move the tabs up, and allow at most 2 items per add-to-cart for products over $2000.

## Files you will work on

- **Create** `src/app/training/exercise-extending/custom-product-intro.component.ts`: the extended product intro.
- **Create** `src/app/training/exercise-extending/custom-product-intro.component.html`: its template.
- **Create** `src/assets/training-styles/exercise-extending/custom-product-intro.component.scss`: the label style.
- **Create** `src/app/training/exercise-extending/limited-add-to-cart.component.ts`: the extended add-to-cart.
- **Create** `src/app/training/exercise-extending/limited-add-to-cart.component.html`: its template.
- **Create** `src/app/training/exercise-extending/extending.config.ts`: the CMS mapping and the layout.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Extend `ProductIntroComponent`

Create `custom-product-intro.component.ts`:

```ts
import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@spartacus/core';
import { ProductIntroComponent, StarRatingComponent } from '@spartacus/storefront';

const BESTSELLER_RATING = 4.5;

// Extends the OOTB component: product$ and showReviews() are inherited.
// The selector stays 'cx-product-intro' so the OOTB styles still apply.
@Component({
  selector: 'cx-product-intro',
  imports: [AsyncPipe, TranslatePipe, StarRatingComponent],
  templateUrl: './custom-product-intro.component.html',
  styleUrl: '../../../assets/training-styles/exercise-extending/custom-product-intro.component.scss',
})
export class CustomProductIntroComponent extends ProductIntroComponent {
  protected readonly bestsellerRating = BESTSELLER_RATING;
}
```

Create `custom-product-intro.component.html`:

```html
@if (product$ | async; as product) {
  @if ((product.averageRating ?? 0) >= bestsellerRating) {
    <span class="bestseller">Bestseller</span>
  }
  @if (product.averageRating) {
    <div class="rating">
      <cx-star-rating [rating]="product.averageRating" />
      <div class="count">({{ product.numberOfReviews }})</div>
      <button class="btn btn-tertiary" type="button" (click)="showReviews()">
        {{ 'productSummary.showReviews' | cxTranslate }}
      </button>
    </div>
  }
  <div class="code">{{ 'productSummary.id' | cxTranslate }} {{ product.code }}</div>
}
```

Create `src/assets/training-styles/exercise-extending/custom-product-intro.component.scss`:

```scss
.bestseller {
  display: inline-block;
  margin-bottom: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  background: var(--cx-color-warning);
  font-size: 0.875rem;
  font-weight: 700;
}
```

### Step 2: Map the CMS component to it

Create `extending.config.ts`:

```ts
import { Provider } from '@angular/core';
import { CmsConfig, provideConfig } from '@spartacus/core';
import { CustomProductIntroComponent } from './custom-product-intro.component';

export const exerciseExtending: Provider[] = [
  // Use our extended components instead of the OOTB ones
  provideConfig(<CmsConfig>{
    cmsComponents: {
      ProductIntroComponent: { component: CustomProductIntroComponent },
    },
  }),
];
```

### Step 3: Move the tabs right after the summary

The product page shows its slots in this order: `Summary`, `UpSelling`, `CrossSelling`, `Tabs`, `PlaceholderContentSlot`.

In `extending.config.ts`, add to the list:

```ts
import { LayoutConfig } from '@spartacus/storefront';

  // Tabs directly after the product summary
  provideConfig(<LayoutConfig>{
    layoutSlots: {
      ProductDetailsPageTemplate: {
        slots: ['Summary', 'Tabs', 'UpSelling', 'CrossSelling', 'PlaceholderContentSlot'],
      },
    },
  }),
```

### Step 4: Extend `AddToCartComponent` and override `addToCart()`

Products over $2000 may be added at most 2 at a time. Create `limited-add-to-cart.component.ts`:

```ts
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, UntypedFormControl } from '@angular/forms';
import { AddToCartComponent } from '@spartacus/cart/base/components/add-to-cart';
import { GlobalMessageService, GlobalMessageType, TranslatePipe } from '@spartacus/core';
import { ItemCounterComponent } from '@spartacus/storefront';

const EXPENSIVE_PRICE = 2000;
const MAX_EXPENSIVE = 2;

// Extends the OOTB add-to-cart: all cart logic (stock, adding, dialog) is inherited.
// The selector stays 'cx-add-to-cart' so the OOTB styles still apply.
@Component({
  selector: 'cx-add-to-cart',
  imports: [ReactiveFormsModule, TranslatePipe, ItemCounterComponent],
  templateUrl: './limited-add-to-cart.component.html',
})
export class LimitedAddToCartComponent extends AddToCartComponent {
  private globalMessageService = inject(GlobalMessageService);

  protected get quantityControl(): UntypedFormControl {
    return this.addToCartForm.get('quantity') as UntypedFormControl;
  }

  override addToCart(): void {
    const quantity = this.addToCartForm.get('quantity')?.value;
    // Before super: our rule can stop the OOTB logic from running
    if ((this.product?.price?.value ?? 0) > EXPENSIVE_PRICE && quantity > MAX_EXPENSIVE) {
      this.globalMessageService.add(
        { raw: `Products over $${EXPENSIVE_PRICE}: max ${MAX_EXPENSIVE} per order` },
        GlobalMessageType.MSG_TYPE_ERROR,
      );
      return;
    }
    // Otherwise the OOTB addToCart() runs as usual
    super.addToCart();
  }
}
```

### Step 5: Write a short template with `cx-item-counter [max]`

Create `limited-add-to-cart.component.html`:

```html
@if (productCode) {
  <form [formGroup]="addToCartForm" (submit)="addToCart()">
    <div class="quantity">
      <label>{{ 'addToCart.quantityFull' | cxTranslate }}</label>
      <div class="cx-counter-stock">
        @if (hasStock) {
          <cx-item-counter [max]="maxQuantity" [control]="quantityControl" />
        }
        <span class="info">
          {{ hasStock ? ('addToCart.inStock' | cxTranslate) : ('addToCart.outOfStock' | cxTranslate) }}
        </span>
      </div>
    </div>
    @if (hasStock) {
      <button
        #addToCartDialogTriggerEl
        class="btn btn-primary btn-block"
        type="submit"
        [disabled]="quantity <= 0 || quantity > maxQuantity"
      >
        {{ 'addToCart.addToCart' | cxTranslate }}
      </button>
    }
  </form>
}
```

### Step 6: Map `ProductAddToCartComponent` to it

In `extending.config.ts`, add to `cmsComponents`:

```ts
import { LimitedAddToCartComponent } from './limited-add-to-cart.component';

      ProductAddToCartComponent: { component: LimitedAddToCartComponent },
```

### Step 7: Turn the exercise on

In `custom-config.ts`:

```ts
import { exerciseExtending } from './exercise-extending/extending.config';

  // Extending components
  ...exerciseExtending,
```

### Step 8: Check your result

1. Open http://localhost:4200/product/816780 (4.8 stars). "Bestseller" appears above the stars.
2. On the same page, the tabs (Product Details, Specs, Reviews, Shipping) are directly below the product summary.
3. On the same page ($1086), set the quantity to 3 and click **Add To Cart**. The product is added as usual.
4. Open http://localhost:4200/product/832386 ($4836.85). Set the quantity to 3 and click **Add To Cart**. The error "Products over $2000: max 2 per order" appears and nothing is added. Set it to 2 and click again. The product is added.
5. Open http://localhost:4200/product/1934793 (3.5 stars). There is no label. The rating, "Show Reviews" and the product ID still work.
