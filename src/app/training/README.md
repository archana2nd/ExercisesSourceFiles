# Spartacus Training Exercises

This sandbox is a Spartacus 221121.18 storefront (Angular standalone, `electronics-spa`) used for hands-on training. Each exercise has its own README with steps, instructions and code snippets.

## How exercises are wired in

All configuration ends up in [`spartacus-configuration.module.ts`](../spartacus/spartacus-configuration.module.ts). Each provider-based exercise has its own `*.config.ts` file. [`custom-config.ts`](custom-config.ts) lists them all and is spread in at the end of the module:

```ts
// custom-config.ts
export const customConfigProviders: (Provider | EnvironmentProviders)[] = [
  ...exerciseCmsMapping,
  ...exerciseOutlet,
  //...productPageLayoutHandler,
];

// spartacus-configuration.module.ts
providers: [
  // ...
  ...customConfigProviders,
],
```

To switch an exercise on or off, add or comment out its `...exerciseXxx` line in `customConfigProviders`.

Training styles live in [`src/assets/training-styles/`](../../assets/training-styles/), one folder per exercise, named like the exercise folder (for example `exercise-rxjs/`).

## Exercises

| # | Exercise | Concepts |
|---|---|---|
| 1 | [Routing config](exercise-routing-config/README.md) | Custom Angular route to a CMS page, `RoutingConfig` aliases |
| 2 | [Layout config](exercise-layout-config/README.md) | `LayoutConfig` slots & breakpoints |
| 3 | [i18n & styling](exercise-i18n-styling/README.md) | Overriding translations, loading JSON from `assets`, global SCSS / CSS variables |
| 4 | [Using translations](exercise-using-translation/README.md) | `cxTranslate` pipe, `TranslationService`, pluralisation, signals |
| 5 | [Site context config validator](exercise-site-context-validator/README.md) | `ConfigValidator`, `provideConfigValidator` |
| 6 | [CMS mapping](exercise-cms-mapping/README.md) | `CmsConfig` component mapping, lazy-loaded components, `CmsComponentData`, `RoutingService` |
| 7 | [Outlets](exercise-outlet/README.md) | `provideOutlet`, `OutletContextData`, `cxUrl` links |
| 8 | [Page layout handler](exercise-page-layout-handler/README.md) | `PAGE_LAYOUT_HANDLER`, dynamic slots based on cart state |
| 9 | [Dependency injection & built-in services](exercise-dependency-injection/README.md) | `inject()`, built-in services and facades, replacing a service for one component and for the whole shop with `useClass`, extending `GlobalMessageComponent` for two-line messages, `provideConfig` |
| 10 | [Reactive programming (RxJS)](exercise-rxjs/README.md) | `CurrentProductService`, `ActiveCartFacade`, `filter` / `switchMap` / `map` / `distinctUntilChanged`, `tap` logging, `catchError`, `toSignal` |
| 11 | [SEO](exercise-seo/README.md) | Extending `SearchPageMetaResolver`: title, `PageDescriptionResolver`, `PageRobotsMeta` |
| 12 | [SSR-safe code](exercise-ssr/README.md) | View source vs DOM, `WindowRef`, `isBrowser()`, `@HostListener('window:scroll')` |
| 13 | [Discover random products](exercise-random-products/README.md) | `ProductSearchConnector`, `GlobalMessageService`, `cx-media` / `cx-spinner`, `cxUrl` links, `provideOutlet`, `EventService` / `CartAddEntrySuccessEvent` |
| 14 | [OCC & normalizers](exercise-occ-normalizers/README.md) | OCC endpoint `fields`, `sapUnit`, `OutletContextData`, module augmentation, `PRODUCT_NORMALIZER` |
| 15 | [Call a new OCC endpoint](exercise-occ-endpoint/README.md) | `OccEndpoints` module augmentation, `OccConfig` endpoints, `OccEndpointsService.buildUrl`, adapter / connector, `cxRoute: 'brand'` links |
| 16 | [Extending components](exercise-extending/README.md) | Extending `ProductIntroComponent` and `AddToCartComponent` (override `addToCart()` with a check before `super`), `GlobalMessageService`, `CmsConfig` mapping, `layoutSlots` |
| 17 | [Checkout](exercise-checkout/README.md) (code only: checkout does not work on the Azure backend) | Guest checkout (`CheckoutConfig`), `CheckoutDeliveryModesFacade`, `OrderFacade`, `provideOutlet` on checkout and order confirmation components |

### Not implemented yet

This lesson is not in this sandbox yet:

| Lesson | Provider group | Missing pieces |
|---|---|---|
| 11 Debugging & testing | `exerciseDebugging` | `StockInfoComponent` (uses `@ngrx/store-devtools`, already in `package.json`) |

## Running the sandbox

```bash
npm install
npm start
```

The storefront calls the demo backend directly: `OccConfig.backend.occ.baseUrl` in [`spartacus-configuration.module.ts`](../spartacus/spartacus-configuration.module.ts) is `https://composable-storefront-demo.eastus.cloudapp.azure.com:8443`.

Keep this setting. The commented-out `http://localhost:4200` line and `proxy.conf.json` were used by the trainer during the training and are not needed.
