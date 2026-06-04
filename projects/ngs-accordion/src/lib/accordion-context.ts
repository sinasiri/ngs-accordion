import { Injectable, signal } from '@angular/core';

@Injectable()
export class AccordionContext {
  isMulti = signal<boolean>(false);
  openPanelsId = signal<Set<string>>(new Set());

  setIsMulti(multi: boolean) {
    this.isMulti.set(multi);
  }

  isPanelOpen(panelId: string) {
    return this.openPanelsId()?.has(panelId);
  }
  toggle(panelId: string) {
    const openPanelIds = this.openPanelsId();
    const isOpen = openPanelIds?.has(panelId);
    if (this.isMulti()) {
      let newOpenPanelIds: Set<string> = new Set(openPanelIds);
      isOpen ? newOpenPanelIds.delete(panelId) : newOpenPanelIds.add(panelId);
      this.openPanelsId.set(newOpenPanelIds);
    } else {
      this.openPanelsId.set(isOpen ? new Set() : new Set([panelId]));
    }
  }
}
