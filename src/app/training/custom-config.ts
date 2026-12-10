import { EnvironmentProviders, Provider } from '@angular/core';
import { exerciseCheckout } from './exercise-checkout/checkout.config';
import { exerciseCmsMapping } from './exercise-cms-mapping/cms-mapping.config';
import {
  exerciseDiConcepts,
  exerciseUseServices,
} from './exercise-dependency-injection/dependency-injection.config';
import {
  defaultStaticTranslations,
  exerciseDynamicTranslation,
  exerciseTranslationConfigration,
  exerciseTranslationConfigrationbyJson,
} from './exercise-i18n-styling/translation.config';
import { exerciseExtending } from './exercise-extending/extending.config';
import { exerciseLayoutConfig } from './exercise-layout-config/layout.config';
import { exerciseOccEndpoint } from './exercise-occ-endpoint/occ-endpoint.config';
import { exerciseOccNormalizers } from './exercise-occ-normalizers/occ-normalizers.config';
import { exerciseOutlet } from './exercise-outlet/outlet.config';
import { productPageLayoutHandler } from './exercise-page-layout-handler/page-layout-handler.config';
import { exerciseRandomProducts } from './exercise-random-products/random-products.config';
import { exerciseRouting } from './exercise-routing-config/routing.config';
import { exerciseRxjs } from './exercise-rxjs/rxjs.config';
import { exerciseSeo } from './exercise-seo/seo.config';
import { exerciseSsr } from './exercise-ssr/ssr.config';
import { exerciseUsingTranslation } from './exercise-using-translation/using-translation.config';

// Switch an exercise on or off by commenting its line in or out.
export const customConfigProviders: (Provider | EnvironmentProviders)[] = [
  // Routing
  ...exerciseRouting,

  // Translations Configuration exercises
  // these two to uncomment for the static translation exercises; keep them OFF for exerciseDynamicTranslation
  //...defaultStaticTranslations, 
  //...exerciseTranslationConfigration,
  //...exerciseTranslationConfigrationbyJson, // this is an alternative to the above, using resources with json instead of inline resources
  //...exerciseDynamicTranslation, // comment provideConfig for this in spartacus-configuration.module.ts to enable this exercise 

  // Using translations
  //...exerciseUsingTranslation,

  // CMS mapping and outlets
  ...exerciseCmsMapping,
  ...exerciseOutlet,

  // Layout
  //...productPageLayoutHandler,
  //...exerciseLayoutConfig,

  // Dependency injection
  //...exerciseDiConcepts,
  //...exerciseUseServices,

  // OOTB Events & Connectors
   ...exerciseRandomProducts,

  // OCC & normalizers
  //...exerciseOccNormalizers,
 //...exerciseOccEndpoint,

  // Extending components
  //...exerciseExtending,

  // Checkout
  //...exerciseCheckout,

  // Reactive programming
  //...exerciseRxjs,

  // SEO and SSR
  ...exerciseSeo,
  ...exerciseSsr,
];
