import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="about" class="section container">
      <h2 class="section-title"><span class="number">01.</span> About Me</h2>
      
      <div class="content">
        <div class="text">
          <p>
            I am a <span class="text-accent">detail-oriented Automotive Engineer</span> with over 4 years of hands-on experience in diagnosing and repairing automotive systems.
            My passion lies in troubleshooting complex mechanical and hydraulic systems, optimizing performance, and ensuring the highest standards of safety and quality.
          </p>
          <p>
            I have a proven track record in <span class="text-accent">workshop management</span>, technical documentation, and leading maintenance teams. 
            Whether it's the Ministry of Defense or a specialized service center, I bring a disciplined, analytical approach to every challenge.
          </p>
          <p>Here are a few technologies and systems I've been working with recently:</p>
          <ul class="skills-list">
            <li>Automotive Diagnostics</li>
            <li>Hydraulic Systems</li>
            <li>Engine Maintenance</li>
            <li>Workshop Management</li>
            <li>Technical Documentation</li>
            <li>Team Leadership</li>
          </ul>
        </div>
        
        <div class="image-wrapper">
          <div class="image-placeholder">
            <span>MY</span>
          </div>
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

    .content {
      display: grid;
      grid-template-columns: 3fr 2fr;
      gap: 50px;
    }

    .skills-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(140px, 200px));
      gap: 0 10px;
      padding: 0;
      margin: 20px 0 0 0;
      list-style: none;
    }

    .skills-list li {
      position: relative;
      padding-left: 20px;
      font-family: var(--font-code);
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin-bottom: 10px;
    }

    .skills-list li::before {
      content: '▹';
      position: absolute;
      left: 0;
      color: var(--accent-color);
    }

    .image-wrapper {
      position: relative;
    }

    .image-placeholder {
      width: 100%;
      max-width: 300px;
      aspect-ratio: 1;
      background-color: var(--gray-dark);
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 4rem;
      font-weight: bold;
      color: var(--accent-color);
      position: relative;
      transition: var(--transition);
      margin: 0 auto;
    }

    .image-placeholder::after {
      content: '';
      position: absolute;
      top: 20px;
      right: -20px;
      bottom: -20px;
      left: 20px;
      border: 2px solid var(--accent-color);
      border-radius: 4px;
      z-index: -1;
      transition: var(--transition);
    }

    .image-placeholder:hover {
      transform: translate(-5px, -5px);
    }

    .image-placeholder:hover::after {
      transform: translate(10px, 10px);
    }

    @media (max-width: 768px) {
      .content {
        grid-template-columns: 1fr;
      }
      .section-title::after {
        width: 100%;
      }
      .image-wrapper {
        margin-top: 50px;
      }
    }
  `]
})
export class AboutComponent { }
