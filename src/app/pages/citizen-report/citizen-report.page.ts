import { AfterViewInit, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ToastController } from '@ionic/angular';
import { Geolocation } from '@capacitor/geolocation';
import { LoadingController, AlertController } from '@ionic/angular';
import { HeaderPageComponent } from "src/app/components/header-page/header-page.component";

@Component({
  selector: 'app-citizen-report',
  templateUrl: './citizen-report.page.html',
  styleUrls: ['./citizen-report.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HeaderPageComponent]
})
export class CitizenReportPage {

  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);
  private toastCtrl = inject(ToastController);

  @ViewChild('map', { static: false }) mapElement!: ElementRef;
  map!: google.maps.Map;

  tipoRequerimiento = '';
  descripcion = '';
  archivo: File | null = null;

  tipos = [
    'Bacheo',
    'Mantenimiento Áreas Verdes',
    'Poda de Árboles',
    'Mantenimiento de Juegos Infantiles',
    'Mantenimiento de Semáforos',
    'Señalización en la Vía'
  ];

  // 👇 Método de ciclo de vida de Ionic
  ionViewDidEnter() {
    this.loadMap();
  }

  async loadMap() {
    const loading = await this.loadingCtrl.create({
      message: 'Obteniendo ubicación...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      });

      const initialPos = {
        lat: coordinates.coords.latitude,
        lng: coordinates.coords.longitude,
      };

      this.map = new google.maps.Map(this.mapElement.nativeElement, {
        center: initialPos,
        zoom: 17,
      });

      this.map.addListener('idle', () => {
        const center = this.map.getCenter();
        if (center) {
          console.log('Ubicación centro:', center.lat(), center.lng());
        }
      });

      setTimeout(() => {
        google.maps.event.trigger(this.map, 'resize');
        this.map.setCenter(initialPos);
      }, 300);

    } catch (err) {
      console.error('Error obteniendo la ubicación:', err);

      const alert = await this.alertCtrl.create({
        header: 'Ubicación no disponible',
        message: 'No pudimos obtener tu ubicación. Verifica que el GPS esté activado y que diste permisos a la aplicación.',
        buttons: ['Aceptar']
      });
      await alert.present();
    } finally {
      await loading.dismiss();
    }
  }

  onFileSelected(event: any) {
    this.archivo = event.target.files[0];
    console.log('Archivo seleccionado:', this.archivo);
  }

  async enviarReporte() {
    const center = this.map.getCenter();
    const reporte = {
      tipo: this.tipoRequerimiento,
      descripcion: this.descripcion,
      ubicacion: center ? { lat: center.lat(), lng: center.lng() } : null,
      archivo: this.archivo
    };
    console.log('Reporte enviado:', reporte);

    // Limpiar campos
    this.tipoRequerimiento = ''; 
    this.descripcion = '';
    this.archivo = null;
    this.loadMap();

    const toast = await this.toastCtrl.create({
      message: 'El requerimiento se envió correctamente',
      duration: 4000,
      color: 'success',
      position: 'bottom',
    });

    await toast.present();

  }
}