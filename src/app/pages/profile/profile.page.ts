import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { HeaderPageComponent } from 'src/app/components/header-page/header-page.component';
import { addIcons } from 'ionicons';
import { personOutline, settingsOutline, chevronForwardOutline, documentTextOutline, codeWorkingOutline, calendarNumberOutline, cartOutline, logOutOutline } from 'ionicons/icons';
import { AuthService } from 'src/app/services/auth.service';
import { TerminosComponent } from 'src/app/components/terminos/terminos.component';
import { PrivacidadComponent } from 'src/app/components/privacidad/privacidad.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HeaderPageComponent]
})
export class ProfilePage implements OnInit {

  private navCtrl = inject(NavController);
  private authService = inject(AuthService);
  private modalController = inject(ModalController);

  constructor() {
    addIcons({ personOutline, settingsOutline, cartOutline, calendarNumberOutline, codeWorkingOutline, logOutOutline, chevronForwardOutline, documentTextOutline });
  }

  ngOnInit() {
  }

  goTo(path: string) {
    this.navCtrl.navigateForward(path);
  }

  goTransactions() {
    this.navCtrl.navigateForward("/transactions");
  }

  async abrirTerminos() {
    const modal = await this.modalController.create({
      component: TerminosComponent
    });
    return await modal.present();
  }

  async abrirPoliticas() {
    const modal = await this.modalController.create({
      component: PrivacidadComponent
    });
    return await modal.present();
  }

  async logout() {
    await this.authService.logout();
    this.navCtrl.navigateRoot('/login');
  }


}
