import { Component } from '@angular/core';
import { CARE_ITEMS } from '../../data/clinic.data';

@Component({
  selector: 'app-protocols-editorial',
  standalone: true,
  templateUrl: './protocols-editorial.component.html',
})
export class ProtocolsEditorialComponent {
  readonly items = CARE_ITEMS;
}
