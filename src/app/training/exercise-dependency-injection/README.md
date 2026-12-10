# Exercise: Dependency Injection & Built-In Services

**Goal:** Use built-in Spartacus services on the product page, then replace one of them with your own, only for your panel. Then override a service and a configuration for the whole shop.

## Files you will work on

- **Create** `src/app/training/exercise-dependency-injection/product-di-panel.component.ts`: the product panel component.
- **Create** `src/app/training/exercise-dependency-injection/product-di-panel.component.html`: the panel template.
- **Create** `src/app/training/exercise-dependency-injection/custom-global-message.component.ts`: shows messages on two lines.
- **Create** `src/app/training/exercise-dependency-injection/custom-global-message.component.html`: the message template.
- **Create** `src/app/training/exercise-dependency-injection/custom-global-message.component.scss`: hides the default message and styles line 2.
- **Create** `src/app/training/exercise-dependency-injection/dependency-injection.config.ts`: places the panel and the messages, and registers the overrides.
- **Create** `src/app/training/exercise-dependency-injection/custom-global-message.service.ts`: your own message service.
- **Create** `src/app/training/exercise-dependency-injection/custom-product-page-meta.resolver.ts`: changes the product page heading.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Create the panel component (Exercise 1, Lab 1)

Create `product-di-panel.component.ts`:

```ts
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { GlobalMessageService, GlobalMessageType } from '@spartacus/core';
import { CurrentProductService } from '@spartacus/storefront';

@Component({
  selector: 'app-product-di-panel',
  templateUrl: './product-di-panel.component.html',
})
export class ProductDiPanelComponent {
  // 1. Inject the built-in services
  private currentProductService = inject(CurrentProductService);
  private activeCartFacade = inject(ActiveCartFacade);
  private globalMessageService = inject(GlobalMessageService);

  // 2. Read the product and the cart as signals
  protected product = toSignal(this.currentProductService.getProduct());
  private cart = toSignal(this.activeCartFacade.getActive());

  // 3. Number of different products in the cart (0 until the cart is loaded)
  protected cartCount = computed(() => this.cart()?.totalItems ?? 0);

  // 4. Show a message at the top of the page
  protected showMessage(): void {
    this.globalMessageService.add(
      `You are viewing ${this.product()?.name} \n Line 2 message`,
      GlobalMessageType.MSG_TYPE_CONFIRMATION
    );
  }
}
```

### Step 2: Create the panel template

Create `product-di-panel.component.html`:

```html
@if (product(); as prod) {
  <div class="border p-3 my-3">
    <p><strong>Product:</strong> {{ prod.name }}</p>
    <p><strong>Different products in cart:</strong> {{ cartCount() }}</p>
    <button type="button" class="btn btn-secondary" (click)="showMessage()">Show message</button>
  </div>
}
```

### Step 3: Show messages on two lines

The message text contains `\n`. The default message box shows it on one line. This component extends the default one and shows each line separately.

Create `custom-global-message.component.ts`:

```ts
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
```

Create `custom-global-message.component.html`:

```html
@if (messages$ | async; as messages) {
  <ng-template #msgTpl let-msg let-i="i" let-type="type" let-css="css" let-icon="icon">
    <div class="alert {{ css }}">
      <span class="alert-icon"><cx-icon [type]="icon"></cx-icon></span>

      <div class="msg-body">
        @for (line of lines(msg | cxTranslate); track $index) {
          <div [class.msg-line-2]="$index === 1">{{ line }}</div>
        }
      </div>

      <button class="close" title="{{ 'common.close' | cxTranslate }}" (click)="clear(type, i)">
        <cx-icon [type]="iconTypes.CLOSE"></cx-icon>
      </button>
    </div>
  </ng-template>

  @for (m of messages[messageType.MSG_TYPE_CONFIRMATION]; track $index) {
    <ng-container
      *ngTemplateOutlet="msgTpl; context: { $implicit: m, i: $index, type: messageType.MSG_TYPE_CONFIRMATION, css: 'alert-success', icon: iconTypes.SUCCESS }"
    />
  }
  @for (m of messages[messageType.MSG_TYPE_INFO]; track $index) {
    <ng-container
      *ngTemplateOutlet="msgTpl; context: { $implicit: m, i: $index, type: messageType.MSG_TYPE_INFO, css: 'alert-info', icon: iconTypes.INFO }"
    />
  }
  @for (m of messages[messageType.MSG_TYPE_WARNING]; track $index) {
    <ng-container
      *ngTemplateOutlet="msgTpl; context: { $implicit: m, i: $index, type: messageType.MSG_TYPE_WARNING, css: 'alert-warning', icon: iconTypes.WARNING }"
    />
  }
  @for (m of messages[messageType.MSG_TYPE_ERROR]; track $index) {
    <ng-container
      *ngTemplateOutlet="msgTpl; context: { $implicit: m, i: $index, type: messageType.MSG_TYPE_ERROR, css: 'alert-danger', icon: iconTypes.ERROR }"
    />
  }
}
```

Create `custom-global-message.component.scss`:

```scss
// Hide the default global message rendered by cx-storefront
cx-storefront cx-global-message {
  display: none;
}

app-custom-global-message {
  // Same as Spartacus cx-global-message: stays visible at the top while scrolling
  position: sticky;
  display: block;
  top: 0;
  z-index: 2;

  .msg-body {
    flex: 1;
  }

  .msg-line-2 {
    margin-top: 6px;
    padding: 6px 8px;
    border: 1px solid currentColor;
    border-radius: 4px;
    font-size: 0.9em;
  }
}
```

