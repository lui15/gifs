import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./gifs/pages/dashboard-page/dashboard-page.component').then(
        (m) => m.default
      ), // <-- si tu dashboard exporta default
    children: [
      // cuando entras a /dashboard, manda a trending
      { path: '', pathMatch: 'full', redirectTo: 'trending' },

      {
        path: 'trending',
        loadComponent: () =>
          import('./gifs/pages/trending-page/trending-page.component').then(
            (m) => m.default
          ), // o .then(m => m.TrendingPageComponent) si no es default
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./gifs/pages/search-page/search-page.component').then(
            (m) => m.default
          ),
      },
      {
        path: 'history/:query',
        loadComponent: () =>
          import('./gifs/pages/gif-history/gif-history.component').then(
            (m) => m.default
          ),
      },

      // ⚠️ NO pongas '**' aquí. Déjalo solo a nivel raíz.
    ],
  },

  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' },
];
