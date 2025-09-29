import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-header-page',
  templateUrl: './header-page.component.html',
  styleUrls: ['./header-page.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule ]
})
export class HeaderPageComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
