import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="movie-detail-container" *ngIf="movie">
      <!-- Hero Section -->
      <div class="movie-hero" [style.background-image]="'url(' + movie.backdrop + ')'">
        <div class="hero-overlay">
          <div class="movie-content">
            <div class="movie-poster">
              <img [src]="movie.poster" [alt]="movie.title" />
              <button class="trailer-btn">▶ Watch Trailer</button>
            </div>
            <div class="movie-info">
              <h1 class="movie-title">{{ movie.title }}</h1>
              <div class="movie-meta">
                <span class="rating">{{ movie.rating }}</span>
                <span class="duration">{{ movie.duration }}min</span>
                <span class="release-date">{{ movie.releaseDate | date:'yyyy' }}</span>
              </div>
              <div class="genre-tags">
                <span class="genre-tag" *ngFor="let genre of movie.genre">{{ genre }}</span>
              </div>
              <p class="movie-description">{{ movie.description }}</p>
              <div class="director-cast">
                <div class="director">
                  <strong>Director:</strong> {{ movie.director }}
                </div>
                <div class="cast">
                  <strong>Cast:</strong> {{ movie.cast.join(', ') }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Showtimes Section -->
      <div class="showtimes-section">
        <div class="container">
          <h2 class="section-title">Select Showtime</h2>
          <div class="showtimes-grid">
            <button 
              class="showtime-btn" 
              *ngFor="let time of movie.showtimes"
              (click)="selectShowtime(time)"
              [class.selected]="selectedShowtime === time"
            >
              {{ time }}
            </button>
          </div>
          <div class="price-info">
            <div class="price-details">
              <span class="price-label">Ticket Price:</span>
              <span class="price-amount">\${{ movie.price }}</span>
            </div>
            <button 
              class="book-btn" 
              [disabled]="!selectedShowtime"
              (click)="proceedToBooking()"
            >
              Select Seats
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="loading" *ngIf="!movie">
      <div class="spinner"></div>
      <p>Loading movie details...</p>
    </div>
  `,
  styles: [`
    .movie-detail-container {
      min-height: 100vh;
      background: #0f0f23;
    }

    .movie-hero {
      height: 80vh;
      background-size: cover;
      background-position: center;
      position: relative;
      display: flex;
      align-items: center;
    }

    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        to right,
        rgba(15, 15, 35, 0.95) 0%,
        rgba(15, 15, 35, 0.7) 50%,
        rgba(15, 15, 35, 0.95) 100%
      );
      display: flex;
      align-items: center;
    }

    .movie-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      display: flex;
      gap: 3rem;
      align-items: flex-start;
    }

    .movie-poster {
      position: relative;
      flex-shrink: 0;
    }

    .movie-poster img {
      width: 300px;
      height: 450px;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
    }

    .trailer-btn {
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(45deg, #FFD700, #FFA500);
      color: #1a1a2e;
      border: none;
      padding: 1rem 2rem;
      border-radius: 25px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 10px 25px rgba(255, 215, 0, 0.3);
    }

    .trailer-btn:hover {
      transform: translateX(-50%) translateY(-2px);
      box-shadow: 0 15px 35px rgba(255, 215, 0, 0.4);
    }

    .movie-info {
      flex: 1;
      color: white;
    }

    .movie-title {
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 1rem;
      background: linear-gradient(45deg, #FFD700, #FFA500);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .movie-meta {
      display: flex;
      gap: 2rem;
      margin-bottom: 1.5rem;
      align-items: center;
    }

    .rating {
      background: #FFD700;
      color: #1a1a2e;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-weight: 600;
    }

    .duration, .release-date {
      color: #b0c4de;
      font-size: 1.1rem;
    }

    .genre-tags {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .genre-tag {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      font-size: 0.9rem;
    }

    .movie-description {
      font-size: 1.2rem;
      line-height: 1.8;
      color: #e0e0e0;
      margin-bottom: 2rem;
    }

    .director-cast {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .director, .cast {
      font-size: 1.1rem;
      color: #b0c4de;
    }

    .director strong, .cast strong {
      color: #FFD700;
    }

    .showtimes-section {
      background: #1a1a2e;
      padding: 4rem 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: white;
      text-align: center;
      margin-bottom: 3rem;
    }

    .showtimes-grid {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .showtime-btn {
      background: #1e1e3f;
      color: white;
      border: 2px solid #16213e;
      padding: 1rem 2rem;
      border-radius: 15px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .showtime-btn:hover {
      border-color: #FFD700;
      background: rgba(255, 215, 0, 0.1);
    }

    .showtime-btn.selected {
      background: #FFD700;
      color: #1a1a2e;
      border-color: #FFD700;
    }

    .price-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #16213e;
      padding: 2rem;
      border-radius: 20px;
      flex-wrap: wrap;
      gap: 2rem;
    }

    .price-details {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .price-label {
      font-size: 1.2rem;
      color: #b0c4de;
    }

    .price-amount {
      font-size: 2rem;
      font-weight: 700;
      color: #FFD700;
    }

    .book-btn {
      background: linear-gradient(45deg, #FFD700, #FFA500);
      color: #1a1a2e;
      border: none;
      padding: 1rem 3rem;
      font-size: 1.2rem;
      font-weight: 600;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .book-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
    }

    .book-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
    }

    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: #0f0f23;
      color: white;
    }

    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid #1e1e3f;
      border-top: 4px solid #FFD700;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 1rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .movie-content {
        flex-direction: column;
        text-align: center;
      }

      .movie-poster img {
        width: 250px;
        height: 375px;
      }

      .movie-title {
        font-size: 2rem;
      }

      .movie-meta {
        justify-content: center;
        flex-wrap: wrap;
      }

      .showtimes-grid {
        flex-direction: column;
        align-items: center;
      }

      .showtime-btn {
        width: 200px;
      }

      .price-info {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | undefined;
  selectedShowtime: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    const movieId = Number(this.route.snapshot.paramMap.get('id'));
    this.movie = this.movieService.getMovie(movieId);
  }

  selectShowtime(time: string) {
    this.selectedShowtime = time;
  }

  proceedToBooking() {
    if (this.movie && this.selectedShowtime) {
      this.router.navigate(['/seats', this.movie.id], {
        queryParams: { showtime: this.selectedShowtime }
      });
    }
  }
}