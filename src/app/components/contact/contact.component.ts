import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="contact" class="section container contact-section">
      <p class="overline">06. What's Next?</p>
      <h2 class="title">Get In Touch</h2>
      
      <p class="description">
        I am currently looking for new opportunities as an Automotive Engineer or Workshop Manager. 
        Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </p>

      <div class="contact-details">
        <p><strong>Phone:</strong> +971 56 554 6243</p>
        <p><strong>Email:</strong> mohamedyassinm7@gmail.com</p>
      </div>

      <a href="mailto:mohamedyassinm7@gmail.com" class="btn btn-large">Say Hello</a>
    </section>
  `,
    styles: [`
    .contact-section {
      text-align: center;
      padding-bottom: 150px;
      max-width: 600px;
      margin: 0 auto;
    }

    .overline {
      color: var(--accent-color);
      font-family: var(--font-code);
      margin-bottom: 20px;
    }

    .title {
      font-size: 3.5rem;
      margin-bottom: 20px;
    }

    .description {
      margin-bottom: 40px;
    }

    .contact-details {
      margin-bottom: 40px;
      color: var(--text-secondary);
    }
    .contact-details strong {
      color: var(--text-primary);
    }

    .btn-large {
      padding: 1.25rem 1.75rem;
      font-size: 1rem;
    }
  `]
})
export class ContactComponent { }
