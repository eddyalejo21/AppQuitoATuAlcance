import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline } from 'ionicons/icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pay-confirmed',
  templateUrl: './pay-confirmed.page.html',
  styleUrls: ['./pay-confirmed.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PayConfirmedPage implements OnInit {

  private navCtrl = inject(NavController);

  constructor() {
    addIcons({ checkmarkCircleOutline });
   }

  ngOnInit() {
  }

  goHome(){
    this.navCtrl.navigateRoot(['/home']);
  }



}
