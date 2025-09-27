import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

// Переименовываем интерфейс чтобы не было конфликта
export interface MovieDetailsData {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  Type: string;
}

interface SearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
  Error?: string;
}

interface DetailsResponse {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  Type: string;
  Response: string;
  Error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private API_KEY = 'a2b07930';
  private BASE_URL = 'https://www.omdbapi.com/';

  constructor(private http: HttpClient) {}

  searchMovies(title: string): Observable<Movie[]> {
    if (!title.trim()) {
      return new Observable(subscriber => subscriber.next([]));
    }
    
    return this.http.get<SearchResponse>(`${this.BASE_URL}?apikey=${this.API_KEY}&s=${title}`)
      .pipe(
        map(response => {
          if (response.Response === 'True') {
            return response.Search;
          } else {
            throw new Error(response.Error || 'Ошибка при поиске фильмов');
          }
        })
      );
  }

  getMovieDetails(imdbID: string): Observable<MovieDetailsData> {
    return this.http.get<DetailsResponse>(`${this.BASE_URL}?apikey=${this.API_KEY}&i=${imdbID}`)
      .pipe(
        map(response => {
          if (response.Response === 'True') {
            return response;
          } else {
            throw new Error(response.Error || 'Ошибка при загрузке деталей фильма');
          }
        })
      );
  }
}