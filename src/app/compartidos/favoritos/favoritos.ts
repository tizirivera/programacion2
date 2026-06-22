import { Component, OnInit } from '@angular/core';
import { Productos } from '../../modes/productos';
import { Favoritos } from '../../servicios/favoritos';
import { Carrito } from '../../servicios/carrito';

@Component({
  selector: 'app-favoritos',
  imports: [],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.css',
})
export class favoritosComponet implements OnInit{
  productosFavoritos:Productos[]=[];

  constructor(
    private favoritosService: Favoritos,
    private carritoService:Carrito
  ){}
  agregarCarrito(p:Productos){
    this.carritoService.agregarCarrito(p,p.id)
  }
  ngOnInit(){
    this.productosFavoritos=
    this.favoritosService.obtener();
  }

  eliminar(id:number){
  this.favoritosService.eliminarProdu(id);
  this.productosFavoritos=
  this.favoritosService.obtener();
}

}
