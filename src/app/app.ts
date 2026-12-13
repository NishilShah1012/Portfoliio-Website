import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { CommandPaletteComponent } from './components/command-palette/command-palette.component';
import { ContactComponent } from './components/contact/contact.component';
import { DevWorkspaceComponent } from './components/dev-workspace/dev-workspace.component';
import { EducationComponent } from './components/education/education.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { HeroComponent } from './components/hero/hero.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SkillsComponent } from './components/skills/skills.component';
import { NAV_ITEMS, PROFILE, ProjectItem } from './data/portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    DevWorkspaceComponent,
    ExperienceComponent,
    ProjectsComponent,
    SkillsComponent,
    EducationComponent,
    ContactComponent,
    ProjectModalComponent,
    CommandPaletteComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  protected readonly profile = PROFILE;
  protected readonly currentYear = new Date().getFullYear();

  protected readonly activeSection = signal<string>('home');
  protected readonly scrolled = signal<boolean>(false);
  protected readonly showTopButton = signal<boolean>(false);
  protected readonly scrollProgress = signal<number>(0);
  protected readonly selectedProject = signal<ProjectItem | null>(null);
  protected readonly paletteOpen = signal<boolean>(false);

  private rafId: number | null = null;
  private scrollScheduled = false;

  ngOnInit(): void {
    this.updateScrollMetrics();
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (this.scrollScheduled) {
      return;
    }
    this.scrollScheduled = true;
    this.rafId = requestAnimationFrame(() => {
      this.updateScrollMetrics();
      this.scrollScheduled = false;
    });
  }

  @HostListener('document:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.paletteOpen.set(!this.paletteOpen());
    }
  }

  protected scrollToSection(sectionId: string): void {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }
    const headerOffset = 82;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private updateScrollMetrics(): void {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - document.documentElement.clientHeight
    );

    this.scrolled.set(scrollTop > 24);
    this.showTopButton.set(scrollTop > 420);
    this.scrollProgress.set(Math.min(1, Math.max(0, scrollTop / maxScroll)));

    const probeLine = scrollTop + 160;
    let current = NAV_ITEMS[0].id;
    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el && el.offsetTop <= probeLine) {
        current = item.id;
      }
    }
    this.activeSection.set(current);
  }
}
