import { Component } from '@angular/core';
import { NgsAccordionPanel, NgsAccordionGroup, AccordionHeader, AccordionContent } from 'ngs-accordion';

@Component({
  selector: 'app-root',
  imports: [NgsAccordionPanel, NgsAccordionGroup, AccordionHeader, AccordionContent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
