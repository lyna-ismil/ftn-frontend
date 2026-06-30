import { Component, signal } from '@angular/core';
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
  sidenavOpened = signal(true);
  
  navItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/' },
    { label: 'Competitions', icon: 'sports', route: '/competitions' },
    { label: 'Athletes', icon: 'person', route: '/athletes' },
    { label: 'Clubs', icon: 'groups', route: '/clubs' },
    { label: 'Rankings', icon: 'leaderboard', route: '/rankings' },
    { label: 'Analytics', icon: 'analytics', route: '/analytics' },
    { label: 'Sponsors', icon: 'handshake', route: '/sponsors' },
    { label: 'AI Assistant', icon: 'smart_toy', route: '/ai-assistant' },
  ];

  toggleSidebar() {
    this.sidenavOpened.update(v => !v);
  }
}
