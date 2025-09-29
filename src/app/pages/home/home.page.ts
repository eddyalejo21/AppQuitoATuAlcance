import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { calendarOutline, personCircleOutline } from 'ionicons/icons';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { NavController } from '@ionic/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { register } from 'swiper/element/bundle';
register();

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule, HeaderComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomePage implements OnInit {

  private navCtrl = inject(NavController);

  public appServices = [
    { title: 'Requerimientos Ciudadanos', subtitle: 'Reporta incidentes en tu sector', url: '/citizen-report', icon: 'assets/icon/icons/call-center.svg' },
    // { title: 'Peaje Guayasamin', subtitle: 'Cruce Vial Pagado', url: '/peaje', icon: 'assets/icon/icons/peaje.svg' },
    { title: 'Zona Azul', subtitle: 'Horarios y ubicaciones', url: '', icon: 'assets/icon/icons/zona-azul.svg' },
    { title: 'CEM', subtitle: 'Tu impuesto se refleja en obras', url: '', icon: 'assets/icon/icons/cem.svg' }
  ]

  constructor() {
    addIcons({
      'person-circle-outline': personCircleOutline,
      'calendar-outline': calendarOutline
    });
  }

  ngOnInit() {
  }

  goTo(url: string) {
    if (url && url.trim() !== '') {
      this.navCtrl.navigateForward(url);
    } else {
      console.warn('No se configuró url para este servicio');
    }
  }

  goToParkings() {
    this.navCtrl.navigateForward('/parkings')
  }

  goToPeaje(){
     this.navCtrl.navigateForward('/peaje');
  }

  goToReports(){
    this.navCtrl.navigateForward('/citizen-report');
  }

  goToBooking() {
    this.navCtrl.navigateForward('/booking');
  }

  goToPayParking() {
    this.navCtrl.navigateForward('/pay-parking');
  }

  goToCitizenReport() {
    this.navCtrl.navigateForward('/citizen-report');
  }

  goToBookingCanchas(){
    this.navCtrl.navigateForward('/canchas');
  }
}
