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
