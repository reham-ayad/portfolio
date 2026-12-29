
import {
  Component,
  AfterViewInit,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements AfterViewInit, OnDestroy {

  private elementRef = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {

    // Run only in the browser, not on the server
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const skillsSection =
      this.elementRef.nativeElement.querySelector('#skills');

    if (!skillsSection) {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            // Start animation
            entry.target.classList.add('is-visible');

            // Run only once
            this.observer?.unobserve(entry.target);
          }

        });
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    this.observer.observe(skillsSection);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
