import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header" [class.scrolled]="isScrolled">
      <nav class="nav container">
        <a href="#" class="logo">MY</a>
        
        <div class="menu-toggle" (click)="toggleMenu()" [class.active]="isMenuOpen">
          <div class="hamburger"></div>
        </div>

        <ul class="nav-links" [class.active]="isMenuOpen">
          <li><a href="#about" (click)="closeMenu()">About</a></li>
          <li><a href="#experience" (click)="closeMenu()">Experience</a></li>
          <li><a href="#skills" (click)="closeMenu()">Skills</a></li>
          <li><a href="#contact" (click)="closeMenu()">Contact</a></li>
          <li><a href="assets/cv.pdf" target="_blank" class="btn btn-small">Resume</a></li>
        </ul>
      </nav>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      width: 100%;
      height: 80px;
      z-index: 1000;
      transition: var(--transition);
      background: rgba(10, 25, 47, 0.85); /* Slightly transparent */
      backdrop-filter: blur(10px);
    }

    .header.scrolled {
      height: 70px;
      box-shadow: 0 10px 30px -10px rgba(2, 12, 27, 0.7);
    }

    .nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 100%;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--accent-color);
      border: 2px solid var(--accent-color);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }

    .nav-links {
      display: flex;
      list-style: none;
      gap: 2rem;
      align-items: center;
    }

    .nav-links a {
      color: var(--text-primary);
      font-size: 0.9rem;
      font-family: var(--font-code);
    }

    .nav-links a:hover {
      color: var(--accent-color);
    }

    .btn-small {
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
    }

    .menu-toggle {
      display: none;
      cursor: pointer;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .menu-toggle {
        display: block;
        position: relative;
        z-index: 10;
      }

      .hamburger, .hamburger::before, .hamburger::after {
        width: 30px;
        height: 2px;
        background: var(--accent-color);
        position: absolute;
        transition: var(--transition);
      }

      .hamburger::before { content: ''; top: -8px; }
      .hamburger::after { content: ''; top: 8px; }

      .menu-toggle.active .hamburger { background: transparent; }
      .menu-toggle.active .hamburger::before { transform: rotate(45deg); top: 0; }
      .menu-toggle.active .hamburger::after { transform: rotate(-45deg); top: 0; }

      .nav-links {
        position: fixed;
        top: 0;
        right: 0;
        height: 100vh;
        width: 70%;
        background: var(--gray-dark);
        flex-direction: column;
        justify-content: center;
        transform: translateX(100%);
        transition: var(--transition);
        box-shadow: -10px 0 30px -15px rgba(2, 12, 27, 0.7);
      }

      .nav-links.active {
        transform: translateX(0);
      }
    }
  `]
})
export class HeaderComponent {
  isMenuOpen = false;
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
