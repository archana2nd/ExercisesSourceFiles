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
