import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RevealDirective],
  template: `
    <section id="contact" class="portfolio-section">
      <div class="container">
        <div class="section-header" appReveal>
          <div class="section-kicker">06 · Contact</div>
          <h2 class="section-title">Let's Connect</h2>
          <p class="section-subtitle">
            Open to discussing software engineering opportunities, backend architecture, or full-stack collaborations.
          </p>
        </div>

        <div class="row g-4">
          <!-- Contact Details -->
          <div class="col-12 col-lg-5" appReveal [revealDelay]="60">
            <div class="glass-panel p-4 h-100 d-flex flex-column justify-content-between gap-4">
              <div class="d-flex flex-column gap-3">
                <div class="channel-card p-3 d-flex align-items-center justify-content-between gap-3">
                  <div class="min-w-0">
                    <div class="channel-label font-mono-dev">EMAIL</div>
                    <a [href]="'mailto:' + profile.email" class="channel-val text-truncate d-block">
                      {{ profile.email }}
                    </a>
                  </div>
                  <button
                    type="button"
                    class="copy-btn font-mono-dev"
                    (click)="copyText(profile.email, 'email')"
                  >
                    {{ copiedField() === 'email' ? 'Copied' : 'Copy' }}
                  </button>
                </div>

                <div class="channel-card p-3 d-flex align-items-center justify-content-between gap-3">
                  <div>
                    <div class="channel-label font-mono-dev">PHONE</div>
                    <a [href]="'tel:' + profile.phone" class="channel-val d-block">
                      {{ profile.phone }}
                    </a>
                  </div>
                  <button
                    type="button"
                    class="copy-btn font-mono-dev"
                    (click)="copyText(profile.phone, 'phone')"
                  >
                    {{ copiedField() === 'phone' ? 'Copied' : 'Copy' }}
                  </button>
                </div>

                <div class="channel-card p-3">
                  <div class="channel-label font-mono-dev">LOCATION</div>
                  <div class="channel-val">{{ profile.location }}</div>
                </div>
              </div>

              <div class="d-flex flex-wrap gap-2 pt-3 border-top-subtle">
                <a
                  [href]="profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-glass-secondary py-2 px-3 flex-grow-1"
                >
                  GitHub
                </a>
                <a
                  [href]="profile.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-glass-secondary py-2 px-3 flex-grow-1"
                >
                  LinkedIn
                </a>
                <a
                  [href]="profile.resumePath"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-glass-primary py-2 px-3 flex-grow-1"
                >
                  Resume PDF
                </a>
              </div>
            </div>
          </div>

          <!-- Reactive Contact Form -->
          <div class="col-12 col-lg-7" appReveal [revealDelay]="130">
            <div class="glass-panel p-4 h-100">
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate>
                <div class="row g-3">
                  <div class="col-12 col-md-6">
                    <label for="c-name" class="form-label field-label font-mono-dev">NAME</label>
                    <input
                      id="c-name"
                      type="text"
                      class="form-control glass-input"
                      formControlName="name"
                      placeholder="Your name"
                    />
                    @if (isInvalid('name')) {
                      <div class="err-msg mt-1">Please enter your name.</div>
                    }
                  </div>

                  <div class="col-12 col-md-6">
                    <label for="c-email" class="form-label field-label font-mono-dev">EMAIL</label>
                    <input
                      id="c-email"
                      type="email"
                      class="form-control glass-input"
                      formControlName="email"
                      placeholder="you@company.com"
                    />
                    @if (isInvalid('email')) {
                      <div class="err-msg mt-1">Please enter a valid email address.</div>
                    }
                  </div>

                  <div class="col-12">
                    <label for="c-subject" class="form-label field-label font-mono-dev">SUBJECT</label>
                    <input
                      id="c-subject"
                      type="text"
                      class="form-control glass-input"
                      formControlName="subject"
                      placeholder="Project inquiry or engineering role"
                    />
                  </div>

                  <div class="col-12">
                    <label for="c-message" class="form-label field-label font-mono-dev">MESSAGE</label>
                    <textarea
                      id="c-message"
                      rows="5"
                      class="form-control glass-input"
                      formControlName="message"
                      placeholder="Share details about your team, role, or project..."
                    ></textarea>
                    @if (isInvalid('message')) {
                      <div class="err-msg mt-1">Message must be at least 10 characters.</div>
                    }
                  </div>

                  <div class="col-12 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 pt-2">
                    <button
                      type="submit"
                      class="btn-glass-primary"
                      [disabled]="submitting()"
                    >
                      @if (submitting()) {
                        <span>Sending...</span>
                      } @else {
                        <span>Send Message</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="m22 2-7 20-4-9-9-4Z"></path>
                          <path d="M22 2 11 13"></path>
                        </svg>
                      }
                    </button>

                    @if (feedback(); as fb) {
                      <div
                        class="feedback-pill font-mono-dev"
                        [class.feedback-ok]="fb.ok"
                        [class.feedback-err]="!fb.ok"
                      >
                        {{ fb.text }}
                      </div>
                    }
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .channel-card {
        background: rgba(255, 255, 255, 0.025);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 14px;
      }

      .channel-label {
        font-size: 0.68rem;
        color: var(--text-muted);
        letter-spacing: 0.06em;
      }

      .channel-val {
        font-size: 0.94rem;
        color: var(--text-primary);
        text-decoration: none;
        margin-top: 0.2rem;
      }

      .channel-val:hover {
        color: var(--accent);
      }

      .copy-btn {
        font-size: 0.72rem;
        padding: 0.28rem 0.65rem;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.04);
        color: var(--text-secondary);
        cursor: pointer;
        flex-shrink: 0;
        transition: all 0.2s ease;
      }

      .copy-btn:hover {
        color: var(--text-primary);
        border-color: var(--accent-border);
      }

      .field-label {
        font-size: 0.7rem;
        color: var(--text-muted);
        letter-spacing: 0.06em;
      }

      .err-msg {
        font-size: 0.76rem;
        color: #f87171;
      }

      .feedback-pill {
        font-size: 0.76rem;
        padding: 0.42rem 0.78rem;
        border-radius: 10px;
      }

      .feedback-ok {
        color: var(--status-live);
        background: rgba(52, 211, 153, 0.1);
        border: 1px solid rgba(52, 211, 153, 0.26);
      }

      .feedback-err {
        color: #fca5a5;
        background: rgba(248, 113, 113, 0.1);
        border: 1px solid rgba(248, 113, 113, 0.26);
      }

      .border-top-subtle {
        border-top: 1px solid rgba(255, 255, 255, 0.065);
      }
    `,
  ],
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly profile = PROFILE;
  protected readonly copiedField = signal<'email' | 'phone' | null>(null);
  protected readonly submitting = signal(false);
  protected readonly feedback = signal<{ ok: boolean; text: string } | null>(null);

  protected readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected isInvalid(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  protected async copyText(value: string, field: 'email' | 'phone'): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.copiedField.set(field);
      setTimeout(() => this.copiedField.set(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  }

  protected async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.feedback.set(null);

    const payload = {
      access_key: '6f073d78-4fab-4e7f-9086-791a26af0a5a',
      ...this.contactForm.getRawValue(),
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        this.feedback.set({ ok: true, text: 'Message sent successfully.' });
        this.contactForm.reset();
      } else {
        this.feedback.set({
          ok: false,
          text: result.message || 'Could not send message. Please email directly.',
        });
      }
    } catch {
      this.feedback.set({
        ok: false,
        text: 'Network error. Please reach out directly via email.',
      });
    } finally {
      this.submitting.set(false);
    }
  }
}
