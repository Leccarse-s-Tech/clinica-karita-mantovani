import { Component } from '@angular/core';
import { CLINIC_INFO } from '../../data/clinic.data';
import { ScrollDrivenDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollDrivenDirective],
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly clinic = CLINIC_INFO;
  readonly stars = [0, 1, 2, 3, 4];
}
