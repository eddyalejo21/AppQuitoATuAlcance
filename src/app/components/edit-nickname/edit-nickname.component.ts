import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { IonHeader } from "@ionic/angular/standalone";

@Component({
  selector: 'app-edit-nickname',
  templateUrl: './edit-nickname.component.html',
  styleUrls: ['./edit-nickname.component.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class EditNicknameComponent {

  private modalController = inject(ModalController);

  @Input() nickname!: string;

  constructor() { }

  dismiss() {
    this.modalController.dismiss();
  }

  save() {
    this.modalController.dismiss(this.nickname); // devuelve el nickname actualizado
  }

}
