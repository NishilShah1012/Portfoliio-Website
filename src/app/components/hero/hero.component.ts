import { CommonModule } from '@angular/common';
import { Component, output, signal } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <section id="home" class="hero-section">
      <div class="container">
        <div class="row align-items-center g-4 g-lg-5">
          <!-- Left Narrative Column -->
          <div class="col-12 col-lg-7">
            <div appReveal [revealDelay]="40" class="status-pill mb-3 mb-md-4">
              <span class="status-dot"></span>
              <span class="font-mono-dev">{{ profile.availability }}</span>
            </div>

            <h1 appReveal [revealDelay]="90" class="hero-title">
              {{ profile.name }}
              <span class="hero-role d-block mt-1">Full-Stack Software Engineer</span>
            </h1>

            <p appReveal [revealDelay]="140" class="hero-summary mt-3 mb-4">
              {{ profile.summary }}
            </p>

            <div appReveal [revealDelay]="190" class="hero-actions d-flex flex-wrap align-items-stretch align-items-sm-center gap-2 gap-sm-3 mb-4">
              <a
                href="#projects"
                class="btn-glass-primary flex-grow-1 flex-sm-grow-0"
                (click)="onJump($event, 'projects')"
              >
                <span>Explore Projects</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>

              <a
                href="#developer"
                class="btn-glass-secondary flex-grow-1 flex-sm-grow-0"
                (click)="onJump($event, 'developer')"
              >
                <span class="font-mono-dev text-accent-inline">&gt;_</span>
                <span>Dev Console</span>
              </a>

              <button
                type="button"
                class="btn-glass-ghost w-100 w-sm-auto"
                (click)="copyEmail()"
              >
                @if (copied()) {
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                  <span class="text-accent-live">Copied email</span>
                } @else {
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect width="14" height="14" x="8" y="8" rx="2"></rect>
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                  </svg>
                  <span class="text-truncate">{{ profile.email }}</span>
                }
              </button>
            </div>

            <!-- Compact Bento Metrics -->
            <div appReveal [revealDelay]="240" class="row g-2 g-sm-3 pt-2">
              @for (metric of profile.metrics; track metric.label) {
                <div class="col-12 col-sm-4">
                  <div class="metric-card glass-panel p-3 h-100">
                    <div class="metric-label font-mono-dev">{{ metric.label }}</div>
                    <div class="metric-value mt-1">{{ metric.value }}</div>
                    <div class="metric-detail mt-1">{{ metric.detail }}</div>
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Right Glass Developer IDE Card -->
          <div class="col-12 col-lg-5" appReveal [revealDelay]="160">
            <div class="ide-window glass-panel overflow-hidden">
              <!-- Window Chrome -->
              <div class="ide-header d-flex align-items-center justify-content-between gap-2 px-3 py-2 flex-wrap">
                <div class="d-flex align-items-center gap-2">
                  <span class="win-dot"></span>
                  <span class="win-dot"></span>
                  <span class="win-dot"></span>
                </div>
                <div class="ide-tabs d-flex flex-wrap gap-1">
                  <button
                    type="button"
                    class="ide-tab font-mono-dev"
                    [class.active]="activeTab() === 'profile'"
                    (click)="activeTab.set('profile')"
                  >
                    engineer.ts
                  </button>
                  <button
                    type="button"
                    class="ide-tab font-mono-dev"
                    [class.active]="activeTab() === 'stack'"
                    (click)="activeTab.set('stack')"
                  >
                    stack.json
                  </button>
                  <button
                    type="button"
                    class="ide-tab font-mono-dev"
                    [class.active]="activeTab() === 'curl'"
                    (click)="activeTab.set('curl')"
                  >
                    api/bio
                  </button>
                </div>
              </div>

              <!-- Studio Portrait & Identity Strip -->
              <div class="ide-profile-bar d-flex align-items-center gap-3 px-3 py-3">
                <div class="avatar-frame">
                  <img
                    [src]="profile.avatarPath"
                    [alt]="profile.name"
                    class="avatar-img"
                  />
                </div>
                <div class="min-w-0 flex-grow-1">
                  <div class="d-flex align-items-center gap-2 flex-wrap">
                    <span class="fw-semibold text-truncate">{{ profile.name }}</span>
                    <span class="location-chip font-mono-dev">Ahmedabad, IN</span>
                  </div>
                  <div class="handle-text font-mono-dev mt-1">&#64;{{ profile.handle }} · B.Tech CSD '26</div>
                  <div class="verified-dev font-mono-dev mt-1">
                    <span class="status-dot me-1"></span>
                    <span>ASP.NET Core · Angular · SQL</span>
                  </div>
                </div>
              </div>

              <!-- Code Content -->
              <div class="ide-body p-3 font-mono-dev">
                @if (activeTab() === 'profile') {
                  <pre class="code-block m-0"><code><span class="tok-kw">export const</span> <span class="tok-id">engineer</span> = &#123;
  <span class="tok-key">role</span>: <span class="tok-str">"Software Engineer"</span>,
  <span class="tok-key">company</span>: <span class="tok-str">"Adrta Technology"</span>,
  <span class="tok-key">focus</span>: [
    <span class="tok-str">"ASP.NET Core Web API"</span>,
    <span class="tok-str">"Angular + TypeScript"</span>,
    <span class="tok-str">"SQL Server &amp; PostgreSQL"</span>
  ],
  <span class="tok-key">architecture</span>: <span class="tok-str">"N-Layer · Repository"</span>,
  <span class="tok-key">exploring</span>: <span class="tok-str">"LLM APIs &amp; MCP Agents"</span>
&#125;;</code></pre>
                } @else if (activeTab() === 'stack') {
                  <pre class="code-block m-0"><code>&#123;
  <span class="tok-key">"backend"</span>: [<span class="tok-str">"C#"</span>, <span class="tok-str">".NET"</span>, <span class="tok-str">"Dapper"</span>, <span class="tok-str">"EF Core"</span>],
  <span class="tok-key">"frontend"</span>: [<span class="tok-str">"Angular"</span>, <span class="tok-str">"RxJS"</span>, <span class="tok-str">"Bootstrap"</span>],
  <span class="tok-key">"realtime"</span>: [<span class="tok-str">"SignalR"</span>, <span class="tok-str">"FCM"</span>],
  <span class="tok-key">"security"</span>: [<span class="tok-str">"JWT"</span>, <span class="tok-str">"RBAC"</span>, <span class="tok-str">"SSO"</span>],
  <span class="tok-key">"databases"</span>: [<span class="tok-str">"SQL Server"</span>, <span class="tok-str">"PostgreSQL"</span>]
&#125;</code></pre>
                } @else {
                  <pre class="code-block m-0"><code><span class="tok-key">$</span> <span class="tok-kw">GET</span> <span class="tok-str">/api/v1/engineer/nishil</span>
<span class="tok-key">HTTP/1.1</span> <span class="tok-id">200 OK</span>

&#123;
  <span class="tok-key">"status"</span>: <span class="tok-str">"available_for_impact"</span>,
  <span class="tok-key">"experience"</span>: <span class="tok-str">"~1 year professional"</span>,
  <span class="tok-key">"cgpa"</span>: <span class="tok-id">8.96</span>,
  <span class="tok-key">"patterns"</span>: [<span class="tok-str">"SOLID"</span>, <span class="tok-str">"Repository"</span>, <span class="tok-str">"N-Layer"</span>]
&#125;</code></pre>
                }
              </div>

              <!-- Bottom Bar -->
              <div class="ide-footer d-flex align-items-center justify-content-between px-3 py-2 flex-wrap gap-2">
                <div class="d-flex align-items-center gap-3">
                  <a
                    [href]="profile.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ide-social"
                  >
                    GitHub
                  </a>
                  <a
                    [href]="profile.linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ide-social"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#contact"
                    class="ide-social"
                    (click)="onJump($event, 'contact')"
                  >
                    Contact
                  </a>
                </div>
                <span class="font-mono-dev ide-status">UTF-8 · TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero-section {
        min-height: 100vh;
        display: flex;
        align-items: center;
        padding: 6.75rem 0 4rem;
      }

      @media (max-width: 991.98px) {
        .hero-section {
          min-height: auto;
          padding: 6.25rem 0 3rem;
        }
      }

      .status-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.4rem 0.9rem;
        border-radius: 999px;
        font-size: 0.76rem;
        color: var(--text-secondary);
        background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(255, 255, 255, 0.11);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
        max-width: 100%;
      }

      .hero-title {
        font-size: clamp(2.15rem, 5.2vw, 3.85rem);
        font-weight: 700;
        letter-spacing: -0.04em;
        line-height: 1.08;
        margin: 0;
        color: #f8fafc;
      }

      .hero-role {
        font-size: clamp(1.15rem, 2.6vw, 1.85rem);
        font-weight: 500;
        letter-spacing: -0.02em;
        background: linear-gradient(90deg, #94a3b8 0%, #e2e8f0 55%, var(--accent) 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .hero-summary {
        color: var(--text-secondary);
        font-size: clamp(0.93rem, 1.5vw, 1rem);
        max-width: 630px;
      }

      .text-accent-inline {
        color: var(--accent);
      }

      .text-accent-live {
        color: var(--status-live);
      }

      .metric-card {
        border-radius: var(--radius-md);
      }

      .metric-label {
        font-size: 0.69rem;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--text-muted);
      }

      .metric-value {
        font-size: 1.12rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        color: var(--text-primary);
      }

      .metric-detail {
        font-size: 0.75rem;
        color: var(--text-secondary);
      }

      /* IDE Card */
      .ide-window {
        border: 1px solid rgba(255, 255, 255, 0.12);
      }

      .ide-header {
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(255, 255, 255, 0.028);
      }

      .win-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.3);
        display: inline-block;
      }

      .ide-tab {
        font-size: 0.72rem;
        padding: 0.24rem 0.6rem;
        border-radius: 7px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .ide-tab.active {
        color: var(--text-primary);
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.12);
      }

      .ide-profile-bar {
        border-bottom: 1px solid rgba(255, 255, 255, 0.075);
      }

      .avatar-frame {
        width: 78px;
        height: 78px;
        border-radius: 18px;
        overflow: hidden;
        border: 1px solid rgba(56, 189, 248, 0.28);
        box-shadow:
          0 8px 24px -8px rgba(0, 0, 0, 0.75),
          0 0 0 3px rgba(255, 255, 255, 0.04);
        flex-shrink: 0;
        background: #0c121e;
      }

      @media (max-width: 575.98px) {
        .avatar-frame {
          width: 66px;
          height: 66px;
          border-radius: 15px;
        }
      }

      .avatar-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 20%;
        display: block;
      }

      .location-chip {
        font-size: 0.67rem;
        color: var(--accent);
        background: var(--accent-soft);
        border: 1px solid rgba(56, 189, 248, 0.24);
        border-radius: 999px;
        padding: 0.12rem 0.5rem;
      }

      .handle-text {
        font-size: 0.74rem;
        color: var(--text-muted);
      }

      .verified-dev {
        font-size: 0.7rem;
        color: var(--text-secondary);
        display: flex;
        align-items: center;
      }

      .ide-body {
        background: rgba(5, 8, 14, 0.56);
        overflow-x: auto;
      }

      .code-block {
        font-size: clamp(0.72rem, 1.3vw, 0.79rem);
        line-height: 1.65;
        color: #cbd5e1;
        white-space: pre-wrap;
        word-break: break-word;
      }

      .tok-kw {
        color: #7dd3fc;
      }
      .tok-id {
        color: #f8fafc;
      }
      .tok-key {
        color: #94a3b8;
      }
      .tok-str {
        color: #a5f3fc;
      }

      .ide-footer {
        border-top: 1px solid rgba(255, 255, 255, 0.075);
        background: rgba(255, 255, 255, 0.02);
      }

      .ide-social {
        font-family: var(--font-mono);
        font-size: 0.75rem;
        color: var(--text-secondary);
        text-decoration: none;
        transition: color 0.2s ease;
      }

      .ide-social:hover {
        color: var(--accent);
      }

      .ide-status {
        font-size: 0.7rem;
        color: var(--text-muted);
      }
    `,
  ],
})
export class HeroComponent {
  readonly selectSection = output<string>();

  protected readonly profile = PROFILE;
  protected readonly activeTab = signal<'profile' | 'stack' | 'curl'>('profile');
  protected readonly copied = signal(false);

  protected onJump(event: Event, id: string): void {
    event.preventDefault();
    this.selectSection.emit(id);
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2200);
    } catch {
      window.location.href = `mailto:${this.profile.email}`;
    }
  }
}
