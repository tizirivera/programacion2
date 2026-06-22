import { Component } from '@angular/core';
import { Productos } from '../../modes/productos';

@Component({
  selector: 'app-ofertas',
  imports: [],
  templateUrl: './ofertas.html',
  styleUrl: './ofertas.css',
})
export class Ofertas {
  oferta:Productos[]=[
    {id: 1,
      nombre: "caperucita",
      descripcion:"la roja",
      precio:2000,
      stock:50,
      imagen:"/assets/caperucita.jpg",
      categoria:"objeto no identificado",
      disponibilidad:true,
      Ofertas:true,
      cantidad:1
    },
    {id: 2,
      nombre: "pepe",
      descripcion:"el grillo",
      precio:20000,
      stock:100,
      imagen:"/assets/pepe.jpg",
      categoria:"animal furioso",
      disponibilidad:true,
      Ofertas:false,
      cantidad:1
    },
    {id: 3,
      nombre: "manuelita",
      descripcion:"la que vivia en pehuajo",
      precio:20000,
      stock:100,
      imagen:"/assets/manuelita.jpg",
      categoria:"animal furioso",
      disponibilidad:true,
      Ofertas:true,
      cantidad:1
    },
    {id: 4,
      nombre: "reyna",
      descripcion:"batata",
      precio:20000,
      stock:100,
      imagen:"/assets/reinabatata.jpg",
      categoria:"animal furioso",
      disponibilidad:true,
      Ofertas:false,
      cantidad:1
    },
    {id: 5,
      nombre: "el mono",
      descripcion:"monoliso",
      precio:20000,
      stock:100,
      imagen:"/assets/monoliso.jpg",
      categoria:"animal furioso",
      disponibilidad:true,
      Ofertas:true,
      cantidad:1
    },
    {id: 6,
      nombre: "la vaca",
      descripcion:"lola",
      precio:20000,
      stock:100,
      imagen:"/assets/vacalola.jpg",
      categoria:"animal furioso",
      disponibilidad:true,
      Ofertas:false,
      cantidad:1
    },
  
    ]
}
