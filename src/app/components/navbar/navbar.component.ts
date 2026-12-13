import { CommonModule } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-bar" [style.transform]="'scaleX(' + scrollProgress() + ')'"></div>
    </div>

    <header class="nav-shell" [class.nav-scrolled]="scrolled()">
      <div class="container">
        <nav class="glass-nav d-flex align-items-center justify-content-between" aria-label="Primary Navigation">
          <a
            href="#home"
            class="brand-link d-inline-flex align-items-center gap-2 text-decoration-none"
            (click)="navigateTo($event, 'home')"
          >
            <span class="brand-badge font-mono-dev">&lt;ns/&gt;</span>
            <span class="brand-name">{{ profile.name }}</span>
          </a>

          <ul class="nav-links d-none d-lg-flex align-items-center gap-1 list-unstyled m-0 p-0">
            @for (item of navItems; track item.id) {
              <li>
                <a
                  [href]="'#' + item.id"
                  class="nav-pill"
                  [class.active]="activeSection() === item.id"
                  (click)="navigateTo($event, item.id)"
                >
                  <span class="nav-idx font-mono-dev">{{ item.shortcut }}</span>
                  <span>{{ item.label }}</span>
                </a>
              </li>
            }
          </ul>

          <div class="d-flex align-items-center gap-2">
            <a
              href="#developer"
              class="cli-jump-btn d-none d-sm-inline-flex align-items-center gap-1 text-decoration-none font-mono-dev"
              (click)="navigateTo($event, 'developer')"
              title="Jump to Developer Console"
            >
              <span>&gt;_</span>
              <span class="d-none d-xl-inline">CLI</span>
            </a>

            <button
              type="button"
              class="cmd-trigger d-none d-sm-inline-flex align-items-center gap-2"
              (click)="openPalette.emit()"
              title="Open Command Palette (Ctrl+K)"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              <span class="font-mono-dev">Search</span>
              <kbd class="cmd-kbd font-mono-dev">Ctrl K</kbd>
            </button>

            <a
              [href]="profile.resumePath"
              target="_blank"
              rel="noopener noreferrer"
              class="resume-btn d-none d-md-inline-flex align-items-center gap-1 text-decoration-none"
            >
              <span>Resume</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M7 17 17 7"></path>
                <path d="M7 7h10v10"></path>
              </svg>
            </a>

            <button
              type="button"
              class="mobile-toggle d-lg-none"
              [attr.aria-expanded]="mobileOpen()"
              aria-label="Toggle navigation menu"
              (click)="mobileOpen.set(!mobileOpen())"
            >
              @if (mobileOpen()) {
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 6 6 18"></path>
                  <path d="m6 6 12 12"></path>
                </svg>
              } @else {
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 7h16"></path>
                  <path d="M4 12h16"></path>
                  <path d="M4 17h16"></path>
                </svg>
              }
            </button>
          </div>
        </nav>

        @if (mobileOpen()) {
          <div class="mobile-drawer glass-panel d-lg-none mt-2 p-3">
            <ul class="list-unstyled m-0 d-flex flex-column gap-1">
              @for (item of navItems; track item.id) {
                <li>
                  <a
                    [href]="'#' + item.id"
                    class="mobile-nav-link d-flex align-items-center justify-content-between"
                    [class.active]="activeSection() === item.id"
                    (click)="navigateTo($event, item.id)"
                  >
                    <span>{{ item.label }}</span>
                    <span class="font-mono-dev text-muted-custom">{{ item.shortcut }}</span>
                  </a>
                </li>
              }
            </ul>
            <div class="d-flex gap-2 mt-3 pt-3 border-top border-secondary-subtle">
              <button
                type="button"
                class="btn-glass-secondary flex-grow-1 py-2 font-mono-dev"
                (click)="mobileOpen.set(false); openPalette.emit()"
              >
                Command Palette
              </button>
              <a
                [href]="profile.resumePath"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-glass-primary py-2"
              >
                Resume
              </a>
            </div>
          </div>
        }
      </div>
    </header>
  `,
  styles: [
    `
      .scroll-progress-track {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        z-index: 1060;
        background: transparent;
        pointer-events: none;
      }

      .scroll-progress-bar {
        height: 100%;
        width: 100%;
        transform-origin: left center;
        background: linear-gradient(90deg, rgba(148, 163, 184, 0.5), var(--accent));
        transition: transform 0.08s linear;
      }

      .nav-shell {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1040;
        padding: 1rem 0 0;
        transition: padding 0.3s var(--ease-butter);
      }

      .nav-shell.nav-scrolled {
        padding-top: 0.65rem;
      }

      .glass-nav {
        padding: 0.5rem 0.65rem 0.5rem 0.85rem;
        border-radius: 16px;
        background: linear-gradient(180deg, rgba(16, 23, 37, 0.72) 0%, rgba(10, 15, 24, 0.64) 100%);
        backdrop-filter: blur(26px) saturate(170%);
        -webkit-backdrop-filter: blur(26px) saturate(170%);
        border: 1px solid rgba(255, 255, 255, 0.11);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.12),
          0 16px 38px -18px rgba(0, 0, 0, 0.88);
        transition:
          background-color 0.3s ease,
          border-color 0.3s ease;
      }

      .cli-jump-btn {
        font-size: 0.76rem;
        color: var(--accent);
        background: var(--accent-soft);
        border: 1px solid rgba(56, 189, 248, 0.24);
        border-radius: 10px;
        padding: 0.38rem 0.62rem;
        transition: all 0.22s ease;
      }

      .cli-jump-btn:hover {
        background: rgba(56, 189, 248, 0.2);
        border-color: var(--accent-border);
        color: #ffffff;
      }

      .nav-scrolled .glass-nav {
        background: rgba(10, 14, 22, 0.82);
        border-color: rgba(255, 255, 255, 0.12);
      }

      .brand-badge {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--accent);
        background: var(--accent-soft);
        border: 1px solid rgba(56, 189, 248, 0.24);
        padding: 0.28rem 0.55rem;
        border-radius: 8px;
      }

      .brand-name {
        font-size: 0.94rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        color: var(--text-primary);
      }

      .nav-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.38rem;
        padding: 0.42rem 0.78rem;
        border-radius: 10px;
        font-size: 0.84rem;
        font-weight: 500;
        color: var(--text-secondary);
        text-decoration: none;
        border: 1px solid transparent;
        transition:
          color 0.22s ease,
          background-color 0.22s ease,
          border-color 0.22s ease;
      }

      .nav-idx {
        font-size: 0.68rem;
        color: var(--text-muted);
      }

      .nav-pill:hover {
        color: var(--text-primary);
        background: rgba(255, 255, 255, 0.045);
      }

      .nav-pill.active {
        color: var(--text-primary);
        background: rgba(255, 255, 255, 0.075);
        border-color: rgba(255, 255, 255, 0.11);
      }

      .nav-pill.active .nav-idx {
        color: var(--accent);
      }

      .cmd-trigger {
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.09);
        color: var(--text-secondary);
        border-radius: 10px;
        padding: 0.38rem 0.65rem;
        font-size: 0.78rem;
        cursor: pointer;
        transition: all 0.22s ease;
      }

      .cmd-trigger:hover {
        color: var(--text-primary);
        border-color: rgba(148, 163, 184, 0.3);
        background: rgba(255, 255, 255, 0.06);
      }

      .cmd-kbd {
        font-size: 0.68rem;
        padding: 0.12rem 0.38rem;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: var(--text-secondary);
      }

      .resume-btn {
        font-size: 0.82rem;
        font-weight: 500;
        color: #071019;
        background: #e2e8f0;
        border-radius: 10px;
        padding: 0.42rem 0.85rem;
        transition:
          transform 0.24s var(--ease-butter),
          background-color 0.22s ease;
      }

      .resume-btn:hover {
        background: #ffffff;
        color: #07090e;
        transform: translateY(-1px);
      }

      .mobile-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: var(--text-primary);
      }

      .mobile-drawer {
        animation: modalSlideUp 0.22s var(--ease-butter);
      }

      .mobile-nav-link {
        padding: 0.65rem 0.85rem;
        border-radius: 10px;
        color: var(--text-secondary);
        text-decoration: none;
        font-size: 0.92rem;
        transition: background-color 0.2s ease, color 0.2s ease;
      }

      .mobile-nav-link.active,
      .mobile-nav-link:hover {
        background: rgba(255, 255, 255, 0.06);
        color: var(--text-primary);
      }

      .text-muted-custom {
        font-size: 0.74rem;
        color: var(--text-muted);
      }
    `,
  ],
})
export class NavbarComponent {
  readonly activeSection = input<string>('home');
  readonly scrolled = input<boolean>(false);
  readonly scrollProgress = input<number>(0);
  readonly openPalette = output<void>();
  readonly selectSection = output<string>();

  protected readonly navItems = NAV_ITEMS;
  protected readonly profile = PROFILE;
  protected readonly mobileOpen = signal(false);

  protected navigateTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.mobileOpen.set(false);
    this.selectSection.emit(sectionId);
  }
}
