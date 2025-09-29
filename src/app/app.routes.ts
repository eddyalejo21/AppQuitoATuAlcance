import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then( m => m.HomePage),
    canActivate: [authGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then( m => m.RegisterPage)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile.page').then( m => m.ProfilePage),
    canActivate: [authGuard]
  },
  {
    path: 'booking',
    loadComponent: () => import('./pages/booking/booking.page').then( m => m.BookingPage),
    canActivate: [authGuard]
  },
  {
    path: 'verify',
    loadComponent: () => import('./pages/verify/verify.page').then( m => m.VerifyPage)
  },
  {
    path: 'parkings',
    loadComponent: () => import('./pages/parkings/parkings.page').then( m => m.ParkingsPage),
    canActivate: [authGuard]
  },
  {
    path: 'grill-detail',
    loadComponent: () => import('./pages/grill-detail/grill-detail.page').then( m => m.GrillDetailPage),
    canActivate: [authGuard]
  },
  {
    path: 'pay-parking',
    loadComponent: () => import('./pages/pay-parking/pay-parking.page').then( m => m.PayParkingPage),
    canActivate: [authGuard]
  },
  {
    path: 'pay-detail',
    loadComponent: () => import('./pages/pay-detail/pay-detail.page').then( m => m.PayDetailPage),
    canActivate: [authGuard]
  },
  {
    path: 'citizen-report',
    loadComponent: () => import('./pages/citizen-report/citizen-report.page').then( m => m.CitizenReportPage),
    canActivate: [authGuard]
  },
  {
    path: 'personal-data',
    loadComponent: () => import('./pages/personal-data/personal-data.page').then( m => m.PersonalDataPage),
    canActivate: [authGuard]
  },
  {
    path: 'security-settings',
    loadComponent: () => import('./pages/security-settings/security-settings.page').then( m => m.SecuritySettingsPage),
    canActivate: [authGuard]
  },
  {
    path: 'register-step2',
    loadComponent: () => import('./pages/register-step2/register-step2.page').then( m => m.RegisterStep2Page)
  },
  {
    path: 'verify-login',
    loadComponent: () => import('./pages/verify-login/verify-login.page').then( m => m.VerifyLoginPage)
  },
  {
    path: 'booking-confirmed',
    loadComponent: () => import('./pages/booking-confirmed/booking-confirmed.page').then( m => m.BookingConfirmedPage)
  },
  {
    path: 'peaje',
    loadComponent: () => import('./pages/peaje/peaje.page').then( m => m.PeajePage)
  },
  {
    path: 'pay-confirmed',
    loadComponent: () => import('./pages/pay-confirmed/pay-confirmed.page').then( m => m.PayConfirmedPage)
  },
  {
    path: 'transactions',
    loadComponent: () => import('./pages/transactions/transactions.page').then( m => m.TransactionsPage)
  },
  {
    path: 'canchas',
    loadComponent: () => import('./pages/canchas/canchas.page').then( m => m.CanchasPage)
  }
];
