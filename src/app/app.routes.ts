import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Producto } from './paginas/producto/producto';

import { Registro } from './auth/registro/registro';
import { Ofertas } from './paginas/ofertas/ofertas';
import { Contacto } from './paginas/contacto/contacto';
import { favoritosComponet } from './compartidos/favoritos/favoritos';
import { InicioS } from './auth/inicio-s/inicio-s';
import { CarritoComponent } from './compartidos/Carrito/carrito';

export const routes: Routes = [
    {path:'',redirectTo:'inicio',pathMatch:'full'},
    {path:'inicio', component: Inicio},

    {path:'producto', component: Producto},

    {path:'carrito', component:CarritoComponent },

    {path:'registro', component: Registro},

    {path:'ofertas', component: Ofertas},

    {path:'contacto', component: Contacto},

    {path:'favoritos', component: favoritosComponet},

    {path:'inicioS', component: InicioS},


    
    {path:'**', redirectTo:'inicio'},
];
