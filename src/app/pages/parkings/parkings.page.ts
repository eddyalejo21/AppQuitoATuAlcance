import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { HeaderPageComponent } from 'src/app/components/header-page/header-page.component';
import { TitlesComponent } from 'src/app/components/titles/titles.component';
import { ParkingsListComponent } from 'src/app/components/parkings-list/parkings-list.component';

@Component({
  selector: 'app-parkings',
  templateUrl: './parkings.page.html',
  styleUrls: ['./parkings.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, HeaderPageComponent, TitlesComponent, ParkingsListComponent]
})
export class ParkingsPage implements OnInit {

  nombreServicio: string = 'Estacionamientos';

  constructor() { }

  ngOnInit() {
  }

}
