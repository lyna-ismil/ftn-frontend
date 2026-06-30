import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

interface QuickAccessItem {
  id: string;
  title: string;
  icon: string;
  count: number;
  lastModified: string;
  color: string;
  members?: number;
}

interface DashboardStat {
  label: string;
  value: number;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatGridListModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  quickAccessItems = signal<QuickAccessItem[]>([
    {
      id: '1',
      title: 'Studio Work',
      icon: 'folder',
      count: 23,
      lastModified: 'Yesterday',
      color: '#0066CC',
      members: 5,
    },
    {
      id: '2',
      title: 'Source',
      icon: 'code',
      count: 18,
      lastModified: '1 item',
      color: '#003D99',
      members: 3,
    },
    {
      id: '3',
      title: 'Brand Assets',
      icon: 'palette',
      count: 42,
      lastModified: '4 items',
      color: '#0066CC',
      members: 7,
    },
    {
      id: '4',
      title: 'Great Studios Pitch',
      icon: 'description',
      count: 1,
      lastModified: 'pptx',
      color: '#FF6B35',
      members: 2,
    },
  ]);

  dashboardStats = signal<DashboardStat[]>([
    {
      label: 'Total Athletes',
      value: 1240,
      icon: 'person',
      color: '#0066CC',
    },
    {
      label: 'Active Competitions',
      value: 8,
      icon: 'sports',
      color: '#003D99',
    },
    {
      label: 'Clubs',
      value: 35,
      icon: 'groups',
      color: '#FF6B35',
    },
    {
      label: 'Rankings Updated',
      value: 24,
      icon: 'access_time',
      color: '#008000',
    },
  ]);

  recentActivity = signal([
    {
      user: 'Ahmed Ben Salah',
      action: 'shared access to',
      target: 'Athlete Database',
      time: '2 hours ago',
      icon: 'share',
    },
    {
      user: 'Fatima El Amri',
      action: 'created a new',
      target: 'Competition',
      time: '4 hours ago',
      icon: 'add',
    },
    {
      user: 'System',
      action: 'updated rankings for',
      target: '200m Freestyle',
      time: 'Yesterday',
      icon: 'update',
    },
    {
      user: 'Khalid Zouari',
      action: 'edited athlete',
      target: 'Profile Records',
      time: '2 days ago',
      icon: 'edit',
    },
  ]);

  openItem(item: QuickAccessItem) {
    console.log('Opening item:', item.title);
  }

  navigateTo(route: string) {
    console.log('Navigate to:', route);
  }
}
