import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  inject,
  input,
  signal,
} from '@angular/core';
import { AccordionContext } from '../accordion-context';
import { AccordionHeader } from '../accordion-header';
import { AccordionContent } from '../accordion-content';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'ngs-accordion-panel',
  imports: [NgTemplateOutlet],
  templateUrl: './ngs-accordion-panel.html',
  styleUrl: './ngs-accordion-panel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgsAccordionPanel {
  #ctx = inject(AccordionContext);
  readonly title = input<string>();
  readonly cssClass = input<string>('');
  readonly panelId = signal(`panel_${getRandomId()}`);

  header = contentChild<AccordionHeader>(AccordionHeader);
  content = contentChild<AccordionContent>(AccordionContent);

  isOpen = computed(() => this.#ctx.isPanelOpen(this.panelId()));

  protected readonly contentId = `lib-collapsible-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2, 9)}`;

  toggle = () => this.#ctx.toggle(this.panelId());
}
let incrementalNumber = 0;
function getRandomId() {
  return ++incrementalNumber;
}
