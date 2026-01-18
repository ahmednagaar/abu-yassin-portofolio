import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="hero container section">
      <p class="intro text-accent fade-in" style="animation-delay: 0.1s">Hi, my name is</p>
      <h1 class="name fade-in" style="animation-delay: 0.2s">Mohamed Yassin Mohamed.</h1>
      <h2 class="title fade-in" style="animation-delay: 0.3s">I engineer automotive solutions.</h2>
      <p class="description fade-in" style="animation-delay: 0.4s">
        I am a detail-oriented <span class="text-accent">Automotive Engineer</span> based in Abu Dhabi, specialized in diagnostics, 
        workshop management, and mechanical systems repair. I turn complex mechanical problems into efficient performance solutions.
      </p>
      <div class="fade-in" style="animation-delay: 0.5s">
        <a href="#contact" class="btn">Get In Touch</a>
      </div>
    </section>
  `,
    styles: [`
    .hero {
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: 100vh;
      align-items: flex-start;
      padding-top: 0; /* Override section padding for centering */
    }

    .intro {
      font-family: var(--font-code);
      margin-bottom: 1.5rem;
    }

    .name {
      color: var(--text-primary);
      font-size: clamp(40px, 8vw, 80px);
      margin-bottom: 0.5rem;
    }

    .title {
      color: var(--text-secondary);
      font-size: clamp(40px, 8vw, 80px);
    }

    .description {
      max-width: 540px;
      margin-top: 1.5rem;
      margin-bottom: 3rem;
    }
  `]
})
export class HeroComponent { }
