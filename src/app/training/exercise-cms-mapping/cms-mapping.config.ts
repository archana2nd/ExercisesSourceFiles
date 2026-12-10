import { Provider } from '@angular/core';
import { AuthGuard, CmsConfig, provideConfig } from '@spartacus/core';
import { CustomLogoComponent } from './custom-logo.component';
import { CustomBrandPdpComponent } from './custom-pdp-based-on-brand';


export const exerciseCmsMapping: Provider[] = [
  // Custom site logo (CMS mapping)
  provideConfig(<CmsConfig>{
    cmsComponents: {
      SimpleBannerComponent: { component: CustomLogoComponent },
    },
  }),
  // Map to a PDP CMS component (e.g., ProductIntroComponent) via provideConfig
  provideConfig({
    cmsComponents: {

      // eager load the component by importing it directly
      // ProductIntroComponent: {
      //   component: CustomBrandPdpComponent,
      //   //guards: [AuthGuard], // if you want to restrict access to authenticated users
      // },

      // lazy load the component using dynamic import
      ProductIntroComponent: {
        component: () => import('./custom-pdp-based-on-brand').then((m) => m.CustomBrandPdpComponent),
      },
    },
  }),
];
