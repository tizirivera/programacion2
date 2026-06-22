import { Injectable } from "@angular/core";
import { Producto } from "../paginas/producto/producto";
import { Productos } from "../modes/productos";

@Injectable({
  providedIn: "root",
})
export class Favoritos {
  favoritosProductos: Productos [] = [];

   agregarFavoritos(l: Productos, id: number){
   const buscar=this.favoritosProductos.find(x=>x.id===id)

if(!buscar) {
this.favoritosProductos.push(l);
}else{
this.favoritosProductos=this.favoritosProductos.filter(p=>p.id !== id)
alert("El producto ya esta agregado.")
}
}

obtener(){
  return this.favoritosProductos;
}

eliminarProdu(id:number){
  this.favoritosProductos=this.favoritosProductos.filter(x=>x.id!==id)
}
}
