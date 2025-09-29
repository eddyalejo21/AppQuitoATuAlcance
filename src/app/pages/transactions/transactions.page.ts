import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { TransactionService } from 'src/app/services/transaction.service';
import { AuthService } from 'src/app/services/auth.service';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { personCircleOutline, receiptOutline } from 'ionicons/icons';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.page.html',
  styleUrls: ['./transactions.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class TransactionsPage implements OnInit {

  private transactionService = inject(TransactionService);
  private authService = inject(AuthService);
  private navCtrl = inject(NavController);

  transactions: any[] = [];
  loading: boolean = true;
  correoUsuario: string | null = null;

  constructor() { 
    addIcons({ personCircleOutline, receiptOutline });
  }

  async ngOnInit() {
    // suponiendo que en AuthService guardas el usuario logueado
    const userData = await this.authService.getUserData();
    this.correoUsuario = userData?.sub || null;

    if (this.correoUsuario) {
      this.transactionService.getTransactions(this.correoUsuario).subscribe({
        next: (res) => {
          this.transactions = res.data || []; // res.data es lo que devuelve ApiResponse
          this.loading = false;
        },
        error: (err) => {
          console.error('Error cargando transacciones', err);
          this.loading = false;
        },
      });
    }
  }

  goToProfile() {
    this.navCtrl.navigateForward("/transactions");
  }

}
