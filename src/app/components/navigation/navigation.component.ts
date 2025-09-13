import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-logo" (click)="navigateTo('/')">
          <span class="logo-icon">🎬</span>
          <span class="logo-text">CineBook</span>
        </div>
        
        <div class="nav-menu" [class.active]="isMenuOpen">
          <a routerLink="/" class="nav-link" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
            Home
          </a>
          <a routerLink="/movies" class="nav-link" routerLinkActive="active">
            Movies
          </a>
          <a routerLink="/profile" class="nav-link" routerLinkActive="active">
            My Profile
          </a>
        </div>
        
        <div class="nav-actions">
          <button class="search-btn" (click)="toggleSearch()">
            <span>🔍</span>
          </button>
          <button class="menu-toggle" (click)="toggleMenu()">
            <span class="hamburger"></span>
            <span class="hamburger"></span>
            <span class="hamburger"></span>
          </button>
        </div>
      </div>
      
      <div class="search-overlay" [class.active]="isSearchOpen">
        <div class="search-container">
          <input 
            type="text" 
            placeholder="Search movies..." 
            class="search-input"
            #searchInput
            (keyup.enter)="performSearch(searchInput.value)"
          />
          <button class="search-close" (click)="toggleSearch()">×</button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: rgba(15, 15, 35, 0.95);
      backdrop-filter: blur(20px);
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      border-bottom: 1px solid rgba(255, 215, 0, 0.1);
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .nav-logo:hover {
      transform: translateY(-1px);
    }

    .logo-icon {
      font-size: 2rem;
      animation: rotate 20s linear infinite;
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .logo-text {
      font-size: 1.5rem;
      font-weight: 700;
      background: linear-gradient(45deg, #FFD700, #FFA500);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-menu {
      display: flex;
      gap: 2rem;
      align-items: center;
    }

    .nav-link {
      color: #b0c4de;
      text-decoration: none;
      font-weight: 500;
      font-size: 1rem;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      transition: all 0.3s ease;
      position: relative;
    }

    .nav-link:hover {
      color: white;
      background: rgba(255, 255, 255, 0.05);
    }

    .nav-link.active {
      color: #FFD700;
      background: rgba(255, 215, 0, 0.1);
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 2px;
      background: #FFD700;
      border-radius: 2px;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .search-btn {
      background: transparent;
      border: 2px solid #16213e;
      color: #b0c4de;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .search-btn:hover {
      border-color: #FFD700;
      color: #FFD700;
      transform: scale(1.1);
    }

    .menu-toggle {
      display: none;
      flex-direction: column;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 5px;
    }

    .hamburger {
      width: 25px;
      height: 3px;
      background: #b0c4de;
      margin: 2px 0;
      transition: all 0.3s ease;
      border-radius: 3px;
    }

    .search-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 15, 35, 0.98);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
    }

    .search-overlay.active {
      opacity: 1;
      visibility: visible;
    }

    .search-container {
      max-width: 600px;
      width: 90%;
      position: relative;
    }

    .search-input {
      width: 100%;
      padding: 1.5rem 2rem;
      font-size: 1.5rem;
      background: #1e1e3f;
      border: 2px solid #16213e;
      border-radius: 25px;
      color: white;
      outline: none;
      transition: all 0.3s ease;
    }

    .search-input:focus {
      border-color: #FFD700;
      box-shadow: 0 0 30px rgba(255, 215, 0, 0.2);
    }

    .search-input::placeholder {
      color: #b0c4de;
    }

    .search-close {
      position: absolute;
      top: 50%;
      right: 1.5rem;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: #b0c4de;
      font-size: 2rem;
      cursor: pointer;
      transition: color 0.3s ease;
    }

    .search-close:hover {
      color: #FFD700;
    }

    @media (max-width: 768px) {
      .nav-menu {
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        background: rgba(15, 15, 35, 0.98);
        backdrop-filter: blur(20px);
        flex-direction: column;
        padding: 2rem;
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        border-top: 1px solid rgba(255, 215, 0, 0.1);
      }

      .nav-menu.active {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
      }

      .nav-link {
        width: 100%;
        text-align: center;
        padding: 1rem;
        font-size: 1.2rem;
      }

      .menu-toggle {
        display: flex;
      }

      .search-container {
        width: 95%;
      }

      .search-input {
        font-size: 1.2rem;
        padding: 1.25rem 1.5rem;
      }
    }

    @media (max-width: 480px) {
      .nav-container {
        padding: 1rem;
      }

      .logo-text {
        font-size: 1.2rem;
      }

      .logo-icon {
        font-size: 1.5rem;
      }
    }
  `]
})
export class NavigationComponent {
  isMenuOpen = false;
  isSearchOpen = false;

  constructor(private router: Router) {}

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleSearch() {
    this.isSearchOpen = !this.isSearchOpen;
  }

  performSearch(query: string) {
    if (query.trim()) {
      this.router.navigate(['/movies'], { queryParams: { search: query } });
      this.toggleSearch();
    }
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
    this.isMenuOpen = false;
  }
}