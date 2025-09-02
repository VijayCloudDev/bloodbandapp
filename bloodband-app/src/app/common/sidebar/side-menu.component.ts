import { Component, Input, HostListener, OnInit, OnDestroy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, CommonModule],
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.scss']
})
export class SideMenuComponent implements OnInit, OnDestroy {
  selectedMenu: string = 'dashboard';

  selectMenu(menu: string) {
    this.selectedMenu = menu;
  }
  @Input() showMenu: boolean = true;

  private resizeListener = () => {
    if (typeof window !== 'undefined') {
      this.updateMenuForScreen(window.innerWidth);
    }
  };

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.updateMenuForScreen(window.innerWidth);
      window.addEventListener('resize', this.resizeListener);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.resizeListener);
    }
  }

  /**
   * Adjusts the menu state based on the screen width.
   * For mobile view, the menu is always open but labels are hidden with CSS.
   */
  updateMenuForScreen(width: number): void {
    if (width <= 900) {
      this.showMenu = true; // Keep the menu always visible (icon-only mode)
    }
  }

  /**
   * Toggle menu only on desktop view.
   */
  toggleMenu(): void {
    if (typeof window !== 'undefined' && window.innerWidth > 900) {
      this.showMenu = !this.showMenu;
    }
  }
}
