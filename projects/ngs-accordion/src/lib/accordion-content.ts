import { Directive, inject, TemplateRef } from '@angular/core';

@Directive({
  selector: 'ng-template[accordionContent]',
})
export class AccordionContent {
  templateRef = inject(TemplateRef);
}
