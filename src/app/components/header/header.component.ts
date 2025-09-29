import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule ]
})
export class HeaderComponent  implements OnInit {

  private navCtrl = inject(NavController);

  constructor() { }

  ngOnInit() {}

  goToProfile(){
    this.navCtrl.navigateForward('/profile');
  }

}
