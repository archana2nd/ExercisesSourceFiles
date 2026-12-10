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

  // 2. Mutually exclusive / conflicting setup:
  // Multiple baseSites cannot work without "baseSite" in urlParameters
  if (baseSites.length > 1 && !urlParams.includes('baseSite')) {
    return '[Site Context Error] Multiple "baseSite" values require "baseSite" in "context.urlParameters".';
  }

  // 3. Incorrect value format (currency must be 3 uppercase letters like USD, EUR)
  const invalidCurrency = currencies.find((c) => !/^[A-Z]{3}$/.test(c));
  if (invalidCurrency) {
    return `[Site Context Error] Invalid currency "${invalidCurrency}". Use a 3-letter ISO code (e.g., USD, EUR).`;
  }
};
