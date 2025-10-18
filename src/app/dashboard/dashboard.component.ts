import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthGuard } from '../guards/auth.guard';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
    constructor(private authGuard: AuthGuard) { }

    login() {
        this.authGuard.login();
        alert('Logged in successfully!');
    }

    logout() {
        this.authGuard.logout();
        alert('Logged out successfully!');
    }

    isAuthenticated(): boolean {
        return this.authGuard.isAuthenticated();
    }
}
