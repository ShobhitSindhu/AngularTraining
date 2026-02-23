import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService } from './news.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.html',
  styleUrls: ['./news.css'],
  standalone: true,
  imports: [CommonModule]
})
export class News implements OnInit {
  articles: any[] = [];
  loading = true;
  error: string | null = null;

  constructor(private svc: NewsService) {}

  ngOnInit() {
    this.svc.fetch().subscribe({
      next: (res: any) => { this.articles = res.hits || []; this.loading = false; },
      error: () => { this.error = 'Failed to load news'; this.loading = false; }
    });
  }
}
