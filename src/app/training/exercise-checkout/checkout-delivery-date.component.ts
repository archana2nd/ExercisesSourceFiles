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
