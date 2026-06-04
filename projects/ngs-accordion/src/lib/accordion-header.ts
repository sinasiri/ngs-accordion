import { Directive, inject, TemplateRef } from '@angular/core';

@Directive({
  selector: 'ng-template[accordionHeader]',
})
export class AccordionHeader {
  templateRef = inject(TemplateRef);
}
