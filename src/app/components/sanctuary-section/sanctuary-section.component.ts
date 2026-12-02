import { Component } from '@angular/core';
import { CLINIC_INFO, SANCTUARY_COLOPHON, SANCTUARY_ITEMS } from '../../data/clinic.data';
import { ScrollDrivenDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-sanctuary-section',
  standalone: true,
  imports: [ScrollDrivenDirective],
  templateUrl: './sanctuary-section.component.html',
})
export class SanctuarySectionComponent {
  readonly clinic = CLINIC_INFO;
  readonly photos = SANCTUARY_ITEMS;
  readonly colophon = SANCTUARY_COLOPHON;
}
