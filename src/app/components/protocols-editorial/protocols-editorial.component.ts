import { Component, signal } from '@angular/core';
import { PROTOCOLS } from '../../data/clinic.data';

@Component({
  selector: 'app-protocols-editorial',
  standalone: true,
  templateUrl: './protocols-editorial.component.html',
})
export class ProtocolsEditorialComponent {
  readonly protocols = PROTOCOLS;
  readonly activeIndex = signal(0);

  selectProtocol(index: number): void {
    this.activeIndex.set(index);
  }
}
