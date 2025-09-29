import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { IonContent, IonList, IonItem, IonSelect, IonSelectOption, IonLabel, IonImg, IonIcon } from '@ionic/angular/standalone';
import { HeaderPageComponent } from "../../components/header-page/header-page.component";
import { starOutline } from 'ionicons/icons';
import { ParksService } from 'src/app/services/parks.service';
import { Parks } from 'src/app/model/parks';
import { Booking } from 'src/app/model/booking';
import { BookingService } from 'src/app/services/booking.service';
import { AlertsService } from 'src/app/services/alerts.service';
import { Grill } from 'src/app/model/grill';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.page.html',
  styleUrls: ['./booking.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HeaderPageComponent]
})
export class BookingPage implements OnInit {

  private parksService = inject(ParksService);
  private bookingService = inject(BookingService);
  private alertsService = inject(AlertsService);
  private router = inject(Router)

  listaParques: Parks[] = [];
  listaParrillasDisponibles: Grill[] = [];
  weekDates: any[] = [];
  selectedMonth: string = '';
  selectedParkId: number = 0;
  fechaReservaParrilla: string | null = null;

  constructor() {
    addIcons({
      'star-outline': starOutline
    });
  }

  ngOnInit() {
    this.getParksBbq();
    this.generateWeekDates();
  }

  getParksBbq() {
    this.parksService.getParksBbq().subscribe(resp => {
      this.listaParques = resp.data;
    });
  }

  onParkSelected(event: any) {
    const idParque = Number(event.detail.value);
    this.selectedParkId = idParque;

    if (this.weekDates.length > 0) {
      const primeraFecha = this.weekDates[0];

      // Formatear la fecha como YYYY-MM-DD
      const date = primeraFecha.date;
      const formattedDate = `${date.getFullYear()}-${this.pad(date.getMonth() + 1)}-${this.pad(date.getDate())}`;

      // console.log('Date', date);
      // console.log('Date Formatted inicial', formattedDate);
      this.fechaReservaParrilla = formattedDate;
      console.log('Date Formatted inicial', this.fechaReservaParrilla);

      const bookingForm: Booking = {
        idParque: this.selectedParkId,
        fechaReserva: formattedDate
      }

      this.bookingService.postBooking(bookingForm).subscribe({
        next: (resp) => {
          if (resp.ok) {
            this.listaParrillasDisponibles = resp.body['data'];

            if (!this.listaParrillasDisponibles || this.listaParrillasDisponibles.length === 0) {
              this.alertsService.alertaSimple(
                'Sin resultados',
                'No hay parrillas disponibles para la fecha seleccionada'
              );
            }
          }
        },
        error: (err) => {
          // 👉 Aquí accedes a tu JSON de error que manda el backend
          const mensaje = err.error?.message || 'Ocurrió un error inesperado';
          this.alertsService.alertaSimple('Mensaje', mensaje);
        }
      });
    }
  }

  generateWeekDates() {
    const days = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const today = new Date();

    for (let i = 0; i < 31; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      this.weekDates.push({
        day: days[date.getDay()],
        number: this.pad(date.getDate()),
        date: date,
        selected: i === 0 // Por defecto seleccionamos hoy
      });
    }

    // Inicializar con el mes de la primera fecha
    if (this.weekDates.length > 0) {
      const firstDate = this.weekDates[0].date;
      this.selectedMonth = months[firstDate.getMonth()];
    }
  }

  pad(n: number) {
    return n < 10 ? '0' + n : '' + n;
  }

  selectDate(selectedDate: any) {
    this.weekDates.forEach(d => d.selected = false);
    selectedDate.selected = true;

    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    this.selectedMonth = months[selectedDate.date.getMonth()];

    const date = selectedDate.date;
    const formattedDate = `${date.getFullYear()}-${this.pad(date.getMonth() + 1)}-${this.pad(date.getDate())}`;
    // console.log('FormattedDate Select', formattedDate);

    this.fechaReservaParrilla = formattedDate;
    console.log('Date Formatted selected', this.fechaReservaParrilla);

    const bookingForm: Booking = {
      idParque: this.selectedParkId,
      fechaReserva: formattedDate
    }

    this.bookingService.postBooking(bookingForm).subscribe({
      next: (resp) => {
        if (resp.ok) {
          this.listaParrillasDisponibles = resp.body['data'];

          if (!this.listaParrillasDisponibles || this.listaParrillasDisponibles.length === 0) {
            this.alertsService.alertaSimple(
              'Sin resultados',
              'No hay parrillas disponibles para la fecha seleccionada'
            );
          }
        }
      },
      error: (err) => {// 👉 Aquí accedes a tu JSON de error que manda el backend
        const mensaje = err.error?.message || 'Ocurrió un error inesperado';
        this.alertsService.alertaSimple('Algo ha fallado', mensaje);
      }
    });
  }

  verDetalleParrilla(parrilla: Grill) {
    this.router.navigate(['/grill-detail'], {
      state: { 
        parrilla: parrilla,
        fechaReserva: this.fechaReservaParrilla
      }
    });
  }


}
