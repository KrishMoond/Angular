export interface Movie {
  id: number;
  title: string;
  genre: string[];
  duration: number;
  rating: string;
  releaseDate: string;
  poster: string;
  backdrop: string;
  description: string;
  cast: string[];
  director: string;
  trailer?: string;
  showtimes: string[];
  price: number;
  featured?: boolean;
}

export interface Booking {
  id: string;
  movieId: number;
  movieTitle: string;
  showtime: string;
  seats: string[];
  totalPrice: number;
  bookingDate: string;
  theater: string;
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  isOccupied: boolean;
  isSelected: boolean;
  type: 'regular' | 'premium';
}