### Step 4: Register the panel and the message component

Create `dependency-injection.config.ts`:

```ts
import { Provider } from '@angular/core';
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { CustomGlobalMessageComponent } from './custom-global-message.component';
import { ProductDiPanelComponent } from './product-di-panel.component';

// Lab 1: use built-in services
export const exerciseUseServices: Provider[] = [
  provideOutlet({
    id: 'ProductAddToCartComponent',
    position: OutletPosition.AFTER,
    component: ProductDiPanelComponent,
  }),
  // Two-line global message: placed after the header, where the default message is
  provideOutlet({
    id: 'cx-header',
    position: OutletPosition.AFTER,
    component: CustomGlobalMessageComponent,
  }),
];
```

Open `src/app/training/custom-config.ts`. Add the imports:

```ts
import { Provider } from '@angular/core';
import { exerciseUseServices } from './exercise-dependency-injection/dependency-injection.config';
```

Turn it on in `customConfigProviders`:

```ts
export const customConfigProviders: Provider[] = [
  ...exerciseUseServices,
];
```

### Step 5: Check Lab 1

- Open `/p/300938`. The panel with the product name is below the add-to-cart button.
- Click **Show message**. A message appears at the top of the page. Line 1 says **"You are viewing"** and the product name. Line 2 says **"Line 2 message"** in a box.
- Empty the cart, open `/p/300938` again and click **Add to cart**. The number in the panel changes from 0 to 1.

### Step 6: Create your own message service (Exercise 1, Lab 2)

Create `custom-global-message.service.ts`:

```ts
import { Injectable } from '@angular/core';
import { GlobalMessageService, GlobalMessageType, Translatable } from '@spartacus/core';

@Injectable()
export class CustomGlobalMessageService extends GlobalMessageService {
  override add(text: string | Translatable, type: GlobalMessageType, timeout?: number): void {
    console.log('[CustomGlobalMessageService]', text);

    // Replace the text, then let the original service show it
    super.add('You are viewing new store  \n Line 2 message', type, timeout);
  }
}
```

### Step 7: Use your service in the panel

Open `product-di-panel.component.ts`. Add the import:

```ts
import { CustomGlobalMessageService } from './custom-global-message.service';
```

Add `providers` to `@Component`:

```ts
@Component({
  selector: 'app-product-di-panel',
  templateUrl: './product-di-panel.component.html',
  providers: [{ provide: GlobalMessageService, useClass: CustomGlobalMessageService }],
})
```

### Step 8: Check Lab 2

Open `/p/300938`, then open the browser console (**F12**).

- Click **Show message**. Line 1 now says **"You are viewing new store"**, not the product name.
- The console shows a line starting with **"[CustomGlobalMessageService]"**.
- Add a product to the cart, open `/cart`, clear the console, click **Clear Cart** and confirm. The message appears, but the console shows no **"[CustomGlobalMessageService]"** line.
- Comment out the `providers` line and open `/p/300938` again. **Show message** shows the product name again. Turn the line back on.

### Step 9: Override a Spartacus service (Exercise 2)

Create `custom-product-page-meta.resolver.ts`:

```ts
import { Injectable } from '@angular/core';
import { ProductPageMetaResolver } from '@spartacus/core';
import { map, Observable } from 'rxjs';

@Injectable()
export class CustomProductPageMetaResolver extends ProductPageMetaResolver {
  override resolveHeading(): Observable<string> {
    return super.resolveHeading().pipe(map((heading) => `Training Store: ${heading}`));
  }
}
```

In `dependency-injection.config.ts`, add the imports:

```ts
import { ProductPageMetaResolver } from '@spartacus/core';
import { CustomProductPageMetaResolver } from './custom-product-page-meta.resolver';
```

Add this at the end of the file:

```ts
export const exerciseDiConcepts: Provider[] = [
  // Spartacus gets our class when it asks for its own
  { provide: ProductPageMetaResolver, useClass: CustomProductPageMetaResolver },
];
```

Open `src/app/training/custom-config.ts`. Change the import:

```ts
import {
  exerciseDiConcepts,
  exerciseUseServices,
} from './exercise-dependency-injection/dependency-injection.config';
```

Add this line to `customConfigProviders`:

```ts
...exerciseDiConcepts,
```

**Check:** The heading of `/product/300938` is **"Training Store: Photosmart E317 Digital Camera"**.

### Step 10: Override Spartacus configuration

In `dependency-injection.config.ts`, change these two imports:

```ts
import { ProductPageMetaResolver, provideConfig } from '@spartacus/core';
import { OutletPosition, provideOutlet, ViewConfig } from '@spartacus/storefront';
```

Add this provider at the end of `exerciseDiConcepts`:

```ts
// A configuration value, merged with the Spartacus defaults
provideConfig(<ViewConfig>{ view: { defaultPageSize: 3 } }),
```

**Check:** Open `/search/camera`. The page shows **3** products instead of 12.

### Step 11: Check Exercise 2

Comment out `...exerciseDiConcepts` in `custom-config.ts` and refresh:

- The heading of `/product/300938` has no **"Training Store:"**.
- `/search/camera` shows 12 products again.
