import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="movies-container">
      <div class="movies-header">
        <h1>All Movies</h1>
        <div class="search-filter">
          <input 
            type="text" 
            placeholder="Search movies..." 
            class="search-input"
            [(ngModel)]="searchQuery"
            (input)="onSearch()"
          />
          <select class="filter-select" [(ngModel)]="selectedGenre" (change)="onGenreFilter()">
            <option value="">All Genres</option>
            <option value="Action">Action</option>
            <option value="Drama">Drama</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Thriller">Thriller</option>
            <option value="Crime">Crime</option>
            <option value="Adventure">Adventure</option>
            <option value="Fantasy">Fantasy</option>
          </select>
        </div>
      </div>

      <div class="movies-grid">
        <div class="movie-card" *ngFor="let movie of filteredMovies" (click)="navigateToMovie(movie.id)">
          <div class="movie-poster">
            <img [src]="movie.poster" [alt]="movie.title" />
            <div class="movie-overlay">
              <div class="movie-actions">
                <button class="action-btn">Watch Trailer</button>
                <button class="action-btn primary">Book Now</button>
              </div>
            </div>
          </div>
          <div class="movie-info">
            <div class="movie-header">
              <h3 class="movie-title">{{ movie.title }}</h3>
              <span class="movie-rating">{{ movie.rating }}</span>
            </div>
            <p class="movie-genre">{{ movie.genre.join(', ') }}</p>
            <div class="movie-details">
              <span class="duration">{{ movie.duration }}min</span>
              <span class="release-date">{{ movie.releaseDate | date:'MMM yyyy' }}</span>
            </div>
            <div class="movie-price">
              <span class="from-text">From</span>
              <span class="price">\${{ movie.price }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="no-results" *ngIf="filteredMovies.length === 0">
        <h3>No movies found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    </div>
  `,
  styles: [`
    .movies-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%);
      padding: 2rem;
    }

    .movies-header {
      max-width: 1200px;
      margin: 0 auto 3rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 2rem;
    }

    .movies-header h1 {
      font-size: 3rem;
      font-weight: 700;
      color: white;
      margin: 0;
      background: linear-gradient(45deg, #FFD700, #FFA500);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .search-filter {
      display: flex;
      gap: 1rem;
    }

    .search-input {
      padding: 1rem;
      border: 2px solid #16213e;
      border-radius: 25px;
      background: #1e1e3f;
      color: white;
      font-size: 1rem;
      min-width: 250px;
      transition: all 0.3s ease;
    }

    .search-input:focus {
      outline: none;
      border-color: #FFD700;
      box-shadow: 0 0 20px rgba(255, 215, 0, 0.2);
    }

    .search-input::placeholder {
      color: #b0c4de;
    }

    .filter-select {
      padding: 1rem;
      border: 2px solid #16213e;
      border-radius: 25px;
      background: #1e1e3f;
      color: white;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .filter-select:focus {
      outline: none;
      border-color: #FFD700;
    }

    .movies-grid {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
    }

    .movie-card {
      background: #1e1e3f;
      border-radius: 20px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .movie-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 50px rgba(255, 215, 0, 0.15);
    }

    .movie-poster {
      position: relative;
      overflow: hidden;
    }

    .movie-poster img {
      width: 100%;
      height: 300px;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .movie-card:hover .movie-poster img {
      transform: scale(1.05);
    }

    .movie-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.9));
      display: flex;
      align-items: flex-end;
      padding: 1.5rem;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .movie-card:hover .movie-overlay {
      opacity: 1;
    }

    .movie-actions {
      display: flex;
      gap: 1rem;
    }

    .action-btn {
      padding: 0.5rem 1rem;
      border: 2px solid white;
      background: transparent;
      color: white;
      border-radius: 25px;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .action-btn:hover {
      background: white;
      color: #1a1a2e;
    }

    .action-btn.primary {
      background: #FFD700;
      border-color: #FFD700;
      color: #1a1a2e;
    }

    .action-btn.primary:hover {
      background: #FFA500;
      border-color: #FFA500;
    }

    .movie-info {
      padding: 1.5rem;
    }

    .movie-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.5rem;
    }

    .movie-title {
      font-size: 1.3rem;
      font-weight: 600;
      color: white;
      margin: 0;
      flex: 1;
    }

    .movie-rating {
      background: #FFD700;
      color: #1a1a2e;
      padding: 0.25rem 0.5rem;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-left: 1rem;
    }

    .movie-genre {
      color: #b0c4de;
      margin: 0 0 1rem 0;
      font-size: 0.9rem;
    }

    .movie-details {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }

    .duration, .release-date {
      color: #b0c4de;
    }

    .movie-price {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .from-text {
      color: #b0c4de;
      font-size: 0.9rem;
    }

    .price {
      color: #FFD700;
      font-size: 1.2rem;
      font-weight: 600;
    }

    .no-results {
      text-align: center;
      color: white;
      padding: 4rem 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .no-results h3 {
      font-size: 2rem;
      margin-bottom: 1rem;
      color: #b0c4de;
    }

    .no-results p {
      color: #8a8aad;
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .movies-header {
        flex-direction: column;
        text-align: center;
      }

      .movies-header h1 {
        font-size: 2rem;
      }

      .search-filter {
        flex-direction: column;
        width: 100%;
      }

      .search-input {
        min-width: auto;
        width: 100%;
      }

      .movies-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  searchQuery: string = '';
  selectedGenre: string = '';

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit() {
    this.movieService.getMovies().subscribe(movies => {
      this.movies = movies;
      this.filteredMovies = movies;
    });
  }

  onSearch() {
    this.applyFilters();
  }

  onGenreFilter() {
    this.applyFilters();
  }

  private applyFilters() {
    let filtered = this.movies;

    if (this.searchQuery) {
      filtered = this.movieService.searchMovies(this.searchQuery);
    }

    if (this.selectedGenre) {
      filtered = filtered.filter(movie => 
        movie.genre.includes(this.selectedGenre)
      );
    }

    this.filteredMovies = filtered;
  }

  navigateToMovie(movieId: number) {
    this.router.navigate(['/movie', movieId]);
  }
}