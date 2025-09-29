import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NavController } from '@ionic/angular';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-confirmed',
  templateUrl: './booking-confirmed.page.html',
  styleUrls: ['./booking-confirmed.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class BookingConfirmedPage implements OnInit {

  private router = inject(Router);
  private navController = inject(NavController);

  parrilla: any;
  correo: string | null = null;
  nickname: string | null = null;
  precio: string = '';

  constructor() {
    const navigation = this.router.getCurrentNavigation();
    this.parrilla = navigation?.extras?.state?.['parrilla'];
    this.correo = navigation?.extras?.state?.['correo'];
    this.precio = navigation?.extras?.state?.['precio'];
  }

  ngOnInit() {
  }

  goHome(){
    this.navController.navigateRoot("/home");
  }

}
