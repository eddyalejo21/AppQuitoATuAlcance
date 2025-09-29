import { Component, inject, OnInit } from '@angular/core';
import { ParkingsGroup } from 'src/app/model/parkingsGroup';
import { IonSegment, IonSegmentButton } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ParkingsService } from 'src/app/services/parkings.service';
import { Parkings } from 'src/app/model/parkings';

@Component({
  selector: 'app-parkings-list',
  templateUrl: './parkings-list.component.html',
  styleUrls: ['./parkings-list.component.scss'],
  imports: [IonicModule, CommonModule]
})
export class ParkingsListComponent  implements OnInit {

  private parkingService = inject(ParkingsService);

  listaGrupos: ParkingsGroup[] = [];
  listaEstacionamientos: Parkings[] = [];
  sectorInicial: number = 0;

  constructor() { }

  ngOnInit() {
    this.parkingService.getParkingsGroup().subscribe( resp => {
      this.listaGrupos = resp.data;
      console.log('Data',resp.data);
      console.log('Valor Inicial',resp.data[0].idGrupo);
      this.sectorInicial = resp.data[0].idGrupo;
      this.parkingService.getParkingByGrupId(this.sectorInicial).subscribe( resp => {
        this.listaEstacionamientos = resp.data;
      });
    });
  }

  seleccionarSector( id : any ){
    console.log('Numero ID', id);
    
    this.parkingService.getParkingByGrupId(id).subscribe( resp => {
      this.listaEstacionamientos = resp.data;
    }); 
  }

}
