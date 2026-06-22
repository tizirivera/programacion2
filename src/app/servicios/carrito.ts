import { Injectable, signal } from "@angular/core";
import { Productos } from '../modes/productos';
import { Producto } from "../paginas/producto/producto";

@Injectable({
  providedIn: 'root',
})
export class Carrito {
 
  carritoProductos:Productos[] = [];
 
  agregarCarrito(l: Productos, id: number){
   const buscar=this.carritoProductos.find(x=>x.id===id)
if(!buscar) {
this.carritoProductos.push(l);
}else{
  alert("El producto ya esta agregado.")
}

}
obtener(){
  return this.carritoProductos;
}
aumentarCantidad(id:number){
  const produ = this.carritoProductos.find(x=>x.id===id)
  if (produ) {
    produ.cantidad++;
  }
}
disminuirLaCantidad(id:number){
  const produc=this.carritoProductos.find(x=>x.id===id)
  if (produc && produc.cantidad > 1) {
    produc.cantidad--;
  }
}
eliminarProdu(id:number){
  this.carritoProductos=this.carritoProductos.filter(x=>x.id!==id)
}
}
