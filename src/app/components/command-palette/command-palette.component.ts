import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild, computed, effect, input, output, signal } from '@angular/core';
import { NAV_ITEMS, PROFILE, PROJECTS, ProjectItem } from '../../data/portfolio.data';

interface PaletteAction {
  id: string;
  group: 'Sections' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  run: () => void;
}

@Component({
  selector: 'app-command-palette',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open()) {
      <div
        class="palette-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        (click)="closePalette()"
      >
        <div class="palette-box glass-panel overflow-hidden" (click)="$event.stopPropagation()">
          <div class="palette-input-row d-flex align-items-center gap-2 px-3 py-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-muted-icon">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <input
              #searchInput
              type="text"
              class="palette-input flex-grow-1"
              placeholder="Type a section, project, or action..."
              [value]="query()"
              (input)="query.set($any($event.target).value)"
            />
            <kbd class="esc-kbd font-mono-dev">ESC</kbd>
          </div>

          <div class="palette-results p-2">
            @if (filteredActions().length === 0) {
              <div class="empty-state font-mono-dev p-4 text-center">
                No matching commands for "{{ query() }}"
              </div>
            } @else {
              @for (item of filteredActions(); track item.id) {
                <button
                  type="button"
                  class="palette-item w-100 d-flex align-items-center justify-content-between gap-3"
                  (click)="item.run()"
                >
                  <div class="d-flex align-items-center gap-2 min-w-0">
                    <span class="group-pill font-mono-dev">{{ item.group }}</span>
                    <span class="item-label text-truncate">{{ item.label }}</span>
                  </div>
                  <span class="item-hint font-mono-dev">{{ item.hint }}</span>
                </button>
              }
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .palette-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1090;
        background: rgba(4, 6, 11, 0.72);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: 12vh 1rem 1rem;
        animation: modalFadeIn 0.16s ease;
      }

      .palette-box {
        width: 100%;
        max-width: 580px;
        background: rgba(14, 19, 29, 0.94);
        border: 1px solid rgba(255, 255, 255, 0.13);
        animation: modalSlideUp 0.2s var(--ease-butter);
      }

      .palette-input-row {
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }

      .text-muted-icon {
        color: var(--text-muted);
        flex-shrink: 0;
      }

      .palette-input {
        background: transparent;
        border: none;
        outline: none;
        color: var(--text-primary);
        font-size: 0.95rem;
      }

      .palette-input::placeholder {
        color: var(--text-muted);
      }

      .esc-kbd {
        font-size: 0.68rem;
        color: var(--text-muted);
        padding: 0.15rem 0.42rem;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.09);
      }

      .palette-results {
        max-height: 360px;
        overflow-y: auto;
      }

      .palette-item {
        background: transparent;
        border: 1px solid transparent;
        border-radius: 10px;
        padding: 0.65rem 0.75rem;
        color: var(--text-primary);
        text-align: left;
        cursor: pointer;
        transition: background-color 0.16s ease, border-color 0.16s ease;
      }

      .palette-item:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.09);
      }

      .group-pill {
        font-size: 0.65rem;
        color: var(--accent);
        background: var(--accent-soft);
        border-radius: 6px;
        padding: 0.14rem 0.42rem;
        flex-shrink: 0;
      }

      .item-label {
        font-size: 0.89rem;
      }

      .item-hint {
        font-size: 0.72rem;
        color: var(--text-muted);
        flex-shrink: 0;
      }

      .empty-state {
        font-size: 0.82rem;
        color: var(--text-muted);
      }
    `,
  ],
})
export class CommandPaletteComponent {
  readonly open = input<boolean>(false);
  readonly close = output<void>();
  readonly navigateSection = output<string>();
  readonly inspectProject = output<ProjectItem>();

  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  protected readonly query = signal('');

  private readonly actions: PaletteAction[] = [
    ...NAV_ITEMS.map((nav) => ({
      id: `sec-${nav.id}`,
      group: 'Sections' as const,
      label: `Jump to ${nav.label}`,
      hint: `#${nav.id}`,
      run: () => {
        this.navigateSection.emit(nav.id);
        this.closePalette();
      },
    })),
    {
      id: 'sec-developer',
      group: 'Sections' as const,
      label: 'Open Developer Workspace & Interactive CLI',
      hint: '#developer',
      run: () => {
        this.navigateSection.emit('developer');
        this.closePalette();
      },
    },
    ...PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects' as const,
      label: `${proj.title} — ${proj.subtitle}`,
      hint: 'Inspect',
      run: () => {
        this.inspectProject.emit(proj);
        this.closePalette();
      },
    })),
    {
      id: 'act-copy-email',
      group: 'Actions',
      label: `Copy Email (${PROFILE.email})`,
      hint: 'Clipboard',
      run: () => {
        navigator.clipboard?.writeText(PROFILE.email);
        this.closePalette();
      },
    },
    {
      id: 'act-resume',
      group: 'Actions',
      label: 'Open Resume PDF',
      hint: 'New Tab',
      run: () => {
        window.open(PROFILE.resumePath, '_blank', 'noopener');
        this.closePalette();
      },
    },
    {
      id: 'act-github',
      group: 'Actions',
      label: 'Open GitHub Profile',
      hint: 'External',
      run: () => {
        window.open(PROFILE.github, '_blank', 'noopener');
        this.closePalette();
      },
    },
    {
      id: 'act-linkedin',
      group: 'Actions',
      label: 'Open LinkedIn Profile',
      hint: 'External',
      run: () => {
        window.open(PROFILE.linkedin, '_blank', 'noopener');
        this.closePalette();
      },
    },
  ];

  protected readonly filteredActions = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) {
      return this.actions;
    }
    return this.actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  });

  constructor() {
    effect(() => {
      if (this.open()) {
        setTimeout(() => this.searchInput?.nativeElement.focus(), 20);
      } else {
        this.query.set('');
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.closePalette();
    }
  }

  protected closePalette(): void {
    this.query.set('');
    this.close.emit();
  }
}
