import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrentProductService } from '@spartacus/storefront';

@Component({
  selector: 'app-custom-brand-pdp',
  standalone: true,
  template: `
    @if (product(); as prod) {
      @if (isCanon()) {
        <div class="alert alert-info border-primary my-3">
          <h4>Official Canon Storefront Experience</h4>
          <p>Includes extended 2-year Canon manufacturer warranty on <strong>{{ prod.name }}</strong>.</p>
        </div>
      } @else {
        <div class="my-2 text-muted">
          Brand: {{ prod.manufacturer || 'Standard Brand' }}
        </div>
      }
    }
  `,
})
export class CustomBrandPdpComponent {
  private currentProductService = inject(CurrentProductService);

  // Convert Spartacus Observable stream into  Signal
  product = toSignal(this.currentProductService.getProduct());

  // Derived signal checking brand/manufacturer
  isCanon = computed(() => {
    const prod = this.product();
    return (
      prod?.manufacturer?.toLowerCase().includes('canon') ||
      prod?.categories?.some((cat) => cat.name?.toLowerCase().includes('canon')) ||
      false
    );
  });
}


