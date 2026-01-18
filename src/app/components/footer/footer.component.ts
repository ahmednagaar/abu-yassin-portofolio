import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule],
    template: `
    <footer>
      <div class="social-links">
        <a href="https://www.linkedin.com/in/mohamed-yassin" target="_blank" aria-label="LinkedIn">
          <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      </div>
      <p class="copyright">
        Designed & Built by <span class="text-accent">Mohamed Yassin</span> (Powered by Gemini)
      </p>
    </footer>
  `,
    styles: [`
    footer {
      padding: 20px 0;
      text-align: center;
      color: var(--text-secondary);
      font-family: var(--font-code);
      font-size: 0.9rem;
      padding-bottom: 40px;
    }

    .social-links {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-bottom: 20px;
    }

    .social-links a {
      color: var(--text-secondary);
      transition: var(--transition);
    }

    .social-links a:hover {
      color: var(--accent-color);
      transform: translateY(-3px);
    }

    .social-links svg {
      width: 20px;
      height: 20px;
    }
  `]
})
export class FooterComponent { }
