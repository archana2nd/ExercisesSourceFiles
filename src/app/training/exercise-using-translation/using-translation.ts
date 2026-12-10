
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { TranslatePipe, TranslationService } from '@spartacus/core';
import { map, switchMap } from 'rxjs/operators';


@Component({
  selector: 'app-demo-i18n',
  standalone: true,
  // TranslatePipe provides the cxTranslate pipe.
  imports: [TranslatePipe],
  template: `
   <div style="background: #f0f4f8; padding: 8px 16px; border-bottom: 1px solid #ccc; display: flex; gap: 24px;">

  <span>
    <strong>HTML Pipe:</strong>
    {{ 'miniCart.item' | cxTranslate: { count: cartCount() } }}
  </span>

  <span>
    <strong>TS Signal:</strong>
    {{ liveCartTranslation() }}
  </span>
</div>
  `,
})
export class DemoI18nComponent {
 
 private translationService = inject(TranslationService); // Gives access to the translation service

  private activeCartFacade = inject(ActiveCartFacade); // Gives access to the active cart


  // Signal that emits the current cart item count
  cartCount = toSignal(
    this.activeCartFacade.getActive().pipe(
      map((cart) => cart?.totalItems ?? 0)
    ),
    { initialValue: 0 } // Show 0 until the first cart is loaded
  );

  // TranslationService reacting to BOTH cart changes AND language changes
  liveCartTranslation = toSignal(
    
    this.activeCartFacade.getActive().pipe(
      map((cart) => cart?.totalItems ?? 0), 
      switchMap((count) => 
        this.translationService.translate('miniCart.item', { count }) // Translate the key with the current count
      )
    ),
    { initialValue: '' } // Show empty string until the first cart is loaded
  );
}
