import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { Grill } from 'src/app/model/grill';
import { PoliticasModalComponent } from 'src/app/components/politicas-modal/politicas-modal.component';
import { InAppBrowser, InAppBrowserObject } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { ServiceService } from 'src/app/services/service.service';
import { AuthService } from 'src/app/services/auth.service';
import { PlacetopayService } from 'src/app/services/placetopay.service';
import { InitSession } from 'src/app/model/session';
import { LoadingController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { Booking } from 'src/app/model/booking';

@Component({
  selector: 'app-grill-detail',
  templateUrl: './grill-detail.page.html',
  styleUrls: ['./grill-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  providers: [InAppBrowser]
})
export class GrillDetailPage implements OnInit {

  private router = inject(Router)
  private modalController = inject(ModalController);
  private serviceService = inject(ServiceService);
  private authService = inject(AuthService);
  private placetoPayService = inject(PlacetopayService);
  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);
  private iab = inject(InAppBrowser);

  parrilla: Grill;
  aceptaPoliticas: boolean = false;
  precioServicio: string = '';
  conceptoServicio: string = '';
  correoUsuario: string | null = null;
  nicknameUsuario: string | null = null;
  requestId: number = 0;
  fechaReserva: string = "";

  constructor() {
    const navigation = this.router.getCurrentNavigation();
    this.parrilla = navigation?.extras?.state?.['parrilla'];
    this.fechaReserva = navigation?.extras?.state?.['fechaReserva']
    console.log('Fecha de reserva recibida', this.fechaReserva);
    console.log('parrilla', this.parrilla.idParrilla);
  }

  async ngOnInit() {
    const userData = await this.authService.getUserData();
    if (userData) {
      this.correoUsuario = userData.sub;
      this.nicknameUsuario = userData.nickname;
      console.log("Correo:", this.correoUsuario);
      console.log("Nickname:", this.nicknameUsuario);
    }

    this.serviceService.getServiceApp('PAR').subscribe({
      next: (resp) => {
        if (resp && resp.data) {
          this.precioServicio = resp.data.precioServicio;
          this.conceptoServicio = resp.data.nombreServicio;
        }
      },
      error: (err) => {
        console.error('Error obteniendo servicio:', err);
      }
    });
  }

  async pagar() {
    const loading = await this.showLoading('Generando sesión de pago');

    this.getClientIp().then(ip => {
      const payload: InitSession = {
        correo: this.correoUsuario!,
        codigoServicio: 'PAR',
        nombreServicio: this.conceptoServicio,
        precio: parseFloat(this.precioServicio),
        ip: ip
      };

      this.placetoPayService.postCreateSession(payload).subscribe({
        next: async (resp) => {
          await loading.dismiss();

          if (resp.body?.status.status === 'OK') {

            const processUrl = resp.body.processUrl;
            this.requestId = resp.body.requestId

            const browser: InAppBrowserObject = this.iab.create(processUrl, '_blank', {
              location: 'no',
              hideurlbar: 'yes',
              zoom: 'no',
              toolbar: 'yes'
            });

            // Escuchar cuando cambie de URL
            browser.on('loadstop').subscribe(event => {
              if (event.url.includes('QuitoApp/process.html')) {
                console.log('RequestId', this.requestId);

                const bookingForm: Booking = {
                  idParque: this.parrilla.idParrilla,
                  fechaReserva: this.fechaReserva
                }

                browser.close();

                //Aqui consumimos api para verificar pago, enviamos request id
                this.placetoPayService.postSearchSession(this.requestId, bookingForm).subscribe({

                });

                this.router.navigate(['/booking-confirmed'], {
                  state: {
                    parrilla: this.parrilla,
                    correo: this.correoUsuario,
                    nickname: this.nicknameUsuario,
                    precio: this.precioServicio
                  }
                });
              }
            });
          } else {
            await this.showErrorAlert(resp.body?.status.message || 'Error en la sesión de pago');
          }
        },
        error: async (err) => {
          await loading.dismiss();
          await this.showErrorAlert('No se pudo crear la sesión de pago. Intente nuevamente.');
          console.error('Error creando sesión:', err);
        }
      });
    });
  }

  async getClientIp(): Promise<string> {
    const resp = await fetch('https://api.ipify.org?format=json');
    const data = await resp.json();
    return data.ip; // ejemplo: "190.152.43.20"
  }

  async abrirPoliticas() {
    const modal = await this.modalController.create({
      component: PoliticasModalComponent
    });
    return await modal.present();
  }

  async showLoading(message: string) {
    const loading = await this.loadingCtrl.create({
      message,
      spinner: 'crescent', // puedes usar 'bubbles', 'circles', 'dots', etc.
      backdropDismiss: false
    });
    await loading.present();
    return loading;
  }

  async showErrorAlert(message: string) {
    const alert = await this.alertCtrl.create({
      header: 'Error',
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }

}
