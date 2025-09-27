import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieDetailsData } from '../services/movie.service';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="movie-details">
      <button (click)="goBack()" class="back-button">← Назад к списку</button>
      
      <div class="detail-card">
        <div class="detail-poster">
          <img 
            [src]="movie.Poster !== 'N/A' ? movie.Poster : '/assets/placeholder-movie.jpg'" 
            [alt]="movie.Title"
          />
        </div>
        
        <div class="detail-info">
          <h2>{{ movie.Title }} ({{ movie.Year }})</h2>
          <p><strong>Рейтинг:</strong> {{ movie.imdbRating }}/10</p>
          <p><strong>Рейтинг MPAA:</strong> {{ movie.Rated }}</p>
          <p><strong>Дата выхода:</strong> {{ movie.Released }}</p>
          <p><strong>Длительность:</strong> {{ movie.Runtime }}</p>
          <p><strong>Жанр:</strong> {{ movie.Genre }}</p>
          <p><strong>Режиссер:</strong> {{ movie.Director }}</p>
          <p><strong>Актеры:</strong> {{ movie.Actors }}</p>
          <p><strong>Сюжет:</strong> {{ movie.Plot }}</p>
          <p><strong>Тип:</strong> {{ movie.Type }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .movie-details {
      max-width: 800px;
      margin: 0 auto;
    }
    .back-button {
      background: #6c757d;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      margin-bottom: 20px;
    }
    .detail-card {
      display: flex;
      gap: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
    }
    .detail-poster img {
      width: 300px;
      height: auto;
      border-radius: 4px;
    }
    .detail-info {
      flex: 1;
    }
    .detail-info h2 {
      margin-top: 0;
      color: #333;
    }
    .detail-info p {
      margin: 8px 0;
      line-height: 1.4;
    }
  `]
})
export class MovieDetails {
  @Input() movie!: MovieDetailsData;
  @Output() back = new EventEmitter<void>();

  goBack() {
    this.back.emit();
  }
}