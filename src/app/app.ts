import { Component } from '@angular/core';
import { MovieSearch } from './movie-search/movie-search';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MovieSearch],
  template: `
    <app-movie-search></app-movie-search>
  `,
  styles: [`
    body { 
      margin: 0; 
      padding: 0; 
      font-family: Arial, sans-serif; 
      background: #f5f5f5; 
    }
  `]
})
export class App {
  title = 'Movie Search';
}