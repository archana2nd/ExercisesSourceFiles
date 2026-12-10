# Exercise: Reactive programming with RxJS

**Goal:** Show "In your cart: N" below the price on the product page, and see it update by itself when you add the product to the cart. Log each step of the stream, and recover from an error.

## Files you will work on

- **Create** `src/app/training/exercise-rxjs/cart-quantity.component.ts`: the component with the RxJS stream.
- **Create** `src/app/training/exercise-rxjs/cart-quantity.component.html`: the template.
- **Create** `src/assets/training-styles/exercise-rxjs/cart-quantity.component.scss`: the badge style.
- **Create** `src/app/training/exercise-rxjs/rxjs.config.ts`: the outlet.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Create the component

Create `cart-quantity.component.ts`:

```ts
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { Product } from '@spartacus/core';
import { CurrentProductService } from '@spartacus/storefront';
import { catchError, distinctUntilChanged, filter, map, of, switchMap, tap, throwError } from 'rxjs';

@Component({
  selector: 'app-cart-quantity',
  templateUrl: './cart-quantity.component.html',
  styleUrl: '../../../assets/training-styles/exercise-rxjs/cart-quantity.component.scss',
})
export class CartQuantityComponent {
  // 1. The product stream (skip null: emitted when the URL has no product code)
  private currentProductService = inject(CurrentProductService);

  private product$ = this.currentProductService.getProduct().pipe(
    tap((product) => console.log('1. raw product emission:', product?.code ?? 'null')),
    filter((product): product is Product => !!product?.code),
    tap((product) => console.log('2. valid product passed filter:', product.code)),
  );

  // 2. Switch to the cart entry of that product, handle errors, keep only its quantity
  private activeCart = inject(ActiveCartFacade);
  private quantity$ = this.product$.pipe(
    switchMap((product) => {
      // DEMO: Simulate an API/store error for a specific product code (e.g. '1934793')
      const entry$ =
        product.code === '1934793'
          ? throwError(() => new Error('Simulated cart lookup failure!'))
          : this.activeCart.getEntry(product.code!);

      return entry$.pipe(
        catchError((err) => {
          console.error('⚠️ Caught error in inner stream (recovering with fallback):', err.message);
          return of(undefined); // fallback
        })
      );
    }),
    map((entry) => entry?.quantity ?? 0),
    distinctUntilChanged(),
    tap((qty) => console.log('%c2. final quantity:', 'color: green; font-weight: bold', qty)),
  );

  // 3. Give the stream to the template as a signal
  protected quantity = toSignal(this.quantity$, { initialValue: 0 });
}
```

### Step 2: Create the template

Create `cart-quantity.component.html`. The grey box shows where the outlet puts the component:

```html
<div style="margin-top: 1rem; margin-bottom: 1rem; border: 2px solid #CCC; padding: 1rem;">
  <p style="font-weight: bold">Cart quantity component</p>

  @if (quantity() > 0) {
    <p class="cart-quantity">In your cart: {{ quantity() }}</p>
  }
</div>
```

### Step 3: Add the style

Create `src/assets/training-styles/exercise-rxjs/cart-quantity.component.scss`:

```scss
.cart-quantity {
  display: inline-block;
  margin: 0.5rem 0;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  background-color: var(--cx-color-light);
  color: var(--cx-color-primary);
  font-weight: var(--cx-font-weight-semi);
}
```

### Step 4: Place the component after the price

Create `rxjs.config.ts`:

```ts
import { Provider } from '@angular/core';
import { OutletPosition, ProductDetailOutlets, provideOutlet } from '@spartacus/storefront';
import { CartQuantityComponent } from './cart-quantity.component';

export const exerciseRxjs: Provider[] = [
  // "In your cart: N" after the product price
  provideOutlet({
    id: ProductDetailOutlets.PRICE,
    position: OutletPosition.AFTER,
    component: CartQuantityComponent,
  }),
];
```

### Step 5: Turn the exercise on

In `custom-config.ts`, import `exerciseRxjs` and add it to `customConfigProviders`:

```ts
import { exerciseRxjs } from './exercise-rxjs/rxjs.config';

export const customConfigProviders: Provider[] = [
  // ...
  ...exerciseRxjs,
];
```

### Step 6: Check your result

Open the browser console (**F12**) first.

1. Open http://localhost:4200/product/816780. A grey box "Cart quantity component" is below the price. The console shows the `1.`, `2.` and `final quantity` lines.
2. Click **Add to cart** and close the dialog. "In your cart: 1" appears without a page reload.
3. Add the product again. The number goes up.
4. Open http://localhost:4200/product/1934793. The console shows "⚠️ Caught error in inner stream". The page still works: the error was caught and the quantity is 0.
5. Add this product to the cart. No "In your cart" appears, because the simulated error always gives 0.
