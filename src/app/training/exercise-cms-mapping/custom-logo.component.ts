import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CmsBannerComponent, RoutingService, UrlPipe } from '@spartacus/core';
import { BannerComponent, CmsComponentData } from '@spartacus/storefront';
import { toSignal } from '@angular/core/rxjs-interop'

// Mapped to every SimpleBannerComponent, so only the site logo is replaced;
// other banners (for example on the search page) still use the OOTB banner.
@Component({
  selector: 'app-custom-logo',
  imports: [AsyncPipe, RouterLink, UrlPipe, BannerComponent],
  templateUrl: './custom-logo.component.html',
  styleUrl: '../../../assets/training-styles/exercise-cms-mapping/custom-logo.component.scss',
})
export class CustomLogoComponent {
  private componentData: CmsComponentData<CmsBannerComponent> = inject(CmsComponentData);
  //protected data$ = this.componentData.data$;

  //using Signal
  protected data = toSignal(this.componentData.data$);

  //routing methode example
  private routingService = inject(RoutingService);

  goToTrainingHelp(): void {
    this.routingService.go({
    cxRoute: 'cart'
    });
  }
}
