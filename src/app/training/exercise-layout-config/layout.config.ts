import { Provider } from '@angular/core';
import { provideConfig } from '@spartacus/core';
import { LayoutConfig } from '@spartacus/storefront';

export const exerciseLayoutConfig: Provider[] = [
    provideConfig(<LayoutConfig>{
    layoutSlots: {
      header: {
      md: {
        slots: ['SiteLogo', 'SearchBox', 'MiniCart'],
      },
      // xs: {
      //   slots: ['SiteLogo', 'MiniCart'], // SearchBox removed from DOM on mobile
      // },
    },
      LandingPage2Template: {
        slots: ['Section2B', 'Section2A', 'Section1', 'Section3', 'Section4'],
      },
    },
  }),
]
