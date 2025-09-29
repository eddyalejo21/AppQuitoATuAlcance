import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { CrossingsData, CrossingsResponse } from 'src/app/model/crossings';
import { PeajeService } from 'src/app/services/peaje.service';
import { AlertController } from '@ionic/angular';
import { HeaderPageComponent } from 'src/app/components/header-page/header-page.component';

@Component({
  selector: 'app-peaje',
  templateUrl: './peaje.page.html',
  styleUrls: ['./peaje.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule, HeaderPageComponent]
})
export class PeajePage implements OnInit {

  private fb = inject(FormBuilder);
  private peajeService = inject(PeajeService);
  private alertCtrl = inject(AlertController);

  form!: FormGroup;
  crossings: CrossingsData | null = null;

  constructor() {
    this.buildForm();
  }

  buildForm() {
    this.form = this.fb.group({
      plate: [
        '',
        [
          Validators.required,
          Validators.maxLength(7),
          Validators.pattern(/^[A-Z]{3}[0-9]{4}$/),
        ],
      ],
    });
  }

  ngOnInit() {
  }

  searchCrossings() {
    if (this.form.invalid) {
      this.showAlert('Error', 'Ingrese una placa válida con formato ABC1234.');
      return;
    }

    const plate = this.form.value.plate.toUpperCase();

    this.peajeService.getCrossingsByPlate(plate).subscribe({
      next: (res: CrossingsResponse) => {
        if (res.status === 200 && res.data) {
          this.crossings = res.data;
        } else {
          this.showAlert('Sin resultados', 'No se encontraron pasadas para esta placa.');
          this.crossings = null;
        }
      },
      error: (err) => {
        if (err.status === 404) {
          this.showAlert('No encontrada', 'No existen pasadas registradas para la placa consultada.');
        } else {
          this.showAlert('Error', 'No fue posible consultar el servicio.');
        }
        this.crossings = null;
      },
    });
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }

  newSearch() {
    this.crossings = null;
    this.form.reset();
  }

}
