import { Component, inject, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-privacidad',
  templateUrl: './privacidad.component.html',
  styleUrls: ['./privacidad.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class PrivacidadComponent  implements OnInit {

  private modalController = inject(ModalController)

  constructor() { }

  ngOnInit() {}

  cerrar() {
    this.modalController.dismiss();
  }

}
