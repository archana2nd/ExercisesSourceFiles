import { NgModule } from '@angular/core';
import { ROUTES } from '@angular/router';
import { translationChunksConfig, translationsDe, translationsEn } from '@spartacus/assets';
import {
  AuthGuard,
  FeaturesConfig,
  I18nConfig,
  OccConfig,
  provideConfig,
  provideConfigFactory,
  provideConfigValidator,
  RoutingConfig,
  SiteContextConfig,
} from '@spartacus/core';
import {
  CmsPageGuard,
  defaultCmsContentProviders,
  LayoutConfig,
  layoutConfigFactory,
  mediaConfig,
  PageLayoutComponent,
} from '@spartacus/storefront';

import { customConfigProviders } from '../training/custom-config';
import { siteContextConfigValidator } from '../training/exercise-site-context-validator/site-context.validator';

@NgModule({
  declarations: [],
  imports: [],
  providers: [
    provideConfigFactory(layoutConfigFactory),
    provideConfig(mediaConfig),
    ...defaultCmsContentProviders,
    provideConfig(<OccConfig>{
      backend: {
        occ: {
          baseUrl: 'https://composable-storefront-demo.eastus.cloudapp.azure.com:8443', 
          //baseUrl: 'http://localhost:4200', //proxied to https://40.76.109.9:9002 via proxy.conf.json to see checkout exercise.
        },
      },
    }),
    provideConfig(<SiteContextConfig>{
      context: {
        //urlParameters: ['baseSite', 'language', 'currency'], 
        currency: ['USD'],
        language: ['en', 'de'],
        baseSite: ['electronics-spa'],
        //baseSite: ['electronics-spa', 'apparel-uk-spa'], // multiple baseSites for exercise
      },
    }),
  provideConfig(<I18nConfig>{
    i18n: {
      resources: { en: translationsEn, de: translationsDe },
      chunks: translationChunksConfig,
      fallbackLang: 'en',
    },
  }),
  provideConfigValidator(siteContextConfigValidator),
    provideConfig(<FeaturesConfig>{
        features: {
          level: '221121.18',
        },
    }),
     // All lesson configuration
    ...customConfigProviders,
  ],
})
export class SpartacusConfigurationModule {}
