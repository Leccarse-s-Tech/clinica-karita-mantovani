import { Component } from '@angular/core';
import { CLINIC_INFO, FEATURED_REVIEW, GOOGLE_REVIEWS } from '../../data/clinic.data';

@Component({
  selector: 'app-reviews-wall',
  standalone: true,
  templateUrl: './reviews-wall.component.html',
})
export class ReviewsWallComponent {
  readonly clinic = CLINIC_INFO;
  readonly featured = FEATURED_REVIEW;
  readonly reviews = GOOGLE_REVIEWS;
  readonly stars = [0, 1, 2, 3, 4];
}
