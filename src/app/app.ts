import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from "./compartidos/menu/menu";
import { PiePagina } from "./compartidos/pie-pagina/pie-pagina";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, PiePagina],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto1');
}
