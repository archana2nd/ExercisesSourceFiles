import { Provider } from '@angular/core';
import { I18nConfig, provideConfig } from '@spartacus/core';

export const exerciseUsingTranslation: Provider[] = [
    //exercise using translation
  provideConfig(<I18nConfig>{
    i18n: {
      resources: {
        en: {
          common: {
            miniCart: {
              item_one: '{{count}} item added',
              item_other: '{{count}} items added',
              item_zero: '{{count}} items',
            },
          },
        },
        de: {
          common: {
            miniCart: {
              item_one: '{{count}} Artikel hinzugefügt',
              item_other: '{{count}} Artikel hinzugefügt',
              item_zero: '{{count}} items',
            },
          },
        },
      },
    },
  }),
]
