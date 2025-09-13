import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Movie, Booking, Seat } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private moviesSubject = new BehaviorSubject<Movie[]>([]);
  public movies$ = this.moviesSubject.asObservable();

  private bookingsSubject = new BehaviorSubject<Booking[]>([]);
  public bookings$ = this.bookingsSubject.asObservable();

  private sampleMovies: Movie[] = [
    {
      id: 1,
      title: "The Dark Knight Rises",
      genre: ["Action", "Drama", "Thriller"],
      duration: 165,
      rating: "PG-13",
      releaseDate: "2024-01-15",
      poster: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400",
      backdrop: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Eight years after the Joker's reign of anarchy, Batman is forced from his exile to save Gotham City from the brutal guerrilla terrorist Bane.",
      cast: ["Christian Bale", "Tom Hardy", "Anne Hathaway", "Gary Oldman"],
      director: "Christopher Nolan",
      showtimes: ["10:00", "13:30", "17:00", "20:30"],
      price: 12,
      featured: true
    },
    {
      id: 2,
      title: "Inception",
      genre: ["Sci-Fi", "Action", "Thriller"],
      duration: 148,
      rating: "PG-13",
      releaseDate: "2024-02-10",
      poster: "https://images.pexels.com/photos/7991456/pexels-photo-7991456.jpeg?auto=compress&cs=tinysrgb&w=400",
      backdrop: "https://images.pexels.com/photos/7991456/pexels-photo-7991456.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a CEO's mind.",
      cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy"],
      director: "Christopher Nolan",
      showtimes: ["11:00", "14:30", "18:00", "21:30"],
      price: 14,
      featured: true
    },
    {
      id: 3,
      title: "Interstellar",
      genre: ["Sci-Fi", "Drama", "Adventure"],
      duration: 169,
      rating: "PG-13",
      releaseDate: "2024-03-05",
      poster: "https://images.pexels.com/photos/8985016/pexels-photo-8985016.jpeg?auto=compress&cs=tinysrgb&w=400",
      backdrop: "https://images.pexels.com/photos/8985016/pexels-photo-8985016.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
      director: "Christopher Nolan",
      showtimes: ["09:30", "13:00", "16:30", "20:00"],
      price: 15,
      featured: false
    },
    {
      id: 4,
      title: "The Matrix",
      genre: ["Action", "Sci-Fi"],
      duration: 136,
      rating: "R",
      releaseDate: "2024-01-20",
      poster: "https://images.pexels.com/photos/8985020/pexels-photo-8985020.jpeg?auto=compress&cs=tinysrgb&w=400",
      backdrop: "https://images.pexels.com/photos/8985020/pexels-photo-8985020.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "A computer programmer is led to fight an underground war against powerful computers who have constructed his entire reality with a system called the Matrix.",
      cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
      director: "The Wachowskis",
      showtimes: ["12:00", "15:30", "19:00", "22:30"],
      price: 13,
      featured: false
    },
    {
      id: 5,
      title: "Pulp Fiction",
      genre: ["Crime", "Drama"],
      duration: 154,
      rating: "R",
      releaseDate: "2024-02-25",
      poster: "https://images.pexels.com/photos/8985018/pexels-photo-8985018.jpeg?auto=compress&cs=tinysrgb&w=400",
      backdrop: "https://images.pexels.com/photos/8985018/pexels-photo-8985018.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
      cast: ["John Travolta", "Samuel L. Jackson", "Uma Thurman"],
      director: "Quentin Tarantino",
      showtimes: ["10:30", "14:00", "17:30", "21:00"],
      price: 11,
      featured: true
    },
    {
      id: 6,
      title: "Avatar",
      genre: ["Action", "Adventure", "Fantasy"],
      duration: 162,
      rating: "PG-13",
      releaseDate: "2024-03-15",
      poster: "https://images.pexels.com/photos/7991651/pexels-photo-7991651.jpeg?auto=compress&cs=tinysrgb&w=400",
      backdrop: "https://images.pexels.com/photos/7991651/pexels-photo-7991651.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
      cast: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver"],
      director: "James Cameron",
      showtimes: ["09:00", "12:30", "16:00", "19:30"],
      price: 16,
      featured: false
    }
  ];

  constructor() {
    this.moviesSubject.next(this.sampleMovies);
  }

  getMovies(): Observable<Movie[]> {
    return this.movies$;
  }

  getMovie(id: number): Movie | undefined {
    return this.sampleMovies.find(movie => movie.id === id);
  }

  getFeaturedMovies(): Movie[] {
    return this.sampleMovies.filter(movie => movie.featured);
  }

  searchMovies(query: string): Movie[] {
    return this.sampleMovies.filter(movie => 
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
    );
  }

  addBooking(booking: Booking): void {
    const currentBookings = this.bookingsSubject.value;
    this.bookingsSubject.next([...currentBookings, booking]);
  }

  getBookings(): Observable<Booking[]> {
    return this.bookings$;
  }

  generateSeats(): Seat[] {
    const seats: Seat[] = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    
    rows.forEach(row => {
      for (let i = 1; i <= 10; i++) {
        seats.push({
          id: `${row}${i}`,
          row,
          number: i,
          isOccupied: Math.random() < 0.3,
          isSelected: false,
          type: ['A', 'B'].includes(row) ? 'premium' : 'regular'
        });
      }
    });
    
    return seats;
  }
}