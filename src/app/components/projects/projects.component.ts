import { CommonModule } from '@angular/common';
import { Component, computed, output, signal } from '@angular/core';
import { PROJECTS, ProjectItem } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

type ProjectFilter = 'all' | 'enterprise' | 'fullstack' | 'mern';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <section id="projects" class="portfolio-section">
      <div class="container">
        <div class="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 section-header" appReveal>
          <div>
            <div class="section-kicker">03 · Selected Engineering Work</div>
            <h2 class="section-title">Featured Projects</h2>
            <p class="section-subtitle">
              Production enterprise systems and full-stack platforms architected with clean separation of concerns, security, and real-time capabilities.
            </p>
          </div>

          <!-- Filter Tabs -->
          <div class="filter-bar glass-panel p-1 d-inline-flex flex-wrap gap-1 align-self-start">
            @for (tab of filterTabs; track tab.key) {
              <button
                type="button"
                class="filter-tab font-mono-dev"
                [class.active]="activeFilter() === tab.key"
                (click)="activeFilter.set(tab.key)"
              >
                {{ tab.label }}
              </button>
            }
          </div>
        </div>

        <div class="row g-4">
          @for (project of filteredProjects(); track project.id; let idx = $index) {
            <div class="col-12 col-lg-6" appReveal [revealDelay]="idx * 80">
              <article class="project-card glass-panel glass-panel-interactive h-100 d-flex flex-column overflow-hidden">
                <!-- Glass Architectural Preview (No temporary screenshots) -->
                <div class="project-preview position-relative">
                  @if (project.previewType === 'qms') {
                    <div class="arch-preview p-3 p-sm-4">
                      <div class="d-flex justify-content-between align-items-center mb-3 gap-2 flex-wrap">
                        <span class="arch-tag font-mono-dev">QMS WORKFLOW ENGINE</span>
                        <span class="arch-status font-mono-dev">AUDIT TRAIL ACTIVE</span>
                      </div>
                      <div class="row g-2">
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">CAPA</span>
                            <span class="mini-v">Multi-level Approval</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">DEVIATION</span>
                            <span class="mini-v">Root-Cause Flow</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">CHANGE CTRL</span>
                            <span class="mini-v">Server Validations</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">DAPPER + SP</span>
                            <span class="mini-v">SQL Server Layer</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  } @else if (project.previewType === 'homecare') {
                    <div class="arch-preview p-3 p-sm-4">
                      <div class="d-flex justify-content-between align-items-center mb-3 gap-2 flex-wrap">
                        <span class="arch-tag font-mono-dev">N-LAYER SERVICE PLATFORM</span>
                        <span class="arch-status font-mono-dev">SIGNALR + CACHE</span>
                      </div>
                      <div class="row g-2">
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">AUTH / RBAC</span>
                            <span class="mini-v">JWT + SendGrid OTP</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">REAL-TIME</span>
                            <span class="mini-v">SignalR + IMemoryCache</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">GEO / ROUTES</span>
                            <span class="mini-v">Leaflet + Geoapify ETA</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">BILLING</span>
                            <span class="mini-v">Stripe Checkout API</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  } @else if (project.previewType === 'rms') {
                    <div class="arch-preview p-3 p-sm-4">
                      <div class="d-flex justify-content-between align-items-center mb-3 gap-2 flex-wrap">
                        <span class="arch-tag font-mono-dev">DUAL-API DELIVERY SYSTEM</span>
                        <span class="arch-status font-mono-dev">3 PORTALS LIVE</span>
                      </div>
                      <div class="row g-2">
                        <div class="col-12 col-sm-4">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">ADMIN</span>
                            <span class="mini-v">Ops Console</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-4">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">CUSTOMER</span>
                            <span class="mini-v">Live Orders</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-4">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">PARTNER</span>
                            <span class="mini-v">GPS + Twilio OTP</span>
                          </div>
                        </div>
                        <div class="col-12">
                          <div class="mini-node d-flex align-items-center justify-content-between gap-2 flex-wrap">
                            <span class="mini-k font-mono-dev">SIGNALR + FCM + STRIPE + LEAFLET</span>
                            <span class="mini-v">2 ASP.NET Core Services</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  } @else {
                    <div class="arch-preview p-3 p-sm-4">
                      <div class="d-flex justify-content-between align-items-center mb-3 gap-2 flex-wrap">
                        <span class="arch-tag font-mono-dev">MERN INVENTORY ENGINE</span>
                        <span class="arch-status font-mono-dev">REST API + ALERTS</span>
                      </div>
                      <div class="row g-2">
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">ALERTS</span>
                            <span class="mini-v">Low Stock &amp; Expiry</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">SMART RESTOCK</span>
                            <span class="mini-v">Automated Suggestions</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">BILLING</span>
                            <span class="mini-v">Multi-Payment Invoices</span>
                          </div>
                        </div>
                        <div class="col-12 col-sm-6">
                          <div class="mini-node">
                            <span class="mini-k font-mono-dev">EXPORT</span>
                            <span class="mini-v">MongoDB + CSV Reports</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  }

                  <span class="project-index font-mono-dev">{{ project.index }}</span>
                </div>

                <!-- Card Body -->
                <div class="p-3 p-sm-4 d-flex flex-column flex-grow-1">
                  <div class="d-flex align-items-center justify-content-between gap-2 mb-2 flex-wrap">
                    <span class="project-context font-mono-dev">{{ project.periodContext }}</span>
                    @if (!project.repoUrl) {
                      <span class="repo-pending font-mono-dev" title="Repository link will be added soon">
                        Details Only · Repo Soon
                      </span>
                    }
                  </div>

                  <h3 class="project-title m-0">{{ project.title }}</h3>
                  <div class="project-subtitle mt-1 mb-3">{{ project.subtitle }}</div>

                  <p class="project-summary mb-3">{{ project.summary }}</p>

                  <ul class="list-unstyled m-0 mb-3 d-flex flex-column gap-1">
                    @for (item of project.highlights.slice(0, 2); track item) {
                      <li class="highlight-line d-flex gap-2">
                        <span class="bullet-glyph font-mono-dev">›</span>
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>

                  <div class="d-flex flex-wrap gap-1 mb-4 mt-auto pt-2">
                    @for (tech of project.tech.slice(0, 6); track tech) {
                      <span class="glass-pill">{{ tech }}</span>
                    }
                    @if (project.tech.length > 6) {
                      <span class="glass-pill">+{{ project.tech.length - 6 }}</span>
                    }
                  </div>

                  <div class="d-flex align-items-center justify-content-between gap-2 pt-3 border-top-subtle flex-wrap">
                    <button
                      type="button"
                      class="btn-glass-secondary py-2 px-3 flex-grow-1"
                      (click)="inspectProject.emit(project)"
                    >
                      <span>Inspect Architecture</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14"></path>
                        <path d="m12 5 7 7-7 7"></path>
                      </svg>
                    </button>

                    @if (project.repoUrl) {
                      <a
                        [href]="project.repoUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-glass-ghost py-2 px-3"
                      >
                        Source
                      </a>
                    }
                  </div>
                </div>
              </article>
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
        max-width: 100%;
      }

      .filter-tab {
        font-size: 0.74rem;
        padding: 0.42rem 0.82rem;
        border-radius: 9px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-secondary);
        cursor: pointer;
        transition: all 0.22s ease;
      }

      .filter-tab:hover {
        color: var(--text-primary);
      }

      .filter-tab.active {
        color: var(--text-primary);
        background: rgba(255, 255, 255, 0.09);
        border-color: rgba(255, 255, 255, 0.14);
      }

      .project-preview {
        min-height: 210px;
        background: linear-gradient(180deg, rgba(17, 24, 39, 0.85) 0%, rgba(8, 12, 20, 0.92) 100%);
        border-bottom: 1px solid rgba(255, 255, 255, 0.085);
        overflow: hidden;
      }

      .arch-preview {
        min-height: 210px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .arch-tag {
        font-size: 0.67rem;
        color: var(--accent);
        letter-spacing: 0.06em;
      }

      .arch-status {
        font-size: 0.64rem;
        color: var(--text-muted);
        padding: 0.16rem 0.48rem;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(255, 255, 255, 0.085);
      }

      .mini-node {
        background: rgba(255, 255, 255, 0.036);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.085);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
        border-radius: 10px;
        padding: 0.55rem 0.7rem;
        display: flex;
        flex-direction: column;
        gap: 0.15rem;
      }

      .mini-k {
        font-size: 0.64rem;
        color: var(--accent);
      }

      .mini-v {
        font-size: 0.76rem;
        color: #cbd5e1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .project-index {
        position: absolute;
        bottom: 0.7rem;
        right: 0.85rem;
        font-size: 0.72rem;
        color: var(--text-primary);
        background: rgba(7, 9, 14, 0.78);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        padding: 0.18rem 0.5rem;
        border-radius: 8px;
      }

      .project-context {
        font-size: 0.72rem;
        color: var(--accent);
      }

      .repo-pending {
        font-size: 0.68rem;
        color: var(--text-muted);
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 999px;
        padding: 0.18rem 0.55rem;
      }

      .project-title {
        font-size: 1.24rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        color: var(--text-primary);
      }

      .project-subtitle {
        font-size: 0.88rem;
        color: var(--text-muted);
      }

      .project-summary {
        font-size: 0.91rem;
        color: var(--text-secondary);
      }

      .highlight-line {
        font-size: 0.84rem;
        color: var(--text-secondary);
      }

      .bullet-glyph {
        color: var(--accent);
      }

      .border-top-subtle {
        border-top: 1px solid rgba(255, 255, 255, 0.075);
      }
    `,
  ],
})
export class ProjectsComponent {
  readonly inspectProject = output<ProjectItem>();

  protected readonly activeFilter = signal<ProjectFilter>('all');
  protected readonly filterTabs: { key: ProjectFilter; label: string }[] = [
    { key: 'all', label: 'All (4)' },
    { key: 'enterprise', label: 'Enterprise' },
    { key: 'fullstack', label: 'ASP.NET + Angular' },
    { key: 'mern', label: 'MERN' },
  ];

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.category === filter);
  });
}
