import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  personAddOutline,
  peopleOutline,
  barChartOutline,
  personCircleOutline,
  menuOutline
} from 'ionicons/icons';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonButtons,
  IonMenuButton,
  IonFooter,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,

    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,

    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,

    IonButton,
    IonButtons,
    IonMenuButton,

    IonFooter,
    IonIcon
  ]
})
export class RegistroPage implements OnInit {

  constructor() {

    addIcons({
      homeOutline,
      personAddOutline,
      peopleOutline,
      barChartOutline,
      personCircleOutline,
      menuOutline
    });

  }

  ngOnInit(): void {
  }

  guardar(): void {

    console.log('Registro guardado');

    alert('Aprendiz registrado correctamente');

  }

  limpiar(): void {

    console.log('Formulario limpiado');

    alert('Formulario limpiado');

  }

}