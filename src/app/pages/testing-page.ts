import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Testing } from '../sections/testing';
import { pageMeta } from './page-meta';

@Component({
  selector: 'lh-testing-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Testing],
  template: `<lh-testing />`,
})
export class TestingPage {
  constructor() {
    pageMeta('testing');
  }
}
