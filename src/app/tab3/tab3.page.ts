import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader,
  IonToolbar,
  IonTitle, 
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonInput,
  IonButton
} from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonInput,
    IonButton 
  ],
})
export class Tab3Page {

  nombreUsuario = '';
  correoElectronico ='';

  constructor() {
    const perfilGuardado = localStorage.getItem('perfilNovaShop');

    if (perfilGuardado) {
      const perfil = JSON.parse(perfilGuardado);

    this.nombreUsuario = perfil.nombre;
    this.correoElectronico =perfil.correo;

  }
}

guardarPerfil() {

  const perfil = {
    nombre: this.nombreUsuario.trim(),
    correo: this.correoElectronico.trim()
  };

  if (!perfil.nombre || !perfil.correo) {
    alert('Completá todos los campos.');
    return;
  }

  try {

    localStorage.setItem(
      'perfilNovaShop',
      JSON.stringify(perfil)
    );

    const datosGuardados = localStorage.getItem('perfilNovaShop');

    if (datosGuardados) {
      alert('Perfil guardado correctamente.');
    }

  } catch (error) {

    console.error('Error al guardar el perfil:', error);
    alert('No se pudieron guardar los datos.');

  }
}
}
