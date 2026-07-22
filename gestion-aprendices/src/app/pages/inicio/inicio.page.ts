import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { addIcons } from 'ionicons';

import {
  informationCircleOutline,
  homeOutline,
  personAddOutline,
  peopleOutline,
  barChartOutline,
  personCircleOutline
} from 'ionicons/icons';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonButtons,
  IonMenuButton,
  IonFooter
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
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

    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    IonIcon,
    IonButtons,
    IonMenuButton,
    IonFooter
  ]
})
export class InicioPage implements OnInit {

  constructor() {

    addIcons({

      informationCircleOutline,

      homeOutline,

      personAddOutline,

      peopleOutline,

      barChartOutline,

      personCircleOutline

    });

  }

  ngOnInit(): void {

  }

}