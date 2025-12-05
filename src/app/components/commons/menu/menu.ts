import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {

  menuAbierto = false;
  modoOscuro = false;



    thismenuAbierto: boolean = false;
    toggleMenu() {
    this.menuAbierto = !this.menuAbierto;
  }
  cerrarMenu() {
    this.menuAbierto = false;
  }



  toggleDarkMode() {
    this.modoOscuro = !this.modoOscuro;
  }

}
