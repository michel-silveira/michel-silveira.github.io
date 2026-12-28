import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Wallpaper } from './wallpaper/wallpaper';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { About } from './about/about';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';

@Component({
  imports: [RouterOutlet, Wallpaper, Navbar, Hero, About, Projects, Contact, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('michel-silveira');
}
