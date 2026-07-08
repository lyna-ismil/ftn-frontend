import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

import { ChatWidgetComponent } from '../features/ai-assistant/components/chat-widget/chat-widget.component';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatInputModule,
    MatFormFieldModule,
    ChatWidgetComponent,
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent {
  private authService = inject(AuthService);

  sidenavOpened = signal(true);
  
  navItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/admin' },
    { label: 'Competitions', icon: 'sports', route: '/admin/competitions' },
    { label: 'Athletes', icon: 'person', route: '/admin/athletes' },
    { label: 'Clubs', icon: 'groups', route: '/admin/clubs' },
    { label: 'Rankings', icon: 'leaderboard', route: '/admin/rankings' },
    { label: 'Analytics', icon: 'analytics', route: '/admin/analytics' },
    { label: 'Sponsors', icon: 'handshake', route: '/admin/sponsors' },
    { label: 'AI Assistant', icon: 'smart_toy', route: '/admin/ai-assistant' },
  ];

  toggleSidebar() {
    this.sidenavOpened.update(v => !v);
  }

  logout() {
    this.authService.logout().subscribe();
  }
}
