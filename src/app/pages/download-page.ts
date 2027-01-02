import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Download } from '../sections/download';
import { pageMeta } from './page-meta';

@Component({
  selector: 'lh-download-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Download],
  template: `<lh-download [page]="true" />`,
})
export class DownloadPage {
  constructor() {
    pageMeta('download');
  }
}
