import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../services/movie.service';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="movies-grid">
      <div 
        *ngFor="let movie of movies"
        class="movie-card"
        (click)="selectMovie(movie.imdbID)"
      >
        <img 
          [src]="movie.Poster !== 'N/A' ? movie.Poster : '/assets/placeholder-movie.jpg'" 
          [alt]="movie.Title"
          class="movie-poster"
        />
        <div class="movie-info">
          <h3>{{ movie.Title }}</h3>
          <p>{{ movie.Year }}</p>
          <p class="movie-type">{{ movie.Type }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .movies-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    .movie-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .movie-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    .movie-poster {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }
    .movie-info {
      padding: 10px;
    }
    .movie-info h3 {
      margin: 0 0 5px 0;
      font-size: 16px;
      color: #333;
    }
    .movie-info p {
      margin: 2px 0;
      color: #666;
      font-size: 14px;
    }
    .movie-type {
      text-transform: capitalize;
      color: #007bff;
      font-weight: bold;
    }
  `]
})
export class MovieList {
  @Input() movies: Movie[] = [];
  @Input() loading = false;
  @Output() movieSelected = new EventEmitter<string>();

  selectMovie(imdbID: string) {
    this.movieSelected.emit(imdbID);
  }
}