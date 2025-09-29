export interface InitSession {
    correo:         string;
    codigoServicio: string;
    nombreServicio: string;
    precio:         number;
    ip:             string;
}

export interface PlacetoPayResponse {
  status: {
    status: string;
    reason: string;
    message: string;
    date: string;
  };
  requestId: number;
  processUrl: string;
}
