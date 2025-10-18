import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, User } from '../../services/user.service';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-users',
    standalone: true,
    imports: [CommonModule, RouterOutlet],
    templateUrl: './users.component.html',
    styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
    users: User[] = [];
    loading = true;

    constructor(private userService: UserService) { }

    ngOnInit() {
        this.userService.getUsers().subscribe({
            next: (users) => {
                this.users = users;
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading users:', error);
                this.loading = false;
            }
        });
    }
}
