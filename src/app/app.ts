import { Component } from '@angular/core';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProtocolsEditorialComponent } from './components/protocols-editorial/protocols-editorial.component';
import { ReviewsWallComponent } from './components/reviews-wall/reviews-wall.component';
import { SanctuarySectionComponent } from './components/sanctuary-section/sanctuary-section.component';
import { SignatureRibbonComponent } from './components/signature-ribbon/signature-ribbon.component';
import { VisitSectionComponent } from './components/visit-section/visit-section.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    SignatureRibbonComponent,
    ProtocolsEditorialComponent,
    SanctuarySectionComponent,
    ReviewsWallComponent,
    VisitSectionComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
})
export class App {}
