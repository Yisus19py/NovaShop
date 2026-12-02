
# NovaShop

Aplicación móvil de comercio electrónico desarrollada con Ionic y Angular como proyecto académico de Programación VI.

## Descripción

NovaShop permite consultar productos de una tienda, buscar artículos, filtrarlos por categoría y administrar un carrito de compras. También cuenta con una sección de perfil para guardar los datos personales del usuario.

## Tecnologías utilizadas

- Ionic Framework
- Angular
- TypeScript
- HTML y SCSS
- Capacitor
- Android Studio
- LocalStorage
- API de productos DummyJSON

## Fuente de datos

Para obtener los productos se utiliza la API pública DummyJSON.

Endpoint utilizado:

https://dummyjson.com/products

La información obtenida incluye nombres, precios, categorías e imágenes de los productos.

## Funcionalidades

### 1. Productos
- Visualización de productos obtenidos mediante una API.
- Búsqueda por nombre.
- Filtrado por categoría.
- Visualización de imágenes y precios.
- Agregar productos al carrito.

### 2. Carrito
- Visualización de productos agregados.
- Aumento y disminución de cantidades.
- Eliminación de productos.
- Cálculo de subtotales y total.
- Persistencia de los datos mediante LocalStorage.

### 3. Perfil
- Registro del nombre del usuario.
- Registro del correo electrónico.
- Guardado y recuperación de datos mediante LocalStorage.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Yisus19py/NovaShop.git
```

Ingresar a la carpeta:

```bash
cd NovaShop
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
ionic serve
```

## Android

El proyecto utiliza Capacitor para su integración con Android.

Sincronizar los archivos:

```bash
npx cap sync android
```

Abrir el proyecto en Android Studio:

```bash
npx cap open android
```

## Estructura del proyecto

```text
src/
 └── app/
     ├── services/
     ├── tab1/
     ├── tab2/
     ├── tab3/
     └── tabs/
android/
```

## Integrante

**Jesús Medina**

Asignatura: Programación VI.

Proyecto académico desarrollado con Ionic y Angular.

## Capturas de pantalla

A continuación se presentan evidencias del funcionamiento de NovaShop en un dispositivo Android.

### Productos y categorías

![Captura 1](docs/capturas/captura-01.webp)

![Captura 2](docs/capturas/captura-02.webp)

![Captura 3](docs/capturas/captura-03.webp)

![Captura 4](docs/capturas/captura-04.webp)

### Carrito de compras

![Captura 5](docs/capturas/captura-05.webp)

![Captura 6](docs/capturas/captura-06.webp)

![Captura 7](docs/capturas/captura-07.webp)

![Captura 8](docs/capturas/captura-08.webp)

![Captura 9](docs/capturas/captura-09.webp)

### Perfil y validaciones

![Captura 10](docs/capturas/captura-10.webp)

![Captura 11](docs/capturas/captura-11.webp)

![Captura 12](docs/capturas/captura-12.webp)

![Captura 13](docs/capturas/captura-13.webp)