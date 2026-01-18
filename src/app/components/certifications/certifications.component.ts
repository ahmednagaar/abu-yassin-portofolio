import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-certifications',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="section container">
      <h2 class="section-title"><span class="number">05.</span> Projects & Certifications</h2>
      
      <div class="grid">
        <div class="card">
          <div class="folder-icon">
            <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><title>Folder</title><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <h3>Electric Vehicle Project</h3>
          <p>Designed and implemented an electric vehicle as a graduation project (2020).</p>
        </div>

        <div class="card">
          <div class="folder-icon">
            <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><title>Folder</title><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <h3>Helwan Racing Team</h3>
          <p>Member (2019–2020). Conducted power, torque, and motion resistance simulations.</p>
        </div>

        <div class="card">
          <div class="folder-icon">
            <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><title>Folder</title><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <h3>English Course B2</h3>
          <p>Completed at the American University in Cairo.</p>
        </div>

        <div class="card">
          <div class="folder-icon">
            <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><title>Folder</title><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <h3>Technicians for the World</h3>
          <p>Completed online courses by Caterpillar.</p>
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
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 15px;
    }
    .card {
      background-color: var(--gray-dark);
      padding: 2rem 1.75rem;
      border-radius: 4px;
      transition: var(--transition);
      height: 100%;
      cursor: default;
    }
    .card:hover {
      transform: translateY(-7px);
      box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
    }
    .folder-icon {
      color: var(--accent-color);
      margin-bottom: 1.5rem;
    }
    .folder-icon svg {
      width: 40px;
      height: 40px;
    }
    h3 {
      font-size: 1.1rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }
    p {
      color: var(--text-secondary);
      font-size: 0.9rem;
    }
    @media (max-width: 600px) {
      .section-title::after { width: 100%; }
    }
  `]
})
export class CertificationsComponent { }
