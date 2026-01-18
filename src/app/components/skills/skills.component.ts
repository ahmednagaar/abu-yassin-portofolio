import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="skills" class="section container">
      <h2 class="section-title"><span class="number">04.</span> Skills</h2>
      
      <div class="skills-grid">
        <div class="skill-category">
          <h3>Technical Expertise</h3>
          <ul>
            <li>Automotive Diagnostics</li>
            <li>Mechanical Systems Repair</li>
            <li>Hydraulic Systems</li>
            <li>Electrical Components</li>
            <li>Automotive Software Tools</li>
          </ul>
        </div>

        <div class="skill-category">
          <h3>Management & Soft Skills</h3>
          <ul>
            <li>Workshop Management</li>
            <li>Team Leadership</li>
            <li>Customer Service</li>
            <li>Technical Documentation</li>
            <li>Problem-Solving</li>
          </ul>
        </div>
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
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    .skill-category h3 {
      color: var(--text-primary);
      margin-bottom: 1.5rem;
      font-size: 1.3rem;
      border-bottom: 1px solid var(--gray-dark);
      padding-bottom: 0.5rem;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      position: relative;
      padding-left: 25px;
      margin-bottom: 10px;
      color: var(--text-secondary);
      transition: var(--transition);
    }
    li::before {
      content: '▹';
      position: absolute;
      left: 0;
      color: var(--accent-color);
    }
    li:hover {
      color: var(--accent-color);
      transform: translateX(5px);
    }
    @media (max-width: 600px) {
      .section-title::after { width: 100%; }
    }
  `]
})
export class SkillsComponent { }
