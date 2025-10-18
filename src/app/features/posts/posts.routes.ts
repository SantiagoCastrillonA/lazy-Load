import { Routes } from '@angular/router';
import { AuthGuard } from '../../guards/auth.guard';

export const postsRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./posts.component').then(m => m.PostsComponent),
        canActivate: [AuthGuard]
    }
];
