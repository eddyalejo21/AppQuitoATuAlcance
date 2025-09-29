import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { register } from 'swiper/element/bundle';
import { addIcons } from 'ionicons';
import { baseballOutline, basketballOutline, footballOutline, peopleOutline, tennisballOutline } from 'ionicons/icons';
import { HeaderPageComponent } from 'src/app/components/header-page/header-page.component';
register();

@Component({
  selector: 'app-canchas',
  templateUrl: './canchas.page.html',
  styleUrls: ['./canchas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, HeaderPageComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CanchasPage implements OnInit {

  deportes = [
    { nombre: 'Fútbol', cantidad: 15, icon: 'football-outline' },
    { nombre: 'Básquetbol', cantidad: 15, icon: 'basketball-outline' },
    { nombre: 'Ecuavóley', cantidad: 10, icon: 'people-outline' },
    { nombre: 'Tenis', cantidad: 5, icon: 'tennisball-outline' }
  ];

  slides = [
    { img: 'assets/icon/canchas/futbol.jpg', titulo: 'Canchas de Fútbol' },
    { img: 'assets/icon/canchas/basquet.jpg', titulo: 'Canchas de Básquetbol' },
    { img: 'assets/icon/canchas/ecuavolley.jpg', titulo: 'Canchas de Ecuavóley' },
    { img: 'assets/icon/canchas/tenis.jpg', titulo: 'Canchas de Tenis' }
  ];

  swiperOpts = {
    slidesPerView: 1.2,
    spaceBetween: 12,
    centeredSlides: true,
    loop: true
  };

  constructor() { 
    addIcons({
          peopleOutline,tennisballOutline, footballOutline, basketballOutline
        });
  }

  ngOnInit() {
  }

}
