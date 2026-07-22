import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


import {
  IonApp,
  IonMenu,
  IonContent,
  IonList,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonItemDivider
} from '@ionic/angular/standalone';


import { addIcons } from 'ionicons';


import {
  homeOutline,
  peopleOutline,
  documentTextOutline,
  barChartOutline,
  personOutline,
  settingsOutline,
  logOutOutline,
  personCircle
} from 'ionicons/icons';



@Component({

  selector: 'app-root',

  templateUrl: 'app.component.html',

  styleUrls: ['app.component.scss'],

  standalone: true,


  imports: [

    RouterLink,

    IonApp,
    IonMenu,
    IonContent,
    IonList,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
    IonItemDivider

  ]

})


export class AppComponent {


  constructor(){


    addIcons({

      homeOutline,
      peopleOutline,
      documentTextOutline,
      barChartOutline,
      personOutline,
      settingsOutline,
      logOutOutline,
      personCircle

    });


  }


}