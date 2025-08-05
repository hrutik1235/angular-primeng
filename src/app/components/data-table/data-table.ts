import { Component, inject, OnInit, signal } from '@angular/core';
import { PostsService } from '../../services/posts';
import { Post } from '../../models/Post';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { HttpClientModule } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-data-table',
  imports: [
    TableModule,
    TagModule,
    IconFieldModule,
    InputTextModule,
    InputIconModule,
    MultiSelectModule,
    SelectModule,
    HttpClientModule,
    CommonModule,
  ],
  templateUrl: './data-table.html',
  styleUrl: './data-table.css',
})
export class DataTable implements OnInit {
  posts = signal<Post[]>([]);
  postService = inject(PostsService);

  ngOnInit(): void {
    this.postService.getPosts().subscribe((data) => {
      console.log(data);
      this.posts.set(data);
    });
  }
}
