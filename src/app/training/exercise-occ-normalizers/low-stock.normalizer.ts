import { Injectable } from '@angular/core';
import { Converter, Occ, Product } from '@spartacus/core';
import './product.model';

@Injectable({ providedIn: 'root' })
export class LowStockNormalizer implements Converter<Occ.Product, Product> {
  convert(source: Occ.Product, target: Product = {}): Product {
    // The product page loads the product several times with different fields (details, price, ...)
    // and merges the results. Only set the flag when this response contains stock data,
    // otherwise the price response would overwrite it with false.
    if (source.stock) {
      target.isLowStock = source.stock.stockLevelStatus === 'lowStock';
    }
    return target;
  }
}
