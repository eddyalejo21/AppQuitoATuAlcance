export interface Transaction {
    requestId:    number;
    referencia:   string;
    estado:       string;
    monto:        number;
    detalle:      string;
    autorización: null;
    fecha:        Date;
}