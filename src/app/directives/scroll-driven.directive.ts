import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
} from '@angular/core';

interface TrackedEntry {
  element: HTMLElement;
  mode: 'section' | 'hero';
}

const trackedEntries = new Set<TrackedEntry>();
let listenersAttached = false;
let rafPending = false;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function updateAllScrollProgress(): void {
  rafPending = false;
  const docEl = document.documentElement;
  const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
  const globalProgress = clamp01(window.scrollY / maxScroll);
  docEl.style.setProperty('--scroll-progress', globalProgress.toFixed(4));

  const vh = Math.max(1, window.innerHeight);
  const heroThreshold = vh * 0.85;

  trackedEntries.forEach((entry) => {
    if (entry.mode === 'hero') {
      const heroProgress = clamp01(window.scrollY / Math.max(1, heroThreshold));
      entry.element.style.setProperty('--p', heroProgress.toFixed(4));
      return;
    }

    const rect = entry.element.getBoundingClientRect();
    const totalTravel = vh + rect.height;
    const raw = totalTravel > 0 ? (vh - rect.top) / totalTravel : 0;
    entry.element.style.setProperty('--p', clamp01(raw).toFixed(4));
  });
}

function scheduleUpdate(): void {
  if (rafPending) return;
  rafPending = true;
  window.requestAnimationFrame(updateAllScrollProgress);
}

@Directive({
  selector: '[appScrollDriven]',
  standalone: true,
})
export class ScrollDrivenDirective implements OnInit, OnDestroy {
  @Input('appScrollDriven') modeInput: '' | 'section' | 'hero' = 'section';

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private entry: TrackedEntry | null = null;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      this.el.nativeElement.style.setProperty('--p', '0');
      document.documentElement.style.setProperty('--scroll-progress', '0');
      return;
    }

    const mode: 'section' | 'hero' = this.modeInput === 'hero' ? 'hero' : 'section';
    this.entry = { element: this.el.nativeElement, mode };
    trackedEntries.add(this.entry);

    this.ngZone.runOutsideAngular(() => {
      if (!listenersAttached) {
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate, { passive: true });
        listenersAttached = true;
      }
      scheduleUpdate();
    });
  }

  ngOnDestroy(): void {
    if (this.entry) {
      trackedEntries.delete(this.entry);
      this.entry = null;
    }
    if (trackedEntries.size === 0 && listenersAttached && isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      listenersAttached = false;
    }
  }
}
