import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonCard, IonCardTitle, IonCardSubtitle } from '@ionic/angular/standalone';
import { Ticket } from 'src/app/model/ticket';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ServiceService } from 'src/app/services/service.service';
import { InitSession } from 'src/app/model/session';
import { LoadingController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { PlacetopayService } from 'src/app/services/placetopay.service';
import { InAppBrowser, InAppBrowserObject } from '@awesome-cordova-plugins/in-app-browser/ngx';

@Component({
  selector: 'app-pay-detail',
  templateUrl: './pay-detail.page.html',
  styleUrls: ['./pay-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  providers: [InAppBrowser]
})
export class PayDetailPage implements OnInit {

  private router = inject(Router);
  private authService = inject(AuthService);
  private serviceService = inject(ServiceService);
  private placetoPayService = inject(PlacetopayService);
  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);

  ticket: Ticket;
  correoUsuario: string | null = null;
  aceptaPoliticas: boolean = false;
  aceptaTerminos: boolean = false;
  precioServicio: string = '';
  conceptoServicio: string = '';
  requestId: number = 0;
  private iab = inject(InAppBrowser);

  constructor() {
    const navigation = this.router.getCurrentNavigation();
    this.ticket = navigation?.extras.state?.['ticket'];
    console.log('Tipo de valor', typeof this.ticket.valorTotal);
  }

  async ngOnInit() {
    console.log("Ticket recibido:", this.ticket);
    const userData = await this.authService.getUserData();
    if (userData) {
      this.correoUsuario = userData.sub;
      console.log("Correo:", this.correoUsuario);
    }

    this.serviceService.getServiceApp('EST').subscribe({
      next: (resp) => {
        if (resp && resp.data) {
          this.conceptoServicio = resp.data.nombreServicio;
        }
      },
      error: (err) => {
        console.error('Error obteniendo servicio:', err);
      }
    });
  }

  async procederPago() {
    console.log("Iniciando pago para ticket:", this.ticket.ticTicket);
    const loading = await this.showLoading('Generando sesión de pago');

    this.getClientIp().then(ip => {
      const payload: InitSession = {
        correo: this.correoUsuario!,
        codigoServicio: 'EST',
        nombreServicio: this.conceptoServicio,
        precio: this.ticket.valorTotal!, //******************* */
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

                // const bookingForm: Booking = {
                //   idParque: this.parrilla.idParrilla,
                //   fechaReserva: this.fechaReserva
                // }

                browser.close();

                // //Aqui consumimos api para verificar pago, enviamos request id
                // this.placetoPayService.postSearchSession(this.requestId, bookingForm).subscribe({

                // });

                this.router.navigate(['/pay-confirmed'], {
                  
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
