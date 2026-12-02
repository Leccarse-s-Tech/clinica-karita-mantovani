import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CLINIC_INFO } from '../../data/clinic.data';

@Component({
  selector: 'app-visit-section',
  standalone: true,
  templateUrl: './visit-section.component.html',
})
export class VisitSectionComponent {
  readonly clinic = CLINIC_INFO;
  private readonly sanitizer = inject(DomSanitizer);
  readonly mapEmbedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    CLINIC_INFO.googleMapsEmbedUrl
  );
}
