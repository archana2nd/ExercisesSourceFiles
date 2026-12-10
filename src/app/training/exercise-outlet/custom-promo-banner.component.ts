import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentSlotComponentData } from '@spartacus/core';
import { OutletContextData } from '@spartacus/storefront';
import { Observable, switchMap } from 'rxjs';

// The data a page slot gives to its outlet
export interface SlotOutletContext {
  components$: Observable<ContentSlotComponentData[]>;
}

@Component({
  selector: 'app-custom-promo-banner',
  templateUrl: './custom-promo-banner.component.html',
  styleUrl: '../../../assets/training-styles/exercise-outlet/free-delivery-badge.component.scss',
})
export class CustomPromoBannerComponent {
  // 1. Get the outlet this banner is placed in
  private outlet = inject<OutletContextData<SlotOutletContext>>(OutletContextData);

  // 2. Get the list of components in that slot
  private components$ = this.outlet.context$.pipe(
    switchMap((context) => context.components$)
  );

  // 3. Convert the list to a signal for the template
  protected components = toSignal(this.components$);
}
