import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonThumbnail, 
  IonLabel,
  IonButton
} from '@ionic/angular';

import { Carrito } from '../services/carrito';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonButton
  ],
})
export class Tab2Page {

  productosCarrito: any[] = [];
  total = 0;

  constructor(
    private carritoService: Carrito,
    private cd: ChangeDetectorRef
  ) {}

  ionViewWillEnter() {
    this.cargarCarrito();
  }

  cargarCarrito() {
    this.productosCarrito = this.carritoService.obtenerProductos();
    this.total = this.carritoService.calcularTotal();
    this.cd.markForCheck();
  }

  aumentarCantidad(producto: any) {
    this.carritoService.agregarProductos(producto);
    this.cargarCarrito();
  }

  disminuirCantidad(producto: any) {
    this.carritoService.disminuirCantidad(producto.id);
    this.cargarCarrito();
  }

  eliminarProducto(producto: any) {
    this.carritoService.eliminarProducto(producto.id);
    this.cargarCarrito();
  }
}
