import { Provider } from '@angular/core';
import { translationChunksConfig, translationsEn } from '@spartacus/assets';
import { I18nConfig, provideConfig } from '@spartacus/core';
import productOverrides from '../../../assets/i18n/en/product.json';
import { customChunksConfig } from './custom-chunk';

export const exerciseTranslationConfigration: Provider[] = [
  
  provideConfig(<I18nConfig>{
    i18n: {
      resources: {
        en: {
          product: {
            ...translationsEn.product,
            "addToCart": { 
                "addToCart": "Hurry! Buy now",
                "inStock" : "In stock"
            } 
          },
        },
      },
      chunks: translationChunksConfig,
      fallbackLang: 'en',
    },
  }),
]

// translations configrations using resources with json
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

// Built-in English texts bundled in the app. Enable this for the
// static translation exercises; keep it OFF for exerciseDynamicTranslation,
// because a chunk that exists statically is never fetched from the backend.
export const defaultStaticTranslations: Provider[] = [
  provideConfig(<I18nConfig>{
    i18n: {
      resources: { en: translationsEn },
    },
  }),
]
// Dynamic translation configuration. Enable this for the exerciseDynamicTranslation; keep it OFF for the static translation exercises.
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
