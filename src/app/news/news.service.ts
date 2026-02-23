import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private url = 'https://hn.algolia.com/api/v1/search?query=angular';
  constructor(private http: HttpClient) {}
  fetch(): Observable<any> { return this.http.get(this.url); }
}
