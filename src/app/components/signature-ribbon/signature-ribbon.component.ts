import { Component } from '@angular/core';
import { RIBBON_LINE_ONE, RIBBON_LINE_TWO } from '../../data/clinic.data';
import { ScrollDrivenDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-signature-ribbon',
  standalone: true,
  imports: [ScrollDrivenDirective],
  templateUrl: './signature-ribbon.component.html',
})
export class SignatureRibbonComponent {
  readonly lineOne = [...RIBBON_LINE_ONE, ...RIBBON_LINE_ONE, ...RIBBON_LINE_ONE];
  readonly lineTwo = [...RIBBON_LINE_TWO, ...RIBBON_LINE_TWO, ...RIBBON_LINE_TWO];
}
