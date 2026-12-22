import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Wallpaper } from './wallpaper/wallpaper';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { Projects } from './projects/projects';
import { Footer } from './footer/footer';

@Component({
  imports: [RouterOutlet, Wallpaper, Navbar, Hero, Projects, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('michel-silveira');
}
