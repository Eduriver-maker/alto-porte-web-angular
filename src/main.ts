import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideRouter,
  withHashLocation,
  withInMemoryScrolling,
} from '@angular/router';
import { App } from './app/app';

bootstrapApplication(App, {
  providers: [
    provideRouter(
      [
        {
          path: '',
          loadComponent: () => import('./app/home').then((page) => page.Home),
        },
        {
          path: 'propiedades',
          loadComponent: () =>
            import('./app/listing').then((page) => page.Listing),
        },
        {
          path: 'propiedad/:id',
          loadComponent: () =>
            import('./app/detail').then((page) => page.Detail),
        },
        { path: '**', redirectTo: '' },
      ],
      withHashLocation(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
    ),
  ],
}).catch((error: unknown) => console.error(error));
