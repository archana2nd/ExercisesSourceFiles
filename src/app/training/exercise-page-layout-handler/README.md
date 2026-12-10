# Exercise: Page Layout Handler

**Goal:** On the product page, hide the tabs (Product Details, Specs, Reviews) as soon as the cart has at least one item.

## Files you will work on

- **Create** `src/app/training/exercise-page-layout-handler/product-page-layout-hander.ts`: the layout handler.
- **Create** `src/app/training/exercise-page-layout-handler/page-layout-handler.config.ts`: register the handler.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Create the layout handler

Create `src/app/training/exercise-page-layout-handler/product-page-layout-hander.ts`:

```ts
import { inject, Injectable } from '@angular/core';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { PageLayoutHandler } from '@spartacus/storefront';
import { combineLatest, map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductPageLayoutHandler implements PageLayoutHandler {
  private activeCartFacade = inject(ActiveCartFacade);

  handle(
    slots$: Observable<string[]>,
    pageTemplate?: string,
    section?: string
  ): Observable<string[]> {
    // Only change the product page body; leave every other page as it is
    if (pageTemplate !== 'ProductDetailsPageTemplate' || section) {
      return slots$;
    }

    return combineLatest([slots$, this.activeCartFacade.getActive()]).pipe(
      map(([slots, cart]) => {
        const hasItems = (cart?.totalItems ?? 0) > 0;

        // Cart has items: remove the 'Tabs' slot
        return hasItems ? slots.filter((slot) => slot !== 'Tabs') : slots;
      })
    );
  }
}
```

### Step 2: Register the handler

Create `src/app/training/exercise-page-layout-handler/page-layout-handler.config.ts`:

```ts
import { Provider } from '@angular/core';
import { PAGE_LAYOUT_HANDLER } from '@spartacus/storefront';
import { ProductPageLayoutHandler } from './product-page-layout-hander';

export const productPageLayoutHandler: Provider[] = [
  {
    provide: PAGE_LAYOUT_HANDLER,
    useExisting: ProductPageLayoutHandler,
    multi: true,
  },
];
```

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { productPageLayoutHandler } from './exercise-page-layout-handler/page-layout-handler.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...productPageLayoutHandler,
];
```

### Step 3: Check your result

- Empty the cart and open any product page. The tabs are visible.
- Click **Add to cart**. The tabs disappear right away.
- Remove the item from the cart and open the product again. The tabs are back.
