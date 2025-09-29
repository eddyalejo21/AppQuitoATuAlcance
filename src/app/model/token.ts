export interface TokenPayload {
  sub: string;        // suele ser el identificador
  nickname: string;   // claim que pusiste en el backend
  exp: number;        // fecha de expiración
  iat: number;        // fecha de emisión
}