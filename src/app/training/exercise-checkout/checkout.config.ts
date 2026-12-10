import { Provider } from '@angular/core';
import { CheckoutConfig } from '@spartacus/checkout/base/root';
import { provideConfig } from '@spartacus/core';
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { CheckoutDeliveryDateComponent } from './checkout-delivery-date.component';
import { OrderDeliveryDateComponent } from './order-delivery-date.component';

export const exerciseCheckout: Provider[] = [
  // Guest checkout
  provideConfig(<CheckoutConfig>{ checkout: { guest: true } }),
  // Delivery method step: below the delivery methods
  provideOutlet({
    id: 'CheckoutDeliveryMode',
    position: OutletPosition.AFTER,
    component: CheckoutDeliveryDateComponent,
  }),
  // Review step: below the delivery address and method
  provideOutlet({
    id: 'CheckoutReviewShipping',
    position: OutletPosition.AFTER,
    component: CheckoutDeliveryDateComponent,
  }),
  // Order confirmation: below the delivery details
  provideOutlet({
    id: 'OrderConfirmationShippingComponent',
    position: OutletPosition.AFTER,
    component: OrderDeliveryDateComponent,
  }),
];
