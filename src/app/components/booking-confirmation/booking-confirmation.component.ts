import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Booking } from '../../models/movie.model';

@Component({
  selector: 'app-booking-confirmation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="confirmation-container" *ngIf="booking">
      <div class="confirmation-card">
        <div class="success-icon">
          <div class="checkmark">✓</div>
        </div>
        
        <h1 class="confirmation-title">Booking Confirmed!</h1>
        <p class="confirmation-subtitle">Your tickets have been successfully booked</p>
        
        <div class="booking-details">
          <div class="movie-poster">
            <img [src]="getMoviePoster()" [alt]="booking.movieTitle" />
          </div>
          
          <div class="booking-info">
            <h2 class="movie-title">{{ booking.movieTitle }}</h2>
            
            <div class="detail-row">
              <span class="label">Booking ID:</span>
              <span class="value">{{ booking.id }}</span>
            </div>
            
            <div class="detail-row">
              <span class="label">Show Time:</span>
              <span class="value">{{ booking.showtime }}</span>
            </div>
            
            <div class="detail-row">
              <span class="label">Theater:</span>
              <span class="value">{{ booking.theater }}</span>
            </div>
            
            <div class="detail-row">
              <span class="label">Seats:</span>
              <span class="value">{{ booking.seats.join(', ') }}</span>
            </div>
            
            <div class="detail-row">
              <span class="label">Date:</span>
              <span class="value">{{ booking.bookingDate | date:'MMM dd, yyyy' }}</span>
            </div>
            
            <div class="total-row">
              <span class="label">Total Amount:</span>
              <span class="total-price">\${{ booking.totalPrice }}</span>
            </div>
          </div>
        </div>
        
        <div class="qr-code">
          <div class="qr-placeholder">
            <div class="qr-pattern"></div>
            <p>Show this QR code at the theater</p>
          </div>
        </div>
        
        <div class="action-buttons">
          <button class="secondary-btn" (click)="downloadTicket()">
            Download Ticket
          </button>
          <button class="primary-btn" (click)="goHome()">
            Back to Home
          </button>
        </div>
        
        <div class="important-info">
          <h3>Important Information</h3>
          <ul>
            <li>Please arrive 15 minutes before showtime</li>
            <li>Present this confirmation or the QR code at the theater</li>
            <li>Cancellation allowed up to 2 hours before showtime</li>
            <li>Outside food and beverages are not permitted</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="loading" *ngIf="!booking">
      <div class="spinner"></div>
      <p>Processing your booking...</p>
    </div>
  `,
  styles: [`
    .confirmation-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%);
      padding: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .confirmation-card {
      background: #1e1e3f;
      border-radius: 30px;
      padding: 3rem;
      max-width: 800px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
      text-align: center;
      position: relative;
      overflow: hidden;
    }

    .confirmation-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: linear-gradient(45deg, #FFD700, #FFA500);
    }

    .success-icon {
      margin-bottom: 2rem;
    }

    .checkmark {
      width: 80px;
      height: 80px;
      background: linear-gradient(45deg, #4CAF50, #45a049);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      font-size: 3rem;
      color: white;
      font-weight: bold;
      animation: bounceIn 0.8s ease;
    }

    @keyframes bounceIn {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.2);
        opacity: 1;
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }

    .confirmation-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: white;
      margin-bottom: 0.5rem;
    }

    .confirmation-subtitle {
      color: #b0c4de;
      font-size: 1.2rem;
      margin-bottom: 3rem;
    }

    .booking-details {
      display: flex;
      gap: 2rem;
      margin-bottom: 3rem;
      text-align: left;
      background: #16213e;
      padding: 2rem;
      border-radius: 20px;
    }

    .movie-poster {
      flex-shrink: 0;
    }

    .movie-poster img {
      width: 150px;
      height: 225px;
      object-fit: cover;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .booking-info {
      flex: 1;
    }

    .movie-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: #FFD700;
      margin-bottom: 1.5rem;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .label {
      color: #b0c4de;
      font-weight: 500;
    }

    .value {
      color: white;
      font-weight: 600;
    }

    .total-row {
      display: flex;
      justify-content: space-between;
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 2px solid #FFD700;
    }

    .total-row .label {
      font-size: 1.2rem;
      color: white;
    }

    .total-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: #FFD700;
    }

    .qr-code {
      margin-bottom: 3rem;
    }

    .qr-placeholder {
      background: white;
      width: 150px;
      height: 150px;
      border-radius: 15px;
      margin: 0 auto 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    .qr-pattern {
      width: 120px;
      height: 120px;
      background: 
        linear-gradient(90deg, #1a1a2e 50%, transparent 50%),
        linear-gradient(#1a1a2e 50%, transparent 50%);
      background-size: 10px 10px;
      opacity: 0.8;
    }

    .qr-code p {
      color: #b0c4de;
      font-size: 0.9rem;
      margin: 0;
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
      margin-bottom: 3rem;
      justify-content: center;
    }

    .secondary-btn {
      background: transparent;
      color: #b0c4de;
      border: 2px solid #16213e;
      padding: 1rem 2rem;
      border-radius: 25px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .secondary-btn:hover {
      border-color: #FFD700;
      color: white;
    }

    .primary-btn {
      background: linear-gradient(45deg, #FFD700, #FFA500);
      color: #1a1a2e;
      border: none;
      padding: 1rem 2rem;
      border-radius: 25px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .primary-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
    }

    .important-info {
      background: rgba(255, 215, 0, 0.1);
      border: 1px solid rgba(255, 215, 0, 0.3);
      border-radius: 15px;
      padding: 1.5rem;
      text-align: left;
    }

    .important-info h3 {
      color: #FFD700;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }

    .important-info ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .important-info li {
      color: #e0e0e0;
      margin-bottom: 0.5rem;
      padding-left: 1.5rem;
      position: relative;
      font-size: 0.9rem;
    }

    .important-info li::before {
      content: '•';
      color: #FFD700;
      position: absolute;
      left: 0;
      font-weight: bold;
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
      .confirmation-container {
        padding: 1rem;
      }

      .confirmation-card {
        padding: 2rem 1.5rem;
      }

      .confirmation-title {
        font-size: 2rem;
      }

      .booking-details {
        flex-direction: column;
        text-align: center;
      }

      .movie-poster {
        align-self: center;
      }

      .action-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class BookingConfirmationComponent implements OnInit {
  booking: Booking | null = null;

  constructor(
    private router: Router,
    private movieService: MovieService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['booking']) {
      const bookingData = navigation.extras.state['booking'];
      this.booking = {
        id: this.generateBookingId(),
        movieId: bookingData.movieId,
        movieTitle: bookingData.movieTitle,
        showtime: bookingData.showtime,
        seats: bookingData.seats,
        totalPrice: bookingData.totalPrice,
        bookingDate: new Date().toISOString(),
        theater: 'Cinema Hall 1'
      };
    }
  }

  ngOnInit() {
    if (this.booking) {
      this.movieService.addBooking(this.booking);
    } else {
      // If no booking data, redirect to home
      this.router.navigate(['/']);
    }
  }

  getMoviePoster(): string {
    if (this.booking) {
      const movie = this.movieService.getMovie(this.booking.movieId);
      return movie?.poster || '';
    }
    return '';
  }

  generateBookingId(): string {
    return 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  downloadTicket() {
    // In a real app, this would generate a PDF ticket
    alert('Ticket download functionality would be implemented here');
  }

  goHome() {
    this.router.navigate(['/']);
  }
}