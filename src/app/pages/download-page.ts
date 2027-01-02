import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Download } from '../sections/download';
import { PageLinks } from './page-links';
import { pageMeta } from './page-meta';

@Component({
  selector: 'lh-download-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Download, PageLinks],
  template: `<lh-download [page]="true" /><lh-page-links />`,
})
export class DownloadPage {
  constructor() {
    pageMeta('download');
  }
}
