import { Ofertas } from "../paginas/ofertas/ofertas";

export interface Productos{
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    stock:number;
    imagen:string;
    categoria:string;
    disponibilidad:boolean;
    Ofertas:boolean;
    cantidad:number;
}