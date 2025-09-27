import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService, Movie, MovieDetailsData } from '../services/movie.service';
import { MovieList } from '../movie-list/movie-list';
import { MovieDetails } from '../movie-details/movie-details';

@Component({
  selector: 'app-movie-search',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieList, MovieDetails],
  template: `
    <div class="movie-search">
      <header class="header">
        <h1>Поиск фильмов</h1>
        
        <div class="search-container">
          <input
            type="text"
            placeholder="Введите название фильма..."
            [(ngModel)]="searchTerm"
            (keyup.enter)="searchMovies()"
            class="search-input"
          />
          <button 
            (click)="searchMovies()"
            [disabled]="loading"
            class="search-button"
          >
            {{ loading ? 'Поиск...' : 'Найти' }}
          </button>
        </div>
      </header>

      <div *ngIf="error" class="error">{{ error }}</div>

      <app-movie-details
        *ngIf="selectedMovie"
        [movie]="selectedMovie"
        (back)="onBack()"
      ></app-movie-details>

      <app-movie-list
        *ngIf="!selectedMovie && movies.length > 0"
        [movies]="movies"
        [loading]="loading"
        (movieSelected)="onMovieSelected($event)"
      ></app-movie-list>

      <div *ngIf="!selectedMovie && movies.length === 0 && !loading && !error" class="no-results">
        Введите название фильма для поиска
      </div>

      <div *ngIf="loading && !selectedMovie" class="loading">Загрузка...</div>
    </div>
  `,
  styles: [`
    .movie-search {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: Arial, sans-serif;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
    }
    .header h1 {
      color: #333;
      margin-bottom: 20px;
    }
    .search-container {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
    }
    .search-input {
      padding: 10px;
      width: 300px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 16px;
    }
    .search-button {
      padding: 10px 20px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .search-button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .error {
      background: #f8d7da;
      color: #721c24;
      padding: 10px;
      border-radius: 4px;
      margin: 10px 0;
      text-align: center;
    }
    .no-results, .loading {
      text-align: center;
      padding: 40px;
      color: #666;
    }
  `]
})
export class MovieSearch {
  searchTerm = 'red';
  movies: Movie[] = [];
  selectedMovie: MovieDetailsData | null = null;
  loading = false;
  error = '';

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.searchMovies();
  }

  searchMovies() {
    if (!this.searchTerm.trim()) return;
    
    this.loading = true;
    this.error = '';
    this.selectedMovie = null;

    this.movieService.searchMovies(this.searchTerm).subscribe({
      next: (movies) => {
        this.movies = movies;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.movies = [];
        this.loading = false;
      }
    });
  }

  onMovieSelected(imdbID: string) {
    this.loading = true;
    this.error = '';

    this.movieService.getMovieDetails(imdbID).subscribe({
      next: (movie) => {
        this.selectedMovie = movie;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  onBack() {
    this.selectedMovie = null;
  }
}