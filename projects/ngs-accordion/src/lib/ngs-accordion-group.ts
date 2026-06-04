import { ChangeDetectionStrategy, Component, effect, inject, input } from '@angular/core';
import { AccordionContext } from './accordion-context';

@Component({
  selector: 'ngs-accordion-group',
  imports: [],
  template: `<ng-content />`,
  styles: ``,
  providers: [AccordionContext],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgsAccordionGroup {
  #ctx = inject(AccordionContext);
  readonly multi = input<boolean>(false);

  constructor() {
    effect(() => {
      this.#ctx.setIsMulti(this.multi());
    });
  }
}
