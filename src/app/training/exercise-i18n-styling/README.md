# Exercise: i18n & Styling

**Goal:** Change the "Add to cart" button text using your own translations, and restyle the storefront with a global stylesheet.

## Files you will work on

- **Create** `src/app/training/exercise-i18n-styling/translation.config.ts`: the translation config.
- **Create** `src/assets/i18n/en/product.json`: English translations.
- **Create** `src/assets/i18n/de/product.json`: German translations.
- **Create** `src/app/training/exercise-i18n-styling/custom-chunk.ts`: tells Spartacus which keys are in your JSON files.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.
- **Edit** `src/app/spartacus/spartacus-configuration.module.ts`: enable German and turn the built-in English texts off.
- **Create** `src/assets/training-styles/exercise-i18n-styling/exercise-styling.scss`: your custom styles.
- **Edit** `src/styles.scss`: import your stylesheet.

## Steps

### Step 1: Override the button text in config

Create `src/app/training/exercise-i18n-styling/translation.config.ts`:

```ts
import { Provider } from '@angular/core';
import { translationChunksConfig, translationsEn } from '@spartacus/assets';
import { I18nConfig, provideConfig } from '@spartacus/core';

export const exerciseTranslationConfigration: Provider[] = [
  provideConfig(<I18nConfig>{
    i18n: {
      resources: {
        en: {
          product: {
            ...translationsEn.product,
            addToCart: {
              addToCart: 'Hurry! Buy now',
              inStock: 'In stock',
            },
          },
        },
      },
      chunks: translationChunksConfig,
      fallbackLang: 'en',
    },
  }),
];
```

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { exerciseTranslationConfigration } from './exercise-i18n-styling/translation.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseTranslationConfigration,
];
```

### Step 2: Check the button text

Open any product page. The button says **"Hurry! Buy now"**.

### Step 3: Create the JSON files

You only need the `addToCart` part shown below. The files in the finished project are full copies of the Spartacus product texts, with only the button text changed.

Create `src/assets/i18n/en/product.json`:

```json
{
  "addToCart": {
    "addToCart": "Purchase Now"
  }
}
```

Create `src/assets/i18n/de/product.json`:

```json
{
  "addToCart": {
    "addToCart": "Jetzt kaufen"
  }
}
```

### Step 4: Override the text with a JSON file

In `translation.config.ts`, add the import:

```ts
import productOverrides from '../../../assets/i18n/en/product.json';
```

Add this provider group:

```ts
export const customTranslations = {
  en: {
    product: productOverrides,
  },
};

export const exerciseTranslationConfigrationbyJson: Provider[] = [
  
  provideConfig(<I18nConfig>{
    i18n: {
      resources: {
        en: {
          product: {
            ...translationsEn.product,
            ...customTranslations.en.product,
          },
        },
      },
      chunks: translationChunksConfig,
      fallbackLang: 'en',
    },
  }),
]
```

In `custom-config.ts`, change the import and use the new group instead of the one from Step 1:

```ts
import { exerciseTranslationConfigrationbyJson } from './exercise-i18n-styling/translation.config';
```

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseTranslationConfigrationbyJson,
];
```

### Step 5: Check the button text

Open any product page in English. The button says **"Purchase Now"**.

### Step 6: Create the chunk config

Create `src/app/training/exercise-i18n-styling/custom-chunk.ts`:

```ts
import { TranslationChunksConfig } from '@spartacus/core';

export const customChunksConfig: TranslationChunksConfig = {
  product: ['addToCart'],
};
```

### Step 7: Load the JSON files at runtime

In `translation.config.ts`, add the import:

```ts
import { customChunksConfig } from './custom-chunk';
```

Add this provider group:

```ts
export const exerciseDynamicTranslation: Provider[] = [
    provideConfig(<I18nConfig>{
    i18n: {
      backend: {
          loadPath: 'assets/i18n/{{lng}}/{{ns}}.json',
      },
      chunks: customChunksConfig,
      fallbackLang: 'en',
    }
  }),
]
```

In `custom-config.ts`, change the import and use only this group for translations:

```ts
import { exerciseDynamicTranslation } from './exercise-i18n-styling/translation.config';
```

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseDynamicTranslation,
];
```

In `spartacus-configuration.module.ts`, comment out the `resources` line:

```ts
provideConfig(<I18nConfig>{
  i18n: {
    // resources: { en: translationsEn, de: translationsDe },
    chunks: translationChunksConfig,
    fallbackLang: 'en',
  },
}),
```

In the same file, check that `language` contains `'de'`:

```ts
language: ['en', 'de'],
```

### Step 8: Check the translations

- Open DevTools → Network, then open a product page. You can see `product.json` being loaded.
- The button says **"Purchase Now"**.
- Switch the language to Deutsch. The button says **"Jetzt kaufen"**.

Some other texts show as keys, because Spartacus now looks for all texts in `src/assets/i18n`, and not all of them are there. Uncomment the `resources` line and turn `exerciseDynamicTranslation` off again when you are done.

In the finished `translation.config.ts` you will also see `defaultStaticTranslations`. It adds the built-in English texts (`resources: { en: translationsEn }`). You only need it if the `resources` line in `spartacus-configuration.module.ts` is commented out and you want to go back to Steps 1–5. Keep it off for Step 7: Spartacus does not load a text file from `src/assets/i18n` when the same texts are already built in.

### Step 9: Create the training stylesheet

Create `src/assets/training-styles/exercise-i18n-styling/exercise-styling.scss`:

```scss
// New primary color for buttons, links and the logo
:root {
  --cx-color-primary: #6f2da8;
}

// Product cards on the product list page
cx-product-list .cx-product-search-list,
cx-product-list cx-product-grid-item {
  margin-bottom: 1rem;
  padding: 1rem;
  border: 1px solid var(--cx-color-medium);
  border-radius: 0.75rem;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
}
```

### Step 10: Import the stylesheet

Open `src/styles.scss` and add this line at the **very end**, after the Spartacus styles:

```scss
// Training styles
@import "./assets/training-styles/exercise-i18n-styling/exercise-styling";
```

### Step 11: Check the styling

- Buttons and links are now purple.
- On a category page, product cards have rounded borders and a shadow on hover.
