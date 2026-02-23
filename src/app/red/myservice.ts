import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MyService {
  private books: string[] = ['Angular Basics', 'TypeScript Deep Dive', 'Reactive Patterns'];

  getBooks(): string[] {
    return [...this.books];
  }

  addBook(title: string) {
    if (!title || !title.trim()) return;
    this.books.push(title.trim());
  }

  greeting(name?: string) {
    return `Hello${name ? ', ' + name : ''}! Welcome to MyService.`;
  }
}
