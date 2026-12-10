# Exercise: Discover random products

**Goal:** Add a "Discover random products" section to the homepage. When you click **Find**, it shows 4 random products, each linking to its product page and with an **Add to cart** button. Also show a message every time a product is added to the cart.

## Files you will work on

- **Create** `src/app/training/exercise-random-products/random-products.component.ts`: the component that searches for products.
- **Create** `src/app/training/exercise-random-products/random-products.component.html`: the template with the cards.
- **Create** `src/app/training/exercise-random-products/random-products.config.ts`: the outlet and the add-to-cart message.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Create the component

Create `random-products.component.ts`. The style file already exists in `src/assets/training-styles/exercise-random-products/`.

```ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import {
  GlobalMessageService,
  GlobalMessageType,
  Product,
  ProductSearchConnector,
  UrlPipe,
} from '@spartacus/core';
import { MediaComponent, SpinnerComponent } from '@spartacus/storefront';

const SEARCH_QUERY = 'camera';
const NUMBER_OF_PRODUCTS = 4;

@Component({
  selector: 'app-random-products',
  imports: [RouterLink, UrlPipe, MediaComponent, SpinnerComponent],
  templateUrl: './random-products.component.html',
  styleUrl: '../../../assets/training-styles/exercise-random-products/random-products.component.scss',
})
export class RandomProductsComponent {
  private productSearch = inject(ProductSearchConnector);
  private globalMessage = inject(GlobalMessageService);
  private activeCart = inject(ActiveCartFacade);

  protected loading = signal(false);
  protected products = signal<Product[]>([]);

  addToCart(product: Product): void {
    this.activeCart.addEntry(product.code!, 1);
  }

  find(): void {
    this.loading.set(true);
    this.productSearch.search(SEARCH_QUERY, { pageSize: 50 }).subscribe({
      next: (page) => this.products.set(pickRandom(page.products ?? [], NUMBER_OF_PRODUCTS)),
      error: () => {
        this.loading.set(false);
        this.globalMessage.add('Could not load products. Please try again.', GlobalMessageType.MSG_TYPE_ERROR);
      },
      complete: () => this.loading.set(false),
    });
  }
}

function pickRandom<T>(items: T[], count: number): T[] {
  return [...items].sort(() => Math.random() - 0.5).slice(0, count);
}
```

### Step 2: Create the template

Create `random-products.component.html`:

```html
<section class="random-products">
  <h2>Discover random products</h2>
  <button class="btn btn-primary" type="button" (click)="find()" [disabled]="loading()">Find</button>

  @if (loading()) {
    <cx-spinner />
  } @else {
    <div class="cards">
      @for (product of products(); track product.code) {
        <div class="product-card">
          <a class="product-link" [routerLink]="{ cxRoute: 'product', params: product } | cxUrl">
            <cx-media [container]="product.images?.['PRIMARY']" format="product" />
            <span class="name">{{ product.name }}</span>
          </a>
          <span class="price">{{ product.price?.formattedValue }}</span>
          <button class="btn btn-secondary" type="button" (click)="addToCart(product)">Add to cart</button>
        </div>
      }
    </div>
  }
</section>
```

### Step 3: Place the component on the homepage

Create `random-products.config.ts`:

```ts
import { Provider } from '@angular/core';
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { RandomProductsComponent } from './random-products.component';

export const exerciseRandomProducts: Provider[] = [
  // "Discover random products" after the homepage's first slot
  provideOutlet({
    id: 'Section1',
    position: OutletPosition.AFTER,
    component: RandomProductsComponent,
  }),
];
```

### Step 4: Show a message when a product is added to the cart

In `random-products.config.ts`, add a second provider to `exerciseRandomProducts`. It listens to `CartAddEntrySuccessEvent` and shows a message. `provideAppInitializer` returns `EnvironmentProviders`, so change the array type to `(Provider | EnvironmentProviders)[]`:

```ts
import { EnvironmentProviders, inject, provideAppInitializer, Provider } from '@angular/core';
import { CartAddEntrySuccessEvent } from '@spartacus/cart/base/root';
import { EventService, GlobalMessageService, GlobalMessageType } from '@spartacus/core';
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { RandomProductsComponent } from './random-products.component';

export const exerciseRandomProducts: (Provider | EnvironmentProviders)[] = [
  // "Discover random products" after the homepage's first slot
  provideOutlet({
    id: 'Section1',
    position: OutletPosition.AFTER,
    component: RandomProductsComponent,
  }),

  // A message whenever a product is added to the cart
  provideAppInitializer(() => {
    const events = inject(EventService);
    const globalMessage = inject(GlobalMessageService);
    events.get(CartAddEntrySuccessEvent).subscribe((event) => {
      globalMessage.add(
        `Added ${event.quantityAdded ?? event.quantity} × product ${event.productCode} to the cart.`,
        GlobalMessageType.MSG_TYPE_CONFIRMATION,
      );
    });
  }),
];
```

### Step 5: Turn the exercise on

In `custom-config.ts`, import `exerciseRandomProducts` and add it to `customConfigProviders`. Change the array type to `(Provider | EnvironmentProviders)[]` too:

```ts
import { EnvironmentProviders, Provider } from '@angular/core';
import { exerciseRandomProducts } from './exercise-random-products/random-products.config';

export const customConfigProviders: (Provider | EnvironmentProviders)[] = [
  // ...
  ...exerciseRandomProducts,
];
```

### Step 6: Check your result

1. Open http://localhost:4200 and scroll below the first banner. You see "Discover random products" and a **Find** button.
2. Click **Find**. A spinner shows, then 4 product cards with image, name and price.
3. Click **Find** again. A new random set appears.
4. Go back to the homepage and click **Find**. Click **Add to cart** on one of the cards. Your message appears at the top of the page, for about 3 seconds.
5. Click a card's image or name. Its product page opens.
