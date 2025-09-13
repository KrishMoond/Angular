import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Booking } from '../../models/movie.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-container">
      <div class="profile-header">
        <div class="user-info">
          <div class="avatar">
            <span>JD</span>
          </div>
          <div class="user-details">
  <h1>John Doe</h1>
  <p>john.doe&#64;example.com</p>
  <span class="member-since">Member since January 2024</span>
</div>

        </div>
        <div class="user-stats">
          <div class="stat">
            <div class="stat-number">{{ bookings.length }}</div>
            <div class="stat-label">Total Bookings</div>
          </div>
          <div class="stat">
            <div class="stat-number">{{ getTotalAmount() }}</div>
            <div class="stat-label">Amount Spent</div>
          </div>
          <div class="stat">
            <div class="stat-number">{{ getFavoriteGenre() }}</div>
            <div class="stat-label">Favorite Genre</div>
          </div>
        </div>
      </div>

      <div class="bookings-section">
        <h2 class="section-title">My Bookings</h2>
        
        <div class="bookings-grid" *ngIf="bookings.length > 0">
          <div class="booking-card" *ngFor="let booking of bookings">
            <div class="booking-header">
              <h3 class="movie-title">{{ booking.movieTitle }}</h3>
              <span class="booking-id">#{{ booking.id }}</span>
            </div>
            
            <div class="booking-details">
              <div class="detail-item">
                <span class="icon">🎬</span>
                <span class="text">{{ booking.showtime }}</span>
              </div>
              <div class="detail-item">
                <span class="icon">🎭</span>
                <span class="text">{{ booking.theater }}</span>
              </div>
              <div class="detail-item">
                <span class="icon">💺</span>
                <span class="text">{{ booking.seats.join(', ') }}</span>
              </div>
              <div class="detail-item">
                <span class="icon">📅</span>
                <span class="text">{{ booking.bookingDate | date:'MMM dd, yyyy' }}</span>
              </div>
            </div>
            
            <div class="booking-footer">
              <div class="price">
                <span class="amount">\${{ booking.totalPrice }}</span>
              </div>
              <div class="actions">
                <button class="action-btn secondary" (click)="downloadTicket(booking)">
                  Download
                </button>
                <button class="action-btn primary" (click)="viewDetails(booking)">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div class="no-bookings" *ngIf="bookings.length === 0">
          <div class="empty-state">
            <div class="empty-icon">🎟️</div>
            <h3>No Bookings Yet</h3>
            <p>Start exploring movies and make your first booking!</p>
            <button class="cta-btn" (click)="exploreMovies()">
              Explore Movies
            </button>
          </div>
        </div>
      </div>

      <div class="preferences-section">
        <h2 class="section-title">Preferences</h2>
        <div class="preferences-grid">
          <div class="preference-card">
            <h3>Notifications</h3>
            <div class="preference-options">
              <label class="checkbox-label">
                <input type="checkbox" checked>
                <span class="checkmark"></span>
                Email notifications for new releases
              </label>
              <label class="checkbox-label">
                <input type="checkbox" checked>
                <span class="checkmark"></span>
                SMS reminders before showtime
              </label>
              <label class="checkbox-label">
                <input type="checkbox">
                <span class="checkmark"></span>
                Special offers and discounts
              </label>
            </div>
          </div>
          
          <div class="preference-card">
            <h3>Preferred Theaters</h3>
            <div class="theater-list">
              <div class="theater-item">
                <span class="theater-name">Cinema Hall 1</span>
                <span class="theater-distance">0.5 km</span>
              </div>
              <div class="theater-item">
                <span class="theater-name">Grand Cinema</span>
                <span class="theater-distance">1.2 km</span>
              </div>
              <div class="theater-item">
                <span class="theater-name">Multiplex Center</span>
                <span class="theater-distance">2.0 km</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%);
      padding: 2rem;
    }

    .profile-header {
      max-width: 1200px;
      margin: 0 auto 3rem;
      background: #1e1e3f;
      border-radius: 25px;
      padding: 2.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .avatar {
      width: 80px;
      height: 80px;
      background: linear-gradient(45deg, #FFD700, #FFA500);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      font-weight: 700;
      color: #1a1a2e;
    }

    .user-details h1 {
      font-size: 2rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem 0;
    }

    .user-details p {
      color: #b0c4de;
      font-size: 1.1rem;
      margin: 0 0 0.5rem 0;
    }

    .member-since {
      color: #8a8aad;
      font-size: 0.9rem;
    }

    .user-stats {
      display: flex;
      gap: 2rem;
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      font-size: 2rem;
      font-weight: 700;
      color: #FFD700;
      margin-bottom: 0.25rem;
    }

    .stat-label {
      color: #b0c4de;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .bookings-section, .preferences-section {
      max-width: 1200px;
      margin: 0 auto 3rem;
    }

    .section-title {
      font-size: 2rem;
      font-weight: 700;
      color: white;
      margin-bottom: 2rem;
      text-align: center;
    }

    .bookings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 2rem;
    }

    .booking-card {
      background: #1e1e3f;
      border-radius: 20px;
      padding: 2rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      transition: transform 0.3s ease;
    }

    .booking-card:hover {
      transform: translateY(-5px);
    }

    .booking-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1.5rem;
    }

    .movie-title {
      font-size: 1.3rem;
      font-weight: 600;
      color: white;
      margin: 0;
      flex: 1;
    }

    .booking-id {
      color: #FFD700;
      font-size: 0.9rem;
      font-weight: 600;
      background: rgba(255, 215, 0, 0.1);
      padding: 0.25rem 0.75rem;
      border-radius: 15px;
      margin-left: 1rem;
    }

    .booking-details {
      margin-bottom: 1.5rem;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
      color: #b0c4de;
    }

    .icon {
      font-size: 1rem;
      width: 20px;
    }

    .text {
      font-size: 0.95rem;
    }

    .booking-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 1.5rem;
    }

    .amount {
      font-size: 1.5rem;
      font-weight: 700;
      color: #FFD700;
    }

    .actions {
      display: flex;
      gap: 0.75rem;
    }

    .action-btn {
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      border: none;
    }

    .action-btn.secondary {
      background: transparent;
      color: #b0c4de;
      border: 1px solid #16213e;
    }

    .action-btn.secondary:hover {
      border-color: #FFD700;
      color: white;
    }

    .action-btn.primary {
      background: linear-gradient(45deg, #FFD700, #FFA500);
      color: #1a1a2e;
    }

    .action-btn.primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
    }

    .no-bookings {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .empty-state {
      text-align: center;
      color: #b0c4de;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .empty-state h3 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      color: white;
    }

    .empty-state p {
      font-size: 1.1rem;
      margin-bottom: 2rem;
      color: #8a8aad;
    }

    .cta-btn {
      background: linear-gradient(45deg, #FFD700, #FFA500);
      color: #1a1a2e;
      border: none;
      padding: 1rem 2rem;
      border-radius: 25px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(255, 215, 0, 0.4);
    }

    .preferences-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
    }

    .preference-card {
      background: #1e1e3f;
      border-radius: 20px;
      padding: 2rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .preference-card h3 {
      color: white;
      font-size: 1.3rem;
      margin-bottom: 1.5rem;
      font-weight: 600;
    }

    .preference-options {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: #b0c4de;
      cursor: pointer;
      font-size: 0.95rem;
    }

    .checkbox-label input[type="checkbox"] {
      display: none;
    }

    .checkmark {
      width: 20px;
      height: 20px;
      border: 2px solid #16213e;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .checkbox-label input[type="checkbox"]:checked + .checkmark {
      background: #FFD700;
      border-color: #FFD700;
    }

    .checkbox-label input[type="checkbox"]:checked + .checkmark::after {
      content: '✓';
      color: #1a1a2e;
      font-size: 0.8rem;
      font-weight: bold;
    }

    .theater-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .theater-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #16213e;
      border-radius: 10px;
      color: #b0c4de;
    }

    .theater-name {
      font-weight: 500;
    }

    .theater-distance {
      color: #8a8aad;
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .profile-header {
        flex-direction: column;
        gap: 2rem;
        text-align: center;
      }

      .user-info {
        flex-direction: column;
        text-align: center;
      }

      .user-stats {
        flex-wrap: wrap;
        justify-content: center;
      }

      .bookings-grid, .preferences-grid {
        grid-template-columns: 1fr;
      }

      .booking-footer {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
      }

      .actions {
        justify-content: center;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  bookings: Booking[] = [];

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit() {
    this.movieService.getBookings().subscribe(bookings => {
      this.bookings = bookings;
    });
  }

  getTotalAmount(): string {
    const total = this.bookings.reduce((sum, booking) => sum + booking.totalPrice, 0);
    return `$${total}`;
  }

  getFavoriteGenre(): string {
    // This would typically be calculated based on booking history
    return 'Action';
  }

  downloadTicket(booking: Booking) {
    alert(`Downloading ticket for ${booking.movieTitle}`);
  }

  viewDetails(booking: Booking) {
    alert(`Viewing details for booking #${booking.id}`);
  }

  exploreMovies() {
    this.router.navigate(['/movies']);
  }
}