import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { GlobalMessageService, GlobalMessageType } from '@spartacus/core';
import { CurrentProductService } from '@spartacus/storefront';
import { CustomGlobalMessageService } from './custom-global-message.service';

@Component({
  selector: 'app-product-di-panel',
  templateUrl: './product-di-panel.component.html',
  providers: [{ provide: GlobalMessageService, useClass: CustomGlobalMessageService }],
})
export class ProductDiPanelComponent {
  // Inject the built-in services
  private currentProductService = inject(CurrentProductService);
  private activeCartFacade = inject(ActiveCartFacade);
  private globalMessageService = inject(GlobalMessageService);

  // Read the product and the cart as signals
  protected product = toSignal(this.currentProductService.getProduct());
  private cart = toSignal(this.activeCartFacade.getActive());

  // Number of different products in the cart (0 until the cart is loaded)
  protected cartCount = computed(() => this.cart()?.totalItems ?? 0);

  // Show a message at the top of the page
  protected showMessage(): void {
    // Use the global message service
    this.globalMessageService.add(
      `You are viewing ${this.product()?.name} \n Line 2 message`, // Default message
      GlobalMessageType.MSG_TYPE_CONFIRMATION // Use a confirmation message
    );
  }
}
