import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ACHIEVEMENTS, EDUCATION } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <section id="education" class="portfolio-section">
      <div class="container">
        <div class="section-header" appReveal>
          <div class="section-kicker">05 · Education &amp; Milestones</div>
          <h2 class="section-title">Academic Foundation</h2>
          <p class="section-subtitle">
            Computer Science &amp; Design background paired with national-level hackathon collaboration.
          </p>
        </div>

        <div class="row g-4">
          <!-- Education Column -->
          <div class="col-12 col-lg-7" appReveal [revealDelay]="60">
            <div class="glass-panel p-4 h-100">
              <div class="d-flex align-items-center justify-content-between mb-4">
                <h3 class="panel-heading m-0">Education</h3>
                <span class="font-mono-dev panel-tag">ACADEMIC</span>
              </div>

              <div class="d-flex flex-column gap-3">
                @for (edu of education; track edu.degree) {
                  <div class="edu-row p-3">
                    <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
                      <h4 class="edu-degree m-0">{{ edu.degree }}</h4>
                      <span class="edu-period font-mono-dev">{{ edu.period }}</span>
                    </div>
                    <div class="edu-inst mt-1">{{ edu.institution }}</div>
                    <div class="mt-2">
                      <span class="score-chip font-mono-dev">{{ edu.score }}</span>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>

          <!-- Achievements & AI Focus Column -->
          <div class="col-12 col-lg-5 d-flex flex-column gap-4" appReveal [revealDelay]="140">
            <div class="glass-panel p-4">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <h3 class="panel-heading m-0">Achievements</h3>
                <span class="font-mono-dev panel-tag">HACKATHON</span>
              </div>

              @for (item of achievements; track item.title) {
                <div class="edu-row p-3">
                  <div class="d-flex align-items-center justify-content-between gap-2">
                    <h4 class="edu-degree m-0">{{ item.title }}</h4>
                    <span class="edu-period font-mono-dev">{{ item.year }}</span>
                  </div>
                  <div class="ach-event mt-1">{{ item.event }}</div>
                  <p class="ach-desc mt-2 mb-0">{{ item.description }}</p>
                </div>
              }
            </div>

            <div class="glass-panel p-4 flex-grow-1 d-flex flex-column justify-content-between">
              <div>
                <div class="d-flex align-items-center justify-content-between mb-3">
                  <h3 class="panel-heading m-0">Current Exploration</h3>
                  <span class="font-mono-dev panel-tag">AI &amp; MCP</span>
                </div>
                <p class="ach-desc m-0">
                  Applying LLM API integrations, prompt engineering, and the Model Context Protocol (MCP) to build intelligent developer agents and workflow automation alongside core .NET &amp; Angular enterprise engineering.
                </p>
              </div>
              <div class="d-flex flex-wrap gap-2 mt-3 pt-3 border-top-subtle">
                <span class="glass-pill">LLM APIs</span>
                <span class="glass-pill">MCP</span>
                <span class="glass-pill">AI Agents</span>
                <span class="glass-pill">Workflow Automation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .panel-heading {
        font-size: 1.12rem;
        font-weight: 600;
        color: var(--text-primary);
      }

      .panel-tag {
        font-size: 0.68rem;
        color: var(--accent);
        background: var(--accent-soft);
        border: 1px solid rgba(56, 189, 248, 0.22);
        padding: 0.2rem 0.55rem;
        border-radius: 999px;
      }

      .edu-row {
        background: rgba(255, 255, 255, 0.025);
        border: 1px solid rgba(255, 255, 255, 0.065);
        border-radius: 14px;
        transition: border-color 0.24s ease, background-color 0.24s ease;
      }

      .edu-row:hover {
        background: rgba(255, 255, 255, 0.04);
        border-color: rgba(148, 163, 184, 0.2);
      }

      .edu-degree {
        font-size: 1rem;
        font-weight: 600;
        color: var(--text-primary);
      }

      .edu-period {
        font-size: 0.75rem;
        color: var(--text-muted);
      }

      .edu-inst {
        font-size: 0.88rem;
        color: var(--text-secondary);
      }

      .score-chip {
        display: inline-block;
        font-size: 0.74rem;
        color: var(--accent);
        background: rgba(56, 189, 248, 0.08);
        border: 1px solid rgba(56, 189, 248, 0.2);
        border-radius: 8px;
        padding: 0.16rem 0.52rem;
      }

      .ach-event {
        font-size: 0.86rem;
        color: var(--accent);
      }

      .ach-desc {
        font-size: 0.89rem;
        color: var(--text-secondary);
        line-height: 1.6;
      }

      .border-top-subtle {
        border-top: 1px solid rgba(255, 255, 255, 0.065);
      }
    `,
  ],
})
export class EducationComponent {
  protected readonly education = EDUCATION;
  protected readonly achievements = ACHIEVEMENTS;
}
