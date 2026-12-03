import { Component } from '@angular/core';
import { RIBBON_ITEMS } from '../../data/clinic.data';

@Component({
  selector: 'app-signature-ribbon',
  standalone: true,
  templateUrl: './signature-ribbon.component.html',
})
export class SignatureRibbonComponent {
  readonly items = RIBBON_ITEMS;
}
