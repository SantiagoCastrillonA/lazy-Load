import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService, Post } from '../../services/post.service';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-posts',
    standalone: true,
    imports: [CommonModule, RouterOutlet],
    templateUrl: './posts.component.html',
    styleUrl: './posts.component.css'
})
export class PostsComponent implements OnInit {
    posts: Post[] = [];
    loading = true;

    constructor(private postService: PostService) { }

    ngOnInit() {
        this.postService.getPosts().subscribe({
            next: (posts) => {
                this.posts = posts;
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading posts:', error);
                this.loading = false;
            }
        });
    }
}
