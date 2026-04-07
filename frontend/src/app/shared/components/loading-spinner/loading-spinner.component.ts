import { Component } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-wrapper">
      <div class="pokeball-spinner">
        <div class="pokeball-top"></div>
        <div class="pokeball-middle">
          <div class="pokeball-button"></div>
        </div>
        <div class="pokeball-bottom"></div>
      </div>
      <p>Loading Pokémon...</p>
    </div>
  `,
  styles: [`
    .spinner-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 0;
      gap: 20px;

      p {
        font-family: var(--font-display);
        font-size: 0.75rem;
        color: var(--color-pokedex-red);
        animation: pulse 1.5s ease-in-out infinite;
      }
    }

    .pokeball-spinner {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      overflow: hidden;
      border: 4px solid #333;
      position: relative;
      animation: spin 1s linear infinite;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }

    .pokeball-top {
      height: 50%;
      background: var(--color-pokedex-red);
    }

    .pokeball-bottom {
      height: 50%;
      background: white;
    }

    .pokeball-middle {
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 8px;
      background: #333;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .pokeball-button {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: white;
      border: 3px solid #333;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `]
})
export class LoadingSpinnerComponent {}
