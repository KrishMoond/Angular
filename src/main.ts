import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { NavigationComponent } from './app/components/navigation/navigation.component';
import { HomeComponent } from './app/components/home/home.component';
import { MoviesComponent } from './app/components/movies/movies.component';
import { MovieDetailComponent } from './app/components/movie-detail/movie-detail.component';
import { SeatSelectionComponent } from './app/components/seat-selection/seat-selection.component';
import { BookingConfirmationComponent } from './app/components/booking-confirmation/booking-confirmation.component';
import { ProfileComponent } from './app/components/profile/profile.component';

const routes = [
  { path: '', component: HomeComponent },
  { path: 'movies', component: MoviesComponent },
  { path: 'movie/:id', component: MovieDetailComponent },
  { path: 'seats/:id', component: SeatSelectionComponent },
  { path: 'confirmation', component: BookingConfirmationComponent },
  { path: 'profile', component: ProfileComponent },
  { path: '**', redirectTo: '' }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavigationComponent],
  template: `
    <app-navigation></app-navigation>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .main-content {
      margin-top: 70px;
      min-height: calc(100vh - 70px);
    }
  `]
})
export class App {
  name = 'CineBook';
}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes)
  ]
});