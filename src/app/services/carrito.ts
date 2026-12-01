import { Injectable } from "@angular/core";

@Injectable ({
    providedIn: 'root'
})
export class Carrito {
    productos: any[] = [];

    
constructor() {
const datosGuardados = localStorage.getItem('carritoNovaShop');

if (datosGuardados) {
    this.productos = JSON.parse(datosGuardados);
}
}


    agregarProductos(producto: any){
        const encontrado = this.productos.find(
            item => item.id === producto.id
        );

        if (encontrado){
            encontrado.cantidad++;
        } else{
            this.productos.push({
                ...producto,
                cantidad: 1
            })
        }
        this.guardarCarrito();
    }

    obtenerProductos(){
        return this.productos;
    }


eliminarProducto(id: number) {
this.productos = this.productos.filter(
    producto => producto.id !== id
);

this.guardarCarrito();
}


calcularTotal() {
    return this.productos.reduce(
    (total, producto) =>
        total + producto.price * producto.cantidad,
0
    );
}


disminuirCantidad(id: number) {
const producto = this.productos.find(
    item => item.id === id
);

if (producto) {
    if (producto.cantidad > 1) {
        producto.cantidad--;
    this.guardarCarrito();
    } else {
this.eliminarProducto(id);
    }
}
}


guardarCarrito() {
localStorage.setItem(
    'carritoNovaShop',
    JSON.stringify(this.productos)
);
}

}
