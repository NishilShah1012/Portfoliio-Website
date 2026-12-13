import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { SKILL_GROUPS } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <section id="skills" class="portfolio-section">
      <div class="container">
        <div class="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 section-header" appReveal>
          <div>
            <div class="section-kicker">04 · Technical Stack</div>
            <h2 class="section-title">Skills &amp; Architecture</h2>
            <p class="section-subtitle">
              Full-stack capabilities spanning .NET &amp; Node backends, Angular &amp; React interfaces, SQL optimization, and modern LLM / MCP integrations.
            </p>
          </div>

          <div class="filter-bar glass-panel p-1 d-inline-flex flex-wrap gap-1 align-self-start">
            <button
              type="button"
              class="filter-tab font-mono-dev"
              [class.active]="selectedGroup() === 'all'"
              (click)="selectedGroup.set('all')"
            >
              All Categories
            </button>
            @for (cat of quickFilters; track cat.id) {
              <button
                type="button"
                class="filter-tab font-mono-dev"
                [class.active]="selectedGroup() === cat.id"
                (click)="selectedGroup.set(cat.id)"
              >
                {{ cat.label }}
              </button>
            }
          </div>
        </div>

        <div class="row g-3 g-md-4">
          @for (group of visibleGroups(); track group.id; let idx = $index) {
            <div class="col-12 col-md-6 col-xl-4" appReveal [revealDelay]="idx * 55">
              <div class="skill-card glass-panel glass-panel-interactive p-4 h-100 d-flex flex-column">
                <div class="d-flex align-items-start justify-content-between gap-2 mb-3">
                  <div>
                    <h3 class="skill-title m-0">{{ group.title }}</h3>
                    <div class="skill-subtitle font-mono-dev mt-1">{{ group.subtitle }}</div>
                  </div>
                  <span class="count-chip font-mono-dev">{{ group.items.length }}</span>
                </div>

                <div class="d-flex flex-wrap gap-2">
                  @for (item of group.items; track item) {
                    <span class="glass-pill">{{ item }}</span>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .filter-bar {
        border-radius: 12px;
      }

      .filter-tab {
        font-size: 0.74rem;
        padding: 0.4rem 0.75rem;
        border-radius: 9px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-secondary);
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .filter-tab:hover {
        color: var(--text-primary);
      }

      .filter-tab.active {
        color: var(--text-primary);
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.12);
      }

      .skill-title {
        font-size: 1.05rem;
        font-weight: 600;
        letter-spacing: -0.015em;
        color: var(--text-primary);
      }

      .skill-subtitle {
        font-size: 0.72rem;
        color: var(--accent);
      }

      .count-chip {
        font-size: 0.7rem;
        color: var(--text-muted);
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 8px;
        padding: 0.18rem 0.48rem;
      }
    `,
  ],
})
export class SkillsComponent {
  protected readonly selectedGroup = signal<string>('all');

  protected readonly quickFilters = [
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'databases', label: 'Databases' },
    { id: 'ai', label: 'AI & MCP' },
  ];

  protected readonly visibleGroups = computed(() => {
    const selected = this.selectedGroup();
    if (selected === 'all') {
      return SKILL_GROUPS;
    }
    return SKILL_GROUPS.filter((g) => g.id === selected);
  });
}
