import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AuthService } from 'src/app/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { HeaderPageComponent } from 'src/app/components/header-page/header-page.component';
import { UsuarioResponse } from 'src/app/model/profildata';
import { RegisterService } from 'src/app/services/register.service';
import { addIcons } from 'ionicons';
import { chevronForwardOutline } from 'ionicons/icons';
import { EditNicknameComponent } from 'src/app/components/edit-nickname/edit-nickname.component';

@Component({
  selector: 'app-personal-data',
  templateUrl: './personal-data.page.html',
  styleUrls: ['./personal-data.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PersonalDataPage implements OnInit {

  private http = inject(HttpClient);
  private registerService = inject(RegisterService);
  private modalController = inject(ModalController);

  usuario: UsuarioResponse | null = null;


  private authService = inject(AuthService);

  correoUsuario: string | null = null;
  nicknameUsuario: string | null = null;
  isModalOpen = false;
  currentField: string | null = null;
  currentFieldLabel = '';
  currentValue = '';

  constructor() {
    addIcons({ chevronForwardOutline });
  }

  async ngOnInit() {
    const userData = await this.authService.getUserData();
    if (userData) {
      this.correoUsuario = userData.sub;

      this.registerService.getUserData(this.correoUsuario).subscribe(resp => {
        this.usuario = resp['data']
      });

    }
  }


  async openEditNickname() {
    const modal = await this.modalController.create({
      component: EditNicknameComponent,
      componentProps: {
        correo: this.usuario?.correo,
        nickname: this.usuario?.nickname || '',
      },
    });

    modal.onDidDismiss().then((res) => {
      if (res.data) {
        this.usuario = {
          ...this.usuario!,
          nickname: res.data, // actualizar el nickname localmente
        };

        console.log('Se cierra modal', this.usuario);

        const payload = {
          correo: this.usuario.correo,
          nickname: this.usuario.nickname
        };

        this.registerService.postUpdateUser(payload).subscribe(resp => {
          
        });
        // aquí puedes llamar a tu servicio para actualizar en backend
        // this.usuarioService.updateNickname(res.data).subscribe(...)
      }
    });

    await modal.present();
  }


}
