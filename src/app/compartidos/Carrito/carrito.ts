import { Component, OnInit } from '@angular/core';
import { Productos } from '../../modes/productos';
import { Carrito } from '../../servicios/carrito';
import { identifierName } from '@angular/compiler';
@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class CarritoComponent implements OnInit {
  productosCarrito: Productos[]=[];
constructor(
  private carritoService: Carrito
){}
ngOnInit(){
  this.productosCarrito=
  this.carritoService.obtener();
}
aumentar(id:number){
  this.carritoService.aumentarCantidad(id);
}
disminuir(id:number){
  this.carritoService.disminuirLaCantidad(id);
}
eliminar(id:number){
  this.carritoService.eliminarProdu(id);
  this.productosCarrito=
  this.carritoService.obtener();
}
 
}
