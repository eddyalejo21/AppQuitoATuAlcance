import { Component, inject, OnInit } from '@angular/core';
import { IonHeader } from "@ionic/angular/standalone";
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-terminos',
  templateUrl: './terminos.component.html',
  styleUrls: ['./terminos.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class TerminosComponent  implements OnInit {

  private modalController = inject(ModalController)

  constructor() { }

  ngOnInit() {}

  cerrar() {
    this.modalController.dismiss();
  }

}
