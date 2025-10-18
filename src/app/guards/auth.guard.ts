import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    private isLoggedIn = false;

    constructor(private router: Router) { }

    canActivate(): Observable<boolean> {
        if (this.isLoggedIn) {
            return of(true);
        } else {
            alert('Access denied! Please login first.');
            this.router.navigate(['/']);
            return of(false);
        }
    }

    login() {
        this.isLoggedIn = true;
    }

    logout() {
        this.isLoggedIn = false;
    }

    isAuthenticated(): boolean {
        return this.isLoggedIn;
    }
}
