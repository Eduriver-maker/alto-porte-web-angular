import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer, Header } from './layout';

@Component({
  selector: 'ap-root',
  imports: [Header, Footer, RouterOutlet],
  template: `
    <div class="min-h-screen">
      <ap-header />
      <main id="contenido"><router-outlet /></main>
      <ap-footer />
    </div>
  `,
})
export class App {}
