import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="experience" class="section container">
      <h2 class="section-title"><span class="number">02.</span> Where I've Worked</h2>

      <div class="jobs-container">
        <!-- Tab List -->
        <div class="tab-list">
          <button 
            *ngFor="let job of jobs; let i = index" 
            class="tab-btn" 
            [class.active]="activeTab === i"
            (click)="activeTab = i">
            {{ job.companyShort }}
          </button>
        </div>

        <!-- Job Content -->
        <div class="job-content">
          <h3>
            <span>{{ jobs[activeTab].title }}</span>
            <span class="company"> @ {{ jobs[activeTab].company }}</span>
          </h3>
          <p class="range">{{ jobs[activeTab].range }} | {{ jobs[activeTab].location }}</p>

          <ul class="job-description">
            <li *ngFor="let point of jobs[activeTab].points">
              {{ point }}
            </li>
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

    .number {
      color: var(--accent-color);
      font-family: var(--font-code);
      margin-right: 10px;
    }

    .jobs-container {
      display: flex;
      min-height: 300px;
    }

    .tab-list {
      display: flex;
      flex-direction: column;
      border-left: 2px solid var(--gray-dark);
      width: max-content;
    }

    .tab-btn {
      background: transparent;
      border: none;
      border-left: 2px solid transparent;
      margin-left: -2px; /* Overlap border */
      padding: 1rem 1.5rem;
      text-align: left;
      color: var(--text-secondary);
      font-family: var(--font-code);
      font-size: 0.9rem;
      cursor: pointer;
      transition: var(--transition);
      white-space: nowrap;
    }

    .tab-btn:hover, .tab-btn:focus {
      background-color: var(--gray-dark);
      color: var(--accent-color);
    }

    .tab-btn.active {
      color: var(--accent-color);
      border-left-color: var(--accent-color);
    }

    .job-content {
      padding: 0 0 0 40px;
      flex: 1;
    }

    .job-content h3 {
      font-size: 1.5rem;
      font-weight: 500;
      margin-bottom: 0.5rem;
    }

    .company {
      color: var(--accent-color);
    }

    .range {
      font-family: var(--font-code);
      font-size: 0.9rem;
      margin-bottom: 1.5rem;
      color: var(--text-secondary);
    }

    .job-description {
      list-style: none;
      padding: 0;
    }

    .job-description li {
      position: relative;
      padding-left: 20px;
      margin-bottom: 10px;
      color: var(--text-secondary);
    }

    .job-description li::before {
      content: '▹';
      position: absolute;
      left: 0;
      color: var(--accent-color);
    }

    @media (max-width: 600px) {
      .jobs-container {
        flex-direction: column;
      }
      .tab-list {
        flex-direction: row;
        border-left: none;
        border-bottom: 2px solid var(--gray-dark);
        width: 100%;
        overflow-x: auto;
        margin-bottom: 30px;
      }
      .tab-btn {
        border-left: none;
        border-bottom: 2px solid transparent;
        margin-left: 0;
        margin-bottom: -2px;
        padding: 1rem;
      }
      .tab-btn.active {
        border-bottom-color: var(--accent-color);
      }
      .job-content {
        padding: 0;
      }
    }
  `]
})
export class ExperienceComponent {
    activeTab = 0;

    jobs = [
        {
            title: 'Operation and Maintenance Engineer',
            company: 'Egyptian Sugar and Integrated Industries Co.',
            companyShort: 'Egyptian Sugar',
            location: 'Egypt',
            range: 'March 2024 – November 2024',
            points: [
                'Managed maintenance for a fleet of passenger cars, commercial vehicles, and heavy equipment.',
                'Performed hands-on maintenance and repairs on engines, hydraulic systems, and electrical components.',
                'Diagnosed and resolved complex mechanical issues, reducing vehicle downtime and repair costs.',
                'Collaborated with engineers and technicians to implement maintenance procedures and quality standards.'
            ]
        },
        {
            title: 'Workshop Engineer',
            company: 'VagLogic Auto Service Center',
            companyShort: 'VagLogic',
            location: 'Musaffah, Abu Dhabi',
            range: 'November 2023 – January 2024',
            points: [
                'Served as the primary liaison between customers and the service department, addressing inquiries and scheduling appointments.',
                'Communicated vehicle issues and repair options effectively, enhancing customer understanding and satisfaction.',
                'Maintained service records and followed up on completed repairs to ensure customer satisfaction.'
            ]
        },
        {
            title: 'Workshop Team Leader',
            company: 'Ministry of Defense',
            companyShort: 'Ministry of Defense',
            location: 'Cairo, Egypt',
            range: 'October 2021 – October 2023',
            points: [
                'Led a team of technicians in a high-demand workshop, ensuring safety and quality standards.',
                'Implemented process improvements that boosted workshop efficiency by 80%.',
                'Coordinated with parts suppliers to maintain inventory and timely availability of components.',
                'Conducting training sessions to improve technician skills and workshop performance.'
            ]
        },
        {
            title: 'Service Advisor',
            company: 'El Mohandes Service Center',
            companyShort: 'El Mohandes',
            location: 'Cairo, Egypt',
            range: 'May 2020 – May 2021',
            points: [
                'Greeted customers and assessed vehicle service needs.',
                'Acted as the main point of contact between customers and the workshop team.',
                'Provided clear explanations of repair options, costs, and timelines.',
                'Generated accurate estimates for parts and labor costs.'
            ]
        }
    ];
}
