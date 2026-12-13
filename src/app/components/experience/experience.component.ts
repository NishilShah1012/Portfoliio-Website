import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EXPERIENCES } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <section id="experience" class="portfolio-section">
      <div class="container">
        <div class="section-header" appReveal>
          <div class="section-kicker">02 · Engineering Experience</div>
          <h2 class="section-title">Professional Journey</h2>
          <p class="section-subtitle">
            Building enterprise Quality Management Systems, multi-portal service platforms, and relational SQL architectures in Agile teams.
          </p>
        </div>

        <div class="timeline-wrapper position-relative">
          <div class="timeline-rail d-none d-md-block" aria-hidden="true"></div>

          <div class="d-flex flex-column gap-4">
            @for (exp of experiences; track exp.id; let idx = $index) {
              <article
                class="timeline-row position-relative"
                appReveal
                [revealDelay]="idx * 90"
              >
                <div class="timeline-node d-none d-md-flex" [class.node-active]="exp.current">
                  <span class="node-core"></span>
                </div>

                <div class="exp-card glass-panel glass-panel-interactive p-4">
                  <div class="d-flex flex-column flex-md-row align-items-md-start justify-content-between gap-2 mb-3">
                    <div>
                      <div class="d-flex align-items-center gap-2 flex-wrap">
                        <h3 class="exp-role m-0">{{ exp.role }}</h3>
                        @if (exp.current) {
                          <span class="current-badge font-mono-dev">
                            <span class="status-dot"></span>
                            Current
                          </span>
                        } @else {
                          <span class="type-badge font-mono-dev">{{ exp.type }}</span>
                        }
                      </div>
                      <div class="exp-company mt-1">
                        {{ exp.company }}
                        <span class="mx-2 text-muted-dot">·</span>
                        <span class="exp-loc">{{ exp.location }}</span>
                      </div>
                    </div>

                    <span class="exp-period font-mono-dev align-self-start">{{ exp.period }}</span>
                  </div>

                  <ul class="exp-list list-unstyled m-0 mb-3 d-flex flex-column gap-2">
                    @for (bullet of exp.highlights; track bullet) {
                      <li class="exp-bullet d-flex gap-2">
                        <span class="bullet-glyph font-mono-dev">›</span>
                        <span>{{ bullet }}</span>
                      </li>
                    }
                  </ul>

                  <div class="d-flex flex-wrap gap-2 pt-2 border-top-subtle">
                    @for (tech of exp.stack; track tech) {
                      <span class="glass-pill">{{ tech }}</span>
                    }
                  </div>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .timeline-wrapper {
        padding-left: 0;
      }

      @media (min-width: 768px) {
        .timeline-wrapper {
          padding-left: 2.5rem;
        }
      }

      .timeline-rail {
        position: absolute;
        left: 0.65rem;
        top: 1.25rem;
        bottom: 1.25rem;
        width: 1px;
        background: linear-gradient(
          180deg,
          rgba(56, 189, 248, 0.45) 0%,
          rgba(148, 163, 184, 0.2) 60%,
          transparent 100%
        );
      }

      .timeline-node {
        position: absolute;
        left: -2.25rem;
        top: 1.55rem;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--bg-canvas);
        border: 1px solid rgba(148, 163, 184, 0.35);
        align-items: center;
        justify-content: center;
      }

      .timeline-node.node-active {
        border-color: var(--accent);
        box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.12);
      }

      .node-core {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--text-secondary);
      }

      .node-active .node-core {
        background: var(--accent);
      }

      .exp-role {
        font-size: 1.18rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        color: var(--text-primary);
      }

      .exp-company {
        font-size: 0.94rem;
        font-weight: 500;
        color: #cbd5e1;
      }

      .exp-loc {
        color: var(--text-muted);
        font-weight: 400;
      }

      .text-muted-dot {
        color: var(--text-muted);
      }

      .exp-period {
        font-size: 0.78rem;
        color: var(--text-secondary);
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.08);
        padding: 0.32rem 0.72rem;
        border-radius: 999px;
        white-space: nowrap;
      }

      .current-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.42rem;
        font-size: 0.7rem;
        color: var(--status-live);
        background: rgba(52, 211, 153, 0.1);
        border: 1px solid rgba(52, 211, 153, 0.25);
        padding: 0.18rem 0.58rem;
        border-radius: 999px;
      }

      .type-badge {
        font-size: 0.7rem;
        color: var(--text-muted);
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        padding: 0.16rem 0.55rem;
        border-radius: 999px;
      }

      .exp-bullet {
        font-size: 0.92rem;
        color: var(--text-secondary);
        line-height: 1.6;
      }

      .bullet-glyph {
        color: var(--accent);
        font-weight: 600;
        flex-shrink: 0;
      }

      .border-top-subtle {
        border-top: 1px solid rgba(255, 255, 255, 0.065);
      }
    `,
  ],
})
export class ExperienceComponent {
  protected readonly experiences = EXPERIENCES;
}
