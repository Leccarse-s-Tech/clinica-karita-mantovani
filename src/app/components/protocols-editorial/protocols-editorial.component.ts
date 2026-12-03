import { Component } from '@angular/core';
import { CARE_ITEMS } from '../../data/clinic.data';
import { ScrollDrivenDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-protocols-editorial',
  standalone: true,
  imports: [ScrollDrivenDirective],
  templateUrl: './protocols-editorial.component.html',
})
export class ProtocolsEditorialComponent {
  readonly items = CARE_ITEMS;
}
