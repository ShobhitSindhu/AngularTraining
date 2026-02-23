import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyService } from './myservice';

@Component({
  selector: 'app-red',
  template: `
    <section class="red-demo">
      <h3>Bindings demo</h3>

      <!-- Property binding -->
      <div>
        <label>Image with property binding (width):</label>
        <img [src]="imageUrl" [width]="imgWidth" alt="Demo image">
        <div>Width bound to: {{ imgWidth }}px</div>
      </div>

      <!-- Event binding -->
      <div style="margin-top:10px">
        <button (click)="increment()">Clicked {{ clicks() }} times</button>
      </div>

      <!-- Two-way binding (using manual input and signal) -->
      <div style="margin-top:10px">
        <label>Editable title (two-way):</label>
        <input [value]="title()" (input)="title.set($any($event.target).value)" />
        <div>Current title: {{ title() }}</div>
      </div>

      <!-- Greeting via service -->
      <div style="margin-top:10px">
        <label>Enter your name for a greeting:</label>
        <input [value]="greetingName()" (input)="greetingName.set($any($event.target).value)" />
        <div>{{ greeting }}</div>
      </div>

      <!-- Books from MyService -->
      <div style="margin-top:12px">
        <label>Add a book:</label>
        <input [value]="newBook()" (input)="newBook.set($any($event.target).value)" />
        <button (click)="addBook()">Add</button>

        <h4>Books</h4>
        <ul>
          <li *ngFor="let b of books()">{{ b }}</li>
        </ul>
      </div>
    </section>
  `,
  styles: [
    `.red-demo{padding:12px;border:1px solid #f44336;border-radius:8px;background:#fff5f5;color:#3a0303}`
  ]
  ,standalone: true,
  imports: [CommonModule]
})
export class Red {
  // property binding source
  imageUrl = '/assets/sample.jpg';
  imgWidth = 160;

  // event binding state using a signal
  clicks = signal(0);
  increment() { this.clicks.set(this.clicks() + 1); }

  // two-way binding via signal (manual binding in template)
  title = signal('Initial title');

  // books managed via MyService
  books = signal<string[]>([]);
  newBook = signal('');

  constructor(private myService: MyService) {
    this.books.set(this.myService.getBooks());
  }

  addBook() {
    const v = this.newBook().trim();
    if (!v) return;
    this.myService.addBook(v);
    this.books.set(this.myService.getBooks());
    this.newBook.set('');
  }

  greetingName = signal('');
  get greeting() { return this.myService.greeting(this.greetingName()); }
}
