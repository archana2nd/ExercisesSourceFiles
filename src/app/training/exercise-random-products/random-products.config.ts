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
