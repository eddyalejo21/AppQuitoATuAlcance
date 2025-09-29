export interface VerifyStatus {
  status: string;
  reason?: string;
  message: string;
  date: string; // ISO con -05:00
}

export interface VerifyResponse {
  requestId: number;
  status: VerifyStatus;
  request?: {
    buyer?: { email?: string };
    payer?: { email?: string };
  };
}