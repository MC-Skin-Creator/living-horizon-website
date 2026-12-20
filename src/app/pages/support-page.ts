import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Support } from '../sections/support';
import { pageMeta } from './page-meta';

@Component({
  selector: 'lh-support-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Support],
  template: `<lh-support />`,
})
export class SupportPage {
  constructor() {
    pageMeta('support');
  }
}
