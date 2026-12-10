# Exercise: Checkout

**Goal:** Turn on guest checkout and show an estimated delivery date on the delivery method step, the review step and the order confirmation page.

> **Note:** Checkout does not work with the Azure demo backend this project uses. You can write all the code, but the check in Step 6 cannot be run. It was shown live during the training.

## Files you will work on

- **Create** `src/app/training/exercise-checkout/delivery-date.ts`: the delivery date rule.
- **Create** `src/app/training/exercise-checkout/checkout-delivery-date.component.ts`: the date during checkout.
- **Create** `src/app/training/exercise-checkout/order-delivery-date.component.ts`: the date after the order is placed.
- **Create** `src/app/training/exercise-checkout/delivery-date.component.html`: the template both components use.
- **Create** `src/assets/training-styles/exercise-checkout/delivery-date.component.scss`: the date style.
- **Create** `src/app/training/exercise-checkout/checkout.config.ts`: guest checkout and the outlets.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Turn on guest checkout

Create `checkout.config.ts`:

```ts
import { Provider } from '@angular/core';
import { CheckoutConfig } from '@spartacus/checkout/base/root';
import { provideConfig } from '@spartacus/core';

export const exerciseCheckout: Provider[] = [
  // Guest checkout
  provideConfig(<CheckoutConfig>{ checkout: { guest: true } }),
];
```

In `custom-config.ts`:

```ts
import { exerciseCheckout } from './exercise-checkout/checkout.config';

  // Checkout
  ...exerciseCheckout,
```

### Step 2: Write the delivery date rule

Create `delivery-date.ts`:

```ts
const PREMIUM_DAYS = 2;
const STANDARD_DAYS = 5;

// Premium delivery takes 2 days, every other delivery method 5 days
export function estimateDeliveryDate(deliveryModeCode: string | undefined, from = new Date()): Date | undefined {
  if (!deliveryModeCode) {
    return undefined;
  }
  const days = deliveryModeCode.includes('premium') ? PREMIUM_DAYS : STANDARD_DAYS;
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return date;
}
```

### Step 3: Show the date during checkout

Create `checkout-delivery-date.component.ts`:

```ts
import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CheckoutDeliveryModesFacade } from '@spartacus/checkout/base/root';
import { map } from 'rxjs';
import { estimateDeliveryDate } from './delivery-date';

// During checkout: the date comes from the delivery method selected on the cart
@Component({
  selector: 'app-checkout-delivery-date',
  imports: [AsyncPipe, DatePipe],
  templateUrl: './delivery-date.component.html',
  styleUrl: '../../../assets/training-styles/exercise-checkout/delivery-date.component.scss',
})
export class CheckoutDeliveryDateComponent {
  private deliveryModesFacade = inject(CheckoutDeliveryModesFacade);

  protected date$ = this.deliveryModesFacade
    .getSelectedDeliveryModeState()
    .pipe(map((state) => estimateDeliveryDate(state.data?.code)));
}
```

Create `delivery-date.component.html`:

```html
@if (date$ | async; as date) {
  <p class="delivery-date">Estimated delivery: {{ date | date: 'EEEE, MMMM d' }}</p>
}
```

Create `src/assets/training-styles/exercise-checkout/delivery-date.component.scss`:

```scss
.delivery-date {
  margin: 1rem 0;
  color: var(--cx-color-success);
  font-weight: 600;
}
```

### Step 4: Show the date after the order is placed

Create `order-delivery-date.component.ts`:

```ts
import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { OrderFacade } from '@spartacus/order/root';
import { map } from 'rxjs';
import { estimateDeliveryDate } from './delivery-date';

// After the order is placed: the date comes from the order's delivery method and order date
@Component({
  selector: 'app-order-delivery-date',
  imports: [AsyncPipe, DatePipe],
  templateUrl: './delivery-date.component.html',
  styleUrl: '../../../assets/training-styles/exercise-checkout/delivery-date.component.scss',
})
export class OrderDeliveryDateComponent {
  private orderFacade = inject(OrderFacade);

  protected date$ = this.orderFacade
    .getOrderDetails()
    .pipe(map((order) => estimateDeliveryDate(order?.deliveryMode?.code, order?.created)));
}
```

### Step 5: Place the components with outlets

In `checkout.config.ts`, add to the list:

```ts
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { CheckoutDeliveryDateComponent } from './checkout-delivery-date.component';
import { OrderDeliveryDateComponent } from './order-delivery-date.component';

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
```

### Step 6: Check your result

1. Add a product to the cart, open the cart and click **Proceed to Checkout**.
2. On the login page, click **Guest Checkout** and enter an `@example.com` email. The demo backend is shared, so only use `@example.com` emails.
3. Delivery address: a **US** address with a state, for example `1 Main Street`, `New York`, `NY`, `10001`.
4. Delivery method: "Estimated delivery" shows below the methods, 5 days from today. Select Premium: the date changes to 2 days from today. Keep Standard and continue.
5. Payment: card type Visa, card number `4111 1111 1111 1111`, any future expiry date, CVV `123`.
6. Review step: the same date shows below the delivery address and method.
7. Accept the terms and click **Place Order**. The order confirmation page shows the date below the delivery details.
