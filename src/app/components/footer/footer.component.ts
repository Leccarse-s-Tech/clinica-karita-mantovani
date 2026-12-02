import { Component } from '@angular/core';
import { CLINIC_INFO } from '../../data/clinic.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly clinic = CLINIC_INFO;
}
