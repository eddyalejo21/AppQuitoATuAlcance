export interface Pasada {
  idPasada: number;
  placaVehiculo: string;
  sentido: string;
  tipoRegistro: string;
  valorPasada: number;
  fechaPasada: string; // puedes cambiar a Date si lo parseas
}

export interface CrossingsData {
  placaVehiculo: string;
  cantidadPasadas: number;
  totalPagar: number;
  pasadas: Pasada[];
}

export interface CrossingsResponse {
  status: number;
  message: string;
  data: CrossingsData;
  timestamp: string;
}