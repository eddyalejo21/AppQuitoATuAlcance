import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-politicas-modal',
  templateUrl: './politicas-modal.component.html',
  styleUrls: ['./politicas-modal.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class PoliticasModalComponent  implements OnInit {

  private modalController = inject(ModalController)

  constructor() { }

  ngOnInit() {}

  cerrar() {
    this.modalController.dismiss();
  }

}
