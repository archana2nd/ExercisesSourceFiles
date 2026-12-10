import { Provider } from '@angular/core';
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { BackToTopComponent } from './back-to-top.component';

export const exerciseSsr: Provider[] = [
  // "Back to top" button on every page, after the footer
  provideOutlet({
    id: 'cx-footer',
    position: OutletPosition.AFTER,
    component: BackToTopComponent,
  }),
];
