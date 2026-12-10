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
    
    if ((this.product?.price?.value ?? 0) > EXPENSIVE_PRICE && quantity > MAX_EXPENSIVE) {
      this.globalMessageService.add(
        { raw: `Products over $${EXPENSIVE_PRICE}: max ${MAX_EXPENSIVE} per order` },
        GlobalMessageType.MSG_TYPE_ERROR,
      );
      return;
    }
    //  the OOTB addToCart() runs as usual
    super.addToCart();
  }
}
