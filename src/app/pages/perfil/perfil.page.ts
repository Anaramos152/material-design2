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
  personCircleOutline
} from 'ionicons/icons';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonButton,
  IonFooter,
  IonIcon,
  IonCard,
  IonCardContent
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,

    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,

    IonButtons,
    IonMenuButton,
    IonButton,

    IonFooter,
    IonIcon,

    IonCard,
    IonCardContent
  ]
})
export class PerfilPage implements OnInit {


  constructor() {

    addIcons({

      'home-outline': homeOutline,
      'person-add-outline': personAddOutline,
      'people-outline': peopleOutline,
      'bar-chart-outline': barChartOutline,
      'person-circle-outline': personCircleOutline

    });

  }


  ngOnInit(): void {}

}