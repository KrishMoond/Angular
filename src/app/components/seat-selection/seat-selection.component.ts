import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie, Seat } from '../../models/movie.model';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="seat-selection-container" *ngIf="movie">
      <div class="header">
        <div class="movie-info">
          <h2>{{ movie.title }}</h2>
          <p>{{ showtime }} | {{ selectedSeats.length }} seat(s) selected</p>
        </div>
        <div class="total-price">
          Total: <span>\${{ getTotalPrice() }}</span>
        </div>
      </div>

      <div class="theater-layout">
        <div class="screen">
          <div class="screen-label">SCREEN</div>
        </div>

        <div class="seats-grid">
          <div class="seat-row" *ngFor="let row of getRows()">
            <div class="row-label">{{ row }}</div>
            <div class="seats">
              <div 
                class="seat"
                *ngFor="let seat of getSeatsByRow(row)"
                [class.occupied]="seat.isOccupied"
                [class.selected]="seat.isSelected"
                [class.premium]="seat.type === 'premium'"
                (click)="toggleSeat(seat)"
              >
                {{ seat.number }}
              </div>
            </div>
            <div class="row-label">{{ row }}</div>
          </div>
        </div>

        <div class="legend">
          <div class="legend-item">
            <div class="seat available"></div>
            <span>Available (\${{ movie.price }})</span>
          </div>
          <div class="legend-item">
            <div class="seat premium"></div>
            <span>Premium (\${{ movie.price + 5 }})</span>
          </div>
          <div class="legend-item">
            <div class="seat selected"></div>
            <span>Selected</span>
          </div>
          <div class="legend-item">
            <div class="seat occupied"></div>
            <span>Occupied</span>
          </div>
        </div>

        <div class="booking-actions">
          <button class="back-btn" (click)="goBack()">Back</button>
          <button 
            class="proceed-btn" 
            [disabled]="selectedSeats.length === 0"
            (click)="proceedToConfirmation()"
          >
            Proceed to Payment ({{ selectedSeats.length }} seats)
          </button>
        </div>
      </div>
    </div>

    <div class="loading" *ngIf="!movie">
      <div class="spinner"></div>
      <p>Loading theater layout...</p>
    </div>
  `,
  styles: [`
    .seat-selection-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%);
      padding: 2rem;
    }

    .header {
      max-width: 1200px;
      margin: 0 auto 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #1e1e3f;
      padding: 1.5rem 2rem;
      border-radius: 20px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .movie-info h2 {
      color: white;
      font-size: 1.8rem;
      margin: 0 0 0.5rem 0;
    }

    .movie-info p {
      color: #b0c4de;
      margin: 0;
      font-size: 1rem;
    }

    .total-price {
      font-size: 1.5rem;
      color: white;
      font-weight: 600;
    }

    .total-price span {
      color: #FFD700;
      font-size: 2rem;
    }

    .theater-layout {
      max-width: 800px;
      margin: 0 auto;
    }

    .screen {
      background: linear-gradient(to bottom, #FFD700, #FFA500);
      height: 10px;
      border-radius: 50px 50px 0 0;
      margin-bottom: 3rem;
      position: relative;
      box-shadow: 0 5px 20px rgba(255, 215, 0, 0.3);
    }

    .screen-label {
      position: absolute;
      top: -30px;
      left: 50%;
      transform: translateX(-50%);
      color: #FFD700;
      font-weight: 600;
      font-size: 0.9rem;
      letter-spacing: 2px;
    }

    .seats-grid {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 3rem;
    }

    .seat-row {
      display: flex;
      align-items: center;
      gap: 1rem;
      justify-content: center;
    }

    .row-label {
      color: #b0c4de;
      font-weight: 600;
      font-size: 1rem;
      width: 20px;
      text-align: center;
    }

    .seats {
      display: flex;
      gap: 0.5rem;
    }

    .seat {
      width: 35px;
      height: 35px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 2px solid transparent;
    }

    .seat.available {
      background: #16213e;
      color: #b0c4de;
      border-color: #16213e;
    }

    .seat.available:hover {
      background: rgba(255, 215, 0, 0.2);
      border-color: #FFD700;
      color: white;
      transform: scale(1.1);
    }

    .seat.premium {
      background: #4a5568;
      color: #FFD700;
      border-color: #4a5568;
    }

    .seat.premium:hover {
      background: rgba(255, 215, 0, 0.3);
      border-color: #FFD700;
      transform: scale(1.1);
    }

    .seat.selected {
      background: #FFD700;
      color: #1a1a2e;
      border-color: #FFA500;
      transform: scale(1.1);
      box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
    }

    .seat.occupied {
      background: #e53e3e;
      color: white;
      cursor: not-allowed;
      border-color: #c53030;
    }

    .legend {
      display: flex;
      justify-content: center;
      gap: 2rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #b0c4de;
      font-size: 0.9rem;
    }

    .legend .seat {
      width: 20px;
      height: 20px;
      cursor: default;
    }

    .legend .seat:hover {
      transform: none;
    }

    .booking-actions {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }

    .back-btn {
      background: transparent;
      color: #b0c4de;
      border: 2px solid #16213e;
      padding: 1rem 2rem;
      border-radius: 25px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .back-btn:hover {
      border-color: #FFD700;
      color: white;
    }

    .proceed-btn {
      background: linear-gradient(45deg, #FFD700, #FFA500);
      color: #1a1a2e;
      border: none;
      padding: 1rem 2rem;
      border-radius: 25px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      flex: 1;
      max-width: 400px;
    }

    .proceed-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
    }

    .proceed-btn:disabled {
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
      .seat-selection-container {
        padding: 1rem;
      }

      .header {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      .legend {
        flex-direction: column;
        align-items: center;
      }

      .booking-actions {
        flex-direction: column;
      }

      .proceed-btn {
        max-width: none;
      }

      .seat {
        width: 30px;
        height: 30px;
        font-size: 0.7rem;
      }

      .seats {
        gap: 0.3rem;
      }
    }
  `]
})
export class SeatSelectionComponent implements OnInit {
  movie: Movie | undefined;
  showtime: string = '';
  seats: Seat[] = [];
  selectedSeats: Seat[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    const movieId = Number(this.route.snapshot.paramMap.get('id'));
    this.showtime = this.route.snapshot.queryParamMap.get('showtime') || '';
    this.movie = this.movieService.getMovie(movieId);
    this.seats = this.movieService.generateSeats();
  }

  getRows(): string[] {
    return ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  }

  getSeatsByRow(row: string): Seat[] {
    return this.seats.filter(seat => seat.row === row);
  }

  toggleSeat(seat: Seat) {
    if (seat.isOccupied) return;

    seat.isSelected = !seat.isSelected;
    
    if (seat.isSelected) {
      this.selectedSeats.push(seat);
    } else {
      this.selectedSeats = this.selectedSeats.filter(s => s.id !== seat.id);
    }
  }

  getTotalPrice(): number {
    if (!this.movie) return 0;
    
    return this.selectedSeats.reduce((total, seat) => {
      const seatPrice = seat.type === 'premium' ? this.movie!.price + 5 : this.movie!.price;
      return total + seatPrice;
    }, 0);
  }

  goBack() {
    if (this.movie) {
      this.router.navigate(['/movie', this.movie.id]);
    }
  }

  proceedToConfirmation() {
    if (this.movie && this.selectedSeats.length > 0) {
      const booking = {
        movieId: this.movie.id,
        movieTitle: this.movie.title,
        showtime: this.showtime,
        seats: this.selectedSeats.map(s => s.id),
        totalPrice: this.getTotalPrice()
      };

      this.router.navigate(['/confirmation'], {
        state: { booking }
      });
    }
  }
}