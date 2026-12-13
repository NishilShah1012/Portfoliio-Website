import { CommonModule } from '@angular/common';
import { Component, output, signal } from '@angular/core';
import { ENGINEERING_PILLARS, EXPERIENCES, PROFILE, PROJECTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

interface TerminalLine {
  cmd: string;
  lines: string[];
}

@Component({
  selector: 'app-dev-workspace',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <section id="developer" class="portfolio-section pt-2">
      <div class="container">
        <div class="section-header" appReveal>
          <div class="section-kicker">01.5 · Developer Workspace</div>
          <h2 class="section-title">Engineering Philosophy &amp; CLI</h2>
          <p class="section-subtitle">
            Architectural principles I apply in production, plus an interactive developer terminal to query my profile directly.
          </p>
        </div>

        <div class="row g-4 align-items-stretch">
          <!-- Left: 2x2 Engineering Pillars -->
          <div class="col-12 col-lg-6" appReveal [revealDelay]="50">
            <div class="row g-3 h-100">
              @for (pillar of pillars; track pillar.code) {
                <div class="col-12 col-sm-6">
                  <div class="pillar-card glass-panel glass-panel-interactive p-3 p-sm-4 h-100 d-flex flex-column">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                      <span class="pillar-code font-mono-dev">{{ pillar.code }}</span>
                      <span class="pillar-dot"></span>
                    </div>
                    <h3 class="pillar-title mb-2">{{ pillar.title }}</h3>
                    <p class="pillar-detail mb-3">{{ pillar.detail }}</p>
                    <div class="d-flex flex-wrap gap-1 mt-auto">
                      @for (tag of pillar.tags; track tag) {
                        <span class="glass-pill">{{ tag }}</span>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Right: Interactive Glass Terminal -->
          <div class="col-12 col-lg-6" appReveal [revealDelay]="130">
            <div class="terminal-shell glass-panel h-100 d-flex flex-column overflow-hidden">
              <div class="terminal-bar d-flex align-items-center justify-content-between px-3 py-2">
                <div class="d-flex align-items-center gap-2">
                  <span class="t-dot"></span>
                  <span class="t-dot"></span>
                  <span class="t-dot"></span>
                  <span class="font-mono-dev t-title ms-1">zsh · ~/nishil-shah</span>
                </div>
                <span class="font-mono-dev t-badge">INTERACTIVE CLI</span>
              </div>

              <!-- Quick Command Chips -->
              <div class="quick-cmds d-flex flex-wrap gap-1 px-3 py-2">
                @for (cmd of quickCommands; track cmd) {
                  <button
                    type="button"
                    class="cmd-chip font-mono-dev"
                    (click)="executeCommand(cmd)"
                  >
                    {{ cmd }}
                  </button>
                }
              </div>

              <!-- Output History -->
              <div class="terminal-output flex-grow-1 p-3 font-mono-dev">
                @for (entry of history(); track $index) {
                  <div class="term-block mb-3">
                    <div class="term-prompt">
                      <span class="prompt-user">nishil&#64;dev</span>:<span class="prompt-path">~</span>$ {{ entry.cmd }}
                    </div>
                    @for (line of entry.lines; track $index) {
                      <div class="term-line">{{ line }}</div>
                    }
                  </div>
                }
              </div>

              <!-- Input Row -->
              <form class="terminal-input-row d-flex align-items-center gap-2 px-3 py-2" (submit)="onSubmit($event)">
                <span class="font-mono-dev prompt-arrow">$</span>
                <input
                  type="text"
                  class="terminal-input flex-grow-1 font-mono-dev"
                  placeholder="Type help, whoami, stack, projects, clear..."
                  [value]="inputCmd()"
                  (input)="inputCmd.set($any($event.target).value)"
                  aria-label="Developer terminal command input"
                />
                <button type="submit" class="run-btn font-mono-dev">Run</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .pillar-code {
        font-size: 0.7rem;
        color: var(--accent);
        letter-spacing: 0.06em;
      }

      .pillar-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: rgba(56, 189, 248, 0.55);
      }

      .pillar-title {
        font-size: 1rem;
        font-weight: 600;
        color: var(--text-primary);
        letter-spacing: -0.015em;
      }

      .pillar-detail {
        font-size: 0.85rem;
        color: var(--text-secondary);
        line-height: 1.55;
      }

      .terminal-shell {
        min-height: 360px;
      }

      .terminal-bar {
        background: rgba(255, 255, 255, 0.03);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }

      .t-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.32);
      }

      .t-title {
        font-size: 0.72rem;
        color: var(--text-secondary);
      }

      .t-badge {
        font-size: 0.65rem;
        color: var(--accent);
        background: var(--accent-soft);
        border: 1px solid rgba(56, 189, 248, 0.22);
        padding: 0.14rem 0.48rem;
        border-radius: 999px;
      }

      .quick-cmds {
        background: rgba(255, 255, 255, 0.018);
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      }

      .cmd-chip {
        font-size: 0.7rem;
        color: var(--text-secondary);
        background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 8px;
        padding: 0.22rem 0.55rem;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .cmd-chip:hover {
        color: var(--text-primary);
        border-color: var(--accent-border);
        background: var(--accent-soft);
      }

      .terminal-output {
        background: rgba(5, 8, 14, 0.55);
        max-height: 250px;
        overflow-y: auto;
        font-size: 0.78rem;
        line-height: 1.6;
      }

      .term-prompt {
        color: var(--text-primary);
      }

      .prompt-user {
        color: var(--status-live);
      }

      .prompt-path {
        color: var(--accent);
      }

      .term-line {
        color: var(--text-secondary);
        padding-left: 0.4rem;
        word-break: break-word;
      }

      .terminal-input-row {
        background: rgba(255, 255, 255, 0.025);
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .prompt-arrow {
        color: var(--accent);
        font-size: 0.85rem;
      }

      .terminal-input {
        background: transparent;
        border: none;
        outline: none;
        color: var(--text-primary);
        font-size: 0.8rem;
        min-width: 0;
      }

      .terminal-input::placeholder {
        color: var(--text-muted);
      }

      .run-btn {
        font-size: 0.72rem;
        padding: 0.3rem 0.68rem;
        border-radius: 8px;
        border: 1px solid rgba(56, 189, 248, 0.28);
        background: var(--accent-soft);
        color: var(--accent);
        cursor: pointer;
      }

      .run-btn:hover {
        background: rgba(56, 189, 248, 0.2);
      }
    `,
  ],
})
export class DevWorkspaceComponent {
  readonly navigateSection = output<string>();

  protected readonly pillars = ENGINEERING_PILLARS;
  protected readonly quickCommands = ['whoami', 'stack', 'projects', 'experience', 'ai', 'contact', 'clear'];
  protected readonly inputCmd = signal('');

  protected readonly history = signal<TerminalLine[]>([
    {
      cmd: 'whoami',
      lines: [
        `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location})`,
        'Focus: ASP.NET Core Web API, C#, Angular, SQL Server, PostgreSQL & AI/MCP workflows.',
      ],
    },
    {
      cmd: 'status',
      lines: [
        `Current: ${EXPERIENCES[0].role} @ ${EXPERIENCES[0].company} (${EXPERIENCES[0].period})`,
        'Tip: Click any command chip above or type "help".',
      ],
    },
  ]);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    const cmd = this.inputCmd().trim();
    if (!cmd) {
      return;
    }
    this.inputCmd.set('');
    this.executeCommand(cmd);
  }

  protected executeCommand(rawCmd: string): void {
    const cmd = rawCmd.trim().toLowerCase();

    if (cmd === 'clear') {
      this.history.set([]);
      return;
    }

    let lines: string[];
    switch (cmd) {
      case 'help':
        lines = [
          'Available commands: whoami, stack, experience, projects, ai, contact, clear',
        ];
        break;
      case 'whoami':
        lines = [
          `${PROFILE.name} — Full-Stack Software Engineer`,
          `Education: B.Tech Computer Science & Design (CGPA 8.96/10)`,
          `Location: ${PROFILE.location}`,
        ];
        break;
      case 'stack':
        lines = [
          'Backend: ASP.NET Core Web API, C#, .NET, Dapper, EF Core, Node.js, Express.js',
          'Frontend: Angular, RxJS, Reactive Forms, React.js, Bootstrap, Tailwind CSS',
          'Database: SQL Server (SSMS, Stored Procedures), PostgreSQL, MySQL, MongoDB',
        ];
        break;
      case 'experience':
        lines = EXPERIENCES.map((e) => `• ${e.role} @ ${e.company} (${e.period})`);
        break;
      case 'projects':
        lines = PROJECTS.map((p) => `${p.index}. ${p.title} — ${p.stackLabel}`);
        break;
      case 'ai':
        lines = [
          'AI & Automation: LLM API Integration, Prompt Engineering, Model Context Protocol (MCP), AI Agents, Workflow Automation.',
        ];
        break;
      case 'contact':
        lines = [
          `Email: ${PROFILE.email}`,
          `Phone: ${PROFILE.phone}`,
          `GitHub: ${PROFILE.github}`,
        ];
        break;
      default:
        lines = [`Command not found: "${rawCmd}". Type "help" for available commands.`];
        break;
    }

    this.history.update((prev) => [...prev.slice(-7), { cmd: rawCmd, lines }]);
  }
}
