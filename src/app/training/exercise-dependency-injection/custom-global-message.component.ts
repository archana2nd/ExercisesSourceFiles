import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { I18nModule } from '@spartacus/core';
import { GlobalMessageComponent, IconModule } from '@spartacus/storefront';

@Component({
  selector: 'app-custom-global-message',
  standalone: true,
  imports: [AsyncPipe, NgTemplateOutlet, I18nModule, IconModule],
  templateUrl: './custom-global-message.component.html',
  styleUrl: './custom-global-message.component.scss',
  // None: the rule that hides the default cx-global-message must be global
  encapsulation: ViewEncapsulation.None,
})
export class CustomGlobalMessageComponent extends GlobalMessageComponent {
  // "Line 1\nLine 2" -> ['Line 1', 'Line 2']
  lines(text: string | null): string[] {
    return (text ?? '').split('\n').map((line) => line.trim());
  }
}
