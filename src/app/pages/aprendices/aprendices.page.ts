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
  addOutline
} from 'ionicons/icons';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonButtons,
  IonMenuButton,
  IonFooter,
  IonIcon,
  IonCard,
  IonCardContent,
  IonSearchbar,
  IonFab,
  IonFabButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-aprendices',
  templateUrl: './aprendices.page.html',
  styleUrls: ['./aprendices.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,

    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,

    IonButton,
    IonButtons,
    IonMenuButton,

    IonFooter,
    IonIcon,

    IonCard,
    IonCardContent,

    IonSearchbar,
    IonFab,
    IonFabButton
  ]
})
export class AprendicesPage implements OnInit {

  buscador: string = '';

  aprendices = [

    {
      iniciales: 'JP',
      nombre: 'Juan Pérez',
      correo: 'juan.perez@correo.com',
      estado: 'Activo',
      color: 'azul'
    },

    {
      iniciales: 'MG',
      nombre: 'María Gómez',
      correo: 'maria.gomez@correo.com',
      estado: 'Activo',
      color: 'verde'
    },

    {
      iniciales: 'CR',
      nombre: 'Carlos Rodríguez',
      correo: 'carlos.rodriguez@correo.com',
      estado: 'Inactivo',
      color: 'morado'
    },

    {
      iniciales: 'LS',
      nombre: 'Laura Sánchez',
      correo: 'laura.sanchez@correo.com',
      estado: 'Activo',
      color: 'azul'
    },

    {
      iniciales: 'DV',
      nombre: 'Daniel Vargas',
      correo: 'daniel.vargas@correo.com',
      estado: 'Activo',
      color: 'verde'
    }

  ];

  constructor() {

    addIcons({
      homeOutline,
      personAddOutline,
      peopleOutline,
      barChartOutline,
      personCircleOutline,
      addOutline
    });

  }

  ngOnInit(): void {

  }

}