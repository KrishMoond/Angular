import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home-container">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <h1 class="hero-title">Experience Cinema Like Never Before</h1>
          <p class="hero-subtitle">Book your favorite movies with premium comfort and state-of-the-art technology</p>
          <button class="cta-button" (click)="navigateToMovies()">Book Now</button>
        </div>
        <div class="hero-image">
          <img src="https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Cinema" />
        </div>
      </section>

      <!-- Featured Movies -->
      <section class="featured-movies">
        <div class="container">
          <h2 class="section-title">Featured Movies</h2>
          <div class="movies-grid">
            <div class="movie-card" *ngFor="let movie of featuredMovies" (click)="navigateToMovie(movie.id)">
              <div class="movie-poster">
                <img [src]="movie.poster" [alt]="movie.title" />
                <div class="movie-overlay">
                  <div class="movie-rating">{{ movie.rating }}</div>
                  <button class="play-button">▶</button>
                </div>
              </div>
              <div class="movie-info">
                <h3 class="movie-title">{{ movie.title }}</h3>
                <p class="movie-genre">{{ movie.genre.join(', ') }}</p>
                <div class="movie-meta">
                  <span class="duration">{{ movie.duration }}min</span>
                  <span class="price">\${{ movie.price }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Quick Stats -->
      <section class="stats">
        <div class="container">
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-number">50+</div>
              <div class="stat-label">Movies</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">15</div>
              <div class="stat-label">Screens</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">1000+</div>
              <div class="stat-label">Happy Customers</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: 100vh;
    }

    .hero {
      display: flex;
      align-items: center;
      min-height: 80vh;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      color: white;
      padding: 0 2rem;
    }

    .hero-content {
      flex: 1;
      max-width: 600px;
      padding: 2rem;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      background: linear-gradient(45deg, #FFD700, #FFA500);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: #b0c4de;
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .cta-button {
      background: linear-gradient(45deg, #FFD700, #FFA500);
      color: #1a1a2e;
      border: none;
      padding: 1rem 2rem;
      font-size: 1.1rem;
      font-weight: 600;
      border-radius: 50px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(255, 215, 0, 0.3);
    }

    .hero-image {
      flex: 1;
      padding: 2rem;
    }

    .hero-image img {
      width: 100%;
      height: 500px;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }

    .featured-movies {
      padding: 4rem 0;
      background: #0f0f23;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: 3rem;
      color: white;
    }

    .movies-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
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
      box-shadow: 0 20px 50px rgba(255, 215, 0, 0.2);
    }

    .movie-poster {
      position: relative;
      overflow: hidden;
    }

    .movie-poster img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .movie-card:hover .movie-poster img {
      transform: scale(1.1);
    }

    .movie-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.8));
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding: 1rem;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .movie-card:hover .movie-overlay {
      opacity: 1;
    }

    .movie-rating {
      background: #FFD700;
      color: #1a1a2e;
      padding: 0.25rem 0.5rem;
      border-radius: 5px;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .play-button {
      background: rgba(255, 255, 255, 0.2);
      border: 2px solid white;
      color: white;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      font-size: 1.2rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .play-button:hover {
      background: white;
      color: #1a1a2e;
      transform: scale(1.1);
    }

    .movie-info {
      padding: 1.5rem;
    }

    .movie-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: white;
      margin-bottom: 0.5rem;
    }

    .movie-genre {
      color: #b0c4de;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }

    .movie-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.9rem;
    }

    .duration {
      color: #b0c4de;
    }

    .price {
      color: #FFD700;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .stats {
      background: #1a1a2e;
      padding: 4rem 0;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
      text-align: center;
    }

    .stat-item {
      padding: 2rem;
    }

    .stat-number {
      font-size: 3rem;
      font-weight: 700;
      color: #FFD700;
      margin-bottom: 0.5rem;
    }

    .stat-label {
      color: white;
      font-size: 1.1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    @media (max-width: 768px) {
      .hero {
        flex-direction: column;
        text-align: center;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .movies-grid {
        grid-template-columns: 1fr;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredMovies: Movie[] = [];

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit() {
    this.featuredMovies = this.movieService.getFeaturedMovies();
  }

  navigateToMovies() {
    this.router.navigate(['/movies']);
  }

  navigateToMovie(movieId: number) {
    this.router.navigate(['/movie', movieId]);
  }
}