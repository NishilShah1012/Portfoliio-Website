import { CommonModule } from '@angular/common';
import { Component, HostListener, input, output } from '@angular/core';
import { ProjectItem } from '../../data/portfolio.data';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (project(); as item) {
      <div
        class="modal-backdrop-glass"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="item.title + ' details'"
        (click)="close.emit()"
      >
        <div class="modal-card glass-panel p-3 p-sm-4 p-md-5" (click)="$event.stopPropagation()">
          <div class="d-flex align-items-start justify-content-between gap-3 mb-3">
            <div>
              <div class="modal-kicker font-mono-dev">
                {{ item.index }} · {{ item.periodContext }}
              </div>
              <h3 class="modal-title mt-1 mb-0">{{ item.title }}</h3>
              <div class="modal-sub mt-1">{{ item.subtitle }}</div>
            </div>

            <button
              type="button"
              class="close-btn"
              aria-label="Close project details"
              (click)="close.emit()"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>

          <p class="modal-summary mb-4">{{ item.summary }}</p>

          <div class="mb-4">
            <div class="block-label font-mono-dev mb-2">KEY ENGINEERING HIGHLIGHTS</div>
            <ul class="list-unstyled m-0 d-flex flex-column gap-2">
              @for (h of item.highlights; track h) {
                <li class="highlight-item d-flex gap-2">
                  <span class="bullet-glyph font-mono-dev">›</span>
                  <span>{{ h }}</span>
                </li>
              }
            </ul>
          </div>

          <div class="mb-4">
            <div class="block-label font-mono-dev mb-2">SYSTEM ARCHITECTURE</div>
            <div class="row g-2">
              <div class="col-12 col-md-6">
                <div class="arch-box p-3 h-100">
                  <div class="arch-k font-mono-dev">BACKEND</div>
                  <div class="arch-v mt-1">{{ item.architecture.backend }}</div>
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="arch-box p-3 h-100">
                  <div class="arch-k font-mono-dev">FRONTEND</div>
                  <div class="arch-v mt-1">{{ item.architecture.frontend }}</div>
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="arch-box p-3 h-100">
                  <div class="arch-k font-mono-dev">DATABASE</div>
                  <div class="arch-v mt-1">{{ item.architecture.database }}</div>
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="arch-box p-3 h-100">
                  <div class="arch-k font-mono-dev">INTEGRATIONS</div>
                  <div class="arch-v mt-1">{{ item.architecture.integrations }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <div class="block-label font-mono-dev mb-2">TECHNOLOGY STACK</div>
            <div class="d-flex flex-wrap gap-2">
              @for (tech of item.tech; track tech) {
                <span class="glass-pill">{{ tech }}</span>
              }
            </div>
          </div>

          <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-3 border-top-subtle">
            @if (item.repoUrl) {
              <a
                [href]="item.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-glass-primary"
              >
                View Repository
              </a>
            } @else {
              <div class="repo-note font-mono-dev">
                Source repository will be linked soon — project details &amp; architecture documented above.
              </div>
            }

            <button type="button" class="btn-glass-secondary py-2 px-3" (click)="close.emit()">
              Close
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .modal-backdrop-glass {
        position: fixed;
        inset: 0;
        z-index: 1080;
        background: rgba(4, 6, 11, 0.76);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        overflow-y: auto;
        animation: modalFadeIn 0.2s ease;
      }

      .modal-card {
        width: 100%;
        max-width: 780px;
        max-height: 90vh;
        overflow-y: auto;
        background: rgba(14, 19, 29, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.12);
        animation: modalSlideUp 0.26s var(--ease-butter);
      }

      .modal-kicker {
        font-size: 0.74rem;
        color: var(--accent);
      }

      .modal-title {
        font-size: 1.5rem;
        font-weight: 600;
        letter-spacing: -0.025em;
        color: var(--text-primary);
      }

      .modal-sub {
        color: var(--text-muted);
        font-size: 0.92rem;
      }

      .close-btn {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: var(--text-secondary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
      }

      .close-btn:hover {
        color: var(--text-primary);
        border-color: rgba(148, 163, 184, 0.35);
      }

      .modal-summary {
        color: var(--text-secondary);
        font-size: 0.96rem;
      }

      .block-label {
        font-size: 0.7rem;
        letter-spacing: 0.07em;
        color: var(--text-muted);
      }

      .highlight-item {
        font-size: 0.9rem;
        color: #cbd5e1;
      }

      .bullet-glyph {
        color: var(--accent);
      }

      .arch-box {
        background: rgba(255, 255, 255, 0.028);
        border: 1px solid rgba(255, 255, 255, 0.075);
        border-radius: 12px;
      }

      .arch-k {
        font-size: 0.68rem;
        color: var(--accent);
      }

      .arch-v {
        font-size: 0.85rem;
        color: var(--text-secondary);
      }

      .repo-note {
        font-size: 0.76rem;
        color: var(--text-muted);
      }

      .border-top-subtle {
        border-top: 1px solid rgba(255, 255, 255, 0.07);
      }
    `,
  ],
})
export class ProjectModalComponent {
  readonly project = input<ProjectItem | null>(null);
  readonly close = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.project()) {
      this.close.emit();
    }
  }
}
