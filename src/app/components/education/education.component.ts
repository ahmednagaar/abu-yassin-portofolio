import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-education',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="education" class="section container">
      <h2 class="section-title"><span class="number">03.</span> Education</h2>
      
      <div class="edu-card">
        <div class="edu-header">
          <h3>Bachelor of Automotive Engineering</h3>
          <span class="year">2020</span>
        </div>
        <h4>Helwan University, Cairo, Egypt</h4>
        <p class="grade">Grade: <span class="text-accent">Very Good with Honors</span></p>
      </div>
    </section>
  `,
    styles: [`
    .section-title {
      display: flex;
      align-items: center;
      margin-bottom: 40px;
    }
    .section-title::after {
      content: '';
      display: block;
      width: 300px;
      height: 1px;
      background: var(--gray-dark);
      margin-left: 20px;
    }
    .number {
      color: var(--accent-color);
      font-family: var(--font-code);
      font-size: 1.5rem;
      margin-right: 10px;
    }
    .edu-card {
      background-color: var(--gray-dark); /* Using variable properly */
      padding: 2rem;
      border-radius: 4px;
      transition: var(--transition);
      border: 1px solid transparent;
    }
    .edu-card:hover {
      transform: translateY(-5px);
      border-color: var(--accent-color);
    }
    .edu-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    h3 {
      font-size: 1.3rem;
      margin: 0;
    }
    h4 {
      font-size: 1.1rem;
      color: var(--text-secondary);
      font-weight: 400;
      margin-bottom: 1rem;
    }
    .year {
      font-family: var(--font-code);
      color: var(--accent-color);
    }
    .grade {
      margin: 0;
      font-size: 1rem;
    }
    @media (max-width: 600px) {
      .edu-header {
        flex-direction: column;
        align-items: flex-start;
      }
      .section-title::after { width: 100%; }
    }
  `]
})
export class EducationComponent { }
