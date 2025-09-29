export interface Grill {
    idParrilla:      number;
    nombreParrilla:  string;
    detalleParrilla: string;
    capacidad:       number;
    imagen:          string;
    ubicacion:       null;
    nombreGrupo:     string;
    perteneceGrupo:  boolean;
    nombreParque:    string;
    parque:          Parque;
}

export interface Parque {
    parSecuencial:  number;
    parNombre:      string;
    parDescripcion: string;
    parFrase:       string;
    parHorario:     string;
    parImagen:      string;
    parUbicacion:   string;
    parParrilla:    boolean;
    parEstado:      boolean;
    grupoParque:    GrupoParque;
}

export interface GrupoParque {
    grpSecuencial: number;
    grpNombre:     string;
    grpEstado:     boolean;
}

