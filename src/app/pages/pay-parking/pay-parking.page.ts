import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { HeaderPageComponent } from 'src/app/components/header-page/header-page.component';
import { TicketService } from 'src/app/services/ticket.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pay-parking',
  templateUrl: './pay-parking.page.html',
  styleUrls: ['./pay-parking.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HeaderPageComponent]
})
export class PayParkingPage implements OnInit {

  private ticketService = inject(TicketService);
  private router = inject(Router);

  formGroup: FormGroup;
  opcionSeleccionada: string = '';
  numeroTicket: string = '';

  constructor() {
    this.formGroup = new FormGroup({
      codigoTicket: new FormControl('', [Validators.required, Validators.maxLength(16)]),
    })
  }

  ngOnInit() {
  }

  buscarTicket() {
    if (!this.numeroTicket) {
      console.log("Debe ingresar un número de ticket");
      return;
    }

    this.ticketService.getTicket(this.numeroTicket).subscribe(resp => {
      console.log(resp);
      if (resp.ok && resp.body) {
        // Guardar la info y navegar a la página de detalle
        this.router.navigate(['/pay-detail'], {
          state: { ticket: resp.body }
        });
      } else {
        console.log("No se encontró ticket o hubo un error");
      }

    });


  }

  abrirCamara() {
    console.log("Abriendo cámara para escanear QR...");
    // Aquí integras el plugin de QR
  }

}
