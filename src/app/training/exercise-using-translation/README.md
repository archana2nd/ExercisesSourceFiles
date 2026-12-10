# Exercise: Using Translations in Components

**Goal:** Show the number of cart items as translated text, using both the `cxTranslate` pipe and `TranslationService`. The text updates live when you add to the cart or switch language.

## Files you will work on

- **Edit** `src/app/spartacus/spartacus-configuration.module.ts`: make sure German is enabled.
- **Create** `src/app/training/exercise-using-translation/using-translation.config.ts`: the English and German texts.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.
- **Create** `src/app/training/exercise-using-translation/using-translation.ts`: the demo component.
- **Edit** `src/app/app.component.ts`: import the component.
- **Edit** `src/app/app.component.html`: show the component.

## Steps

### Step 1: Make sure German is enabled

In `spartacus-configuration.module.ts`, check that `language` contains `'de'`:

```ts
provideConfig(<SiteContextConfig>{
  context: {
    currency: ['USD'],
    language: ['en', 'de'],
    baseSite: ['electronics-spa'],
  },
}),
```

### Step 2: Add the translations

Create `src/app/training/exercise-using-translation/using-translation.config.ts`:

```ts
import { Provider } from '@angular/core';
import { I18nConfig, provideConfig } from '@spartacus/core';

export const exerciseUsingTranslation: Provider[] = [
  provideConfig(<I18nConfig>{
    i18n: {
      resources: {
        en: {
          common: {
            miniCart: {
              item_one: '{{count}} item added',
              item_other: '{{count}} items added',
            },
          },
        },
        de: {
          common: {
            miniCart: {
              item_one: '{{count}} Artikel hinzugefügt',
              item_other: '{{count}} Artikel hinzugefügt',
            },
          },
        },
      },
    },
  }),
];
```

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { exerciseUsingTranslation } from './exercise-using-translation/using-translation.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseUsingTranslation,
];
```

### Step 3: Create the component

Create `src/app/training/exercise-using-translation/using-translation.ts`:

```ts
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { TranslatePipe, TranslationService } from '@spartacus/core';
import { map, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-demo-i18n',
  standalone: true,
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
  private translationService = inject(TranslationService);
  private activeCartFacade = inject(ActiveCartFacade);

  // Number of items in the cart
  cartCount = toSignal(
    this.activeCartFacade.getActive().pipe(map((cart) => cart?.totalItems ?? 0)),
    { initialValue: 0 }
  );

  // Translated text built in TypeScript
  liveCartTranslation = toSignal(
    this.activeCartFacade.getActive().pipe(
      map((cart) => cart?.totalItems ?? 0),
      switchMap((count) => this.translationService.translate('miniCart.item', { count }))
    ),
    { initialValue: '' }
  );
}
```

### Step 4: Import the component in the app

Open `src/app/app.component.ts`, import the component, and add it to `imports`:

```ts
import { DemoI18nComponent } from './training/exercise-using-translation/using-translation';

@Component({
  selector: 'app-root',
  imports: [StorefrontComponent, DemoI18nComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
```

### Step 5: Show the component

Open `src/app/app.component.html` and add the tag above the storefront:

```html
<app-demo-i18n></app-demo-i18n>

<cx-storefront></cx-storefront>
```

### Step 6: Check your result

- A grey bar at the top shows **"0 items added"** twice.
- Add a product to the cart. It changes to **"1 item added"**, then **"2 items added"**.
- Switch the language to Deutsch. It changes to **"… Artikel hinzugefügt"** without reloading.
