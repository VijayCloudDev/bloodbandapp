import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AppBannerComponent } from '../../common/header/app-banner.component';
import { SideMenuComponent } from '../../common/sidebar/side-menu.component';
import { AppFooterComponent } from '../../common/footer/app-footer.component';
import { AppBreadcrumbComponent } from '../../common/breadcrumb/app-breadcrumb.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    AppBannerComponent,
    SideMenuComponent,
    AppFooterComponent,
    AppBreadcrumbComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  upcomingDonations = [
    { bloodGroup: 'A+', patientName: 'John Doe', date: '2025-08-03', status: 'Scheduled', units: 2 },
    { bloodGroup: 'O-', patientName: 'Jane Smith', date: '2025-08-04', status: 'Pending', units: 1 },
    { bloodGroup: 'B+', patientName: 'Michael Lee', date: '2025-08-05', status: 'Scheduled', units: 3 },
    { bloodGroup: 'AB-', patientName: 'Emily Clark', date: '2025-08-06', status: 'Completed', units: 1 },
    { bloodGroup: 'O+', patientName: 'David Kim', date: '2025-08-07', status: 'Scheduled', units: 2 }
  ];

  upcomingRequests = [
    { bloodGroup: 'A-', patientName: 'Sarah Brown', date: '2025-08-03', status: 'Pending', units: 2 },
    { bloodGroup: 'B-', patientName: 'Chris Evans', date: '2025-08-04', status: 'Scheduled', units: 1 },
    { bloodGroup: 'AB+', patientName: 'Anna White', date: '2025-08-05', status: 'Completed', units: 2 },
    { bloodGroup: 'O+', patientName: 'Tom Green', date: '2025-08-06', status: 'Scheduled', units: 1 },
    { bloodGroup: 'A+', patientName: 'Lisa Black', date: '2025-08-07', status: 'Pending', units: 3 }
  ];

  patientsRequests = [
    { bloodGroup: 'B+', patientName: 'Mark Hill', date: '2025-08-03', status: 'Scheduled', units: 1 },
    { bloodGroup: 'O-', patientName: 'Nina Fox', date: '2025-08-04', status: 'Pending', units: 2 },
    { bloodGroup: 'A+', patientName: 'Paul King', date: '2025-08-05', status: 'Completed', units: 1 },
    { bloodGroup: 'AB+', patientName: 'Olivia Wood', date: '2025-08-06', status: 'Scheduled', units: 2 },
    { bloodGroup: 'O+', patientName: 'Sophia Lane', date: '2025-08-07', status: 'Pending', units: 1 }
  ];
  userEmail = 'User';
  showMenu = true;
  breadcrumbs: string[] = ['Dashboard'];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    // Only access localStorage if we're in the browser
    if (isPlatformBrowser(this.platformId)) {
      this.userEmail = localStorage.getItem('userEmail') || 'User';
    }
    // Generate random counts for blood types once
    this.bloodTypeCounts = this.bloodTypes.map(type => ({
      type,
      count: this.getRandomCount()
    }));
  }

  onMenuToggle() {
  this.showMenu = !this.showMenu;
}

  stats = [
    { title: 'Total Donors', value: '1,245', icon: 'people', color: '#4caf50' },
    { title: 'Active Requests', value: '856', icon: 'local_hospital', color: '#f44336' },
    { title: 'Donated Count', value: '23', icon: 'assignment', color: '#ff9800' },
    { title: 'Available Donors', value: '634', icon: 'inventory', color: '#2196f3' }
  ];

  recentActivities = [
    { action: 'New donor registered', time: '2 minutes ago', icon: 'person_add' },
    { action: 'Blood unit collected', time: '15 minutes ago', icon: 'add_circle' },
    { action: 'Emergency request fulfilled', time: '1 hour ago', icon: 'emergency' },
    { action: 'Stock updated', time: '2 hours ago', icon: 'update' }
  ];

  bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  bloodTypeCounts: { type: string, count: number }[] = [];

  getRandomCount(): number {
    return Math.floor(Math.random() * 100) + 10;
  }
}
