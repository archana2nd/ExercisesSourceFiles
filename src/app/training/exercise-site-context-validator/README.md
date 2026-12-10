# Exercise: Site Context Config Validator

**Goal:** Write a validator that checks the site context config when the app starts, and shows a warning in the console when something is wrong.

## Files you will work on

- **Create** `src/app/training/exercise-site-context-validator/site-context.validator.ts`: the validator function.
- **Edit** `src/app/spartacus/spartacus-configuration.module.ts`: register the validator.

## Steps

### Step 1: Create the validator

Create `src/app/training/exercise-site-context-validator/site-context.validator.ts`:

```ts
import { ConfigValidator, SiteContextConfig } from '@spartacus/core';

export const siteContextConfigValidator: ConfigValidator = (
  config: SiteContextConfig
): string | void => {
  const context = config.context;
  const baseSites = context?.['baseSite'];
  const urlParams = context?.urlParameters ?? [];
  const currencies = context?.['currency'] ?? [];

  // 1. Missing configuration
  if (!baseSites || baseSites.length === 0) {
    return '[Site Context Error] "context.baseSite" is missing or empty.';
  }

  // 2. Multiple baseSites need "baseSite" in urlParameters
  if (baseSites.length > 1 && !urlParams.includes('baseSite')) {
    return '[Site Context Error] Multiple "baseSite" values require "baseSite" in "context.urlParameters".';
  }

  // 3. Currency must be a 3-letter uppercase code
  const invalidCurrency = currencies.find((c) => !/^[A-Z]{3}$/.test(c));
  if (invalidCurrency) {
    return `[Site Context Error] Invalid currency "${invalidCurrency}". Use a 3-letter ISO code (e.g., USD, EUR).`;
  }
};
```

### Step 2: Register the validator

Open `spartacus-configuration.module.ts`. Add the imports:

```ts
import { provideConfigValidator } from '@spartacus/core';
import { siteContextConfigValidator } from '../training/exercise-site-context-validator/site-context.validator';
```

Add this line to the `providers` array:

```ts
provideConfigValidator(siteContextConfigValidator),
```

### Step 3: Check that the valid config gives no warning

Make sure your `SiteContextConfig` looks like this. Run the app and open the browser console. There should be **no** "Site Context Error".

```ts
provideConfig(<SiteContextConfig>{
  context: {
    currency: ['USD'],
    language: ['en', 'de'],
    baseSite: ['electronics-spa'],
  },
}),
```

### Step 4: Trigger error 1 (missing value)

Change `baseSite` to `[]`. Reload and check the console:

`[Site Context Error] "context.baseSite" is missing or empty.`

Change it back afterwards.

### Step 5: Trigger error 2 (conflicting settings)

Change `baseSite` to `['electronics-spa', 'apparel-uk-spa']`. Reload and check the console:

`[Site Context Error] Multiple "baseSite" values require "baseSite" in "context.urlParameters".`

Then add `urlParameters: ['baseSite', 'language', 'currency']`. The warning disappears. Change both back afterwards.

### Step 6: Trigger error 3 (wrong format)

Change `currency` to `['usd']`. Reload and check the console:

`[Site Context Error] Invalid currency "usd". Use a 3-letter ISO code (e.g., USD, EUR).`

Change it back to `['USD']`.
