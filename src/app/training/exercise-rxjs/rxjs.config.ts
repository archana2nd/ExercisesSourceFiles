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
